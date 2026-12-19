"""
計概多選題 — 本機出題伺服器
  * 提供網站檔案 (http://127.0.0.1:8000)
  * POST /api/generate：依課本內容 (textbook/chN.txt) 用 Claude API 即時出題

憑證：只從你自己電腦的環境讀取（ANTHROPIC_API_KEY 環境變數，或 `ant auth login` 的登入）。
程式碼與網頁裡都不會存放金鑰。
"""
import json
import os
import random
import sys
import threading
import time
import traceback
from concurrent.futures import ThreadPoolExecutor
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path

ROOT = Path(__file__).resolve().parent
TEXT_DIR = ROOT / "textbook"
HOST, PORT = "127.0.0.1", int(os.environ.get("QUIZ_PORT", "8000"))

try:
    import anthropic
except ImportError:  # 啟動檔會自動安裝；這裡只是保險
    anthropic = None

# ---------------------------------------------------------------- chapters
CHAPTERS = {
    "ch0": ("Chapter 0 — Introduction", 16),
    "ch1": ("Chapter 1 — Data Storage", 37),
    "ch2": ("Chapter 2 — Data Manipulation", 109),
    "ch3": ("Chapter 3 — Operating Systems", 162),
    "ch4": ("Chapter 4 — Networking and the Internet", 195),
    "ch5": ("Chapter 5 — Algorithms", 257),
    "ch6": ("Chapter 6 — Programming Languages", 317),
    "ch7": ("Chapter 7 — Software Engineering", 387),
    "ch8": ("Chapter 8 — Data Abstractions", 435),
    "ch9": ("Chapter 9 — Database Systems", 483),
    "ch10": ("Chapter 10 — Computer Graphics", 531),
    "ch11": ("Chapter 11 — Artificial Intelligence", 573),
    "ch12": ("Chapter 12 — Theory of Computation", 627),
    "f1": ("Foundations Ch 1 — Introduction", 1),
    "f2": ("Foundations Ch 2 — Number Systems", 16),
    "f3": ("Foundations Ch 3 — Data Storage", 42),
    "f4": ("Foundations Ch 4 — Operations on Data", 76),
    "f5": ("Foundations Ch 5 — Computer Organization", 100),
    "f6": ("Foundations Ch 6 — Computer Networks and the Internet", 142),
    "f7": ("Foundations Ch 7 — Operating Systems", 184),
    "f8": ("Foundations Ch 8 — Algorithms", 210),
    "f9": ("Foundations Ch 9 — Efficiency of Algorithms", 238),
    "f10": ("Foundations Ch 10 — Programming Languages", 238),
    "f11": ("Foundations Ch 11 — Software Engineering", 276),
    "f12": ("Foundations Ch 12 — Data Structure", 294),
    "f13": ("Foundations Ch 13 — Abstract Data Types", 320),
    "f14": ("Foundations Ch 14 — File Structure", 352),
    "f15": ("Foundations Ch 15 — Databases", 372),
    "f16": ("Foundations Ch 16 — Data Compression", 394),
    "f17": ("Foundations Ch 17 — Security", 416),
    "f18": ("Foundations Ch 18 — Theory of Computation", 444),
    "f19": ("Foundations Ch 19 — Computer Graphics", 470),
    "f20": ("Foundations Ch 20 — Artificial Intelligence", 470),
    "f21": ("Foundations Ch 21 — Introduction to Social Media", 514),
    "f22": ("Foundations Ch 22 — Social and Ethical Issues", 514),
    "fB": ("Foundations Appendix B — Unified Modeling Language (UML)", 546),
}

MODELS = {
    # id: (顯示名稱, input $/MTok, output $/MTok, cache read $/MTok)
    "claude-opus-5-5": ("Claude Opus 5.5", 4.00, 20.00, 0.20),
    "claude-sonnet-5-5": ("Claude Sonnet 5.5", 2.00, 10.00, 0.10),
}
DEFAULT_MODEL = os.environ.get("QUIZ_MODEL", "claude-opus-5-5")
BATCH = 10  # 每次 API 呼叫出幾題；多個呼叫平行進行

_text_cache = {}


def chapter_text(cid):
    if cid not in _text_cache:
        _text_cache[cid] = (TEXT_DIR / f"{cid}.txt").read_text(encoding="utf-8")
    return _text_cache[cid]


def page_range(cid):
    import re
    pages = [int(x) for x in re.findall(r"=== Textbook p\.(\d+) ===", chapter_text(cid))]
    return min(pages), max(pages)


# ---------------------------------------------------------------- prompt
INSTRUCTIONS = """You write multiple-choice exam questions for a Taiwanese university student studying the English
textbook "Computer Science: An Overview" (Brookshear & Brylow, 13th ed.). The full text of one chapter follows,
split into pages marked "=== Textbook p.N ===" (N is the printed page number).

STYLE — imitate the multiple-answer section (多選題) of the NTHU graduate entrance exam in Introduction to Computer Science:
- Short, crisp English stems: "Which of the following ... is/are ...?", "Which of the following statements are true?",
  "Which of the following is/are **NOT** ...?", "Which ... belong(s) to ...?".
- Options are SHORT: a term, a value, or one technical sentence. Never long paraphrases of the book's prose.
- Mix: term/category classification; true/false technical statements; CALCULATION or tracing questions wherever the
  chapter supports them (about 1/3 of the questions); occasional **NOT** questions; occasionally "None of the above" or
  "All of the above" as option (e). Real examples of the style:
  * "Which of the following compression methods are lossy?" (Huffman coding / Lempel Ziv encoding / JPEG / Run-length encoding / MP3)
  * "What kinds of buses are used to connect CPU and memory?" (Data bus / Address bus / Control bus / Video bus / Instruction bus)
  * "A computer has 32 MB of memory. How many bits are needed to address any single byte in memory?"
  * "What is **NOT** the necessary condition for deadlock?" (Resource holding / Mutual exclusion / Circular waiting / Starvation / No preemption)
- Distractors may be real CS terms or plausible values that are NOT in the textbook; say "(not in the textbook)" in their explanation.
- Focus on technically substantive content, not trivia about people or dates.

HARD RULES
- Every question has EXACTLY 5 options; 1 to 5 of them are correct (c = true). Follow the exact correct-option counts the
  request gives for each question.
- For a **NOT** question, c = true marks the options the student should SELECT (the statements that are not true).
- "None of the above" is correct only if the four other options are all incorrect; "All of the above" only if all four are correct.
- p = the printed textbook page that supports the option (for an outside-the-book distractor, the page of the related topic).
  It must be a page that exists in this chapter.
- e = 1–2 sentence explanation why the option is correct or incorrect; for calculations show the working.
- Before finalizing, re-check every answer key and every calculation carefully. A wrong answer key is the worst possible error.
- Paraphrase; do not copy long passages from the book.
- Markup: **word** renders bold. Put any program, pseudocode, machine code or table in "code" (plain text, \\n newlines);
  otherwise "code" is "". No HTML.
- section = the textbook section the question comes from, e.g. "6.2 Traditional Programming Concepts".
- Language: English for everything.
"""

SCHEMA = {
    "type": "object",
    "properties": {
        "questions": {
            "type": "array",
            "items": {
                "type": "object",
                "properties": {
                    "section": {"type": "string"},
                    "q": {"type": "string"},
                    "code": {"type": "string"},
                    "options": {
                        "type": "array",
                        "items": {
                            "type": "object",
                            "properties": {
                                "t": {"type": "string"},
                                "c": {"type": "boolean"},
                                "p": {"type": "integer"},
                                "e": {"type": "string"},
                            },
                            "required": ["t", "c", "p", "e"],
                            "additionalProperties": False,
                        },
                    },
                },
                "required": ["section", "q", "code", "options"],
                "additionalProperties": False,
            },
        }
    },
    "required": ["questions"],
    "additionalProperties": False,
}

# 正確選項個數的分布（1~5 個），參考清大考題
COUNT_WEIGHTS = {1: 15, 2: 25, 3: 25, 4: 20, 5: 15}


def target_counts(n):
    ks = list(COUNT_WEIGHTS)
    return random.choices(ks, weights=[COUNT_WEIGHTS[k] for k in ks], k=n)


def build_request(cid, n, part, parts, avoid):
    lo, hi = page_range(cid)
    # 把章節頁數切成 parts 段，每批負責其中一段，整章都會被涵蓋
    span = (hi - lo + 1) / parts
    a = int(lo + part * span)
    b = min(hi, int(lo + (part + 1) * span) - (0 if part == parts - 1 else 1))
    counts = target_counts(n)
    calc = max(1, round(n / 3))
    lines = [
        f"Write {n} new questions.",
        f"Take them mainly from textbook pages {a}–{b} of this chapter (you may use other pages of the chapter for distractors).",
        f"About {calc} of them should be calculation / tracing / applied questions if these pages support it.",
        "Correct-option counts, in order: " + ", ".join(f"Q{i + 1}={k}" for i, k in enumerate(counts)) + ".",
        f"Variety seed: {random.randint(100000, 999999)} — choose different facts and angles than an average quiz would.",
    ]
    if avoid:
        lines.append("Do NOT repeat or closely paraphrase these recently used question stems:\n- " + "\n- ".join(avoid[:60]))
    return "\n".join(lines)


# ---------------------------------------------------------------- generation
class GenError(Exception):
    pass


def call_claude(client, model, cid, user_text, started_evt):
    system = [
        {"type": "text", "text": INSTRUCTIONS},
        {
            "type": "text",
            "text": f"<chapter id=\"{cid}\" title=\"{CHAPTERS[cid][0]}\">\n{chapter_text(cid)}\n</chapter>",
            "cache_control": {"type": "ephemeral"},
        },
    ]
    with client.beta.messages.stream(
        model=model,
        max_tokens=64000,
        betas=["server-side-fallback-2026-07-01"],
        fallbacks="default",
        thinking={"type": "adaptive"},
        output_config={"effort": "high", "format": {"type": "json_schema", "schema": SCHEMA}},
        system=system,
        messages=[{"role": "user", "content": user_text}],
    ) as stream:
        for _ in stream:
            if started_evt is not None and not started_evt.is_set():
                started_evt.set()  # 第一批開始回應後，課本內容已寫入快取，其他批次再出發可以吃到快取
        msg = stream.get_final_message()

    if msg.stop_reason == "refusal":
        raise GenError("模型拒絕了這次出題請求，請再試一次。")
    if msg.stop_reason == "max_tokens":
        raise GenError("輸出超過長度上限，請減少題數再試。")
    text = next((b.text for b in msg.content if b.type == "text"), "")
    try:
        data = json.loads(text)
    except json.JSONDecodeError:
        raise GenError("模型回傳的格式無法解析，請再試一次。")
    return data.get("questions", []), msg.usage


def validate(cid, raw, stamp, start_index):
    lo, hi = page_range(cid)
    out = []
    for q in raw:
        opts = q.get("options") or []
        if len(opts) != 5 or not q.get("q"):
            continue
        if not any(o.get("c") for o in opts):
            continue
        if any(not o.get("t") or not o.get("e") for o in opts):
            continue
        for o in opts:
            p = int(o.get("p") or lo)
            o["p"] = min(max(p, lo), hi)
            o["c"] = bool(o.get("c"))
        idx = start_index + len(out) + 1
        item = {
            "id": f"AI-{cid[2:]}-{idx:02d}",
            "uid": f"ai:{cid}:{stamp}:{idx}",
            "chapterId": cid,
            "section": q.get("section") or CHAPTERS[cid][0],
            "q": q["q"],
            "options": [{"t": o["t"], "c": o["c"], "p": o["p"], "e": o["e"]} for o in opts],
            "ai": True,
        }
        if q.get("code"):
            item["code"] = q["code"]
        out.append(item)
    return out


def generate(chapters, total, model, avoid_map):
    if anthropic is None:
        raise GenError("尚未安裝 anthropic 套件，請用「啟動出題網站.bat」啟動。")
    if model not in MODELS:
        raise GenError("不支援的模型")
    client = anthropic.Anthropic(max_retries=3)

    # 題數隨機分配給各章（每章至少 1 題）
    alloc = {c: 0 for c in chapters}
    for c in random.sample(chapters, len(chapters)) * (total // len(chapters) + 1):
        if sum(alloc.values()) >= total:
            break
        alloc[c] += 1

    jobs = []  # (cid, n, part, parts)
    for cid, n in alloc.items():
        if n <= 0:
            continue
        parts = (n + BATCH - 1) // BATCH
        sizes = [n // parts + (1 if i < n % parts else 0) for i in range(parts)]
        for i, s in enumerate(sizes):
            jobs.append((cid, s, i, parts))

    started = {cid: threading.Event() for cid in alloc}
    stamp = int(time.time() * 1000)

    def run(job, first):
        cid, n, part, parts = job
        if not first:
            started[cid].wait(timeout=90)
        try:
            text = build_request(cid, n, part, parts, avoid_map.get(cid, []))
            raw, usage = call_claude(client, model, cid, text, started[cid] if first else None)
            return cid, part, raw, usage
        finally:
            if first:
                started[cid].set()  # 第一批失敗也要放行其他批次

    firsts = {}
    for j in jobs:
        firsts.setdefault(j[0], j)
    results, errors = [], []
    with ThreadPoolExecutor(max_workers=8) as pool:
        futs = [pool.submit(run, j, firsts[j[0]] is j) for j in jobs]
        for f in futs:
            try:
                results.append(f.result())
            except GenError as e:
                errors.append(str(e))
            except anthropic.AuthenticationError:
                raise GenError("API 金鑰無效或未設定。請確認 ANTHROPIC_API_KEY 或重新執行 ant auth login。")
            except anthropic.PermissionDeniedError:
                raise GenError("這組 API 憑證沒有權限使用此模型。")
            except anthropic.RateLimitError:
                errors.append("API 使用量達到速率上限，請稍後再試。")
            except anthropic.BadRequestError as e:
                msg = str(e.message)
                if "credit balance" in msg.lower():
                    raise GenError("API 帳戶餘額不足，請到 Claude Console 的 Billing 儲值。")
                errors.append("API 請求錯誤：" + msg)
            except anthropic.APIStatusError as e:
                errors.append(f"API 錯誤 ({e.status_code})，請稍後再試。")
            except anthropic.APIConnectionError:
                errors.append("無法連線到 Claude API，請檢查網路。")
            except TypeError as e:
                if "authentication" in str(e).lower():
                    raise GenError("找不到 Claude API 憑證。請設定 ANTHROPIC_API_KEY 或執行 ant auth login 後，重新啟動出題網站。")
                raise

    questions, cost = [], 0.0
    _, pin, pout, pcache = MODELS[model]
    tokens = {"input": 0, "cache_write": 0, "cache_read": 0, "output": 0}
    for cid, part, raw, usage in sorted(results, key=lambda r: (list(alloc).index(r[0]), r[1])):
        questions += validate(cid, raw, stamp, len([q for q in questions if q["chapterId"] == cid]))
        tokens["input"] += usage.input_tokens or 0
        tokens["cache_write"] += usage.cache_creation_input_tokens or 0
        tokens["cache_read"] += usage.cache_read_input_tokens or 0
        tokens["output"] += usage.output_tokens or 0
    cost = (tokens["input"] * pin + tokens["cache_write"] * pin * 1.25
            + tokens["cache_read"] * pcache + tokens["output"] * pout) / 1e6
    if not questions:
        raise GenError(errors[0] if errors else "沒有產生任何題目，請再試一次。")
    random.shuffle(questions)
    return {"questions": questions, "tokens": tokens, "cost_usd": round(cost, 3),
            "model": MODELS[model][0], "warnings": errors}


def credentials_hint():
    if os.environ.get("ANTHROPIC_API_KEY") or os.environ.get("ANTHROPIC_AUTH_TOKEN"):
        return True
    appdata = os.environ.get("APPDATA")
    candidates = [Path.home() / ".config" / "anthropic" / "credentials" / "default.json"]
    if appdata:
        candidates.append(Path(appdata) / "Anthropic" / "credentials" / "default.json")
    return any(p.exists() for p in candidates)  # 只檢查檔案是否存在，不讀取內容


# ---------------------------------------------------------------- http
class Handler(SimpleHTTPRequestHandler):
    def __init__(self, *a, **kw):
        super().__init__(*a, directory=str(ROOT), **kw)

    def log_message(self, fmt, *args):
        if "/api/" in (self.path or ""):
            sys.stderr.write("[%s] %s\n" % (time.strftime("%H:%M:%S"), fmt % args))

    def _json(self, code, obj):
        body = json.dumps(obj, ensure_ascii=False).encode("utf-8")
        self.send_response(code)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)

    def do_GET(self):
        if self.path.startswith("/api/status"):
            return self._json(200, {
                "server": True,
                "sdk": anthropic is not None,
                "credentials": credentials_hint(),
                "defaultModel": DEFAULT_MODEL,
                "models": [{"id": k, "name": v[0]} for k, v in MODELS.items()],
            })
        if self.path.startswith("/textbook/"):
            return self._json(404, {"error": "not served"})
        return super().do_GET()

    def do_POST(self):
        if not self.path.startswith("/api/generate"):
            return self._json(404, {"error": "not found"})
        try:
            n = int(self.headers.get("Content-Length") or 0)
            req = json.loads(self.rfile.read(n) or b"{}")
            chapters = [c for c in req.get("chapters", []) if c in CHAPTERS]
            total = max(1, min(int(req.get("count", 40)), 80))
            model = req.get("model") or DEFAULT_MODEL
            avoid = req.get("avoid") or {}
            if not chapters:
                return self._json(400, {"error": "請至少選一個章節"})
            print(f"[{time.strftime('%H:%M:%S')}] 出題：{','.join(chapters)} × {total} 題，模型 {model}", flush=True)
            t0 = time.time()
            res = generate(chapters, total, model, avoid)
            print(f"  完成 {len(res['questions'])} 題，{time.time() - t0:.0f} 秒，約 US${res['cost_usd']}", flush=True)
            return self._json(200, res)
        except GenError as e:
            return self._json(502, {"error": str(e)})
        except Exception as e:  # noqa: BLE001
            traceback.print_exc()
            return self._json(500, {"error": f"伺服器錯誤：{e}"})


def main():
    for f in (sys.stdout, sys.stderr):
        try:
            f.reconfigure(encoding="utf-8", errors="replace")
        except Exception:  # noqa: BLE001
            pass
    srv = ThreadingHTTPServer((HOST, PORT), Handler)
    url = f"http://{HOST}:{PORT}/index.html"
    print(f"計概出題網站已啟動：{url}")
    print("（關閉這個視窗就會停止伺服器）")
    if not credentials_hint():
        print("\n⚠ 還沒有 Claude API 憑證：AI 出題無法使用，但題庫模式可以正常作答。")
        print("  設定方式見 README.md 的「AI 即時出題」段落。\n")
    if "--no-browser" not in sys.argv:
        import webbrowser
        threading.Timer(1.0, lambda: webbrowser.open(url)).start()
    try:
        srv.serve_forever()
    except KeyboardInterrupt:
        pass


if __name__ == "__main__":
    main()
