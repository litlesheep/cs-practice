(function () {
  "use strict";

  const LETTERS = ["A", "B", "C", "D", "E", "F", "G"];
  const KEY_SESSION = "csquiz.session";
  const KEY_WRONG = "csquiz.wrong";
  const KEY_HISTORY = "csquiz.history";
  const KEY_SETTINGS = "csquiz.settings";
  const KEY_AIWRONG = "csquiz.aiwrong"; // AI 題目的錯題要連題目一起存
  const KEY_AISEEN = "csquiz.aiseen";   // 最近 AI 出過的題幹，避免重複

  const $app = document.getElementById("app");
  const $topRight = document.getElementById("topbarRight");
  let session = null;

  // ---------- storage helpers ----------
  const load = (k, d) => { try { const v = JSON.parse(localStorage.getItem(k)); return v == null ? d : v; } catch (e) { return d; } };
  const save = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* ignore */ } };
  const saveSession = () => save(KEY_SESSION, session);

  function escapeHtml(s) {
    return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }
  // **粗體** 標記 → <b>
  function fmt(s) {
    return escapeHtml(s).replace(/\*\*(.+?)\*\*/g, "<b>$1</b>");
  }
  function codeBlock(q) {
    return q.code ? `<pre class="code">${escapeHtml(q.code)}</pre>` : "";
  }
  function shuffle(a) {
    const arr = a.slice();
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }
  function pageLabel(ch, p) {
    // Extra (non-textbook) chapters give a reference string instead of a page number.
    if (typeof p === "string") return escapeHtml(p);
    const pdf = p - (ch.pdfOffset || 0);
    const book = (window.BOOKS || []).find(b => b.id === ch.book);
    return `${book ? book.label : "課本"} p.${p}` + (ch.pdfOffset ? `（PDF 第 ${pdf} 頁）` : "");
  }
  function questionPages(q) {
    const ps = [...new Set(q.options.map(o => o.p).filter(Boolean))];
    return ps.every(p => typeof p === "number") ? ps.sort((a, b) => a - b) : ps;
  }

  // ---------- grading ----------
  function isCorrect(item) {
    const q = QuizBank.question(item.uid);
    return q.options.every((o, i) => !!item.sel[i] === !!o.c);
  }
  function optionHits(item) {
    const q = QuizBank.question(item.uid);
    return q.options.filter((o, i) => !!item.sel[i] === !!o.c).length;
  }
  function hasAnswer(item) { return item.sel.some(Boolean); }
  // 清大計分：全對 1；錯一個選項 3/5；錯兩個 1/5；錯更多或未作答 0（再乘每題 3 分）
  const PTS = 3;
  function scoreRatio(item) {
    if (!hasAnswer(item)) return 0;
    const n = QuizBank.question(item.uid).options.length;
    const miss = n - optionHits(item);
    return miss === 0 ? 1 : miss === 1 ? 0.6 : miss === 2 ? 0.2 : 0;
  }
  const fmtPts = x => (Math.round(x * 10) / 10).toString();
  function revealed(item) { return session.submitted || item.checked; }

  function recordWrong(item) {
    const wrong = load(KEY_WRONG, {});
    const q = QuizBank.question(item.uid);
    const aiw = q.ai ? load(KEY_AIWRONG, {}) : null;
    if (isCorrect(item)) { delete wrong[item.uid]; if (aiw) delete aiw[item.uid]; }
    else { wrong[item.uid] = (wrong[item.uid] || 0) + 1; if (aiw) aiw[item.uid] = q; }
    save(KEY_WRONG, wrong);
    if (aiw) {
      const keys = Object.keys(aiw);
      keys.slice(0, Math.max(0, keys.length - 300)).forEach(k => delete aiw[k]); // 最多保留 300 題
      save(KEY_AIWRONG, aiw);
    }
  }

  // ---------- HOME ----------
  let aiStatus = null; // 由 /api/status 取得
  function checkAiStatus() {
    if (location.protocol === "file:") { aiStatus = { server: false }; return Promise.resolve(aiStatus); }
    return fetch("/api/status").then(r => r.json()).then(j => (aiStatus = j))
      .catch(() => (aiStatus = { server: false }));
  }
  function aiStatusHtml() {
    if (!aiStatus) return `<span class="muted">檢查 AI 出題伺服器中…</span>`;
    if (!aiStatus.server) return `<span class="st bad">● 未連到出題伺服器</span>
      <span class="muted">請用資料夾裡的「啟動出題網站.bat」打開網站（直接點 index.html 只能用題庫模式）。</span>`;
    if (!aiStatus.sdk) return `<span class="st bad">● 伺服器缺少 anthropic 套件</span><span class="muted">請重新執行「啟動出題網站.bat」。</span>`;
    if (!aiStatus.credentials) return `<span class="st warn">● 找不到 Claude API 憑證</span>
      <span class="muted">請先依 README.md「AI 即時出題」設定 API 金鑰或 ant auth login，再重新啟動。</span>`;
    return `<span class="st ok">● AI 出題可用</span>`;
  }

  function renderHome() {
    session = load(KEY_SESSION, null);
    if (session && session.dynamic) QuizBank.addDynamic(Object.values(session.dynamic));
    // 題庫若有變動，丟掉失效的進度
    if (session && !session.items.every(it => QuizBank.question(it.uid))) { session = null; save(KEY_SESSION, null); }
    $topRight.innerHTML = "";
    const settings = Object.assign({ mode: "practice", source: "bank", shuffleQ: false, shuffleO: true, count: 0, aiCount: 40, model: "", chapters: [] },
      load(KEY_SETTINGS, {}));
    const wrong = load(KEY_WRONG, {});
    const history = load(KEY_HISTORY, []);
    const aiAvailable = !!(aiStatus && aiStatus.server && aiStatus.credentials);
    const ai = aiAvailable && settings.source === "ai";

    const chapterRow = meta => {
      const bank = QuizBank.chapter(meta.id);
      const wc = Object.keys(wrong).filter(u => { const q = QuizBank.question(u); return q && q.chapterId === meta.id; }).length;
      const checked = settings.chapters.length === 0 ? !!bank : settings.chapters.includes(meta.id);
      const disabled = !ai && !bank;
      const last = history.filter(h => h.chapters.length === 1 && h.chapters[0] === meta.id).slice(-1)[0];
      return `
        <label class="chapter-row ${disabled ? "disabled" : ""}">
          <input type="checkbox" class="ch-check" value="${meta.id}" ${checked ? "checked" : ""} ${disabled ? "disabled" : ""}>
          <div class="ch-info">
            <div class="ch-title">${escapeHtml(meta.title)}</div>
            <div class="ch-meta">${bank ? `題庫 ${bank.questions.length} 題` : `<span class="ai-only">僅 AI 出題</span>`}
              ・ 錯題 ${wc} 題${last ? ` ・ 上次 ${last.score}/${last.total}` : ""}</div>
          </div>
        </label>`;
    };
    const chapterRows = BOOKS.map(book => {
      const metas = CHAPTER_META.filter(m => m.book === book.id);
      if (!metas.length) return "";
      return `
        <div class="book-head"><span>📘 ${escapeHtml(book.name)}</span>
          <span class="row-btns small"><button class="btn ghost sm book-all" data-book="${book.id}">只選這本</button></span></div>
        <div class="chapter-list">${metas.map(chapterRow).join("")}</div>`;
    }).join("");

    const resume = session && !session.submitted ? `
      <div class="card resume">
        <div><b>有未完成的作答</b>：${escapeHtml(session.title)}（已作答 ${session.items.filter(hasAnswer).length}/${session.items.length}）</div>
        <div class="row-btns">
          <button class="btn primary" id="btnResume">繼續作答</button>
          <button class="btn ghost" id="btnDiscard">放棄</button>
        </div>
      </div>` : "";

    const histRows = history.slice(-8).reverse().map(h => `
      <tr><td>${escapeHtml(h.date)}</td><td>${escapeHtml(h.title)}</td><td>${h.mode === "exam" ? "測驗" : "練習"}</td>
      <td><b>${h.score}</b> / ${h.total}</td><td>${h.pct}%</td></tr>`).join("");

    const models = (aiStatus && aiStatus.models) || [{ id: "claude-opus-5-5", name: "Claude Opus 5.5" }, { id: "claude-sonnet-5-5", name: "Claude Sonnet 5.5" }];
    const curModel = settings.model || (aiStatus && aiStatus.defaultModel) || models[0].id;
    const modelOpts = models.map(m => `<option value="${m.id}" ${m.id === curModel ? "selected" : ""}>${escapeHtml(m.name)}${
      m.id.includes("opus") ? "（品質最好，40 題約 US$1）" : m.id.includes("sonnet") ? "（較便宜，40 題約 US$0.5）" : ""}</option>`).join("");

    $app.innerHTML = `
      ${resume}
      ${aiAvailable ? `<div class="card">
        <h2>出題來源</h2>
        <div class="source-tabs">
          <label class="source ${!ai ? "on" : ""}"><input type="radio" name="source" value="bank" ${!ai ? "checked" : ""}>
            <b>固定題庫</b><small>第 0～5 章，已寫好的題目，免費、可離線</small></label>
          <label class="source ${ai ? "on" : ""}"><input type="radio" name="source" value="ai" ${ai ? "checked" : ""}>
            <b>AI 即時出題</b><small>第 0～10 章，每次依課本內容重新出題（使用 Claude API，會產生費用）</small></label>
        </div>
        ${ai ? `<div class="ai-status" id="aiStatus">${aiStatusHtml()}</div>` : ""}
      </div>` : ""}

      <div class="card">
        <h2>選擇章節</h2>
        ${chapterRows}
        <div class="row-btns small">
          <button class="btn ghost sm" id="btnAll">全選</button>
          <button class="btn ghost sm" id="btnNone">全不選</button>
        </div>
      </div>

      <div class="card">
        <h2>作答設定</h2>
        <div class="settings">
          <div class="set-group">
            <div class="set-label">模式</div>
            <label class="radio"><input type="radio" name="mode" value="practice" ${settings.mode !== "exam" ? "checked" : ""}>
              練習模式 <small>每題可按「看答案」立即顯示詳解</small></label>
            <label class="radio"><input type="radio" name="mode" value="exam" ${settings.mode === "exam" ? "checked" : ""}>
              測驗模式 <small>全部寫完交卷後才顯示分數與詳解</small></label>
          </div>
          <div class="set-group">
            <div class="set-label">選項</div>
            ${ai ? `
            <label class="radio">題數 <input type="number" id="optAiCount" min="1" max="80" value="${settings.aiCount || 40}"> <small>選多章時隨機分配到各章</small></label>
            <label class="radio">模型 <select id="optModel">${modelOpts}</select></label>` : `
            <label class="radio"><input type="checkbox" id="optShuffleQ" ${settings.shuffleQ ? "checked" : ""}> 題目順序隨機</label>
            <label class="radio">題數 <input type="number" id="optCount" min="0" value="${settings.count || ""}" placeholder="全部"> <small>留空＝全部</small></label>`}
            <label class="radio"><input type="checkbox" id="optShuffleO" ${settings.shuffleO ? "checked" : ""}> 選項順序隨機</label>
          </div>
        </div>
        <p class="hint">題型仿清大計概多選題：每題五個選項（A–E），至少一個正確。計分：每題 3 分，全對 3 分；錯一個選項得 3/5；錯兩個得 1/5；錯更多或未作答 0 分。
          ${ai ? "<br>AI 出的題目是即時產生的，答案沒有經過人工檢查；覺得有疑問時請對照詳解標註的課本頁碼。" : ""}</p>
        <div class="row-btns">
          <button class="btn primary big" id="btnStart">${ai ? "AI 出題並開始" : "開始作答"}</button>
          <button class="btn warn big" id="btnWrong">錯題複習（${Object.keys(wrong).filter(u => QuizBank.question(u)).length}）</button>
        </div>
      </div>

      ${history.length ? `
      <div class="card">
        <h2>最近成績</h2>
        <table class="hist"><thead><tr><th>時間</th><th>範圍</th><th>模式</th><th>完全答對</th><th>清大計分率</th></tr></thead>
        <tbody>${histRows}</tbody></table>
        <div class="row-btns small"><button class="btn ghost sm" id="btnClearHist">清除成績與錯題紀錄</button></div>
      </div>` : ""}
    `;

    const val = id => document.getElementById(id);
    const readSettings = () => {
      const s = Object.assign({}, settings, {
        source: (document.querySelector("input[name=source]:checked") || { value: "bank" }).value,
        mode: document.querySelector("input[name=mode]:checked").value,
        shuffleO: val("optShuffleO").checked,
        chapters: [...document.querySelectorAll(".ch-check:checked")].map(x => x.value)
      });
      if (val("optShuffleQ")) s.shuffleQ = val("optShuffleQ").checked;
      if (val("optCount")) s.count = parseInt(val("optCount").value, 10) || 0;
      if (val("optAiCount")) s.aiCount = Math.min(80, Math.max(1, parseInt(val("optAiCount").value, 10) || 40));
      if (val("optModel")) s.model = val("optModel").value;
      save(KEY_SETTINGS, s);
      return s;
    };

    if (!aiAvailable) settings.source = "bank";
    document.querySelectorAll("input[name=source]").forEach(r => r.onchange = () => {
      const s = readSettings();
      if (s.source === "bank") s.chapters = s.chapters.filter(id => QuizBank.chapter(id));
      save(KEY_SETTINGS, s);
      renderHome();
    });
    if (ai && !aiStatus) checkAiStatus().then(() => { const el = val("aiStatus"); if (el) renderHome(); });

    val("btnAll").onclick = () => document.querySelectorAll(".ch-check:not(:disabled)").forEach(c => c.checked = true);
    val("btnNone").onclick = () => document.querySelectorAll(".ch-check").forEach(c => c.checked = false);
    document.querySelectorAll(".book-all").forEach(b => b.onclick = () => {
      const ids = CHAPTER_META.filter(m => m.book === b.dataset.book).map(m => m.id);
      document.querySelectorAll(".ch-check").forEach(c => c.checked = !c.disabled && ids.includes(c.value));
    });

    val("btnStart").onclick = () => {
      const s = readSettings();
      if (!s.chapters.length) return alert("請至少選擇一個章節");
      const title = s.chapters.map(id => QuizBank.meta(id).title.split("—")[0].trim()).join("、");
      if (s.source === "ai") return generateAndStart(s, title);
      const uids = [];
      s.chapters.forEach(id => QuizBank.chapter(id).questions.forEach(q => uids.push(q.uid)));
      startSession(uids, s, title);
    };
    val("btnWrong").onclick = () => {
      const s = readSettings();
      const w = load(KEY_WRONG, {});
      let uids = Object.keys(w).filter(u => QuizBank.question(u));
      if (s.chapters.length) uids = uids.filter(u => s.chapters.includes(QuizBank.question(u).chapterId));
      if (!uids.length) return alert("目前所選章節沒有錯題紀錄 👍");
      startSession(uids, Object.assign({}, s, { count: 0 }), "錯題複習");
    };
    if (resume) {
      val("btnResume").onclick = () => renderQuiz();
      val("btnDiscard").onclick = () => { if (confirm("確定放棄這次作答？")) { save(KEY_SESSION, null); renderHome(); } };
    }
    const clr = val("btnClearHist");
    if (clr) clr.onclick = () => {
      if (confirm("確定清除所有成績與錯題紀錄？")) { save(KEY_HISTORY, []); save(KEY_WRONG, {}); save(KEY_AIWRONG, {}); renderHome(); }
    };
  }

  // ---------- AI 出題 ----------
  function generateAndStart(s, title) {
    const go = () => {
      if (!aiStatus || !aiStatus.server) return alert("沒有連到出題伺服器。\n請關掉這個網頁，改用資料夾裡的「啟動出題網站.bat」打開。");
      if (!aiStatus.credentials && !confirm("伺服器找不到 Claude API 憑證，出題大概會失敗。還是要試試看嗎？")) return;
      const seen = load(KEY_AISEEN, {});
      const avoid = {};
      s.chapters.forEach(c => { if (seen[c]) avoid[c] = seen[c].slice(-60); });

      const t0 = Date.now();
      $app.innerHTML = `<div class="card loading">
        <div class="spinner"></div>
        <h2>AI 正在依課本出題…</h2>
        <p class="muted">${escapeHtml(title)} ・ ${s.aiCount} 題 ・ 通常需要 1～3 分鐘，請不要關閉網頁。</p>
        <p class="muted" id="elapsed">已經過 0 秒</p></div>`;
      const timer = setInterval(() => { const el = document.getElementById("elapsed"); if (el) el.textContent = `已經過 ${Math.round((Date.now() - t0) / 1000)} 秒`; }, 1000);

      fetch("/api/generate", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ chapters: s.chapters, count: s.aiCount, model: s.model, avoid })
      }).then(r => r.json().then(j => ({ ok: r.ok, j })))
        .then(({ ok, j }) => {
          clearInterval(timer);
          if (!ok || !j.questions) throw new Error(j.error || "出題失敗");
          QuizBank.addDynamic(j.questions);
          // 記住題幹，下次避免重複
          j.questions.forEach(q => { (seen[q.chapterId] = seen[q.chapterId] || []).push(q.q); seen[q.chapterId] = seen[q.chapterId].slice(-120); });
          save(KEY_AISEEN, seen);
          const dyn = {}; j.questions.forEach(q => dyn[q.uid] = q);
          startSession(j.questions.map(q => q.uid), Object.assign({}, s, { shuffleQ: false, count: 0 }),
            `AI 出題：${title}`, { dynamic: dyn, aiInfo: { model: j.model, cost: j.cost_usd, n: j.questions.length, warnings: j.warnings || [] } });
        })
        .catch(err => {
          clearInterval(timer);
          alert("AI 出題失敗：" + err.message);
          renderHome();
        });
    };
    if (aiStatus) go(); else checkAiStatus().then(go);
  }

  function startSession(uids, s, title, extra) {
    let list = s.shuffleQ ? shuffle(uids) : uids.slice();
    if (!(extra && extra.dynamic)) {
      // 錯題複習可能含 AI 題目：一起帶進這次作答，重新整理也不會不見
      const dyn = {};
      list.forEach(u => { const q = QuizBank.question(u); if (q && q.ai) dyn[u] = q; });
      if (Object.keys(dyn).length) extra = Object.assign({}, extra, { dynamic: dyn });
    }
    if (s.count > 0 && s.count < list.length) list = (s.shuffleQ ? list : shuffle(list)).slice(0, s.count);
    session = {
      title, mode: s.mode, cur: 0, submitted: false,
      dynamic: (extra && extra.dynamic) || null, aiInfo: (extra && extra.aiInfo) || null,
      items: list.map(uid => {
        const n = QuizBank.question(uid).options.length;
        const idx = [...Array(n).keys()];
        return { uid, order: s.shuffleO ? shuffle(idx) : idx, sel: Array(n).fill(false), checked: false };
      })
    };
    saveSession();
    renderQuiz();
  }

  // ---------- QUIZ ----------
  function renderQuiz() {
    const it = session.items[session.cur];
    const q = QuizBank.question(it.uid);
    const ch = QuizBank.meta(q.chapterId);
    const total = session.items.length;
    const show = revealed(it);
    const answered = session.items.filter(hasAnswer).length;

    $topRight.innerHTML = `<span class="pill">${session.mode === "exam" ? "測驗模式" : "練習模式"}</span>
      <span class="pill">已作答 ${answered}/${total}</span>`;

    const nav = session.items.map((x, i) => {
      let cls = "nav-cell";
      if (i === session.cur) cls += " current";
      if (revealed(x)) cls += isCorrect(x) ? " right" : " wrong";
      else if (hasAnswer(x)) cls += " answered";
      return `<button class="${cls}" data-i="${i}">${i + 1}</button>`;
    }).join("");

    const opts = it.order.map((oi, k) => {
      const o = q.options[oi];
      const sel = it.sel[oi];
      let cls = "option" + (sel ? " selected" : "");
      if (show) {
        if (o.c && sel) cls += " hit";
        else if (o.c && !sel) cls += " miss";
        else if (!o.c && sel) cls += " bad";
        else cls += " neutral";
      }
      const tag = show ? (o.c ? `<span class="tag ok">✓ 應選</span>` : `<span class="tag no">✗ 不應選</span>`) : "";
      const exp = show ? `<div class="exp">${fmt(o.e)} <span class="page">📖 ${pageLabel(ch, o.p)}</span>
        ${o.c && !sel ? `<span class="tag miss">你漏選了</span>` : ""}${!o.c && sel ? `<span class="tag no">你多選了</span>` : ""}</div>` : "";
      return `<div class="${cls}" data-oi="${oi}" role="checkbox" aria-checked="${sel}" tabindex="0">
          <div class="opt-head"><span class="letter">${LETTERS[k]}</span><span class="box">${sel ? "☑" : "☐"}</span>
          <span class="opt-text">${fmt(o.t)}</span>${tag}</div>${exp}</div>`;
    }).join("");

    let verdict = "";
    if (show) {
      const right = isCorrect(it);
      const ansLetters = it.order.map((oi, k) => q.options[oi].c ? LETTERS[k] : null).filter(Boolean).join(" ");
      const myLetters = it.order.map((oi, k) => it.sel[oi] ? LETTERS[k] : null).filter(Boolean).join(" ") || "（未作答）";
      const pages = questionPages(q).map(p => pageLabel(ch, p)).join("、");
      verdict = `<div class="verdict ${right ? "right" : "wrong"}">
        <div class="v-title">${right ? "✔ 答對了！" : "✘ 答錯了"}</div>
        <div>正確答案：<b>${ansLetters}</b> ／ 你的答案：<b>${myLetters}</b></div>
        <div>本題得分：<b>${fmtPts(scoreRatio(it) * PTS)}</b> / ${PTS} 分（錯 ${it.sel.length - optionHits(it)} 個選項）</div>
        <div class="v-src">出處：${escapeHtml(q.section)} ・ ${pages}</div></div>`;
    }

    const isLast = session.cur === total - 1;
    const practiceBtn = session.mode === "practice" && !it.checked && !session.submitted
      ? `<button class="btn primary" id="btnCheck">看答案 / 詳解 <kbd>Enter</kbd></button>` : "";
    const nextBtn = !isLast ? `<button class="btn" id="btnNext">下一題 →</button>` : "";
    const submitBtn = session.submitted
      ? `<button class="btn primary" id="btnResult">回成績單</button>`
      : `<button class="btn ${isLast ? "primary" : "ghost"}" id="btnSubmit">交卷</button>`;

    $app.innerHTML = `
      <div class="quiz-layout">
        <aside class="card nav">
          <div class="nav-title">${escapeHtml(session.title)}</div>
          <div class="nav-grid">${nav}</div>
          <div class="legend"><span class="nav-cell answered">已答</span><span class="nav-cell right">對</span><span class="nav-cell wrong">錯</span></div>
          <button class="btn ghost sm full" id="btnHome">← 回首頁（進度會保留）</button>
        </aside>
        <section class="card question">
          <div class="q-meta">第 ${session.cur + 1} / ${total} 題 ・ ${escapeHtml(ch.title.split("—")[0].trim())} ・ ${escapeHtml(q.section)}${q.ai ? ` <span class="ai-tag">AI 出題</span>` : ""}</div>
          <div class="q-text">${fmt(q.q)}</div>
          ${codeBlock(q)}
          <div class="q-hint">${show ? "" : "可複選（1～5 個正確）。點選項或按鍵盤 A–E / 1–5 切換。"}</div>
          <div class="options ${show ? "locked" : ""}">${opts}</div>
          ${verdict}
          <div class="q-actions">
            <button class="btn" id="btnPrev" ${session.cur === 0 ? "disabled" : ""}>← 上一題</button>
            ${practiceBtn}
            ${nextBtn}
            ${submitBtn}
          </div>
        </section>
      </div>`;

    // events
    $app.querySelectorAll(".nav-cell[data-i]").forEach(b => b.onclick = () => go(+b.dataset.i));
    if (!show) $app.querySelectorAll(".option").forEach(el => el.onclick = () => toggle(+el.dataset.oi));
    document.getElementById("btnHome").onclick = () => { saveSession(); renderHome(); };
    document.getElementById("btnPrev").onclick = () => go(session.cur - 1);
    const n = document.getElementById("btnNext"); if (n) n.onclick = () => go(session.cur + 1);
    const c = document.getElementById("btnCheck"); if (c) c.onclick = check;
    const s = document.getElementById("btnSubmit"); if (s) s.onclick = submit;
    const r = document.getElementById("btnResult"); if (r) r.onclick = () => renderResult("all");
  }

  function go(i) {
    if (i < 0 || i >= session.items.length) return;
    session.cur = i; saveSession(); renderQuiz(); window.scrollTo(0, 0);
  }
  function toggle(oi) {
    const it = session.items[session.cur];
    if (revealed(it)) return;
    it.sel[oi] = !it.sel[oi]; saveSession(); renderQuiz();
  }
  function check() {
    const it = session.items[session.cur];
    if (revealed(it)) return;
    if (!hasAnswer(it) && !confirm("這題還沒選任何選項，確定要直接看答案嗎？")) return;
    it.checked = true; recordWrong(it); saveSession(); renderQuiz();
  }
  function submit() {
    const un = session.items.filter(x => !hasAnswer(x)).length;
    if (!confirm(un ? `還有 ${un} 題沒作答，確定要交卷嗎？` : "確定要交卷嗎？")) return;
    session.submitted = true;
    session.items.forEach(it => { if (!it.checked) recordWrong(it); });
    const score = session.items.filter(isCorrect).length, total = session.items.length;
    const hist = load(KEY_HISTORY, []);
    const chs = [...new Set(session.items.map(it => QuizBank.question(it.uid).chapterId))];
    const d = new Date();
    hist.push({
      date: `${d.getMonth() + 1}/${d.getDate()} ${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}`,
      title: session.title, mode: session.mode, chapters: session.title === "錯題複習" ? [] : chs,
      score, total, pct: Math.round(session.items.reduce((a, it) => a + scoreRatio(it), 0) / total * 100)
    });
    save(KEY_HISTORY, hist.slice(-50));
    saveSession();
    renderResult("all");
  }

  // ---------- RESULT ----------
  function renderResult(filter) {
    const total = session.items.length;
    const score = session.items.filter(isCorrect).length;
    const pts = session.items.reduce((a, it) => a + scoreRatio(it) * PTS, 0);
    const pct = Math.round(score / total * 100);
    $topRight.innerHTML = `<span class="pill">成績單</span>`;

    const list = session.items.map((it, i) => ({ it, i })).filter(x => filter === "all" || !isCorrect(x.it));
    const rows = list.map(({ it, i }) => {
      const q = QuizBank.question(it.uid);
      const ch = QuizBank.meta(q.chapterId);
      const right = isCorrect(it);
      const ans = it.order.map((oi, k) => q.options[oi].c ? LETTERS[k] : null).filter(Boolean).join(" ");
      const mine = it.order.map((oi, k) => it.sel[oi] ? LETTERS[k] : null).filter(Boolean).join(" ") || "（未作答）";
      const opts = it.order.map((oi, k) => {
        const o = q.options[oi], sel = it.sel[oi];
        const cls = o.c && sel ? "hit" : o.c ? "miss" : sel ? "bad" : "neutral";
        return `<div class="option ${cls}"><div class="opt-head"><span class="letter">${LETTERS[k]}</span><span class="box">${sel ? "☑" : "☐"}</span>
          <span class="opt-text">${fmt(o.t)}</span>${o.c ? `<span class="tag ok">✓ 應選</span>` : `<span class="tag no">✗ 不應選</span>`}</div>
          <div class="exp">${fmt(o.e)} <span class="page">📖 ${pageLabel(ch, o.p)}</span></div></div>`;
      }).join("");
      const pages = questionPages(q).map(p => pageLabel(ch, p)).join("、");
      return `<details class="res-item ${right ? "right" : "wrong"}" ${right ? "" : "open"}>
        <summary><span class="res-no">${i + 1}</span><span class="res-mark">${right ? "✔" : "✘"}</span>
          <span class="res-q">${fmt(q.q)}</span>
          <span class="res-ans">答案 <b>${ans}</b>／你 <b>${mine}</b></span></summary>
        <div class="res-body">
          <div class="v-src">出處：${escapeHtml(q.section)} ・ ${pages}</div>
          ${codeBlock(q)}<div class="options locked">${opts}</div>
        </div></details>`;
    }).join("");

    const wrongCount = total - score;
    $app.innerHTML = `
      <div class="card score-card">
        <div class="score-big ${pct >= 60 ? "pass" : "fail"}">${score}<span>/ ${total}</span></div>
        <div class="score-info">
          <div>完全答對 <b>${score}</b> 題（${pct}%）</div>
          <div>清大計分：<b>${fmtPts(pts)}</b> / ${total * PTS} 分（${Math.round(pts / (total * PTS) * 100)}%）</div>
          <div class="muted small">每題 3 分；全對得 3 分，錯一個選項得 3/5，錯兩個得 1/5，錯更多或未作答 0 分</div>
          <div class="muted">${escapeHtml(session.title)} ・ ${session.mode === "exam" ? "測驗模式" : "練習模式"}</div>
          ${session.aiInfo ? `<div class="muted small">本次由 ${escapeHtml(session.aiInfo.model)} 出 ${session.aiInfo.n} 題，API 費用約 US$${session.aiInfo.cost}</div>` : ""}
        </div>
        <div class="row-btns">
          ${wrongCount ? `<button class="btn warn" id="btnRetryWrong">只重做錯的 ${wrongCount} 題</button>` : ""}
          <button class="btn" id="btnRetryAll">全部重做</button>
          <button class="btn ghost" id="btnReview">逐題檢視</button>
          <button class="btn ghost" id="btnBack">回首頁</button>
        </div>
      </div>
      <div class="card">
        <div class="res-filter">
          <h2>詳解</h2>
          <div>
            <button class="btn sm ${filter === "all" ? "primary" : "ghost"}" id="fAll">全部 (${total})</button>
            <button class="btn sm ${filter === "wrong" ? "primary" : "ghost"}" id="fWrong">只看錯題 (${wrongCount})</button>
            <button class="btn sm ghost" id="fExpand">全部展開</button>
          </div>
        </div>
        <p class="hint">綠色＝選對的應選選項，橘色＝漏選，紅色＝多選（不應選卻選了）。每個選項後面標註課本頁碼。</p>
        ${rows || `<p class="muted">沒有錯題，太強了！🎉</p>`}
      </div>`;

    const settings = load(KEY_SETTINGS, { mode: session.mode, shuffleO: true });
    const again = (uids, title) => startSession(uids, { mode: session.mode, shuffleQ: false, shuffleO: settings.shuffleO !== false, count: 0 }, title);
    const r1 = document.getElementById("btnRetryWrong");
    if (r1) r1.onclick = () => again(session.items.filter(x => !isCorrect(x)).map(x => x.uid), session.title + "（錯題重做）");
    document.getElementById("btnRetryAll").onclick = () => again(session.items.map(x => x.uid), session.title);
    document.getElementById("btnReview").onclick = () => { session.cur = 0; renderQuiz(); };
    document.getElementById("btnBack").onclick = () => renderHome();
    document.getElementById("fAll").onclick = () => renderResult("all");
    document.getElementById("fWrong").onclick = () => renderResult("wrong");
    document.getElementById("fExpand").onclick = () => $app.querySelectorAll("details").forEach(d => d.open = true);
    window.scrollTo(0, 0);
  }

  // ---------- keyboard ----------
  document.addEventListener("keydown", e => {
    if (!session || !document.querySelector(".question")) return;
    if (e.target.tagName === "INPUT") return;
    const it = session.items[session.cur];
    const k = e.key.toUpperCase();
    let pos = LETTERS.indexOf(k);
    if (pos < 0 && /^[1-9]$/.test(k)) pos = +k - 1;
    if (pos >= 0 && pos < it.order.length) { toggle(it.order[pos]); e.preventDefault(); return; }
    if (e.key === "ArrowRight") go(session.cur + 1);
    else if (e.key === "ArrowLeft") go(session.cur - 1);
    else if (e.key === "Enter") {
      if (session.mode === "practice" && !revealed(it)) check();
      else go(session.cur + 1);
      e.preventDefault();
    }
  });

  document.getElementById("homeLink").onclick = () => { if (session && !session.submitted) saveSession(); renderHome(); };

  QuizBank.addDynamic(Object.values(load(KEY_AIWRONG, {})));
  renderHome();
  // 有出題伺服器且設定好 API 憑證時，才顯示「AI 即時出題」
  if (location.protocol !== "file:") checkAiStatus().then(st => {
    if (st && st.server && st.credentials && document.querySelector(".chapter-list")) renderHome();
  });
})();
