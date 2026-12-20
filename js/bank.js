// 課本
window.BOOKS = [
  { id: "brookshear", name: "Computer Science: An Overview（Brookshear）", label: "Brookshear" },
  { id: "foundations", name: "Foundations of Computer Science（Forouzan）", label: "Foundations" },
  { id: "extra", name: "課外延伸（資料結構・演算法・AIMA・機器學習・資料科學）", label: "課外" }
];

// 章節資訊（課本頁碼 = PDF 頁碼 + pdfOffset）；沒寫 book 的屬於 Brookshear
window.CHAPTER_META = [
  { id: "ch0", title: "Chapter 0 — Introduction", pdfOffset: 16 },
  { id: "ch1", title: "Chapter 1 — Data Storage", pdfOffset: 37 },
  { id: "ch2", title: "Chapter 2 — Data Manipulation", pdfOffset: 109 },
  { id: "ch3", title: "Chapter 3 — Operating Systems", pdfOffset: 162 },
  { id: "ch4", title: "Chapter 4 — Networking and the Internet", pdfOffset: 195 },
  { id: "ch5", title: "Chapter 5 — Algorithms", pdfOffset: 257 },
  { id: "ch6", title: "Chapter 6 — Programming Languages", pdfOffset: 317 },
  { id: "ch7", title: "Chapter 7 — Software Engineering", pdfOffset: 387 },
  { id: "ch8", title: "Chapter 8 — Data Abstractions", pdfOffset: 435 },
  { id: "ch9", title: "Chapter 9 — Database Systems", pdfOffset: 483 },
  { id: "ch10", title: "Chapter 10 — Computer Graphics", pdfOffset: 531 },
  { id: "ch11", title: "Chapter 11 — Artificial Intelligence", pdfOffset: 573 },
  { id: "ch12", title: "Chapter 12 — Theory of Computation", pdfOffset: 627 },
  { id: "f1", book: "foundations", title: "Foundations Ch 1 — Introduction", pdfOffset: 1 },
  { id: "f2", book: "foundations", title: "Foundations Ch 2 — Number Systems", pdfOffset: 16 },
  { id: "f3", book: "foundations", title: "Foundations Ch 3 — Data Storage", pdfOffset: 42 },
  { id: "f4", book: "foundations", title: "Foundations Ch 4 — Operations on Data", pdfOffset: 76 },
  { id: "f5", book: "foundations", title: "Foundations Ch 5 — Computer Organization", pdfOffset: 100 },
  { id: "f6", book: "foundations", title: "Foundations Ch 6 — Computer Networks and the Internet", pdfOffset: 142 },
  { id: "f7", book: "foundations", title: "Foundations Ch 7 — Operating Systems", pdfOffset: 184 },
  { id: "f8", book: "foundations", title: "Foundations Ch 8 — Algorithms", pdfOffset: 210 },
  { id: "f9", book: "foundations", title: "Foundations Ch 9 — Efficiency of Algorithms", pdfOffset: 238 },
  { id: "f10", book: "foundations", title: "Foundations Ch 10 — Programming Languages", pdfOffset: 238 },
  { id: "f11", book: "foundations", title: "Foundations Ch 11 — Software Engineering", pdfOffset: 276 },
  { id: "f12", book: "foundations", title: "Foundations Ch 12 — Data Structure", pdfOffset: 294 },
  { id: "f13", book: "foundations", title: "Foundations Ch 13 — Abstract Data Types", pdfOffset: 320 },
  { id: "f14", book: "foundations", title: "Foundations Ch 14 — File Structure", pdfOffset: 352 },
  { id: "f15", book: "foundations", title: "Foundations Ch 15 — Databases", pdfOffset: 372 },
  { id: "f16", book: "foundations", title: "Foundations Ch 16 — Data Compression", pdfOffset: 394 },
  { id: "f17", book: "foundations", title: "Foundations Ch 17 — Security", pdfOffset: 416 },
  { id: "f18", book: "foundations", title: "Foundations Ch 18 — Theory of Computation", pdfOffset: 444 },
  { id: "f19", book: "foundations", title: "Foundations Ch 19 — Computer Graphics", pdfOffset: 470 },
  { id: "f20", book: "foundations", title: "Foundations Ch 20 — Artificial Intelligence", pdfOffset: 470 },
  { id: "f21", book: "foundations", title: "Foundations Ch 21 — Introduction to Social Media", pdfOffset: 514 },
  { id: "f22", book: "foundations", title: "Foundations Ch 22 — Social and Ethical Issues", pdfOffset: 514 },
  { id: "fB", book: "foundations", title: "Foundations Appendix B — Unified Modeling Language (UML)", pdfOffset: 546 },
  { id: "x1", book: "extra", title: "Extra 1 — Trees, Heaps & Hashing", pdfOffset: 0 },
  { id: "x2", book: "extra", title: "Extra 2 — Graphs", pdfOffset: 0 },
  { id: "x3", book: "extra", title: "Extra 3 — Algorithm Analysis & Design", pdfOffset: 0 },
  { id: "x4", book: "extra", title: "Extra 4 — AIMA: Agents, Search & Games", pdfOffset: 0 },
  { id: "x5", book: "extra", title: "Extra 5 — AIMA: Logic, Probability & Machine Learning", pdfOffset: 0 },
  { id: "x6", book: "extra", title: "Extra 6 — Systems, Networks, Databases & Tools", pdfOffset: 0 },
  { id: "x7", book: "extra", title: "Extra 7 — Data Science & Social Computing", pdfOffset: 0 }
];
window.CHAPTER_META.forEach(m => { m.book = m.book || "brookshear"; });

// 題庫：固定題庫 (data/chX.js 呼叫 register) ＋ AI 即時產生的題目 (addDynamic)
window.QuizBank = {
  chapters: [],
  dynamic: {},
  register(ch) {
    ch.pdfOffset = ch.pdfOffset || 0;
    ch.questions.forEach(q => {
      q.uid = ch.id + ":" + q.id;
      q.chapterId = ch.id;
    });
    this.chapters.push(ch);
  },
  addDynamic(list) {
    (list || []).forEach(q => { if (q && q.uid) this.dynamic[q.uid] = q; });
  },
  chapter(id) { return this.chapters.find(c => c.id === id); },
  // 不論有沒有固定題庫，都能取得章名與頁碼位移
  meta(id) {
    return window.CHAPTER_META.find(c => c.id === id) || this.chapter(id) || { id, title: id, pdfOffset: 0, book: "brookshear" };
  },
  question(uid) {
    if (this.dynamic[uid]) return this.dynamic[uid];
    for (const c of this.chapters) {
      const q = c.questions.find(x => x.uid === uid);
      if (q) return q;
    }
    return null;
  }
};
