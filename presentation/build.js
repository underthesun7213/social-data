// Build the H&M retention deck as native PPTX, Korean and English.
// Usage: node build.js ko|en <outfile>
const pptxgen = require("pptxgenjs");
const fs = require("fs");
const path = require("path");
const { applyTheme } = require(process.env.PPTX_SKILL + "/scripts/apply_theme.js");

const LANG = process.argv[2];
const OUT = process.argv[3];
const T = (ko, en) => (LANG === "ko" ? ko : en);
const NOTES = JSON.parse(fs.readFileSync(path.join(__dirname, `notes_${LANG}.json`), "utf8"));

// H&M red sampled from the logo vector in H&M's FY2025 annual report (#E30415)
const RED = "E30415", INK = "111111", G1 = "58585B", G2 = "808284", G3 = "B8B8BA", BG2 = "F4F4F4", LINE = "DCDCDC", WHITE = "FFFFFF";
const THEME = {
  name: "H&M Retention Study",
  headFontFace: T("Malgun Gothic", "Georgia"),
  bodyFontFace: T("Malgun Gothic", "Arial"),
  colors: { dk1: INK, lt1: WHITE, dk2: G1, lt2: BG2, accent1: RED, accent2: G2, accent3: G3, accent4: "404042", accent5: "7B72B4", accent6: "C7C1E0", hlink: RED, folHlink: G1 },
};

const pres = new pptxgen();
pres.layout = "LAYOUT_WIDE"; // 13.333 x 7.5
pres.theme = { headFontFace: THEME.headFontFace, bodyFontFace: THEME.bodyFontFace };
pres.title = T("H&M 고객 유지·채널 분석", "H&M Retention and Channel Analysis");
pres.author = "Derek, Juan, Juha, Saddam";
const C = pres.SchemeColor;
const MX = 0.6, CW = 12.133; // margin, content width
const SW = 13.333, SH_ = 7.5; // slide size
// Photos: free Unsplash licence, cropped and toned by prep_photos.py
const PHOTO_DIR = process.env.PHOTO_DIR || path.join(__dirname, "photos");
const PHOTO = {
  cover: ["cover.jpg", "Bernd Dittrich"],
  part1: ["part1.jpg", "Tim Mossholder"],
  part2: ["part2.jpg", "Kiko Camaclang"],
  part3: ["part3.jpg", "Andrej Lišakov"],
  part4: ["part4.jpg", "Ashim D’Silva"],
  closing: ["closing.jpg", "Charlota Blunarova"],
};
const photoPath = (k) => path.join(PHOTO_DIR, PHOTO[k][0]);
const credit = (k) => `Photo: ${PHOTO[k][1]} / Unsplash`;
// one shadow style for the whole deck; a fresh object every call (pptxgenjs mutates options)
const shadow = () => ({ type: "outer", color: "000000", opacity: 0.16, blur: 10, offset: 3, angle: 90 });

// ---------- layouts ----------
pres.defineSlideMaster({
  title: "COVER", background: { color: INK },
  objects: [
    { rect: { x: MX, y: 1.55, w: 0.16, h: 0.16, fill: { color: RED } } },
    { placeholder: { options: { name: "kicker", type: "body", x: MX + 0.3, y: 1.43, w: 11, h: 0.4, fontSize: 12, bold: true, color: "B8B8BA", charSpacing: 2, margin: 0 }, text: "" } },
    { placeholder: { options: { name: "title", type: "title", align: "left", x: MX, y: 2.05, w: 11.5, h: 2.1, fontSize: 44, bold: true, color: WHITE, valign: "top", margin: 0 }, text: "" } },
    { placeholder: { options: { name: "sub", type: "body", x: MX, y: 4.35, w: 11, h: 1.0, fontSize: 18, color: "C9C9CB", valign: "top", margin: 0 }, text: "" } },
    { placeholder: { options: { name: "foot", type: "body", x: MX, y: 6.55, w: 12, h: 0.5, fontSize: 11, color: "A0A0A3", valign: "top", margin: 0 }, text: "" } },
  ],
});
pres.defineSlideMaster({
  title: "CONTENT", background: { color: WHITE },
  objects: [
    { rect: { x: MX, y: 0.47, w: 0.12, h: 0.12, fill: { color: RED } } },
    { placeholder: { options: { name: "eyebrow", type: "body", x: MX + 0.24, y: 0.38, w: 11.5, h: 0.3, fontSize: 11, bold: true, color: RED, charSpacing: 1, margin: 0, valign: "middle" }, text: "" } },
    { placeholder: { options: { name: "title", type: "title", align: "left", x: MX, y: 0.78, w: CW, h: 0.95, fontSize: 26, bold: true, color: INK, valign: "top", margin: 0 }, text: "" } },
    { placeholder: { options: { name: "source", type: "body", x: MX, y: 6.98, w: 11.2, h: 0.32, fontSize: 9, color: G2, valign: "top", margin: 0 }, text: "" } },
  ],
  slideNumber: { x: 12.33, y: 6.98, w: 0.4, h: 0.3, fontSize: 9, color: G2, align: "right" },
});
pres.defineSlideMaster({
  title: "SECTION", background: { color: BG2 },
  objects: [
    { placeholder: { options: { name: "num", type: "body", x: MX, y: 1.9, w: 11, h: 1.2, fontSize: 66, bold: true, color: RED, margin: 0, valign: "bottom" }, text: "" } },
    { placeholder: { options: { name: "title", type: "title", align: "left", x: MX, y: 3.2, w: 11, h: 1.1, fontSize: 36, bold: true, color: INK, valign: "top", margin: 0 }, text: "" } },
    { placeholder: { options: { name: "desc", type: "body", x: MX, y: 4.35, w: 10, h: 1.2, fontSize: 16, color: G1, valign: "top", margin: 0 }, text: "" } },
  ],
});
pres.defineSlideMaster({
  title: "PSECTION", background: { color: BG2 },
  objects: [
    { rect: { x: MX, y: 1.95, w: 0.16, h: 0.16, fill: { color: RED } } },
    { placeholder: { options: { name: "num", type: "body", x: MX + 0.3, y: 1.83, w: 5, h: 0.4, fontSize: 13, bold: true, color: RED, charSpacing: 2, margin: 0, valign: "middle" }, text: "" } },
    { placeholder: { options: { name: "title", type: "title", align: "left", x: MX, y: 2.45, w: 5.7, h: 1.6, fontSize: 34, bold: true, color: INK, valign: "top", margin: 0 }, text: "" } },
    { placeholder: { options: { name: "desc", type: "body", x: MX, y: 4.2, w: 5.5, h: 1.6, fontSize: 15, color: G1, valign: "top", margin: 0 }, text: "" } },
  ],
});
pres.defineSlideMaster({
  title: "DARK", background: { color: INK },
  objects: [
    { rect: { x: MX, y: 0.47, w: 0.12, h: 0.12, fill: { color: RED } } },
    { placeholder: { options: { name: "eyebrow", type: "body", x: MX + 0.24, y: 0.38, w: 11.5, h: 0.3, fontSize: 11, bold: true, color: "B8B8BA", charSpacing: 1, margin: 0, valign: "middle" }, text: "" } },
    { placeholder: { options: { name: "title", type: "title", align: "left", x: MX, y: 1.1, w: CW, h: 2.3, fontSize: 30, bold: true, color: WHITE, valign: "top", margin: 0 }, text: "" } },
  ],
});

// ---------- helpers ----------
let section = "";
function sec(title) { section = title; pres.addSection({ title }); }
let STEP = null;
const STEPS = [["회사", "Company"], ["문제", "Problem"], ["데이터", "Data"], ["단서", "Clue"], ["방법", "Method"], ["분석", "Analysis"], ["제안", "Recommend"]];
// journey strip: where this slide sits in the story
function progress(s) {
  if (!STEP) return;
  const runs = [];
  STEPS.forEach((p, i) => {
    const on = p[0] === STEP;
    runs.push({ text: T(p[0], p[1]), options: { bold: on, color: on ? RED : "A8A8AB" } });
    if (i < STEPS.length - 1) runs.push({ text: "   ›   ", options: { color: "CFCFD1" } });
  });
  txt(s, runs, { x: MX, y: 0.1, w: 9, h: 0.22, fontSize: 8, objectName: "progress" });
}
// links from a main slide to the appendix slides behind it (drawn at the end, once every slide number is known)
const APPX_LINKS = {
  reports: ["Q", "U", "S"], datacard: ["D", "E"], datastate: ["E", "F"], browse0: ["N"], browse2: ["T", "K"],
  diagnosis: ["H"], tables: ["H"], explain: ["H2"], methodsel: ["G"], f1: ["T", "L"], f2: ["H"], f3: ["H"], f5: ["M", "N"], threeanswers: ["S", "P"], proposal: ["O"], impact: ["H"], limits: ["P", "L"],
};
const APPX_PAGE = {}, LINK_FROM = [], PAGE_OF = {}, SLIDE_LINKS = [];
// hypothesis tracker (top right): the three hypotheses from page 5 and where each stands on this slide
// q = not known yet, n = not supported, h = partly supported
const HYP_TRACK = { situation: "qqq", reports: "qqq", browse2: "qqq", diagnosis: "qqh", };
const HYP_NAME = [T("① 유지", "① Retention"), T("② 신규 고객", "② New customers"), T("③ 객단가", "③ Spend")];
const HYP_ST = {
  q: { sym: "?", fill: WHITE, line: G2, color: G1, word: T("아직 모름", "not known yet") },
  n: { sym: "✕", fill: RED, line: RED, color: WHITE, word: T("지지 안 됨", "not supported") },
  h: { sym: "△", fill: INK, line: INK, color: WHITE, word: T("일부 맞음", "partly holds") },
  w: { sym: "✕", fill: RED, line: RED, color: WHITE, word: T("약해짐", "weakening") },
};
const chipW = (label, k) => 0.2 + [...label].reduce((a, ch) => a + (/[\u3131-\uD79D]/.test(ch) ? 0.118 : /[A-Z]/.test(ch) ? 0.075 : 0.062), 0) * k;
function hypTrack(s, code) {
  let x = MX + CW;
  [...code].map((c, i) => [c, i]).reverse().forEach(([c, i]) => {
    const st = HYP_ST[c], label = `${HYP_NAME[i]} ${st.sym}`, w = chipW(label, 0.86);
    x -= w;
    s.addText(label, { shape: pres.shapes.ROUNDED_RECTANGLE, rectRadius: 0.1, x, y: 0.07, w, h: 0.21, fill: { color: st.fill }, line: { color: st.line, width: 0.75 }, fontSize: 7.5, bold: true, color: st.color, align: "center", valign: "middle", margin: 0, objectName: "hyp-" + (i + 1) });
    x -= 0.06;
  });
  txt(s, T("가설", "Hypotheses"), { x: x - 0.9, y: 0.07, w: 0.85, h: 0.21, fontSize: 7.5, bold: true, color: G2, align: "right", valign: "middle" });
}
// status pill used on the two hypothesis boards
function hypPill(s, c, x, y, w) {
  const st = HYP_ST[c];
  s.addText(`${st.sym} ${st.word}`, { shape: pres.shapes.ROUNDED_RECTANGLE, rectRadius: 0.1, x, y, w, h: 0.26, fill: { color: st.fill }, line: { color: st.line, width: 0.75 }, fontSize: 9, bold: true, color: st.color, align: "center", valign: "middle", margin: 0 });
}
const APPX_TITLE = {
  A: ["RQ별 답", "Answers by RQ"], B: ["정정 사항", "Corrections"], C: ["데이터 출처", "Data sources"], D: ["스키마", "Schema"], E: ["데이터 사전", "Dictionary"],
  F: ["데이터 품질", "Data quality"], G: ["방법 비교", "Methods"], H: ["계산 방법", "How computed"], I: ["분석 과정", "Process"], J: ["참고문헌", "References"],
  K: ["집계 정의", "Definitions"], L: ["방법 점검", "Method check"], M: ["한 채널 휴면", "Single-channel lapse"], N: ["연령별 채널", "Age and channel"], O: ["다음 단계", "Next steps"],
  P: ["시간 차", "Time gap"], Q: ["보고서 데이터", "Report data"], R: ["customer offering", "Customer offering"], S: ["offering 분해", "Offering breakdown"], T: ["좌측 절단", "Left censoring"], U: ["회사가 말해 온 것", "What H&M said"], H2: ["방법별 계산식", "Method formulas"],
};
function content(eyebrow, title, source, noteKeys) {
  const s = pres.addSlide({ masterName: "CONTENT", sectionTitle: section });
  const am = /^(?:부록|APPENDIX) ([A-Z])/.exec(eyebrow);
  if (am && !APPX_PAGE[am[1]]) APPX_PAGE[am[1]] = { n: pres.slides.length, s };
  if (/방법별 계산식|METHOD FORMULAS/.test(eyebrow)) APPX_PAGE.H2 = { n: pres.slides.length, s };
  if (typeof noteKeys === "string" && !PAGE_OF[noteKeys]) PAGE_OF[noteKeys] = pres.slides.length;
  if (typeof noteKeys === "string" && APPX_LINKS[noteKeys]) LINK_FROM.push({ s, n: pres.slides.length, to: APPX_LINKS[noteKeys] });
  if (typeof noteKeys === "string" && HYP_TRACK[noteKeys]) hypTrack(s, HYP_TRACK[noteKeys]);
  s.addText(eyebrow, { placeholder: "eyebrow" });
  s.addText(title, { placeholder: "title" });
  if (source) s.addText(source, { placeholder: "source" });
  progress(s);
  notes(s, noteKeys);
  return s;
}
function notes(s, keys) {
  if (!keys) return;
  const arr = Array.isArray(keys) ? keys : [keys];
  const txt = arr.map((k) => (k.startsWith("=") ? k.slice(1) : NOTES[k] || "")).filter(Boolean).join("\n\n");
  if (txt) s.addNotes(txt);
}
// Evidence labels (instructor feedback: keep what the data show, what we estimate and what we assume apart)
const TAG = {
  data: { t: T("데이터", "DATA"), w: T(0.72, 0.62), fill: INK, line: INK, color: WHITE },
  est: { t: T("추정", "ESTIMATE"), w: T(0.62, 0.98), fill: WHITE, line: G1, color: G1 },
  asm: { t: T("가정", "ASSUMPTION"), w: T(0.62, 1.18), fill: WHITE, line: RED, color: RED },
};
// line pictograms (Feather icon paths, MIT) drawn as inline SVG in the brand red
const ICON_PATHS = {
  pie: '<path d="M21.21 15.89A10 10 0 1 1 8 2.83"/><path d="M22 12A10 10 0 0 0 12 2v10z"/>',
  calendar: '<rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/>',
  tag: '<path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"/><line x1="7" y1="7" x2="7.01" y2="7"/>',
  link: '<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>',
  sun: '<circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/>',
  users: '<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
};
function picto(s, name, x, y, d) {
  s.addShape(pres.shapes.OVAL, { x, y, w: d, h: d, fill: { color: "FDECEE" }, line: { type: "none" }, objectName: "picto-bg" });
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="96" height="96" viewBox="0 0 24 24" fill="none" stroke="#${RED}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${ICON_PATHS[name]}</svg>`;
  const k = d * 0.52;
  s.addImage({ data: "image/svg+xml;base64," + Buffer.from(svg).toString("base64"), x: x + (d - k) / 2, y: y + (d - k) / 2, w: k, h: k, altText: name, objectName: "picto-" + name });
}
function pill(s, kind, x, y) {
  const k = TAG[kind];
  s.addText(k.t, { shape: pres.shapes.ROUNDED_RECTANGLE, rectRadius: 0.13, x, y, w: k.w, h: 0.26, fill: { color: k.fill }, line: { color: k.line, width: 1 }, fontSize: 9, bold: true, color: k.color, align: "center", valign: "middle", margin: 0, charSpacing: 1, objectName: "tag-" + kind });
  return k.w;
}
// slide-level labels, right-aligned in the eyebrow row
// evidence labels are kept apart in the report; on slides, assumptions and inferences are marked inline instead
function tags(s, kinds) {
  s._tagX = MX + CW;
}
// clickable chip in the eyebrow row, left of the evidence tags; hyperlink jumps to a slide
function linkChip(s, label, slideNo, tip) {
  const w = 0.24 + [...label].reduce((a, ch) => a + (/[ㄱ-힝]/.test(ch) ? 0.118 : /[A-Z]/.test(ch) ? 0.075 : 0.062), 0);
  const x = (s._linkX || s._tagX || MX + CW) - w;
  s.addText([{ text: label, options: { hyperlink: { slide: slideNo, tooltip: tip } } }], { shape: pres.shapes.ROUNDED_RECTANGLE, rectRadius: 0.13, x, y: 0.39, w, h: 0.26, fill: { color: WHITE }, line: { color: G2, width: 0.75 }, fontSize: 9, bold: true, color: G1, align: "center", valign: "middle", margin: 0, objectName: "appendix-link" });
  s._linkX = x - 0.08;
}
// method line under the title: names the analysis so the audience knows what the chart is
function method(s, body) {
  const lw = T(0.88, 0.82);
  s.addText(T("분석 방법", "METHOD"), { shape: pres.shapes.ROUNDED_RECTANGLE, rectRadius: 0.13, x: MX, y: 1.34, w: lw, h: 0.26, fill: { color: WHITE }, line: { color: INK, width: 1 }, fontSize: 9, bold: true, color: INK, align: "center", valign: "middle", margin: 0, charSpacing: 1, objectName: "method-label" });
  txt(s, body, { x: MX + lw + 0.14, y: 1.32, w: CW - lw - 0.14, h: 0.48, fontSize: 12, color: G1, objectName: "method-text" });
}
// method steps: method name, then the calculation as numbered steps the audience can follow
function steps(s, name, items, label, plain) {
  const lw = label ? T(1.18, 1.3) : T(0.88, 0.82);
  if (plain) txt(s, label, { x: MX, y: 1.28, w: CW, h: 0.34, fontSize: 14, bold: true, objectName: "steps-title" });
  else s.addText(label || T("분석 방법", "METHOD"), { shape: pres.shapes.ROUNDED_RECTANGLE, rectRadius: 0.13, x: MX, y: 1.32, w: lw, h: 0.26, fill: { color: WHITE }, line: { color: INK, width: 1 }, fontSize: 9, bold: true, color: INK, align: "center", valign: "middle", margin: 0, charSpacing: 1, objectName: "method-label" });
  if (!plain) txt(s, name, { x: MX + lw + 0.14, y: 1.31, w: CW - lw - 0.14, h: 0.3, fontSize: 12.5, bold: true, color: INK, objectName: "method-name" });
  const gap = 0.24, n = items.length, w = (CW - gap * (n - 1)) / n, y = 1.7, h = 0.58;
  items.forEach((it, i) => {
    const x = MX + i * (w + gap);
    s.addShape(pres.shapes.RECTANGLE, { x, y, w, h, fill: { color: BG2 }, line: { type: "none" }, objectName: "step-" + (i + 1) });
    s.addText(String(i + 1), { shape: pres.shapes.OVAL, x: x + 0.1, y: y + 0.15, w: 0.28, h: 0.28, fill: { color: RED }, line: { type: "none" }, fontSize: 10, bold: true, color: WHITE, align: "center", valign: "middle", margin: 0 });
    txt(s, it, { x: x + 0.47, y: y + 0.04, w: w - 0.55, h: h - 0.08, fontSize: 10.5, valign: "middle" });
    if (i < n - 1) txt(s, "›", { x: x + w, y: y + 0.08, w: gap, h: 0.4, fontSize: 16, color: G2, align: "center", valign: "middle" });
  });
}
// test line: the formal test behind a finding (effect size first, then the test)
// small chip in the eyebrow row: which of the three hypotheses (page 4) this slide answers
function answers(s, label, tagW) {
  const w = T(1.55, 1.75);
  s.addText(label, { shape: pres.shapes.ROUNDED_RECTANGLE, rectRadius: 0.13, x: MX + CW - tagW - w - 0.1, y: 0.39, w, h: 0.26, fill: { color: "FDECEE" }, line: { color: RED, width: 0.75 }, fontSize: 9, bold: true, color: RED, align: "center", valign: "middle", margin: 0, objectName: "answers" });
}
// evidence card on the finding slides: [tag] question → answer, numbers in small grey
function evid(s, x, y, w, h, tag, q, a, n) {
  s.addShape(pres.shapes.RECTANGLE, { x, y, w, h, fill: { color: BG2 }, line: { type: "none" }, objectName: "evidence" });
  s.addShape(pres.shapes.RECTANGLE, { x, y, w: 0.06, h, fill: { color: RED }, line: { type: "none" } });
  txt(s, [{ text: tag, options: { bold: true, color: RED, fontSize: 9.5, breakLine: true } }, { text: q + "  ", options: { color: G1, fontSize: 10.5 } }, { text: a, options: { bold: true, color: INK, fontSize: 12.5, breakLine: true } }, { text: n, options: { color: G1, fontSize: 9.5 } }],
    { x: x + 0.16, y: y + 0.02, w: w - 0.24, h: h - 0.04, valign: "middle", paraSpaceAfter: 1 });
}
function testline(s, x, y, w, h, body) {
  const lw = T(0.6, 0.55);
  s.addText(T("검정", "TEST"), { shape: pres.shapes.ROUNDED_RECTANGLE, rectRadius: 0.13, x, y: y + 0.02, w: lw, h: 0.26, fill: { color: INK }, line: { color: INK, width: 1 }, fontSize: 9, bold: true, color: WHITE, align: "center", valign: "middle", margin: 0, charSpacing: 1, objectName: "test-label" });
  txt(s, body, { x: x + lw + 0.12, y, w: w - lw - 0.12, h, fontSize: 10.5, color: INK, objectName: "test-text" });
}
// inline label for a sentence: [가정] ...
const mk = (kind) => ({ text: `[${TAG[kind].t}] `, options: { bold: true, color: TAG[kind].color === WHITE ? INK : TAG[kind].color } });
function txt(s, text, o) { s.addText(text, Object.assign({ isTextBox: true, margin: 0, fontSize: 14, color: INK, valign: "top" }, o)); }
// cards are white with the deck's one soft shadow; o.flat drops the shadow
function card(s, x, y, w, h, o = {}) {
  s.addShape(pres.shapes.RECTANGLE, Object.assign({ x, y, w, h, fill: { color: o.fill || WHITE }, line: o.line ? { color: o.line, width: o.lineW || 1.25 } : { color: "ECECEC", width: 0.5 } }, o.flat ? {} : { shadow: shadow() }, o.name ? { objectName: o.name } : {}));
}
// full-bleed photo with a dark overlay (transparency = how much photo shows through)
function bleed(s, key, overlayTransp) {
  s.addImage({ path: photoPath(key), x: 0, y: 0, w: SW, h: SH_, altText: credit(key), objectName: "photo" });
  s.addShape(pres.shapes.RECTANGLE, { x: 0, y: 0, w: SW, h: SH_, fill: { color: "000000", transparency: overlayTransp }, line: { type: "none" }, objectName: "overlay" });
}
function photoCredit(s, key, x, w, color) {
  txt(s, credit(key), { x, y: 7.12, w, h: 0.25, fontSize: 8, color: color || "D0D0D2", align: "right" });
}
// Part divider: text left, half-bleed photo right
function divider(num, title, desc, key, note, creditColor) {
  const s = pres.addSlide({ masterName: "PSECTION", sectionTitle: section });
  if (typeof PART_START !== "undefined") PART_START.push(pres.slides.length);
  s.addImage({ path: photoPath(key), x: 6.9, y: 0, w: SW - 6.9, h: SH_, altText: credit(key), objectName: "photo" });
  s.addText(num, { placeholder: "num" });
  s.addText(title, { placeholder: "title" });
  s.addText(desc, { placeholder: "desc" });
  photoCredit(s, key, 6.9, SW - 6.9 - 0.25, creditColor);
  if (note) s.addNotes(note);
  return s;
}
function chartBase(extra) {
  return Object.assign({
    catAxisLabelColor: G1, valAxisLabelColor: G2, catAxisLabelFontFace: "+mn-lt", valAxisLabelFontFace: "+mn-lt",
    dataLabelFontFace: "+mn-lt", titleFontFace: "+mn-lt", legendFontFace: "+mn-lt",
    catAxisLabelFontSize: 10, valAxisLabelFontSize: 9, dataLabelFontSize: 10, dataLabelColor: INK,
    valGridLine: { color: "E6E6E6", size: 0.5 }, catGridLine: { style: "none" }, showLegend: false,
    catAxisLineShow: true, catAxisLineColor: G3, valAxisLineShow: false,
    titleColor: INK, titleFontSize: 12,
  }, extra);
}
// one visual series where chosen points are red: two overlapped clustered series, zeros hidden
function hiBars(labels, values, hiIdx, base, extraSeries) {
  const a = values.map((v, i) => (hiIdx.includes(i) ? 0 : v));
  const b = values.map((v, i) => (hiIdx.includes(i) ? v : 0));
  const data = [{ name: "base", labels, values: a }, { name: "hi", labels, values: b }];
  return data;
}
function table(s, rows, o) {
  const head = rows[0].map((c) => ({ text: c, options: { bold: true, fill: { color: BG2 }, color: INK } }));
  const body = rows.slice(1).map((r) => r.map((c) => (typeof c === "string" ? { text: c } : c)));
  s.addTable([head, ...body], Object.assign({ x: MX, y: 1.9, w: CW, fontSize: 11, color: INK, border: { type: "solid", pt: 0.5, color: LINE }, margin: [0.05, 0.08, 0.05, 0.08], valign: "middle" }, o));
}

// =================== SLIDES ===================
sec(T("표지", "Cover"));
STEP = null;
{
  const s = pres.addSlide({ masterName: "COVER", sectionTitle: section });
  bleed(s, "cover", 28);
  s.addShape(pres.shapes.RECTANGLE, { x: MX, y: 1.55, w: 0.16, h: 0.16, fill: { color: RED }, line: { type: "none" } });
  photoCredit(s, "cover", 7.5, SW - 7.5 - 0.25);
  s.addText(T("5601 DATA-DRIVEN DECISION MAKING · H&M 조별 프로젝트", "5601 DATA-DRIVEN DECISION MAKING · H&M GROUP PROJECT"), { placeholder: "kicker" });
  s.addText(T("신규 고객의\n‘두 번째 구매’를 잡자", "Secure the new customer’s\nsecond purchase"), { placeholder: "title" });
  s.addText(T("H&M의 신규 고객은 두 번째 구매로 덜 돌아오고 있었다(2019년 표본). 어디서 놓치는지 보이고, 먼저 시험할 세 가지를 제안한다.", "H&M’s new customers were coming back less for a second purchase (2019 sample). We show where, and recommend three things to test first."), { placeholder: "sub" });
  s.addText(T("Derek · Juan · Juha · Saddam  |  Kaggle H&M 거래 3,179만 행 + H&M 공식 보고서 43건  |  2026년 11월\nH&M과 무관한 학생 과제이며, H&M의 후원이나 승인을 받지 않았습니다.", "Derek · Juan · Juha · Saddam  |  31.8M Kaggle H&M transactions + 43 H&M reports  |  November 2026\nStudent coursework. Not affiliated with, sponsored or endorsed by H&M."), { placeholder: "foot" });
  notes(s, "cover");
}
// table of contents: four parts; page ranges are filled in at the end, once every slide exists
const PART_START = [];
let TOC = null, APPX_START = null;
{
  const s = pres.addSlide({ masterName: "CONTENT", sectionTitle: section });
  s.addText(T("목차", "CONTENTS"), { placeholder: "eyebrow" });
  s.addText(T("문제에서 제안까지, 네 단계로 간다", "From problem to recommendation in four steps"), { placeholder: "title" });
  txt(s, [{ text: T("접근: ", "Approach: "), options: { bold: true, color: RED } }, { text: T("보고서(2021–26)로 문제를 보고, 매장 감축 직전의 고객 데이터(Kaggle 2018–20)를 ① 기존 고객 유지 ② 신규 고객(유입·재구매) ③ 객단가 축으로 재서 정체의 초기 신호를 찾는다", "problem from the reports (2021–26); an early signal sought in pre-closure customer data (Kaggle 2018–20) on ① existing-customer retention ② new customers (come in, come back) ③ spend") }], { x: MX, y: 1.3, w: CW, h: 0.34, fontSize: 12.5, color: INK, valign: "middle" });
  const P = [
    [T("회사와 문제", "The company and its problem"), T("매장은 15% 넘게 줄고 매출은 제자리. 이유를 회사 보고서로 가릴 수 있나?", "Stores down over 15%, sales flat. Can H&M’s own reports tell us why?")],
    [T("Kaggle 데이터와\n단서", "Kaggle data and the first clue"), T("감축 직전 2년의 Kaggle 고객 데이터로 세 가설의 단서를 찾는다", "Kaggle customer data from just before the cuts: clues on the three hypotheses")],
    [T("방법과 분석", "Method and analysis"), T("질문마다 맞는 방법을 골라 발견 네 가지를 하나씩 확인한다", "Pick a method for each question and check four findings one by one")],
    [T("제안과 한계", "Recommendations and limits"), T("결과마다 시험할 제안 하나, 그리고 이 분석이 말할 수 없는 것", "One testable recommendation per finding, and what this analysis cannot say")],
  ];
  const gap = 0.25, w = (CW - gap * 3) / 4;
  P.forEach((p, i) => {
    const x = MX + i * (w + gap), y = 1.75;
    card(s, x, y, w, 4.1, { name: "toc-part-" + (i + 1) });
    s.addShape(pres.shapes.RECTANGLE, { x, y, w, h: 0.08, fill: { color: RED }, line: { type: "none" } });
    txt(s, "PART " + (i + 1), { x: x + 0.3, y: y + 0.35, w: w - 0.6, h: 0.35, fontSize: 13, bold: true, color: RED, charSpacing: 2 });
    txt(s, String(i + 1), { x: x + 0.3, y: y + 0.75, w: 1.2, h: 1.0, fontSize: 60, bold: true, color: INK, fontFace: "+mn-lt" });
    txt(s, p[0], { x: x + 0.3, y: y + 1.85, w: w - 0.6, h: 0.8, fontSize: 17, bold: true, valign: "top" });
    txt(s, p[1], { x: x + 0.3, y: y + 2.7, w: w - 0.6, h: 0.85, fontSize: 11.5, color: G1 });
  });
  TOC = { s, w, gap };
  notes(s, "toc");
}
sec(T("Part 1 회사와 문제", "Part 1 The company and its problem"));
divider("PART 1", T("회사와 문제", "The company and its problem"), T("H&M은 누구이고, 매장은 줄었는데 매출이 버틴 이유를 보고서로 가릴 수 있나.", "Who H&M is, and whether its reports explain why sales held as stores closed."), "part1",
  T("첫 번째 파트, H&M이 어떤 회사이고 자기 보고서에서 무엇을 말하는지 봅니다.", "Part one: who H&M is, and what its own reports say."));
STEP = "회사";
{
  const s = content(T("1 · H&M", "1 · H&M"), T("H&M, 얼마나 알고 있나요?", "How well do you know H&M?"), T("출처: H&M 연간보고서 FY2025 p.4·81 · 연간실적 FY2025 p.10 · 분기보고서 FY2024 Q1 p.4 · 분기 말 매장 수 hm_report_quarterly.csv · 지도: Natural Earth, 진출국은 보고서로 재구성 (make_map.py) · 순위: Fast Retailing ‘Industry Ranking’ (2026-11 갱신, 각 사 최근 연간 매출) · 한국 인구 약 5,170만 (2025)", "Sources: H&M annual report FY2025 pp.4, 81 · full-year report FY2025 p.10 · interim report FY2024 Q1 p.4 · quarter-end stores hm_report_quarterly.csv · map: Natural Earth, markets rebuilt from the reports (make_map.py) · rank: Fast Retailing ‘Industry Ranking’ (updated 2026-11, latest annual sales) · South Korea population about 51.7M (2025)"), "intro");
  tags(s, ["data"]);
  // left: logo, slogan, country, rank
  const LX = MX, LY = 1.3, LW = 3.75, LH = 5.5;
  card(s, LX, LY, LW, LH, { fill: BG2, flat: true, name: "company-panel" });
  s.addImage({ path: path.join(PHOTO_DIR, "hm_logo.png"), x: LX + (LW - 2.3) / 2, y: LY + 0.45, w: 2.3, h: 2.3 * 476 / 698, altText: "H&M logo", objectName: "logo" });
  txt(s, "Liberating fashion\nfor the many", { x: LX + 0.2, y: LY + 2.3, w: LW - 0.4, h: 0.85, fontSize: 19, bold: true, align: "center", valign: "middle" });
  if (LANG === "ko") txt(s, "패션을 모두에게", { x: LX + 0.2, y: LY + 3.15, w: LW - 0.4, h: 0.32, fontSize: 12, color: G1, align: "center" });
  s.addShape(pres.shapes.LINE, { x: LX + 0.35, y: LY + 3.75, w: LW - 0.7, h: 0, line: { color: G3, width: 0.75 } });
  const facts = [
    [T("국가", "Country"), T("스웨덴", "Sweden"), T("스톡홀름 본사", "headquartered in Stockholm")],
    [T("순위", "Rank"), T("세계 의류 소매 3위", "No. 3 in apparel retail"), T("1위 Inditex(자라) · 2위 Fast Retailing(유니클로)", "after Inditex (Zara) and Fast Retailing (Uniqlo)")],
  ];
  facts.forEach((f, i) => {
    const y = LY + 3.95 + i * 0.72;
    txt(s, f[0], { x: LX + 0.35, y: y + 0.03, w: 0.75, h: 0.3, fontSize: 10, bold: true, color: G2 });
    txt(s, [{ text: f[1], options: { bold: true, breakLine: true } }, { text: f[2], options: { fontSize: 10.5, color: G1 } }], { x: LX + 1.1, y, w: LW - 1.35, h: 0.62, fontSize: 14 });
    if (i === 0) { // Swedish flag (10:16, cross offset to the hoist)
      const fx = LX + 1.1 + T(0.72, 0.8), fy = y + 0.045, fw = 0.29, fh = fw * 10 / 16;
      s.addShape(pres.shapes.RECTANGLE, { x: fx, y: fy, w: fw, h: fh, fill: { color: "006AA7" }, line: { color: "D0D0D2", width: 0.5 }, objectName: "flag-sweden" });
      s.addShape(pres.shapes.RECTANGLE, { x: fx + fw * 5 / 16, y: fy, w: fw * 2 / 16, h: fh, fill: { color: "FECC02" }, line: { type: "none" } });
      s.addShape(pres.shapes.RECTANGLE, { x: fx, y: fy + fh * 4 / 10, w: fw, h: fh * 2 / 10, fill: { color: "FECC02" }, line: { type: "none" } });
    }
  });
  // right top: market map
  const RX = MX + LW + 0.25, RW = MX + CW - RX;
  card(s, RX, LY, RW, 3.25, { name: "map-card" });
  const mh = 3.05, mw = mh * 3080 / 1349;
  s.addImage({ path: path.join(PHOTO_DIR, "map_markets.png"), x: RX + RW - mw - 0.08, y: LY + 0.1, w: mw, h: mh, altText: T("H&M이 매장을 둔 81개 시장을 검게 칠한 세계지도", "World map with H&M's 81 store markets in black"), objectName: "market-map" });
  txt(s, "81", { x: RX + 0.25, y: LY + 1.85, w: 1.4, h: 0.75, fontSize: 44, bold: true, color: RED, fontFace: "+mn-lt" });
  txt(s, T("개 시장에 매장\n약 4,100개 (FY2025)", "store markets,\nabout 4,100 stores (FY2025)"), { x: RX + 0.25, y: LY + 2.55, w: 1.9, h: 0.6, fontSize: 10.5, color: G1 });
  // right bottom: three pictograms
  const BY = 4.75, BH = 2.05, gap = 0.2, bw = (RW - gap * 2) / 3;
  const bx = (i) => RX + i * (bw + gap);
  // A. online share: doughnut
  card(s, bx(0), BY, bw, BH, { name: "online-card" });
  s.addChart(pres.charts.DOUGHNUT, [{ name: T("매출", "Sales"), labels: [T("온라인", "Online"), T("매장", "Stores")], values: [30, 70] }], { x: bx(0) + 0.12, y: BY + 0.15, w: 1.2, h: 1.2, holeSize: 58, chartColors: [RED, "E6E6E6"], showLegend: false, showValue: false, showPercent: false, showLabel: false, dataBorder: { pt: 1, color: WHITE }, firstSliceAng: 0 });
  txt(s, "30%+", { x: bx(0) + 1.38, y: BY + 0.3, w: bw - 1.45, h: 0.55, fontSize: 24, bold: true, color: RED, fontFace: "+mn-lt" });
  txt(s, T("온라인 매출", "online sales"), { x: bx(0) + 1.38, y: BY + 0.85, w: bw - 1.45, h: 0.3, fontSize: 11, color: G1 });
  txt(s, T("매출의 30% 남짓이 온라인 (FY2025)", "just over 30% of sales are online (FY2025)"), { x: bx(0) + 0.2, y: BY + 1.45, w: bw - 0.35, h: 0.5, fontSize: 10.5, color: G1 });
  // B. loyalty members: four people = four times South Korea
  card(s, bx(1), BY, bw, BH, { name: "members-card" });
  txt(s, T("2억 명+", "200M+"), { x: bx(1) + 0.2, y: BY + 0.15, w: bw - 0.4, h: 0.5, fontSize: 24, bold: true, fontFace: "+mn-lt" });
  for (let k = 0; k < 4; k++) {
    const cx = bx(1) + bw / 2 + (k - 1.5) * 0.55;
    s.addShape(pres.shapes.OVAL, { x: cx - 0.09, y: BY + 0.75, w: 0.18, h: 0.18, fill: { color: INK }, line: { type: "none" }, objectName: "person-head" });
    s.addShape(pres.shapes.ROUND_2_SAME_RECTANGLE, { x: cx - 0.16, y: BY + 0.96, w: 0.32, h: 0.34, fill: { color: INK }, line: { type: "none" }, objectName: "person-body" });
  }
  txt(s, T("로열티 회원 = 한국 인구 × 4\n(1명 = 5,170만 · FY2024 Q1)", "loyalty members = 4 × S. Korea\n(1 figure = 51.7M · FY2024 Q1)"), { x: bx(1) + 0.2, y: BY + 1.45, w: bw - 0.35, h: 0.5, fontSize: 10.5, color: G1 });
  // C. stores: 10 icons, 1 icon = about 500 stores, grey with a cross = closed
  card(s, bx(2), BY, bw, BH, { name: "stores-card" });
  txt(s, [{ text: "5,076 → ", options: { color: INK } }, { text: "4,023", options: { color: RED } }], { x: bx(2) + 0.2, y: BY + 0.15, w: bw - 0.3, h: 0.5, fontSize: 20, bold: true, fontFace: "+mn-lt" });
  const iw = 0.36, px = 0.45, py = 0.38, gx = bx(2) + (bw - (4 * px + iw)) / 2, gy = BY + 0.68;
  for (let k = 0; k < 10; k++) {
    const x = gx + (k % 5) * px, y = gy + Math.floor(k / 5) * py, closed = k >= 8;
    const body = closed ? "D3D3D5" : INK, awn = closed ? "E2E2E4" : RED;
    s.addShape(pres.shapes.RECTANGLE, { x, y, w: iw, h: 0.08, fill: { color: awn }, line: { type: "none" }, objectName: closed ? "store-closed" : "store-open" });
    s.addShape(pres.shapes.RECTANGLE, { x: x + 0.03, y: y + 0.09, w: iw - 0.06, h: 0.21, fill: { color: body }, line: { type: "none" } });
    s.addShape(pres.shapes.RECTANGLE, { x: x + iw / 2 - 0.045, y: y + 0.16, w: 0.09, h: 0.14, fill: { color: WHITE }, line: { type: "none" } });
    if (closed) txt(s, "✕", { x: x - 0.02, y: y - 0.04, w: iw + 0.04, h: 0.38, fontSize: 20, bold: true, color: RED, align: "center", valign: "middle" });
  }
  txt(s, T("매장 1칸 ≈ 500개 · ✕ = 닫은 매장 1,053개 (FY2019 Q4 → FY2026 Q3)", "1 icon ≈ 500 stores · ✕ = 1,053 closed (FY2019 Q4 → FY2026 Q3)"), { x: bx(2) + 0.2, y: BY + 1.47, w: bw - 0.3, h: 0.5, fontSize: 9.5, color: G1 });
}
STEP = "문제";
{
  const s = content(T("1 · 증상: 회사 보고서가 말하는 것", "1 · THE SYMPTOM: WHAT H&M’S REPORTS SAY"), T("H&M이 직면한 문제: 매출 정체", "H&M’s problem: stalled sales"), T("출처: H&M FY2025 연간실적 5개년 표 (현지통화 성장률, 매장 수) · FY26: 2026 Q3 보고서, hm_report_quarterly.csv · 물가: FY2023 연간보고서 p.4 ‘구매력 하락’ · 인용: 분기보고서 2026 Q3 p.3 · 연간보고서 FY2025 p.9 · 지수 = FY21을 100으로 이어 계산", "Sources: H&M FY2025 full-year report five-year table (local-currency growth, stores) · FY26: 2026 Q3 report, hm_report_quarterly.csv · inflation: FY2023 annual report p.4 · quotes: interim report 2026 Q3 p.3 · annual report FY2025 p.9 · index chained from FY21 = 100"), "situation");
  tags(s, ["data"]);
  // charts on the right, one shared year axis (no dual axis): growth bars on top, index lines below
  const CX = 6.75, CWR = MX + CW - CX;
  // a white card behind each chart so the two read as separate panels
  card(s, CX - 0.14, 1.12, CWR + 0.14, 1.86);
  card(s, CX - 0.14, 3.06, CWR + 0.14, 2.36);
  // Kaggle years (FY18 Q4 to FY20 Q3) shaded across both charts
  { const cw0 = (CWR - 0.1) * 0.94 / 9, bx = CX + (CWR - 0.1) * 0.03;
    s.addShape(pres.shapes.RECTANGLE, { x: bx, y: 1.5, w: cw0 * 3, h: 1.42, fill: { color: "EFEFF0" }, line: { type: "none" }, objectName: "kaggle-band" });
    s.addShape(pres.shapes.RECTANGLE, { x: bx, y: 3.14, w: cw0 * 3, h: 1.86, fill: { color: "EFEFF0" }, line: { type: "none" }, objectName: "kaggle-band" });
    txt(s, T("캐글 데이터 기간 (매장 감축 직전)", "Kaggle data (just before the cuts)"), { x: bx, y: 1.5, w: cw0 * 3, h: 0.22, fontSize: 8, bold: true, color: G1, align: "center" }); }
  // FY18 to FY26 so the audience sees when the Kaggle data sit (just before the cuts) and when the problem starts
  const yrs = ["FY18", "FY19", "FY20", "FY21", "FY22", "FY23", "FY24", "FY25", T("FY26 1~3Q", "FY26 Q1–3")];
  const growth = [3, 6, -18, 12, 6, -1, 1, 2, 0];
  const sales = [];
  { let v = 100; for (let i = 3; i < growth.length; i++) { if (i > 3) v = v * (1 + growth[i] / 100); sales[i] = Math.round(v * 10) / 10; }
    v = 100; for (let i = 3; i > 0; i--) { v = v / (1 + growth[i] / 100); sales[i - 1] = Math.round(v * 10) / 10; } }
  const st = [4968, 5076, 5018, 4801, 4465, 4369, 4253, 4101, 4023].map((v) => Math.round(v / 4801 * 1000) / 10);
  const plot = { x: 0.03, y: 0.16, w: 0.94, h: 0.66 };
  // sales labels above the line, store labels below, so early years where the lines meet stay readable
  s.addChart([
    { type: pres.charts.LINE, data: [{ name: T("매출 (현지통화, 지수)", "Sales (local currencies, index)"), labels: yrs, values: sales }], options: { chartColors: [RED], lineSize: 2.5, lineDataSymbol: "circle", lineDataSymbolSize: 6, dataLabelPosition: "t" } },
    // stores before FY21 drawn unlabelled (the lines cross there; the counts are on page 10)
    { type: pres.charts.LINE, data: [{ name: T("매장 수 (지수)", "Stores (index)"), labels: yrs, values: st.map((v, i) => (i >= 3 ? v : null)) }], options: { chartColors: [INK], lineSize: 2.5, lineDataSymbol: "circle", lineDataSymbolSize: 6, dataLabelPosition: "b" } },
    { type: pres.charts.LINE, data: [{ name: " ", labels: yrs, values: st.map((v, i) => (i <= 3 ? v : null)) }], options: { chartColors: [INK], lineSize: 2.5, lineDataSymbol: "circle", lineDataSymbolSize: 6, showValue: false } },
  ], chartBase({
    x: CX, y: 3.36, w: CWR - 0.1, h: 1.7, layout: plot,
    valAxisMinVal: 74, valAxisMaxVal: 122, valAxisHidden: true, valGridLine: { style: "none" }, catAxisHidden: true, catAxisLineShow: false,
    showValue: true, dataLabelFormatCode: "0", dataLabelFontSize: 9, showLegend: false,
  }));
  // hand-drawn legend (the unlabelled early-store segment is a third series and must not appear in it)
  txt(s, [{ text: "● ", options: { color: RED } }, { text: T("매출 (현지통화, 지수)     ", "Sales (local currencies, index)     ") }, { text: "● ", options: { color: INK } }, { text: T("매장 수 (지수)", "Stores (index)") }], { x: CX, y: 3.42, w: CWR - 0.1, h: 0.24, fontSize: 10, color: INK, align: "center" });
  txt(s, [{ text: T("특이점: ", "The odd part: "), options: { color: RED } }, { text: T("매장이 줄어도 매출은 버텼다", "stores fell, yet sales held") }, { text: T("  (지수, FY21 = 100)", "  (index, FY21 = 100)"), options: { color: G2, bold: false, fontSize: 9.5 } }], { x: CX, y: 3.14, w: CWR, h: 0.28, fontSize: 11.5, bold: true });
  s.addChart(pres.charts.BAR, hiBars(yrs, growth.map((v) => (v === 0 ? 0.001 : v)), [5, 6, 7, 8]), chartBase({
    x: CX, y: 1.412, w: CWR - 0.1, h: 1.4, layout: { x: 0.03, y: 0.2, w: 0.94, h: 0.58 }, catAxisLabelPos: "low", barDir: "col", barOverlapPct: 100, barGapWidthPct: 90, chartColors: [G3, RED],
    showValue: true, dataLabelPosition: "outEnd", dataLabelFormatCode: "0;-0;;", dataLabelFontSize: 9, catAxisLabelFontSize: 8.5, valAxisHidden: true, valGridLine: { style: "none" }, valAxisMinVal: -34, valAxisMaxVal: 16,
  }));
  txt(s, [{ text: T("매출 성장률", "Sales growth") }, { text: T("  (현지통화, %)", "  (local currencies, %)"), options: { color: G2, bold: false, fontSize: 9.5 } }], { x: CX, y: 1.192, w: CWR, h: 0.28, fontSize: 11.5, bold: true });
  txt(s, T("회색 띠 = 캐글 기간 (FY18 Q4 ~ FY20 Q3). FY21 → FY26 1~3분기: 매장 −16%, 매출 +8%. SEK로는 FY23 이후 감소, 물가를 감안하면 더 약하다.", "Grey band = Kaggle years (FY18 Q4 to FY20 Q3). FY21 → FY26 Q1–3: stores −16%, sales +8%; in SEK down after FY23, weaker after inflation."), { x: CX, y: 5.02, w: CWR - 0.12, h: 0.38, fontSize: 9.5, color: G1 });
  // left: what H&M's own reports say
  const QX = MX, QW = 5.85;
  txt(s, T("H&M 보고서에 따르면", "According to H&M’s reports"), { x: QX, y: 1.4, w: QW, h: 0.35, fontSize: 13, bold: true });
  const Q = [
    [T("작은 우상향도 멈췄다", "Even the small rise has stopped"), T("FY2026 1~3분기 매출 증가 0% (현지통화)", "FY2026 Q1–Q3 sales growth 0% (local currencies)"), "net sales were in line with the first nine months of the previous financial year", T("2026 Q3 보고서 p.3", "2026 Q3 report p.3"), "report_2026q3.jpg", 595 / 842],
    [T("고객은 쉽게 떠날 수 있다", "Customers can leave easily"), T("소비자는 가격에 더 민감해졌고 쉽게 갈아탄다", "Consumers are more price-sensitive and switch easily"), "Consumers are now more price-conscious and inclined to change", T("FY2025 연간보고서 p.9", "FY2025 annual report p.9"), "report_2025ar.jpg", 652 / 850],
  ];
  Q.forEach((q, i) => {
    const y = 1.85 + i * 1.7, CH = 1.55;
    card(s, QX, y, QW, CH);
    s.addShape(pres.shapes.RECTANGLE, { x: QX, y, w: 0.07, h: CH, fill: { color: RED }, line: { type: "none" } });
    // the report's own cover, tucked into the card like a document on the desk
    const ch = 1.35, cw = ch * q[5];
    s.addImage({ path: path.join(PHOTO_DIR, q[4]), x: QX + QW - cw - 0.14, y: y + 0.1, w: cw, h: ch, transparency: 35, altText: T("인용한 H&M 보고서의 표지", "Cover of the quoted H&M report"), objectName: "report-cover", shadow: shadow() });
    const tw = QW - cw - 0.55;
    txt(s, q[0], { x: QX + 0.25, y: y + 0.16, w: tw, h: 0.34, fontSize: 15, bold: true });
    txt(s, q[1], { x: QX + 0.25, y: y + 0.55, w: tw, h: 0.3, fontSize: 11.5, color: INK });
    txt(s, [{ text: `“${q[2]}”`, options: { italic: true } }, { text: `  ${q[3]}`, options: { color: RED, bold: true, fontSize: 9 } }], { x: QX + 0.25, y: y + 0.92, w: tw, h: 0.5, fontSize: 10, color: G1 });
  });
  // the question that drives the rest of the talk: three plain-sentence explanations, each tested later
  const BY = 5.5, BH = 1.4;
  s.addShape(pres.shapes.RECTANGLE, { x: MX, y: BY, w: CW, h: BH, fill: { color: RED }, line: { type: "none" }, objectName: "key-question" });
  txt(s, T("매장이 줄었는데 매출은 왜 버텼을까? 버틴 이유가 곧 성장의 재료다", "Why did sales hold with fewer stores? What holds sales is also what grows them"), { x: MX + 0.25, y: BY + 0.07, w: CW - 0.4, h: 0.38, fontSize: T(17, 15.5), bold: true, color: WHITE, valign: "middle" });
  const EXPL = [
    T("① 유지: 닫힌 매장의 기존 고객이 따라왔다", "① Retention: existing customers followed closed stores"),
    T("② 신규 고객: 들어오고 다시 왔다", "② New customers: came in and came back"),
    T("③ 객단가: 같은 고객이 더 많이·더 비싸게 샀다", "③ Spend: customers bought more or paid more"),
  ];
  const eg = 0.15, ew = (CW - 0.5 - eg * 2) / 3;
  EXPL.forEach((e, i) => s.addText(e, { shape: pres.shapes.ROUNDED_RECTANGLE, rectRadius: 0.06, x: MX + 0.25 + i * (ew + eg), y: BY + 0.5, w: ew, h: 0.46, fill: { color: WHITE }, line: { type: "none" }, fontSize: T(11, 10.5), bold: true, color: RED, align: "center", valign: "middle", margin: [0, 0.08, 0, 0.08], objectName: "explanation-" + (i + 1) }));
  txt(s, T("→ 셋을 확인하면 건강하게 버틴 건지, 성장할 재료가 남았는지가 함께 답해진다. 고객별 기록이 필요하다. 보고서엔 있나?", "→ Checking them shows whether sales held for a healthy reason and whether growth is left. Do the reports have customer data?"), { x: MX + 0.25, y: BY + 1.0, w: CW - 0.4, h: 0.36, fontSize: T(13, 12), bold: true, color: "FFD9DC", valign: "middle" });
}
{
  // the report data card: what we collected, what H&M writes about, and a whole-text search (analysis/hm_report_corpus.py)
  const s = content(T("1 · 보고서로 가릴 수 있나", "1 · CAN THE REPORTS TELL?"), T("보고서로는 세 가설 중 어느 것인지 가릴 수 없다", "The reports can’t tell which of the three hypotheses holds"), T("analysis/hm_report_corpus.py · hm_report_statements_full.csv · 한계: 진술 추출·분류는 사람이 읽고 판단(주관 가능), 키워드 검색은 다른 표현을 놓칠 수 있음", "analysis/hm_report_corpus.py · hm_report_statements_full.csv · limits: statements were extracted and classified by reading (judgement involved); keyword search can miss other wording"), "reports");
  tags(s, ["data"]);
  // three equal columns; every column: subheading, chart (centred), explanation (bottom-aligned 15 pt above the red band)
  const gap = 0.35, colW = (CW - gap * 2) / 3, colX = [0, 1, 2].map((i) => MX + i * (colW + gap));
  const BAND = 6.05, EXP_DX = 10 / 72, EXP_B = BAND - 15 / 72 - 10 / 72, EXP_T = 4.5 - 10 / 72, EXP_H = EXP_B - EXP_T; // explanations: 10 pt up and 10 pt right
  const sub = (i, t) => {
    const x = colX[i];
    s.addText(String(i + 1), { shape: pres.shapes.OVAL, x, y: 1.36, w: 0.36, h: 0.36, fill: { color: RED }, line: { type: "none" }, fontSize: 13, bold: true, color: WHITE, align: "center", valign: "middle", margin: 0 });
    txt(s, t, { x: x + 0.48, y: 1.33, w: colW - 0.48, h: 0.42, fontSize: 14.5, bold: true, valign: "middle" });
    s.addShape(pres.shapes.LINE, { x, y: 1.84, w: colW, h: 0, line: { color: INK, width: 1.25 } });
  };
  // ① corpus grid: fiscal year x report type
  sub(0, T("무엇을 모았나", "What we collected"));
  const lab = 1.05, cw = 0.3, gw = lab + 9 * cw, gx = colX[0] + (colW - gw) / 2;
  ["18", "19", "20", "21", "22", "23", "24", "25", "26"].forEach((y, i) => txt(s, "FY" + y, { x: gx + lab + i * cw - 0.03, y: 2.02, w: cw + 0.06, h: 0.22, fontSize: 7.5, color: G2, align: "center" }));
  const rows = [[T("연간보고서", "Annual"), T("8권 · 평균 99쪽", "8 · 99 pp avg"), "annual"], [T("연간실적", "Full-year"), T("8권 · 평균 29쪽", "8 · 29 pp avg"), "full"], [T("분기보고서", "Interim"), T("27권 · 평균 25쪽", "27 · 25 pp avg"), "q"]];
  rows.forEach((r, ri) => {
    const y = 2.36 + ri * 0.6;
    txt(s, [{ text: r[0], options: { bold: true, breakLine: true } }, { text: r[1], options: { fontSize: 8.5, color: G2 } }], { x: gx, y: y - 0.05, w: lab, h: 0.44, fontSize: 10.5 });
    for (let i = 0; i < 9; i++) {
      const x = gx + lab + i * cw + 0.03, w = cw - 0.06;
      if (r[2] === "q") for (let k = 0; k < 3; k++) s.addShape(pres.shapes.RECTANGLE, { x, y: y + k * 0.115, w, h: 0.09, fill: { color: INK }, line: { type: "none" } });
      else if (i < 8) s.addShape(pres.shapes.RECTANGLE, { x, y, w, h: 0.32, fill: { color: INK }, line: { type: "none" } });
      else s.addShape(pres.shapes.RECTANGLE, { x, y, w, h: 0.32, fill: { color: WHITE }, line: { color: G3, width: 0.75, dashType: "dash" } });
    }
  });
  // Kaggle overlap: 2018-09 (FY18 Q4) to 2020-09 (FY20 Q3)
  const kx0 = gx + lab + 0.75 * cw, kx1 = gx + lab + 2.75 * cw;
  s.addShape(pres.shapes.RECTANGLE, { x: kx0, y: 4.08, w: kx1 - kx0, h: 0.07, fill: { color: RED }, line: { type: "none" } });
  txt(s, T("Kaggle 거래와 겹치는 기간 (진술 304건)", "Overlap with the Kaggle data (304 statements)"), { x: kx0, y: 4.16, w: 3.0, h: 0.24, fontSize: 8.5, color: RED, bold: true });
  txt(s, [
    { text: T("43권 · 1,688쪽 · 약 87만 단어, 빈 분기 없음", "43 reports · 1,688 pages · ~870k words, no gaps"), options: { bold: true, fontSize: 11.5, color: INK, breakLine: true } },
    { text: T("목적: 상장사 의무 공시, 독자는 투자자", "Purpose: mandatory investor disclosure"), options: { bold: true, color: RED, breakLine: true } },
    { text: T("연간보고서: 전략, CEO 서한, 지속가능성, 재무", "Annual: strategy, CEO letter, sustainability, accounts"), options: { breakLine: true } },
    { text: T("연간실적: 4분기·연간 숫자, 다음 해 계획", "Full-year: Q4 and annual figures, next-year plan"), options: { breakLine: true } },
    { text: T("분기보고서: 매출, 마진·할인, 매장 개점·폐점", "Interim: sales, margins, store openings and closures") },
  ], { x: colX[0] + EXP_DX, y: EXP_T, w: colW, h: EXP_H, fontSize: 10, color: G1, valign: "bottom", paraSpaceAfter: 2 });
  // ② topic mix of the 952 statements
  sub(1, T("H&M은 무엇을 말하나", "What H&M writes about"));
  // share of each topic group among that year's statements (%), customers at the bottom in red
  const fyl = ["FY18", "FY19", "FY20", "FY21", "FY22", "FY23", "FY24", "FY25", T("FY26*", "FY26*")];
  const SH = [
    [T("고객", "Customers"), [5.6, 15.7, 11.0, 15.3, 9.9, 9.8, 6.2, 9.6, 6.7]],
    [T("매장", "Stores"), [20.6, 16.5, 17.3, 18.6, 20.7, 19.6, 19.6, 23.5, 24.4]],
    [T("채널", "Channels"), [26.2, 27.0, 29.1, 21.2, 20.7, 20.6, 23.2, 16.5, 22.2]],
    [T("매출", "Sales"), [14.0, 14.8, 5.5, 8.5, 9.9, 12.7, 12.5, 9.6, 15.6]],
    [T("코로나", "COVID"), [0, 0, 17.3, 14.4, 1.8, 0, 0, 0, 0]],
    [T("기타", "Other"), [33.6, 26.1, 19.7, 22.0, 36.9, 37.3, 38.4, 40.9, 31.1]],
  ];
  const c2 = { x: colX[1], y: 1.98, w: colW, h: 2.42 }, pl = { x: 0.07, y: 0.12, w: 0.91, h: 0.62 };
  s.addChart(pres.charts.BAR, SH.map((g) => ({ name: g[0], labels: fyl, values: g[1] })), chartBase(Object.assign({}, c2, {
    layout: pl, barDir: "col", barGrouping: "stacked", barGapWidthPct: 35, chartColors: [RED, INK, G1, G3, "7B72B4", "E6E6E6"],
    valAxisHidden: true, valGridLine: { style: "none" }, valAxisMaxVal: 100, valAxisMinVal: 0, catAxisLabelFontSize: 8,
    showLegend: true, legendPos: "b", legendFontSize: 8.5,
  })));
  // customer share above each column (columns sit at equal steps inside the plot area)
  SH[0][1].forEach((v, i) => {
    const cx = c2.x + c2.w * (pl.x + pl.w * (i + 0.5) / 9);
    txt(s, v.toFixed(0), { x: cx - 0.2, y: c2.y + c2.h * pl.y - 0.22, w: 0.4, h: 0.2, fontSize: 8.5, bold: true, color: RED, align: "center" });
  });
  txt(s, [
    { text: T("고객 관련은 98건(10%)뿐", "Customers: only 98 statements (10%)"), options: { bold: true, fontSize: 11.5, color: INK, breakLine: true } },
    { text: T("막대 = 해마다 주제 비중, 위 숫자 = 고객 비중(%)", "Bars = topic share each year; top number = customers (%)"), options: { breakLine: true } },
    { text: T("고객 FY19·21 15% → FY24 6% · 코로나는 FY20–21만", "Customers 15% (FY19, 21) → 6% (FY24); COVID FY20–21"), options: { breakLine: true } },
    { text: T("* FY26은 1~3분기 보고서 3권", "* FY26 = three interim reports only") },
  ], { x: colX[1] + EXP_DX, y: EXP_T, w: colW, h: EXP_H, fontSize: 10, color: G1, valign: "bottom", paraSpaceAfter: 2 });
  // ③ collocation: the word right after "customer(s)" in the full text of all 43 reports
  sub(2, T("H&M은 고객을 어떤 말로 말하나", "How H&M talks about customers"));
  const cl = [T("offering 고객 제안", "offering"), T("experience 경험", "experience"), T("loyalty 충성도", "loyalty"), T("behaviour 행동", "behaviour"), T("needs 요구", "needs"), T("expectations 기대", "expectations"), T("journeys 여정", "journeys"), T("base 기반", "base"), T("retention 유지", "retention"), T("lifetime 생애가치", "lifetime"), T("frequency 빈도", "frequency"), T("churn 이탈", "churn")];
  const cv = [226, 149, 64, 46, 33, 32, 23, 13, 0.001, 0.001, 0.001, 0.001];
  const c3W = colW;
  s.addChart(pres.charts.BAR, hiBars(cl, cv, [8, 9, 10, 11]), chartBase({ x: colX[2], y: 1.98, w: c3W, h: 2.42, barDir: "bar", barOverlapPct: 100, barGapWidthPct: 35, chartColors: [G3, RED], catAxisOrientation: "maxMin", showValue: true, dataLabelPosition: "outEnd", dataLabelFormatCode: "0;-0;;", dataLabelFontSize: 9, valAxisHidden: true, valGridLine: { style: "none" }, valAxisMaxVal: 260, catAxisLabelFontSize: 8, catAxisLabelFrequency: 1, layout: { x: 0.36, y: 0.17, w: 0.56, h: 0.81 }, showTitle: true, title: T("‘customer’ 바로 뒤에 오는 단어 (43권 전문, 회)", "Word right after ‘customer’ (all 43 reports, count)"), titleFontSize: 9.5 }));
  txt(s, [
    { text: T("세 가설을 가릴 숫자가 없다", "No figure to test any of the three"), options: { bold: true, fontSize: 11.5, color: INK, breakLine: true } },
    { text: T("1위 offering = 개선 대상 상위 3, FY25엔 1위 (부록 R)", "Top word ‘offering’: top-3 improvement target (App. R)"), options: { bold: true, color: RED, breakLine: true } },
    { text: T("① 옮겨 갔나: 고객별 기록 없음, 회원 수만", "① Moved on? No per-customer data"), options: { breakLine: true } },
    { text: T("② 새 고객: 신규 고객 수 없음", "② New customers? No count of new customers"), options: { breakLine: true } },
    { text: T("③ 더 많이·비싸게: 객단가 0회 (부록 Q)", "③ Paid more? Spend per visit: 0 hits (App. Q)") },
  ], { x: colX[2] + EXP_DX, y: EXP_T, w: colW, h: EXP_H, fontSize: 10, color: G1, valign: "bottom", paraSpaceAfter: 2 });
  // takeaway band
  s.addShape(pres.shapes.RECTANGLE, { x: MX, y: BAND, w: CW, h: 0.82, fill: { color: RED }, line: { type: "none" }, objectName: "key-reports" });
  txt(s, [
    { text: T("투자자용 공시라 매출·매장·채널을 말하고, 고객 지표는 공개하지 않는다", "Written for investors: sales, stores and channels, but no customer metrics disclosed"), options: { bold: true, breakLine: true } },
    { text: T("→ 회사 안에는 있겠지만 밖에서는 볼 수 없다. 그래서 H&M이 공개한 Kaggle 고객 거래 표본으로 빠진 고객 지표를 재고, 정체의 초기 신호를 찾는다", "→ H&M may track them internally, but outsiders can’t. So we measure the missing customer metrics on H&M’s public Kaggle sample and look for an early signal of the stall"), options: { bold: true, color: "FFD9DC", fontSize: T(13, 12) } },
  ], { x: MX + 0.25, y: BAND, w: CW - 0.4, h: 0.82, fontSize: T(17, 15.5), color: WHITE, valign: "middle" });
}
sec(T("Part 2 Kaggle 데이터와 단서", "Part 2 Kaggle data and the first clue"));
const DV2 = divider("PART 2", T("Kaggle 데이터와 단서", "Kaggle data and the first clue"), T("보고서에 없는 고객 지표를 H&M이 공개한\n고객 거래 표본(Kaggle)으로 잰다.", "We measure the customer metrics the reports leave out on H&M’s public customer-level sample on Kaggle."), "part2",
  T("두 번째 파트는 데이터입니다. 이 데이터는 매장 감축 직전 2년을 담고 있어서 감축기 자체는 볼 수 없습니다. 대신 감축 직전에 성장 레버가 이미 건강했는지를 봅니다. 증명이 아니라 추론입니다. 넘김: 이제 [발표자 2]가 데이터와 첫 단서를 설명하겠습니다.", "Part two is the data. It covers the two years just before the store cuts, so we cannot watch the years of store cuts themselves. Instead we ask whether the growth levers were already healthy before them: an inference, not a proof. Handoff: [Speaker 2] will now walk you through the data and the first clue."));
{
  // approach in one picture: data before the cuts → the problem after them, read on three levers; inference, not proof
  const s = DV2, y0 = 5.55, bw = 2.55, bh = 0.62, x0 = MX, x1 = MX + bw + 0.75;
  [[x0, T("2018–20 · Kaggle", "2018–20 · Kaggle"), T("고객별 거래 · 매장 감축 직전", "customer purchases · before the cuts"), WHITE, INK],
   [x1, T("2021–26 · 보고서", "2021–26 · Reports"), T("매장 −16% · 매출 정체", "stores −16% · sales stalled"), INK, WHITE]].forEach(([x, h, t, f, c]) => {
    s.addShape(pres.shapes.RECTANGLE, { x, y: y0, w: bw, h: bh, fill: { color: f }, line: { color: INK, width: 1 }, objectName: "approach-box" });
    txt(s, [{ text: h, options: { bold: true, breakLine: true } }, { text: t, options: { fontSize: 9.5 } }], { x: x + 0.12, y: y0, w: bw - 0.2, h: bh, fontSize: 11.5, color: c, valign: "middle" });
  });
  s.addShape(pres.shapes.RIGHT_ARROW, { x: x0 + bw + 0.1, y: y0 + 0.16, w: 0.55, h: 0.3, fill: { color: RED }, line: { type: "none" } });
  txt(s, T("추론", "infer"), { x: x0 + bw, y: y0 - 0.26, w: 0.75, h: 0.24, fontSize: 9.5, bold: true, color: RED, align: "center" });
  txt(s, [{ text: T("세 축: ", "Three levers: "), options: { bold: true } }, { text: T("① 기존 고객 유지 · ② 신규 고객(유입·재구매) · ③ 객단가(물량·가격)", "① existing-customer retention · ② new customers (come in, come back) · ③ spend (volume, price)"), options: { breakLine: true } },
    { text: T("감축 직전의 상태에서 지금의 정체를 미리 보여 준 신호를 찾는다. 증명이 아니라 추론이다", "From the state right before the cuts we look for an early signal of today’s stall: inference, not proof"), options: { color: G1, fontSize: 10.5 } }],
    { x: MX, y: y0 + bh + 0.12, w: 5.9, h: 0.6, fontSize: 11.5, color: INK });
}
STEP = "데이터";
// pictograms for the three files: document = transactions, person = customers, garment = articles
function fileIcon(s, kind, x, y) {
  if (kind === "doc") {
    const w = 0.46, h = 0.58, f = 0.14;
    s.addShape(pres.shapes.CUSTOM_GEOMETRY, { x, y, w, h, fill: { color: INK }, line: { type: "none" }, points: [{ x: 0, y: 0 }, { x: w - f, y: 0 }, { x: w, y: f }, { x: w, y: h }, { x: 0, y: h }, { close: true }], objectName: "icon-document" });
    for (let k = 0; k < 3; k++) s.addShape(pres.shapes.RECTANGLE, { x: x + 0.09, y: y + 0.23 + k * 0.1, w: k === 2 ? 0.17 : 0.28, h: 0.035, fill: { color: WHITE }, line: { type: "none" } });
  } else if (kind === "person") {
    s.addShape(pres.shapes.OVAL, { x: x + 0.12, y, w: 0.23, h: 0.23, fill: { color: INK }, line: { type: "none" }, objectName: "icon-person" });
    s.addShape(pres.shapes.ROUND_2_SAME_RECTANGLE, { x: x + 0.03, y: y + 0.26, w: 0.42, h: 0.32, fill: { color: INK }, line: { type: "none" } });
  } else {
    const w = 0.56, h = 0.52, P = [[0.32, 0], [0.5, 0.1], [0.68, 0], [1, 0.2], [0.87, 0.45], [0.77, 0.39], [0.77, 1], [0.23, 1], [0.23, 0.39], [0.13, 0.45], [0, 0.2]];
    s.addShape(pres.shapes.CUSTOM_GEOMETRY, { x: x - 0.04, y: y + 0.03, w, h, fill: { color: INK }, line: { type: "none" }, points: P.map((p) => ({ x: p[0] * w, y: p[1] * h })).concat([{ close: true }]), objectName: "icon-garment" });
  }
}
// section heading used on both data slides
function dataHead(s, x, y, w, t) {
  s.addShape(pres.shapes.RECTANGLE, { x, y: y + 0.06, w: 0.1, h: 0.24, fill: { color: RED }, line: { type: "none" } });
  txt(s, t, { x: x + 0.2, y, w: w - 0.2, h: 0.36, fontSize: 15, bold: true, valign: "middle" });
  s.addShape(pres.shapes.LINE, { x, y: y + 0.42, w, h: 0, line: { color: INK, width: 1 } });
}
{
  // slide A: the three files, their columns and data types, joined around the transactions
  const s = content(T("2 · Kaggle 데이터: H&M이 공개한 거래 표본", "2 · KAGGLE DATA: H&M’S PUBLIC TRANSACTION SAMPLE"), T("구매 기록 3,179만 건(18.09~20.09): 매장 감축 직전 2년의 고객 거래", "31.8M records (Sep 2018–Sep 2020): two years before the cuts"), T("Kaggle ‘H&M Personalized Fashion Recommendations’ (2022) · 거래 기간 2018-09-20 ~ 2020-09-22 · 비상업·학술 이용, 재배포 불가 · 자료형 = 각 열에 담긴 값의 종류 · analysis/hm_data_dictionary.csv · hm_profile.py", "Kaggle ‘H&M Personalized Fashion Recommendations’ (2022) · transactions 2018-09-20 to 2020-09-22 · non-commercial academic use, no redistribution · data type = the kind of value in each column · analysis/hm_data_dictionary.csv · hm_profile.py"), "datacard");
  tags(s, ["data"]);
  steps(s, T("분석 전에 표와 열의 상태부터 확인했다", "Check every table and column before analysing"), [T("세 표의 행 수·기간·연결 키 확인", "Rows, period and join keys of the three tables"), T("37개 열의 자료형·결측·고유값", "Data type, missing, distinct values: 37 columns"), T("영수증이 없어 구매 1회 = 고객 × 날짜로 정의", "No receipt ID: one purchase = customer × day"), T("공식 정의가 없는 값은 ‘가정’으로 표시", "Values with no official definition marked as assumptions")], T("데이터 프로파일", "Data profile"), true);
  const F = [
    { icon: "person", name: T("고객", "Customers"), file: "customers.csv", rows: "1,371,980", unit: T("1행 = 등록 고객 1명", "1 row = 1 customer"), ncol: 7, key: 0,
      cols: [["customer_id", T("문자열(해시)", "string (hash)")], ["FN", T("실수(1/빈칸)", "float (1/blank)")], ["Active", T("실수(1/빈칸)", "float (1/blank)")], ["club_member_status", T("범주", "category")], ["fashion_news_frequency", T("범주", "category")], ["age", T("정수", "int")], ["postal_code", T("문자열(해시)", "string (hash)")]] },
    { icon: "doc", name: T("거래", "Sales"), file: "transactions_train.csv", rows: "31,788,324", unit: T("1행 = 상품 1개 구매", "1 row = 1 item bought"), ncol: 5, key: -1,
      cols: [["t_dat", T("날짜", "date")], ["customer_id", T("문자열(해시)", "string (hash)")], ["article_id", T("문자열(10자리)", "string (10 digits)")], ["price", T("실수(변환값)", "float (transformed)")], ["sales_channel_id", T("정수(1, 2)", "int (1, 2)")]] },
    { icon: "garment", name: T("상품", "Articles"), file: "articles.csv", rows: "105,542", unit: T("1행 = 상품 1개", "1 row = 1 article"), ncol: 25, key: 0,
      cols: [["article_id", T("문자열(10자리)", "string (10 digits)")], ["product_code · prod_name", T("문자열", "string")], ["product_group_name", T("범주", "category")], [T("…_no / …_name × 10쌍", "…_no / …_name × 10 pairs"), T("정수·문자 + 범주", "int, string + category")], ["detail_desc", T("문자열(설명)", "string (text)")]],
      note: T("10쌍: 유형·무늬·색상·명도·색 계열·부서·라인·라인 그룹·섹션·의류 그룹", "10 pairs: type, pattern, colour, lightness, colour family, department, line, line group, section, garment group") },
  ];
  const cw = 3.4, cg = (CW - cw * 3) / 2, cy = 2.42 + 10 / 72, ch = 3.9; // cards, tables and join keys sit 10 pt lower for even top and bottom space
  const rowY = (i) => cy + 1.42 + 0.27 * (i + 1);
  F.forEach((f, i) => {
    const x = MX + i * (cw + cg);
    card(s, x, cy, cw, ch, i === 1 ? { fill: WHITE, line: INK, lineW: 1.5 } : {});
    fileIcon(s, f.icon, x + 0.22, cy + 0.18);
    txt(s, f.name, { x: x + 0.05, y: cy + 0.8, w: 0.85, h: 0.24, fontSize: 10, bold: true, align: "center" });
    txt(s, f.file, { x: x + 0.95, y: cy + 0.1, w: cw - 1.05, h: 0.24, fontSize: 9.5, color: G2 });
    txt(s, f.rows, { x: x + 0.95, y: cy + 0.32, w: cw - 1.05, h: 0.45, fontSize: 22, bold: true, fontFace: "+mn-lt" });
    txt(s, [{ text: f.unit, options: { bold: true, color: RED } }, { text: T(`  ·  열 ${f.ncol}개`, `  ·  ${f.ncol} cols`), options: { color: G1 } }], { x: x + 0.95, y: cy + 0.78, w: cw - 1.05, h: 0.26, fontSize: 10.5 });
    const rows = [[{ text: T("열 이름", "Column"), options: { bold: true, fill: { color: BG2 } } }, { text: T("자료형", "Data type"), options: { bold: true, fill: { color: BG2 } } }]].concat(
      f.cols.map((c) => {
        const isKey = c[0] === "customer_id" || c[0] === "article_id";
        return [{ text: c[0], options: { fontFace: "Consolas", bold: isKey, color: isKey ? RED : INK } }, { text: c[1], options: { color: isKey ? RED : G1 } }];
      }));
    s.addTable(rows, { x: x + 0.15, y: cy + 1.42, w: cw - 0.3, colW: [(cw - 0.3) * 0.6, (cw - 0.3) * 0.4], fontSize: 9, color: INK, border: { type: "solid", pt: 0.5, color: LINE }, margin: [0.02, 0.05, 0.02, 0.05], valign: "middle", rowH: 0.27 });
    if (f.note) txt(s, f.note, { x: x + 0.15, y: rowY(f.cols.length) + 0.08, w: cw - 0.3, h: 0.45, fontSize: 8.5, italic: true, color: G2 });
  });
  // join keys: lines run from the key row in the transactions table to the key row in each side table
  [["customer_id", 0, 1, 0], ["article_id", 1, 2, 0]].forEach(([key, li, ti, side]) => {
    const yT = rowY(ti) + 0.135, ySide = rowY(side) + 0.135;
    const leftCardRight = MX + (li + 1) * cw + li * cg - 0.15, rightCardLeft = MX + (li + 1) * (cw + cg) + 0.15;
    const yL = key === "customer_id" ? ySide : yT, yR = key === "customer_id" ? yT : ySide;
    const mx = (leftCardRight + rightCardLeft) / 2;
    s.addShape(pres.shapes.LINE, { x: leftCardRight, y: yL, w: mx - leftCardRight, h: 0, line: { color: RED, width: 1.75 } });
    s.addShape(pres.shapes.LINE, { x: mx, y: Math.min(yL, yR), w: 0, h: Math.abs(yR - yL), line: { color: RED, width: 1.75 } });
    s.addShape(pres.shapes.LINE, { x: mx, y: yR, w: rightCardLeft - mx, h: 0, line: { color: RED, width: 1.75 } });
    s.addText([{ text: key, options: { bold: true, breakLine: true } }, { text: T("N : 1 · 100% 일치", "N:1 · 100%"), options: { fontSize: 7.5, color: G1 } }], { shape: pres.shapes.ROUNDED_RECTANGLE, rectRadius: 0.08, x: mx - 0.46, y: Math.min(yL, yR) - 0.55, w: 0.92, h: 0.44, fill: { color: WHITE }, line: { color: RED, width: 1 }, fontSize: 8.5, color: RED, align: "center", valign: "middle", margin: 0, objectName: "join-" + key });
  });
}
{
  // slide B: how we read the data (left) → what that lets us estimate (right), and what it cannot show
  const s = content(T("2 · Kaggle 데이터: 상태와 쓰임", "2 · KAGGLE DATA: STATE AND USE"), T("가정 넷을 두고 읽고, 빠진 고객 지표 셋을 잰다", "Four assumptions, three customer metrics to measure"), T("analysis/hm_data_dictionary.csv · hm_profile.py · 가정 = 공식 정의가 없어 우리가 정한 해석 · 그룹 = H&M 연간실적 FY2018–20 (매출 SEK, 성장률 현지 통화) · 캐글 기간 = FY18 Q4 ~ FY20 Q3 · 그룹 매출과 캐글 매출(상대값)은 직접 비교하지 않음", "analysis/hm_data_dictionary.csv · hm_profile.py · assumption = our reading where no official definition exists · group = H&M full-year reports FY2018–20 (sales in SEK, growth in local currencies) · Kaggle period = FY18 Q4 to FY20 Q3 · group sales and Kaggle sales (relative) not compared directly"), "datastate");
  tags(s, ["data", "asm"]);
  const LX = MX, LW = 6.35;
  dataHead(s, LX, 1.4, LW, T("데이터의 상태: 사실 → 어떻게 읽었나", "State of the data: fact → how we read it"));
  // [assumption?, fact, fact note, reading, reading note]
  const ST = [
    [false, T("결측이 거의 없다", "Almost no missing values"), T("거래 0%, 나이 1.2%", "transactions 0%, age 1.2%"), T("그대로 사용", "Used as is"), ""],
    [true, T("FN·Active 65% 빈칸, 값은 1뿐", "FN, Active: 65% blank, only 1s"), T("FN = 패션 뉴스 수신, Active = 활성 표시", "FN = fashion-news opt-in, Active = active flag"), T("빈칸 = 0", "Blank = 0"), T("미수신·비활성으로 봄 (분석엔 안 씀)", "no opt-in, not active (not used)")],
    [true, T("영수증 번호가 없다", "No receipt ID"), T("한 번에 산 상품을 묶을 수 없음", "items bought together can’t be grouped"), T("같은 고객·같은 날 = 1회", "Customer × day = 1 visit"), T("구매 908만 회", "9.08M purchase visits")],
    [true, T("채널 1·2의 정의가 없다", "Channels 1, 2 undefined"), T("공식 설명 없음", "no official description"), T("1 = 매장, 2 = 온라인", "1 = store, 2 = online"), T("표본 행의 70%가 2", "70% of rows are 2")],
    [true, T("가격이 변환된 값이다", "Prices are transformed"), T("실제 통화가 아님", "not a real currency"), T("비율로만 읽음", "Ratios only"), T("객단가는 변화율만", "spend: change only")],
  ];
  const fw = 2.85, aw = 0.9, gap = 0.1, rx = LX + fw + gap + aw + gap, rw = LX + LW - rx, rh = 0.7;
  ST.forEach((r, i) => {
    const y = 1.98 + i * 0.93, asm = r[0], c = asm ? RED : INK;
    s.addShape(pres.shapes.RECTANGLE, { x: LX, y, w: fw, h: rh, fill: { color: BG2 }, line: { type: "none" }, objectName: "fact-" + (i + 1) });
    txt(s, [{ text: r[1], options: { bold: true, breakLine: true } }, { text: r[2], options: { fontSize: 9.5, color: G1 } }], { x: LX + 0.12, y, w: fw - 0.18, h: rh, fontSize: 12.5, valign: "middle" });
    s.addText(asm ? T("가정", "ASSUMED") : "", { shape: pres.shapes.RIGHT_ARROW, x: LX + fw + gap, y: y + 0.13, w: aw, h: rh - 0.26, fill: { color: c }, line: { type: "none" }, fontSize: T(11, 8.5), bold: true, color: WHITE, align: "center", valign: "middle", margin: 0, objectName: asm ? "arrow-assumption" : "arrow-data" });
    txt(s, [{ text: r[3], options: { bold: true, color: c, breakLine: !!r[4] } }].concat(r[4] ? [{ text: r[4], options: { fontSize: 9.5, color: G1 } }] : []), { x: rx, y, w: rw, h: rh, fontSize: 13.5, valign: "middle" });
  });
  txt(s, T("채널 가정의 근거: 매장이 닫힌 2020-04에 채널 1 거래는 0건, 채널 2가 100% → 1 = 매장, 2 = 온라인", "Why 1 = store: in April 2020, with stores shut, channel 1 had 0 rows and channel 2 had 100%"), { x: LX, y: 6.5, w: LW, h: 0.3, fontSize: 9.5, color: G1 });
  // the flow from the state of the data to what it lets us estimate
  const FX = LX + LW + 0.1;
  s.addShape(pres.shapes.RIGHT_ARROW, { x: FX, y: 3.15, w: 0.55, h: 0.9, fill: { color: INK }, line: { type: "none" }, objectName: "flow-arrow" });
  // right: three photo cards with pictograms
  const RX = FX + 0.65, RW = MX + CW - RX;
  dataHead(s, RX, 1.4, RW, T("이 데이터로 재는 것", "What this data lets us measure"));
  // pictogram in a black circle; k scales every offset, so the icon stays proportional
  const pic = (kind, x, y, k) => {
    const D = 0.62 * k;
    s.addShape(pres.shapes.OVAL, { x, y, w: D, h: D, fill: { color: INK }, line: { color: WHITE, width: 1.5 } });
    if (kind === "replay") {
      // thick three-quarter ring, open at the upper left, arrowhead at the top pointing left
      const S = 0.4 * k, cx = 0.54, cy = 0.56, Ro = 0.4, Ri = 0.22, pts = [];
      for (let a = 180; a <= 450; a += 10) pts.push({ x: (cx + Ro * Math.cos(a * Math.PI / 180)) * S, y: (cy - Ro * Math.sin(a * Math.PI / 180)) * S });
      const mid = cy - (Ro + Ri) / 2;
      pts.push({ x: cx * S, y: (cy - Ro - 0.12) * S }, { x: (cx - 0.34) * S, y: mid * S }, { x: cx * S, y: (cy - Ri + 0.12) * S });
      for (let a = 450; a >= 180; a -= 10) pts.push({ x: (cx + Ri * Math.cos(a * Math.PI / 180)) * S, y: (cy - Ri * Math.sin(a * Math.PI / 180)) * S });
      pts.push({ close: true });
      s.addShape(pres.shapes.CUSTOM_GEOMETRY, { x: x + 0.1 * k, y: y + 0.09 * k, w: S, h: S, fill: { color: WHITE }, line: { type: "none" }, points: pts, objectName: "icon-replay" });
    } else if (kind === "person") {
      s.addShape(pres.shapes.OVAL, { x: x + 0.23 * k, y: y + 0.11 * k, w: 0.16 * k, h: 0.16 * k, fill: { color: WHITE }, line: { type: "none" }, objectName: "icon-person" });
      s.addShape(pres.shapes.ROUND_2_SAME_RECTANGLE, { x: x + 0.17 * k, y: y + 0.29 * k, w: 0.28 * k, h: 0.2 * k, fill: { color: WHITE }, line: { type: "none" } });
    } else {
      s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: x + 0.1 * k, y: y + 0.19 * k, w: 0.42 * k, h: 0.25 * k, rectRadius: 0.03 * k, fill: { color: WHITE }, line: { type: "none" }, objectName: "icon-money" });
      s.addText(T("₩", "$"), { shape: pres.shapes.OVAL, x: x + 0.23 * k, y: y + 0.21 * k, w: 0.16 * k, h: 0.2 * k, fill: { color: INK }, line: { type: "none" }, fontSize: 7 * k, bold: true, color: WHITE, align: "center", valign: "middle", margin: 0 });
    }
  };
  const ES = [
    ["replay", "est_repeat.jpg", "①", T("재구매율·구매 주기", "Repurchase, cycle"), T("90일 재구매율,\n다시 오기까지 걸린 날", "90-day repurchase,\ndays to the next visit")],
    ["person", "est_newbuyer.jpg", "②", T("신규 구매 고객 수", "New buyers"), T("처음 산 고객 수와\n그 추이", "first-time buyers\nand their trend")],
    ["money", "est_spend.jpg", "③", T("객단가", "Spend per visit"), T("1회 구매액의\n변화율 (상대값)", "change only\n(prices transformed)")],
  ];
  const eg = 0.12, ew = (RW - eg * 2) / 3, ey = 1.98, eh = 2.12;
  ES.forEach((e, i) => {
    const x = RX + i * (ew + eg);
    s.addShape(pres.shapes.RECTANGLE, { x, y: ey, w: ew, h: eh, fill: { color: BG2 }, line: { type: "none" }, objectName: "estimate-card" });
    const PK = 1.5, PD = 0.62 * PK; // 1.5x pictogram, centred across the card, 10 pt lower than before
    pic(e[0], x + (ew - PD) / 2, ey + 0.12 + 10 / 72, PK);
    txt(s, e[2], { x: x + ew - 0.55, y: ey + 0.1, w: 0.45, h: 0.45, fontSize: 20, bold: true, color: G3, align: "right" });
    txt(s, e[3], { x: x + 0.1, y: ey + 1.24, w: ew - 0.15, h: 0.45, fontSize: 12, bold: true, color: INK, valign: "top" });
    txt(s, e[4], { x: x + 0.1, y: ey + 1.66, w: ew - 0.15, h: 0.42, fontSize: 9.5, color: G1, valign: "top" });
  });
  txt(s, T("그래서 묻는 것: 감축 직전, 성장의 재료(유지·유입·객단가)는 건강했나", "So the question: just before the cuts, were the growth levers healthy?"), { x: RX, y: ey + eh + 0.05, w: RW, h: 0.25, fontSize: 9.5, italic: true, color: G2 });
  // the group in the same years: sales still growing, store count at its peak (just before the cuts)
  txt(s, T("캐글 기간 = 매장 감축 직전, 매출이 성장하던 때", "Kaggle years = just before the cuts, sales still growing"), { x: RX, y: 4.42, w: RW, h: 0.26, fontSize: 11.5, bold: true });
  const gc = (t, o) => ({ text: t, options: Object.assign({ border: [{ type: "none" }, { type: "none" }, { pt: 0.5, color: LINE }, { type: "none" }] }, o || {}) });
  const hi = { bold: true }, pk = { bold: true, color: RED };
  s.addTable([
    [gc(""), gc("FY2018", { bold: true, color: G1 }), gc("FY2019", { bold: true, color: G1 }), gc("FY2020", { bold: true, color: G1 })],
    [gc(T("매출 (SEK)", "Net sales (SEK)")), gc(T("2,104억", "210.4bn")), gc(T("2,328억", "232.8bn"), hi), gc(T("1,870억", "187.0bn"))],
    [gc(T("성장률 (현지 통화)", "Growth (local cur.)")), gc("+3%"), gc("+6%", hi), gc(T("−18% (코로나)", "−18% (COVID)"))],
    [gc(T("기말 매장 수", "Stores at year end")), gc("4,968"), gc(T("5,076 (정점)", "5,076 (peak)"), pk), gc("5,018")],
  ], { x: RX, y: 4.7, w: RW, colW: [RW - 3.45, 1.1, 1.15, 1.2], rowH: 0.2, fontSize: 9.5, color: INK, margin: [0.02, 0.05, 0.02, 0.05], valign: "middle", objectName: "group-context" });
  // what is missing: as bullets
  dataHead(s, RX, 5.6, RW, T("없는 것", "What is missing"));
  s.addText([
    T("매장·국가 → 개별 매장 폐점을 볼 수 없다", "Store, country → no store closures"),
    T("실제 가격·원가 → 마진을 볼 수 없다", "Real prices, costs → no margins"),
    T("성별, 2020-09 이후 행동", "Gender, behaviour after 2020-09"),
    T("어느 시장인지 모름(온라인 70%) → H&M 전체 크기는 알 수 없다", "Unknown markets (70% online) → no H&M-wide levels"),
  ].map((t, k, a) => ({ text: t, options: { bullet: { code: "25AA", indent: 12 }, breakLine: k < a.length - 1 } })), { x: RX, y: 6.1, w: RW, h: 0.85, fontSize: 10.5, color: INK, valign: "top", margin: 0, paraSpaceAfter: 1, isTextBox: true });
}
{
  const s = content(T("2 · 데이터 둘러보기 ① 한눈에 보는 기술통계", "2 · BROWSING THE DATA ① DESCRIPTIVE STATISTICS AT A GLANCE"), T("여성복·온라인·35세 미만이 중심이고, 6월에 가장 많이 산다", "Womenswear, online and under-35s lead; June peaks"), T("매출 = 변환 가격의 합 (상대값, 실제 통화 아님) · 2018-09, 2020-09는 일부 월이라 제외 · 나이 = customers.csv 등록 나이 · 상품군 = articles.csv index_group_name · 회원 = club_member_status · 그룹 온라인 = FY18·FY20 보고서 · hm_profile.py", "Sales = sum of transformed prices (relative units, not currency) · 2018-09 and 2020-09 are partial months, left out · age = registered age in customers.csv · product group = index_group_name · members = club_member_status · group online = FY18/FY20 reports · hm_profile.py, hm_age_sales.py"), "browse0");
  tags(s, ["data"]);
  steps(s, T("기술통계: 열마다 분포를 그려 중심과 치우침을 먼저 본다", "Descriptive statistics: plot each column’s distribution to see its centre and skew"), [T("날짜 → 월별 매출 합", "Date → sales summed by month"), T("나이 → 구간별 고객·매출 비중", "Age → customer and sales share by band"), T("채널 → 1·2별 거래 행 비중", "Channel → share of rows for 1 and 2"), T("상품 → 라인별 거래 행 비중", "Article → share of rows by line (index group)")]);
  const mo = ["18-10", "18-11", "18-12", "19-01", "19-02", "19-03", "19-04", "19-05", "19-06", "19-07", "19-08", "19-09", "19-10", "19-11", "19-12", "20-01", "20-02", "20-03", "20-04", "20-05", "20-06", "20-07", "20-08"];
  const val = [41.6, 39.0, 32.5, 33.4, 31.4, 37.5, 42.8, 43.4, 48.6, 40.4, 30.5, 40.3, 37.0, 38.9, 31.3, 28.8, 28.8, 30.3, 37.8, 37.1, 43.1, 32.4, 33.1];
  const W = 5.95, H = 1.97, X2 = MX + 6.18, Y1 = 2.38, Y2 = 4.38;
  // colour rule for this slide: grey by default, red only where the slide title points (June, under-35, online, Ladieswear)
  const jun = val.map((v, i) => (mo[i].endsWith("-06") ? v : null));
  s.addChart([{ type: pres.charts.LINE, data: [{ name: "sales", labels: mo, values: val }], options: { chartColors: [G2], lineSize: 2, lineDataSymbol: "none" } }, { type: pres.charts.LINE, data: [{ name: "june", labels: mo, values: jun }], options: { chartColors: [RED], lineSize: 0, lineDataSymbol: "circle", lineDataSymbolSize: 8 } }], chartBase({ x: MX, y: Y1, w: W, h: H, valAxisMinVal: 0, valAxisMaxVal: 55, valAxisLabelFontSize: 8, catAxisLabelFontSize: 8, showTitle: true, title: T("① 월별 매출 (상대값, 천): 6월 정점, 2020-03 폐쇄 때 하락", "① Monthly sales (relative, k): June peaks, 2020-03 dip") }));
  // customers vs sales share by age (hm_age_sales.py), same grey/red pairing as page 12
  const ageL = ["16–24", "25–34", "35–44", "45–54", "55–64", "65+"];
  s.addChart(pres.charts.BAR, [{ name: T("고객 비중", "Share of customers"), labels: ageL, values: [26.0, 28.7, 12.3, 18.5, 10.1, 3.2] }, { name: T("매출 비중", "Share of sales"), labels: ageL, values: [19.1, 36.7, 12.7, 19.6, 9.5, 2.0] }], chartBase({ x: X2, y: Y1, w: W, h: H, barDir: "col", barGapWidthPct: 45, chartColors: [G3, RED], showValue: true, dataLabelPosition: "outEnd", dataLabelFormatCode: "0.0", dataLabelFontSize: 8, valAxisHidden: true, valGridLine: { style: "none" }, valAxisMinVal: 0, valAxisMaxVal: 44, showLegend: true, legendPos: "r", legendFontSize: 9, showTitle: true, title: T("② 연령대별 고객·매출 비중 (%): 25–34세가 매출의 37%", "② Customers vs sales by age (%): 25–34 make 37% of sales") }));
  s.addChart(pres.charts.BAR, hiBars([T("2 = 온라인(가정)", "2 = online (assumed)"), T("1 = 매장(가정)", "1 = store (assumed)")], [70.4, 29.6], [0]), chartBase({ x: MX, y: Y2, w: W, h: H, barDir: "bar", barGapWidthPct: 45, barOverlapPct: 100, chartColors: [G3, RED], showValue: true, dataLabelPosition: "outEnd", dataLabelFormatCode: "0.0;-0.0;;", dataLabelFontSize: 10, valAxisHidden: true, valGridLine: { style: "none" }, valAxisMinVal: 0, valAxisMaxVal: 85, catAxisOrientation: "maxMin", showTitle: true, title: T("③ 채널별 거래 행 비중 (%): 같은 기간 그룹 온라인 14.5–28%", "③ Rows by channel (%): group online 14.5–28% then") }));
  s.addChart(pres.charts.BAR, hiBars(["Ladieswear", T("Divided (10대·청년)", "Divided (youth)"), "Menswear", "Sport", "Baby/Children"], [64.2, 22.5, 5.6, 3.9, 3.8], [0]), chartBase({ x: X2, y: Y2, w: W, h: H, barDir: "bar", barGapWidthPct: 40, barOverlapPct: 100, chartColors: [G3, RED], showValue: true, dataLabelPosition: "outEnd", dataLabelFormatCode: "0.0;-0.0;;", dataLabelFontSize: 9, valAxisHidden: true, valGridLine: { style: "none" }, valAxisMinVal: 0, valAxisMaxVal: 78, catAxisOrientation: "maxMin", showTitle: true, title: T("④ 라인별 거래 행 비중 (%): 여성복이 3분의 2", "④ Rows by line (index group, %): womenswear is two thirds") }));
  // what kind of sample this is: members, online-heavy (customers.csv club_member_status; reported online share FY18 14.5%, FY20 28%)
  s.addShape(pres.shapes.RECTANGLE, { x: MX, y: 6.42, w: CW, h: 0.44, fill: { color: RED }, line: { type: "none" }, objectName: "key-member-sample" });
  txt(s, [{ text: T("H&M 회원의 구매만 담긴 데이터 ", "Only H&M members’ purchases "), options: { bold: true } }, { text: T("(활성 회원 93%, 온라인 70%) → H&M 전체 값은 아니지만, 보고서에 없는 고객 변화를 재는 데 쓴다", "(93% active members, 70% online) → not H&M-wide figures, but they measure customer shifts the reports can’t show") }], { x: MX + 0.2, y: 6.42, w: CW - 0.3, h: 0.44, fontSize: T(13, 12.5), color: WHITE, valign: "middle" });
  // category labels share one format, so bold "Ladieswear" by laying a bold copy over the axis label (position measured from the render)
  { const R = T(8.082, 7.804), cy = T(5.059, 4.984);
    txt(s, "Ladieswear", { x: R - 0.9, y: cy - 0.1, w: 0.9, h: 0.2, fontSize: 10, bold: true, color: INK, align: "right", valign: "middle", margin: 0, fill: { color: WHITE } }); }
}
{
  const s = content(T("2 · 데이터 둘러보기 ② 누가 얼마나 사나", "2 · BROWSING THE DATA ② WHO BUYS HOW OFTEN"), T("고객의 3분의 1은 한 번만 샀고, 매출의 39%는 8%의 고객에게서 나온다", "A third bought once; 8% of customers make 39% of sales"), T("2년간 구매 횟수 (구매 = 고객×날짜) · 매출 = 변환 가격의 합(상대값) · C1_05_Frequency · 고객당 구매: 평균 6.7, 중앙값 3, 최대 427", "Purchases over two years (purchase = customer × day) · sales = sum of transformed prices (relative) · C1_05_Frequency · purchases per customer: mean 6.7, median 3, max 427"), "browse1");
  tags(s, ["data"]);
  steps(s, T("기술통계 · 빈도 분포: 구매 횟수가 한쪽으로 쏠려 (평균 6.7회, 중앙값 3회) 평균 대신 분포를 본다", "Descriptive statistics: purchases are skewed (mean 6.7, median 3), so we read the distribution"), [T("같은 고객·같은 날의 거래 3,179만 행을 구매 1회로 묶기 (908만 회)", "Same customer, same day = 1 purchase (31.8M rows → 9.08M)"), T("고객마다 2년간 구매 횟수 세기", "Count each customer’s purchases over two years"), T("횟수 구간별로 고객 수와 매출(가격 합) 더하기", "Per count band, add up customers and sales"), T("전체로 나눠 고객 비중과 매출 비중을 나란히", "Divide by totals; customer and sales shares side by side")]);
  const bands = ["1", "2", "3–4", "5–9", "10–19", "20–49", "50+"];
  const HEAD_Y = 2.43;
  s.addChart(pres.charts.BAR, [{ name: T("고객 비중", "Share of customers"), labels: bands, values: [32.9, 13.4, 14.5, 17.6, 13.8, 7.1, 0.8] }, { name: T("매출 비중", "Share of sales"), labels: bands, values: [4.8, 4.0, 7.4, 17.4, 27.9, 30.5, 8.0] }], chartBase({ x: MX, y: 2.4, w: 7.6, h: 4.12, barDir: "col", barGapWidthPct: 60, chartColors: [G3, RED], showValue: true, dataLabelPosition: "outEnd", dataLabelFormatCode: "0.0", dataLabelFontSize: 9, showLegend: true, legendPos: "t", legendFontSize: 11, valAxisHidden: true, valGridLine: { style: "none" }, valAxisMinVal: 0, valAxisMaxVal: 38, catAxisTitle: T("2년간 구매 횟수", "Purchases in two years"), showCatAxisTitle: true, catAxisTitleFontSize: 10, catAxisTitleColor: G2, showTitle: true, title: T("구매 횟수 구간별 고객·매출 비중 (%)", "Share of customers and of sales by purchase count (%)") }));
  txt(s, T("채널별: 매장만 쓴 고객 51.5%, 온라인만 쓴 고객 50.6%가 한 번만 샀다. 큰 차이 없음 (두 채널 다 쓴 고객은 정의상 2회 이상)", "By channel: 51.5% of store-only and 50.6% of online-only customers bought once; no big gap"), { x: MX, y: 6.55, w: 7.6, h: 0.3, fontSize: 9.5, color: G1 });
  // right: customers vs sales split into three purchase-count groups, drawn as two 100% bars
  // with pictograms on the left, "group (share)" labels and thin series lines joining the group boundaries
  const RX2 = 8.55, RW2 = 4.2;
  // subheading: red bar + bold text + rule; the first one sits level with the left chart's title
  const subHead = (y, t) => {
    s.addShape(pres.shapes.RECTANGLE, { x: RX2, y: y + 0.06, w: 0.08, h: 0.22, fill: { color: RED }, line: { type: "none" } });
    txt(s, t, { x: RX2 + 0.16, y, w: RW2 - 0.16, h: 0.34, fontSize: 12.5, bold: true, valign: "middle" });
    s.addShape(pres.shapes.LINE, { x: RX2, y: y + 0.38, w: RW2, h: 0, line: { color: INK, width: 0.75 } });
  };
  subHead(HEAD_Y, T("구매 횟수별 고객 vs 매출 비중", "Customers vs sales, by purchase count"));
  const grp = [[T("1회", "Once"), RED], [T("2–19회", "2–19"), G2], [T("20회+", "20+"), INK]];
  const rowsB = [[T("고객", "Customers"), [32.9, 59.3, 7.8], "person"], [T("매출", "Sales"), [4.8, 56.7, 38.5], "money"]];
  const bx0 = RX2 + 0.75, bw = RW2 - 0.8, bh = 0.5, by = [3.14 + 10 / 72, 4.02 + 10 / 72];
  const edges = [];
  rowsB.forEach((r, ri) => {
    const y = by[ri];
    if (r[2] === "person") {
      s.addShape(pres.shapes.OVAL, { x: RX2 + 0.17, y: y - 0.04, w: 0.2, h: 0.2, fill: { color: INK }, line: { type: "none" }, objectName: "icon-person" });
      s.addShape(pres.shapes.ROUND_2_SAME_RECTANGLE, { x: RX2 + 0.09, y: y + 0.18, w: 0.36, h: 0.24, fill: { color: INK }, line: { type: "none" } });
    } else {
      s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: RX2 + 0.03, y: y + 0.02, w: 0.48, h: 0.3, rectRadius: 0.03, fill: { color: INK }, line: { type: "none" }, objectName: "icon-money" });
      s.addText(T("₩", "$"), { shape: pres.shapes.OVAL, x: RX2 + 0.17, y: y + 0.05, w: 0.2, h: 0.24, fill: { color: WHITE }, line: { type: "none" }, fontSize: 8, bold: true, color: INK, align: "center", valign: "middle", margin: 0 });
    }
    txt(s, r[0], { x: RX2 - 0.05, y: y + 0.42, w: 0.65, h: 0.2, fontSize: 8.5, bold: true, align: "center" });
    let cx = bx0;
    const e = [];
    r[1].forEach((v, gi) => {
      const w = bw * v / 100;
      s.addShape(pres.shapes.RECTANGLE, { x: cx, y, w, h: bh, fill: { color: grp[gi][1] }, line: { color: WHITE, width: 0.75 }, objectName: "seg-" + ri + "-" + gi });
      const lab = `${grp[gi][0]} (${v.toFixed(1)}%)`;
      if (w >= 0.95) txt(s, lab, { x: cx, y, w, h: bh, fontSize: 9.5, bold: true, color: WHITE, align: "center", valign: "middle" });
      else txt(s, lab, { x: Math.min(cx, bx0 + bw - 1.0), y: ri === 0 ? y - 0.23 : y + bh + 0.02, w: 1.0, h: 0.21, fontSize: 9, bold: true, color: grp[gi][1], align: gi === 0 ? "left" : "right" });
      cx += w;
      if (gi < 2) e.push(cx);
    });
    edges.push(e);
  });
  edges[0].forEach((x1, k) => {
    const x2 = edges[1][k], y1 = by[0] + bh, y2 = by[1];
    s.addShape(pres.shapes.LINE, { x: Math.min(x1, x2), y: y1, w: Math.abs(x2 - x1), h: y2 - y1, flipH: x2 < x1, line: { color: G2, width: 1, dashType: "dash" }, objectName: "series-line" });
  });
  // mean vs median, each number labelled underneath, then the finding about the heaviest buyer
  subHead(4.98, T("고객당 구매 횟수: 평균 vs 중앙값", "Purchases per customer: mean vs median"));
  const nums = [["6.7", T("평균", "mean")], ["3", T("중앙값", "median")]];
  nums.forEach((n, i) => {
    const x = RX2 + 0.55 + i * 1.9;
    txt(s, n[0], { x, y: 5.4, w: 1.0, h: 0.42, fontSize: 24, bold: true, align: "center", fontFace: "+mn-lt" });
    txt(s, n[1], { x, y: 5.8, w: 1.0, h: 0.2, fontSize: 10, color: G1, align: "center" });
  });
  txt(s, "vs", { x: RX2 + 1.75, y: 5.45, w: 0.5, h: 0.32, fontSize: 13, color: G2, align: "center" });
  // the finding: a same-day rule caps a year at 365 purchases, so 427 is over two years
  txt(s, [{ text: T("2년간 최대 427회 구매", "Up to 427 purchases in two years"), options: { bold: true, color: RED } }, { text: T("  소수가 평균을 끌어올린다", "  a few pull the mean up"), options: { fontSize: 9.5, color: G1 } }], { x: RX2, y: 6.03, w: RW2, h: 0.26, fontSize: 11.5, valign: "middle" });
  txt(s, [{ text: T("단서: ", "Clue: "), options: { bold: true } }, { text: T("한 번 오고 끝나는 고객이 많다. 그럼 처음 온 고객은 얼마나 다시 올까?", "many customers come once and never return. So how many first-time customers come back?"), options: { color: RED, bold: true } }], { x: 8.55, y: 6.38, w: 4.2, h: 0.55, fontSize: 11.5 });
}
{
  const s = content(T("2 · 데이터 둘러보기 ③ 첫 단서", "2 · BROWSING THE DATA ③ THE FIRST CLUE"), T("처음 온 고객이 다음 달에 다시 오는 비율이 16.0%에서 12.7%로", "New customers buying again next month: 16.0% → 12.7%"), T("신규 = 첫 구매 전 12개월 동안 구매 없음 · 2019-09 이전 첫 구매는 관측이 12개월 미만이라 제외 (부록 T) · 다음 달 = 첫 구매 다음 달력 월 · C1_03_NewCustomers · C1_04_Cohorts", "New = no purchase in the 12 months before · first purchases before 2019-09 have under 12 months of history, so left out (Appendix T) · next month = the calendar month after the first purchase · C1_03_NewCustomers · C1_04_Cohorts"), "browse2");
  tags(s, ["data"]);
  steps(s, T("기술통계 · 코호트 분석: 같은 달 첫 구매 고객끼리 묶어 비교 (탐색용: 첫 구매일에 따라 기간이 달라 추가 확인 필요)", "Descriptive cohort analysis by first-purchase month (preliminary: the window varies, so it needs confirming)"), [T("고객마다 첫 구매 날짜 찾기", "Find each customer’s first purchase date"), T("첫 구매 월로 묶기 (관측 12개월 이상인 2019-09부터)", "Group by that month (from 2019-09: 12+ months of history)"), T("다음 달력 월에 한 번이라도 산 고객 세기", "Count those who buy again the next calendar month"), T("÷ 그 달 신규 고객 = 다음 달 재구매율", "÷ that month’s new customers = next-month rate")]);
  const m = ["19-09", "19-10", "19-11", "19-12", "20-01", "20-02"];
  s.addChart(pres.charts.BAR, [{ name: "new", labels: m, values: [29.0, 31.6, 37.0, 30.6, 25.1, 25.1] }], chartBase({ x: MX, y: 2.4, w: 5.9, h: 3.35, barDir: "col", barGapWidthPct: 60, chartColors: [G2], showValue: true, dataLabelPosition: "outEnd", dataLabelFormatCode: "0", dataLabelFontSize: 10, valAxisHidden: true, valGridLine: { style: "none" }, valAxisMinVal: 0, valAxisMaxVal: 45, showTitle: true, title: T("월별 신규 고객 수 (천 명)", "New customers per month (thousands)") }));
  s.addChart(pres.charts.LINE, [{ name: "m1", labels: m.slice(0, 5), values: [16.0, 14.9, 14.2, 12.3, 12.7] }], chartBase({ x: 6.83, y: 2.4, w: 5.9, h: 3.35, chartColors: [RED], lineSize: 2.5, lineDataSymbol: "circle", lineDataSymbolSize: 6, showValue: true, dataLabelPosition: "t", dataLabelFormatCode: "0.0", dataLabelFontSize: 10, valAxisMinVal: 0, valAxisMaxVal: 20, valAxisHidden: true, valGridLine: { style: "none" }, showTitle: true, title: T("다음 달에 다시 산 비율 (%) · 2020-02 제외 (다음 달 폐쇄)", "Bought again next month (%) · 2020-02 out (next month = shutdown)") }));
  txt(s, T("2019-09 이전은 뺐다: 첫 구매 전 관측이 12개월 미만이라, 오래 쉬다 돌아온 기존 고객이 신규로 섞인다 (부록 T)", "Months before 2019-09 left out: with under 12 months of history, lapsed customers count as new (Appendix T)"), { x: MX, y: 5.78, w: CW, h: 0.28, fontSize: 10, color: G1 });
  txt(s, [{ text: T("단서: ", "Clue: "), options: { bold: true } }, { text: T("신규 고객은 2.9만 → 2.5만, 다음 달 재구매율은 16.0% → 12.7%(2020-01)로 낮아진다. ", "new customers 29k → 25k, and next-month repurchase falls 16.0% → 12.7% (2020-01). ") }, { text: T("재구매가 약해지는 신호 → 추가 확인 필요", "A sign repurchase is weakening → needs confirming"), options: { color: RED, bold: true } }], { x: MX, y: 6.12, w: CW, h: 0.45, fontSize: 13 });
  txt(s, T("첫 구매 채널별 (2019-09 → 2020-01): 온라인 14.7% → 12.0% · 매장 19.0% → 14.7%. 두 채널 모두 낮아진다", "By first-purchase channel (2019-09 → 2020-01): online 14.7% → 12.0% · store 19.0% → 14.7%; it falls in both"), { x: MX, y: 6.62, w: CW, h: 0.24, fontSize: 9.5, color: G1 });
}
STEP = "단서";
{
  const s = content(T("2 · 데이터 둘러보기 ④ 매출 분해", "2 · BROWSING THE DATA ④ SALES DECOMPOSITION"), T("매출을 쪼개 보니, 줄어든 것은 사는 고객 수와 장바구니였다", "Breaking sales down: fewer buying customers, smaller baskets"), T("매출 = 고객 수 × 고객당 방문 × 방문당 상품 수 × 상품당 가격 · 계단은 이 순서로 곱해 쌓음 (순서를 바꾸면 높이가 조금 달라지고 %는 같음) · C2_U1_SalesDecomp · 같은 기간 그룹 매출 +5%는 표본과 직접 비교하지 않음 · 최근: FY2023·FY2024 연간실적, 2026 Q1 보고서", "Sales = customers × visits per customer × items per visit × price per item · steps stacked in this order (another order shifts heights slightly, not the %) · C2_U1_SalesDecomp · group sales +5% in the same months not compared with the sample · recent: FY2023, FY2024 full-year reports, 2026 Q1 report"), "diagnosis");
  tags(s, ["data"]);
  steps(s, T("기술통계 · 매출 분해: 매출을 네 요인의 곱으로 쪼개 1년 전 같은 달과 비교", "Descriptive statistics, sales decomposition: sales as the product of four factors, vs a year earlier"), [T("코로나 전 5개월 vs 1년 전 같은 달", "Five pre-COVID months vs the same months a year earlier"), T("매출 = 고객 수 × 방문 빈도 × 방문당 상품 수 × 상품당 가격", "Sales = customers × visits × items per visit × price"), T("요인마다 전년 대비 변화율", "Year-on-year change in each factor"), T("가장 크게 떨어진 요인을 찾는다", "Find the largest decline")]);
  // sales bridge (waterfall): a year earlier = 100, each factor multiplies in turn, ending at 92.5
  // drawn with shapes so every step carries its own % label; colour rule as page 11 (red = the big drops)
  txt(s, [{ text: T("매출 브리지 ", "Sales bridge "), options: { bold: true } }, { text: T("Kaggle 표본, 코로나 전 5개월 (2019-10 ~ 2020-02), 1년 전 같은 달 = 100", "Kaggle sample, five pre-COVID months (2019-10 to 2020-02); same months a year earlier = 100"), options: { color: G1, fontSize: 10.5 } }], { x: MX, y: 2.36, w: 7.9, h: 0.3, fontSize: 12.5, valign: "middle" });
  const lv = [100, 95.7, 95.03, 88.85, 92.49];
  const cols = [
    [T("1년 전", "A year earlier"), 0, 100, INK, "100"],
    [T("구매 고객 수", "Buying customers"), lv[1], lv[0], RED, "−4.3%"],
    [T("고객당 방문", "Visits per customer"), lv[2], lv[1], G3, T("약 −1%", "about −1%")],
    [T("방문당 상품 수", "Items per visit"), lv[3], lv[2], RED, "−6.5%"],
    [T("상품당 가격", "Price per item"), lv[3], lv[4], G3, "+4.1%"],
    [T("올해", "This year"), 0, lv[4], INK, "92.5 (−7.5%)"],
  ];
  const top = 3.1, bot = 5.6, vmin = 80, vmax = 102;
  const yv = (v) => bot - (Math.max(v, vmin) - vmin) / (vmax - vmin) * (bot - top);
  const cw = 1.3, bw = 0.78, x0 = MX + 0.05;
  cols.forEach((c, i) => {
    const cx = x0 + i * cw + (cw - bw) / 2;
    const y1 = yv(Math.max(c[1], c[2])), y2 = yv(Math.min(c[1], c[2]) || vmin);
    s.addShape(pres.shapes.RECTANGLE, { x: cx, y: y1, w: bw, h: Math.max(y2 - y1, 0.02), fill: { color: c[3] }, line: { type: "none" }, objectName: "bridge-" + i });
    const big = c[3] === RED;
    txt(s, c[4], { x: cx - 0.3, y: y1 - 0.3, w: bw + 0.6, h: 0.26, fontSize: big ? 13 : 11, bold: true, color: big ? RED : (c[3] === INK ? INK : G1), align: "center", valign: "bottom" });
    txt(s, c[0], { x: x0 + i * cw, y: bot + 0.06, w: cw, h: 0.36, fontSize: 9.5, color: big ? INK : G1, bold: big, align: "center" });
    // dashed connector from this bar's end level to the next bar
    if (i < cols.length - 1) {
      const lvl = i === 0 ? 100 : lv[i];
      s.addShape(pres.shapes.LINE, { x: cx + bw, y: yv(lvl), w: cw - bw, h: 0, line: { color: G2, width: 0.75, dashType: "dash" } });
    }
  });
  s.addShape(pres.shapes.LINE, { x: x0, y: bot, w: cols.length * cw, h: 0, line: { color: G3, width: 0.75 } });
  txt(s, T("세로축 80부터", "axis from 80"), { x: x0, y: bot + 0.38, w: 1.5, h: 0.2, fontSize: 8.5, italic: true, color: G2 });
  txt(s, T("채널별: 매장 −7.6%, 온라인 −7.4%. 두 채널 모두 구매 고객과 방문당 상품 수가 줄고 가격은 오른다", "By channel: store −7.6%, online −7.4%; both lose customers and items per visit, price up in both"), { x: x0 + 1.1, y: bot + 0.36, w: 6.9, h: 0.24, fontSize: 9.5, color: G1 });
  // recent reports: no price-per-item figure, only signals on the price side (FY2023 full-year, FY2024 full-year, FY2026 Q1)
  s.addShape(pres.shapes.RECTANGLE, { x: MX, y: 6.22, w: 7.95, h: 0.62, fill: { color: BG2 }, line: { type: "none" }, objectName: "recent-price" });
  s.addShape(pres.shapes.RECTANGLE, { x: MX, y: 6.22, w: 0.06, h: 0.62, fill: { color: G2 }, line: { type: "none" } });
  txt(s, [{ text: T("최근 보고서는: ", "Recent reports: "), options: { bold: true } }, { text: T("상품당 가격은 공개하지 않고 단서만 있다. FY23 ‘높은 인플레이션으로 구매력 하락’, FY24 Q4 ‘여성복 정가 판매 증가’, 할인 비용은 매출 대비 보합~소폭 감소 (숫자 없음)", "no price-per-item figure, only signals: FY23 ‘lower purchasing power from high inflation’, FY24 Q4 ‘full-price womenswear sales up’, markdown cost flat to slightly down as a share of sales (no figures)"), options: { color: G1 } }], { x: MX + 0.16, y: 6.22, w: 7.7, h: 0.62, fontSize: 10, valign: "middle" });
  // right: the answer to explanation ③, spelled out
  const AX = 8.75, AW = MX + CW - 8.75;
  s.addShape(pres.shapes.RECTANGLE, { x: AX, y: 2.42, w: 0.08, h: 0.22, fill: { color: RED }, line: { type: "none" } });
  txt(s, T("같은 고객이 더 많이, 더 비싸게 샀나?", "Did customers buy or pay more?"), { x: AX + 0.16, y: 2.36, w: AW - 0.16, h: 0.34, fontSize: 12.5, bold: true, valign: "middle" });
  s.addShape(pres.shapes.LINE, { x: AX, y: 2.74, w: AW, h: 0, line: { color: INK, width: 0.75 } });
  txt(s, [
    { text: T("더 비싸게는 샀다: ", "They paid more: "), options: { bold: true } }, { text: T("상품당 가격 +4.1%", "price per item +4.1%"), options: { breakLine: true } },
    { text: T("하지만 덜 샀다: ", "But bought less: "), options: { bold: true } }, { text: T("방문당 상품 −6.5%, 방문 약 −1%", "items per visit −6.5%, visits ≈ −1%") },
  ], { x: AX, y: 3.0, w: AW, h: 0.6, fontSize: 12, paraSpaceAfter: 4 });
  txt(s, T("→ 같은 고객이 더 많이 샀다고 볼 수 없다", "→ We can’t say they bought more"), { x: AX, y: 3.85, w: AW, h: 0.3, fontSize: 13.5, bold: true, color: RED });
  txt(s, [{ text: T("남은 큰 감소: ", "The other big drop: "), options: { bold: true } }, { text: T("구매 고객 −4.3% → 누가 안 돌아오나?", "buying customers −4.3% → who stopped coming back?") }], { x: AX, y: 4.45, w: AW, h: 0.5, fontSize: 12 });
  txt(s, [{ text: T("이 시기 그룹: ", "The group then: "), options: { bold: true } }, { text: T("매장 수 정점(5,076개) 근처, 매출 +5% → 표본에서는 매장이 크게 줄기 전부터 고객 쪽이 약해지고 있었다", "stores near their peak (5,076), sales +5% → in the sample, the customer side was weakening before the store cuts") }], { x: AX, y: 5.25, w: AW, h: 0.5, fontSize: 10.5, color: G1 });
}
// the hypothesis board: same rows on this slide (questions to check) and on "back to the three hypotheses" (answers)
function boardRows(s, y0, rh, states, extra, dim) {
  const HT = [T("① 유지: 닫힌 매장의 기존 고객이 따라왔다", "① Retention: existing customers followed closed stores"), T("② 신규 고객: 들어오고 다시 왔다", "② New customers: came in and came back"), T("③ 객단가: 같은 고객이 더 많이·더 비싸게 샀다", "③ Spend: customers bought more or paid more")];
  HT.forEach((h, i) => {
    const y = y0 + i * (rh + 0.08);
    const dm = dim && dim[i];
    card(s, MX, y, CW, rh, { flat: true, fill: dm ? "F6F6F7" : WHITE, name: "hyp-row-" + (i + 1) });
    s.addShape(pres.shapes.RECTANGLE, { x: MX, y, w: 0.07, h: rh, fill: { color: states[i] === "q" ? G2 : states[i] === "n" ? RED : INK }, line: { type: "none" } });
    txt(s, h, { x: MX + 0.22, y: y + 0.12, w: 3.3, h: 0.56, fontSize: 13, bold: true, color: dm ? G1 : INK });
    hypPill(s, states[i], MX + 0.22, y + 0.72, 1.5);
    extra(i, y);
  });
}
{
  // board 1: after the clues, before the method part; one hypothesis answered, two become four questions
  const s = content(T("2 · 단서에서 질문으로", "2 · FROM CLUES TO QUESTIONS"), T("가설 하나는 답했고, 둘은 질문 넷으로 확인한다", "One hypothesis answered; the other two become four questions"), T("단서: 페이지 12 (다음 달 재구매), 페이지 13 (매출 분해) · 보고서: 2025 Q2 p.3 · 질문마다 맞는 방법은 다음 파트에서 고른다", "Clues: page 12 (next-month repurchase), page 13 (sales decomposition) · report: 2025 Q2 p.3 · the method for each question is chosen in the next part"), "board");
  tags(s, ["data"]);
  s.addShape(pres.shapes.RECTANGLE, { x: MX, y: 1.42, w: CW, h: 0.58, fill: { color: INK }, line: { type: "none" }, objectName: "problem" });
  txt(s, [{ text: T("단서가 가리키는 정체의 원인  ", "Where the clues point  "), options: { color: "C9C9CB", fontSize: 11 } }, { text: T("처음 온 고객이 덜 돌아오고, 고객은 한 번에 덜 산다", "first-time customers return less, and customers buy fewer items per visit") }], { x: MX + 0.25, y: 1.42, w: CW - 0.4, h: 0.58, fontSize: 15, bold: true, color: WHITE, valign: "middle" });
  // four columns read left to right: hypothesis → clue so far → question to check → where it is answered
  const C2 = MX + 3.75, C3 = MX + 7.45, C4 = MX + 10.25, W4 = MX + CW - C4 - 0.15;
  [[MX + 0.22, T("처음 세운 가설", "Hypothesis from page 5")], [C2, T("지금까지의 단서", "Clues so far")], [C3, T("확인할 질문", "Question to check")], [C4, T("분석 방법", "Method")]].forEach(([x, t], k) => {
    txt(s, (k ? "→  " : "") + t, { x: x - (k ? 0.32 : 0), y: 2.12, w: 3.2, h: 0.26, fontSize: 10.5, bold: true, color: G1 });
  });
  const CLUE = [
    [T("데이터로는 아직 모름", "Not yet known from the data"), INK, T("H&M 보고서: 닫은 매장 매출은 다 돌아오지 않았다 (2025 Q2: 폐점 없었다면 +3%, 실제 +1%)", "H&M’s report: closed-store sales did not all return (2025 Q2: +3% without closures, actual +1%)")],
    [T("약해지는 신호, 추가 확인 필요", "A sign of weakening, needs confirming"), RED, T("신규 고객 2.9만 → 2.5만, 다음 달 재구매 16.0% → 12.7% (페이지 12)", "New customers 29k → 25k; next-month repurchase 16.0% → 12.7% (page 12)")],
    [T("가격만 올랐다", "Only price rose"), G1, T("가격 +4.1%, 방문당 상품 −6.5% → 표본 매출 −7.5% (페이지 13)", "Price +4.1%, items per visit −6.5% → sample sales −7.5% (page 13)")],
  ];
  const QQ = [
    [[T("Q4 매장이 닫히면 온라인으로 오나?", "Q4 Do store customers move online?"), T("폐쇄기 전년 비교 ›", "Shutdown vs prior year ›"), "f5"]],
    [[T("Q1 얼마나 덜 돌아오나?", "Q1 How much less do they return?"), T("코호트 분석 ›", "Cohort analysis ›"), "f1"], [T("Q2 언제까지가 기회인가?", "Q2 Until when is there a chance?"), T("생존분석 ›", "Survival analysis ›"), "f2"], [T("Q3 누가 다시 오나?", "Q3 What separates those who return?"), T("세그먼트 비교·회귀 ›", "Segments + regression ›"), "f3"]],
    null,
  ];
  boardRows(s, 2.44, 1.22, "qqh", (i, y) => {
    const dm = i === 2;
    txt(s, CLUE[i][0], { x: C2, y: y + 0.12, w: 3.5, h: 0.3, fontSize: 12.5, bold: true, color: CLUE[i][1] });
    txt(s, CLUE[i][2], { x: C2, y: y + 0.46, w: 3.5, h: 0.66, fontSize: 10, color: G1 });
    if (QQ[i]) {
      QQ[i].forEach((q, k) => {
        const qy = y + 0.14 + k * 0.34;
        txt(s, q[0], { x: C3, y: qy, w: C4 - C3 - 0.1, h: 0.28, fontSize: 11.5, bold: true, color: INK, valign: "middle" });
        SLIDE_LINKS.push({ s, key: q[2], label: q[1], x: C4, y: qy + 0.01, w: W4, h: 0.26 });
      });
    } else {
      txt(s, T("남은 질문 없음", "No question left"), { x: C3, y: y + 0.14, w: C4 - C3 - 0.1, h: 0.28, fontSize: 11.5, color: G1, valign: "middle" });
      SLIDE_LINKS.push({ s, key: "diagnosis", label: T("매출 분해 (답함) ✓", "Sales decomposition ✓"), x: C4, y: y + 0.15, w: W4, h: 0.26, line: G2, color: G1, fill: "F6F6F7" });
    }
    void dm;
  }, [false, false, true]);
  // the question the audience now has; answered on "back to the three hypotheses"
  txt(s, [{ text: T("매장을 줄이기 직전, 성장의 재료는 건강했나? ", "Just before the cuts, were the growth levers healthy? "), options: { bold: true, color: RED } }, { text: T("지금까지 확인한 건 ③뿐이다(가격은 올랐지만 물량은 줄었다). 질문 1–3은 ② 신규 고객을, 질문 4는 ① 기존 고객 유지를 확인한다", "Only ③ is checked so far (price up, volume down); Q1–Q3 check ② new customers, Q4 checks ① existing-customer retention"), options: { color: INK } }], { x: MX, y: 6.36, w: CW, h: 0.4, fontSize: 12.5, valign: "middle" });
}
sec(T("Part 3 방법과 분석", "Part 3 Method and analysis"));
divider("PART 3", T("방법과 분석", "Method and analysis"), T("질문마다 맞는 방법을 고르고, 핵심 결과 넷을 하나씩 함께 확인한다. 한 채널 휴면과 연령별 채널은 부록에서 보충한다.", "We choose a method for each question and check the four core findings one by one; single-channel lapse and channel by age are covered in the appendix."), "part3",
  T("[발표자 3 · 15–21쪽 · 약 5분] 고맙습니다. 세 번째 파트에서는 질문마다 방법을 고르고, 결과를 하나씩 보겠습니다.", "[Speaker 3 · pages 15–21 · about 5 min] Thank you. In part three, we pick a method for each question, and then we go through the findings one at a time."), "6E6E70");
STEP = "방법";
{
  const s = content(T("3 · 분석 표 만들기", "3 · BUILDING THE ANALYSIS TABLES"), T("원자료를 질문별 분석 표 넷으로 바꿨다: 무엇을 세고 무엇을 뺐나", "Raw rows became four analysis tables"), T("고객 수: analysis/hm_eda_cycle2.py, hm_tests.py (hm_tests_results.json) · 정의 전체: 부록 K · 절단 점검: 부록 L", "Customer counts: analysis/hm_eda_cycle2.py, hm_tests.py (hm_tests_results.json) · full definitions: Appendix K · censoring checks: Appendix L"), "tables");
  tags(s, ["data", "asm"]);
  // 1. rows → purchases, shown on a few made-up rows (group-by picture: same customer + same day = one purchase)
  txt(s, T("① 거래 행을 구매로 묶기", "① Rows become purchases"), { x: MX, y: 1.38, w: 6, h: 0.3, fontSize: 13, bold: true });
  const TX = MX, TW = [0.9, 1.05, 1.15, 0.85], TH = 0.2, ty0 = 1.72;
  const ROWS = [["A", "2019-09-03", T("니트", "knit"), T("온라인", "online"), 0], ["A", "2019-09-03", T("청바지", "jeans"), T("온라인", "online"), 0], ["A", "2019-09-03", T("양말", "socks"), T("온라인", "online"), 0],
    ["A", "2019-10-12", T("코트", "coat"), T("매장", "store"), 1], ["B", "2019-09-03", T("티셔츠", "T-shirt"), T("매장", "store"), 2], ["B", "2019-09-03", T("모자", "cap"), T("매장", "store"), 2]];
  const GC = ["FBE3E5", "E9E9EA", "DCE6F2"], GL = [RED, G1, "3A6EA5"];
  [T("고객", "Customer"), T("날짜", "Date"), T("상품", "Item"), T("채널", "Channel")].forEach((h, k) => txt(s, h, { x: TX + TW.slice(0, k).reduce((p, q) => p + q, 0) + 0.06, y: ty0, w: TW[k], h: TH, fontSize: 9.5, bold: true, color: G1, valign: "middle" }));
  ROWS.forEach((r, i) => {
    const y = ty0 + TH * (i + 1);
    s.addShape(pres.shapes.RECTANGLE, { x: TX, y, w: 3.95, h: TH - 0.02, fill: { color: GC[r[4]] }, line: { type: "none" }, objectName: "mock-row" });
    r.slice(0, 4).forEach((c, k) => txt(s, c, { x: TX + TW.slice(0, k).reduce((p, q) => p + q, 0) + 0.06, y, w: TW[k], h: TH - 0.02, fontSize: 9, color: INK, valign: "middle", fontFace: k < 2 ? "+mn-lt" : undefined }));
  });
  txt(s, T("예시 · 가짜 값 (실제 ID는 해시)", "example · made-up values (real IDs are hashes)"), { x: TX, y: ty0 + TH * 7 + 0.02, w: 3.95, h: 0.2, fontSize: 8, italic: true, color: G2 });
  // brackets: each colour group → one purchase card
  const PG = [[0, 3, T("구매 1회 · A · 9/3 · 상품 3개", "1 purchase · A · 9/3 · 3 items")], [3, 1, T("구매 1회 · A · 10/12 · 상품 1개", "1 purchase · A · 10/12 · 1 item")], [4, 2, T("구매 1회 · B · 9/3 · 상품 2개", "1 purchase · B · 9/3 · 2 items")]];
  PG.forEach(([st, n, lab], g) => {
    const y1 = ty0 + TH * (st + 1), y2 = y1 + TH * n - 0.02, bx = TX + 4.02;
    s.addShape(pres.shapes.LINE, { x: bx, y: y1, w: 0, h: y2 - y1, line: { color: GL[g], width: 2 } });
    s.addShape(pres.shapes.LINE, { x: bx, y: (y1 + y2) / 2, w: 0.28, h: 0, line: { color: GL[g], width: 1.5, endArrowType: "triangle" } });
    s.addText(lab, { shape: pres.shapes.ROUNDED_RECTANGLE, rectRadius: 0.06, x: bx + 0.32, y: (y1 + y2) / 2 - 0.12, w: 2.45, h: 0.24, fill: { color: WHITE }, line: { color: GL[g], width: 1 }, fontSize: 9.5, bold: true, color: INK, align: "center", valign: "middle", margin: 0 });
  });
  // the real totals
  card(s, 9.1, 1.72, MX + CW - 9.1, 1.42, { fill: INK });
  txt(s, [{ text: T("같은 고객 · 같은 날 = 구매 1회", "Same customer + same day = 1 purchase"), options: { bold: true, color: "C9C9CB", fontSize: 10.5, breakLine: true } },
    { text: "31,788,324 ", options: { bold: true, fontSize: 17 } }, { text: T("거래 행", "rows"), options: { color: "C9C9CB", fontSize: 10.5, breakLine: true } },
    { text: "→ 9,080,179 ", options: { bold: true, fontSize: 17 } }, { text: T("구매", "purchases"), options: { color: "C9C9CB", fontSize: 10.5 } }],
    { x: 9.3, y: 1.74, w: MX + CW - 9.5, h: 1.38, color: WHITE, valign: "middle", fontFace: "+mn-lt", paraSpaceAfter: 3 });

  // 2. who each analysis counts, on the calendar of the data (study-design timeline: look-back window, then follow-up)
  txt(s, T("② 질문마다 누구를, 어느 기간으로 셌나", "② Who each question counts, and over which window"), { x: MX, y: 3.4, w: 8, h: 0.3, fontSize: 13, bold: true });
  const AX0 = MX + 2.75, AX1 = MX + CW - 1.45, m0 = 2018 * 12 + 8, mN = 2020 * 12 + 9;
  const xm = (yy, mm) => AX0 + ((yy * 12 + mm - 1) - m0) / (mN - m0) * (AX1 - AX0);
  const ry0 = 3.9, rh2 = 0.62, rg = 0.1, bh2 = 0.4;
  // closures shaded behind the rows
  s.addShape(pres.shapes.RECTANGLE, { x: xm(2020, 3), y: ry0 - 0.05, w: xm(2020, 6) - xm(2020, 3), h: 2 * (rh2 + rg), fill: { color: "F3F3F4" }, line: { type: "none" } });
  txt(s, T("매장 폐쇄", "closures"), { x: xm(2020, 3) - 0.2, y: 3.66, w: xm(2020, 6) - xm(2020, 3) + 0.4, h: 0.18, fontSize: 7.5, bold: true, color: G1, align: "center" });
  [[2018, 9], [2019, 3], [2019, 9], [2020, 3], [2020, 9]].forEach(([yy, mm]) => {
    txt(s, `${String(yy).slice(2)}.${String(mm).padStart(2, "0")}`, { x: xm(yy, mm) - 0.3, y: 3.66, w: 0.6, h: 0.18, fontSize: 8, color: G2, align: "center", fontFace: "+mn-lt" });
  });
  const TL = [
    [[T("신규 고객", "New customers"), T("Q1 얼마나 덜 돌아오나 · Q2 언제까지가 기회인가 · Q3 누가 다시 오나", "Q1 how much less do they return · Q2 until when · Q3 what separates those who return")], "646,685", [[2018, 9, 2019, 9, G3, T("12개월 구매 없음", "no purchase in 12 mo")], [2019, 9, 2019, 12, RED, T("첫 구매", "first buy")], [2019, 12, 2020, 3, "F4A9B0", T("90일 관측", "90 days")]]],
    [[T("폐쇄 전 고객", "Pre-closure customers"), T("Q4 매장이 닫히면 온라인으로 오나", "Q4 do store customers move online")], "675,387", [[2019, 9.65, 2020, 3, G3, T("폐쇄 전 5개월: 쓰던 채널로 나눔", "5 months before: split by channel")], [2020, 3, 2020, 6, RED, T("폐쇄기", "closures")], [2020, 6, 2020, 9.7, "F4A9B0", T("재개장 후", "after reopening")]]],
  ];
  TL.forEach((r, i) => {
    const y = ry0 + i * (rh2 + rg);
    txt(s, [{ text: r[0][0], options: { bold: true, breakLine: true } }, { text: r[0][1], options: { fontSize: 8.5, color: G1 } }], { x: MX, y, w: 2.65, h: rh2, fontSize: 11.5, valign: "middle" });
    r[2].forEach(([y1, m1, y2, m2, c, lab]) => {
      const x1 = xm(y1, m1), x2 = xm(y2, m2);
      s.addText(lab, { shape: pres.shapes.RECTANGLE, x: x1, y: y + (rh2 - bh2) / 2, w: Math.max(x2 - x1 - 0.02, 0.1), h: bh2, fill: { color: c }, line: { type: "none" }, fontSize: 9, bold: true, color: c === RED ? WHITE : INK, align: "center", valign: "middle", margin: [0, 0.04, 0, 0.04], objectName: "window" });
    });
    txt(s, [{ text: r[1], options: { bold: true } }, { text: T(" 명", ""), options: { color: G1 } }], { x: AX1 + 0.1, y, w: 1.35, h: rh2, fontSize: 11, valign: "middle", fontFace: "+mn-lt" });
  });
  txt(s, T("Q1: 12개월 규칙(2019-09 ~ 11) · Q2·Q3·효과: 2019-03 이후 첫 구매 전체(646,685명, 이전 정의)", "Q1: 12-month rule (2019-09 to 11) · Q2, Q3, impact: all first purchases from 2019-03 (646,685, earlier definition)"), { x: AX0, y: ry0 + 2 * (rh2 + rg) - 0.04, w: AX1 - AX0, h: 0.18, fontSize: 8, color: G2 });

  // 3. data state → how it was handled, as bullets (same reading as page 10)
  txt(s, T("③ 데이터의 함정 → 이렇게 처리했다", "③ Data traps → how we handled them"), { x: MX, y: 5.56, w: 8, h: 0.3, fontSize: 13, bold: true });
  const RU = [
    ["data", T("신규 판단: 첫 구매 전 12개월 구매 없음 (6개월이면 착시, 부록 T)", "New = no purchase in the 12 months before (6 months misleads, App. T)")],
    ["data", T("관측 기간: N일을 다 지켜볼 수 있는 고객만 분모에", "Follow-up: only customers with full N-day follow-up count")],
    ["data", T("코로나: 90일 창이 폐쇄와 겹치는 코호트는 비교 제외", "COVID: cohorts whose window overlaps closures left out")],
    ["data", T("나이 결측 1.2%: 빼지 않고 ‘미상’ 범주로", "Missing age (1.2%): kept as ‘unknown’")],
    ["asm", T("채널 2 = 온라인 (2020-04 매장 폐쇄 때 100%)", "Channel 2 = online (100% in the April 2020 closures)")],
    ["asm", T("가격은 변환값 → 금액이 아니라 비율로만", "Prices are transformed → ratios only")],
  ];
  RU.forEach((r, i) => {
    const col = i % 2, row = Math.floor(i / 2), x = MX + col * 6.15, y = 5.94 + row * 0.32;
    if (r[0] === "asm") pill(s, r[0], x, y - 0.01);
    else txt(s, "•", { x: x + 0.05, y: y - 0.02, w: 0.2, h: 0.26, fontSize: 12, bold: true, color: INK, valign: "middle" });
    txt(s, r[1], { x: x + (r[0] === "asm" ? T(0.72, 1.26) : 0.28), y: y - 0.02, w: T(5.3, 4.8), h: 0.26, fontSize: 10, valign: "middle" });
  });
}
{
  const s = content(T("3 · 방법 선택", "3 · CHOOSING THE METHOD"), T("질문마다 결과 변수의 종류와 관측 구조를 보고 방법을 골랐다", "Outcome type and data structure decided each method"), T("기준: Altin, ‘Choosing and Interpreting Analytical Methods’ 방법 선택 가이드 · 표본이 커서 p값은 거의 0이므로 효과 크기와 95% 신뢰구간으로 읽는다", "Guide: Altin, ‘Choosing and Interpreting Analytical Methods’ · with samples this large p values are near zero, so we read effect sizes and 95% CIs"), "methodsel");
  txt(s, [{ text: T("수업 가이드 순서대로: ", "Following the course guide: "), options: { bold: true } }, { text: T("결과 변수의 종류가 먼저 방법을 정하고, 관측 구조가 그 안에서 고른다", "the outcome type picks the family of methods, then the data structure picks within it") }], { x: MX, y: 1.32, w: CW, h: 0.3, fontSize: 12, color: G1 });
  // decision tree: outcome type → data structure → method (why · trap) → questions it answers
  const X1 = MX, W1 = 1.75, X2 = MX + 2.05, W2 = 2.35, X3 = MX + 4.7, W3 = 2.25, X4 = MX + 7.25, W4 = 2.75, X5 = MX + 10.25, W5 = MX + CW - X5;
  [[X2, T("결과의 종류", "Outcome type")], [X3, T("관측 구조", "Data structure")], [X4, T("방법 · 역할 · 주의 → 대응", "Method · role · caveat")], [X5, T("답하는 질문", "Questions")]].forEach(([x, t]) => txt(s, "→  " + t, { x: x - 0.3, y: 1.72, w: 3, h: 0.24, fontSize: 10.5, bold: true, color: G1 }));
  const RY = [2.05, 3.4, 4.75], RH = 1.22;
  const node = (x, y, w, h, t, fill, color, line) => s.addText(t, { shape: pres.shapes.ROUNDED_RECTANGLE, rectRadius: 0.06, x, y, w, h, fill: { color: fill }, line: { color: line || fill, width: 1 }, fontSize: 12, bold: true, color, align: "center", valign: "middle", margin: [0, 0.08, 0, 0.08] });
  const link = (x1, y1, x2, y2) => s.addShape(pres.shapes.LINE, { x: Math.min(x1, x2), y: Math.min(y1, y2), w: Math.abs(x2 - x1), h: Math.abs(y2 - y1), flipV: y2 < y1, line: { color: G2, width: 1.25 } });
  const rootY = (RY[0] + RY[2] + RH) / 2 - 0.45;
  node(X1, rootY, W1, 0.9, T("결과가\n무엇인가?", "What is\nthe outcome?"), INK, WHITE);
  const binY = (RY[0] + RY[1] + RH) / 2 - 0.35, timeY = RY[2] + RH / 2 - 0.35;
  node(X2, binY, W2, 0.7, T("예 / 아니오\n(다시 샀나?)", "Yes / no\n(bought again?)"), WHITE, INK, INK);
  node(X2, timeY, W2, 0.7, T("걸린 시간\n(아직 안 온 고객 있음)", "Time until return\n(some not back yet)"), WHITE, INK, INK);
  link(X1 + W1, rootY + 0.45, X2, binY + 0.35); link(X1 + W1, rootY + 0.45, X2, timeY + 0.35);
  const ROWS = [
    [binY, T("같은 고객을\n첫 구매부터 따라감", "Same customers,\nfrom the first purchase"), T("카이제곱 → 이진 로지스틱 회귀", "Chi-square → logistic regression"), T("검정: 코호트끼리 차이가 있나 → 모형: 다른 요인을 통제한 차이의 크기", "test: a gap? → model: its size, others held fixed"), T("고객 구성이 바뀌었을 수 있음 → 대응: 장바구니·채널·나이·라인 통제", "mix may have shifted → control basket, channel, age, line"),
      [[T("Q1 얼마나 덜 돌아오나 ›", "Q1 How much less? ›"), "f1"], [T("Q3 누가 다시 오나 ›", "Q3 What separates them? ›"), "f3"]]],
    [binY, T("폐쇄 전 채널 그룹끼리\n폐쇄기를 비교", "Pre-closure channel groups,\ncompared in the closures"), T("전년 기준선 비교", "Prior-year baseline comparison"), T("설계: 폐쇄기 차이에서 1년 전 같은 그룹의 차이를 빼 계절 효과를 걷어 냄", "design: subtract last year’s gap to remove the season"), T("계절 효과 → 대응: 1년 전 같은 달이 기준 (대조 시장이 없어 단순화)", "seasonality → same months a year earlier"),
      [[T("Q4 닫히면 온라인으로 오나 ›", "Q4 Move online? ›"), "f5"]]],
    [timeY, T("같은 고객,\n첫 구매 후 날짜", "Same customers,\ndays since first purchase"), T("생존분석 (Kaplan–Meier)", "Survival analysis (Kaplan–Meier)"), T("추정: 아직 안 온 고객도 빼지 않고 날마다 남은 비율을 계산", "estimator: share still not back, day by day"), T("관측 기간이 고객마다 다름 → 대응: 고정 기간 대신 생존 곡선", "follow-up differs → a survival curve, not a fixed window"),
      [[T("Q2 언제까지가 기회인가 ›", "Q2 Until when? ›"), "f2"]]],
  ];
  ROWS.forEach((r, i) => {
    const y = RY[i], cy = y + RH / 2;
    node(X3, cy - 0.33, W3, 0.66, r[1], BG2, INK);
    s.addShape(pres.shapes.LINE, { x: X2 + W2, y: Math.min(r[0] + 0.35, cy), w: X3 - X2 - W2, h: Math.abs(cy - (r[0] + 0.35)), flipV: cy < r[0] + 0.35, line: { color: G2, width: 1.25 } });
    card(s, X4, y, W4, RH, { flat: true, line: LINE, lineW: 0.75 });
    s.addShape(pres.shapes.LINE, { x: X3 + W3, y: cy, w: X4 - X3 - W3, h: 0, line: { color: G2, width: 1.25, endArrowType: "triangle" } });
    txt(s, [{ text: r[2], options: { bold: true, color: INK, fontSize: 11.5, breakLine: true } }, { text: r[3], options: { color: G1, breakLine: true } }, { text: T("주의: ", "Caveat: "), options: { bold: true, color: RED } }, { text: r[4], options: { color: G1 } }],
      { x: X4 + 0.12, y: y + 0.06, w: W4 - 0.2, h: RH - 0.12, fontSize: 9.5, valign: "middle", paraSpaceAfter: 2 });
    r[5].forEach((q, k) => SLIDE_LINKS.push({ s, key: q[1], label: q[0], x: X5, y: cy - (r[5].length * 0.46 - 0.06) / 2 + k * 0.46, w: W5, h: 0.4 }));
    s.addShape(pres.shapes.LINE, { x: X4 + W4, y: cy, w: X5 - X4 - W4, h: 0, line: { color: G2, width: 1.25 } });
  });
  txt(s, [{ text: T("로지스틱 회귀는 한 번만 돌렸다: ", "One logistic model, read twice: "), options: { bold: true, color: INK } }, { text: T("모형 하나에 첫 구매 월·장바구니·채널·나이·라인을 모두 넣고, ‘얼마나 덜 돌아오나’는 첫 구매 월 부분을, ‘누가 다시 오나’는 첫 구매 특징 부분을 읽는다", "one model holds first-purchase month, basket, channel, age and line; “how much less do they return” reads the month part, “what separates those who return” reads the first-purchase traits"), options: { color: G1 } }], { x: MX, y: 6.12, w: CW, h: 0.3, fontSize: 10.5 });
}
{
  const s = content(T("3 · 방법 쉽게 읽기", "3 · READING THE METHODS"), T("결과를 읽는 데 필요한 도구 넷: 재는 도구 둘, 차이를 읽는 도구 둘", "Four tools for reading the results"), T("계산식: 부록 H 방법별 계산식 · 숫자마다의 계산: 부록 H · analysis/hm_eda_cycle2.py, hm_tests.py", "Formulas: App. H method formulas · how each number was computed: App. H · analysis/hm_eda_cycle2.py, hm_tests.py"), "explain");
  // four cards, same frame: a plain one-line definition, then the example drawn so it is the biggest thing on the card
  const CARDS = [
    [T("코호트 재구매율", "Cohort repurchase rate"), T("같은 달에 처음 온 고객끼리 묶어, 그중 몇 %가 90일 안에 다시 샀나", "group first-time buyers by month; what share bought again within 90 days"), T("90일 안에 다시 산 40명 ÷ 1월에 처음 온 100명 = 40%. 90일을 다 지켜볼 수 있는 고객만 센다", "40 who bought again within 90 days ÷ 100 January newcomers = 40%; only customers with 90 days of follow-up count")],
    [T("생존분석 (Kaplan–Meier)", "Survival analysis (Kaplan–Meier)"), T("아직 안 돌아온 고객도 빼지 않고, 날마다 ‘아직 안 온 비율’을 갱신해 언제 돌아오는지 본다", "keep customers not back yet and update the share still away day by day, to see when people return"), T("30일째까지 안 온 100명 중 다음 30일에 온 12명 → 12% (조건부 재구매 확률). 날마다 아직 안 온 사람만 분모에 남기고, 관측이 끝난 사람은 그날부터 뺀다 (중도 절단)", "of 100 not back by day 30, 12 return in the next 30 days → 12% (conditional probability of return); each day only those still away stay in the risk set, and censored customers drop out")],
    [T("오즈비와 조정 예측 확률 (로지스틱 회귀)", "Odds ratio and adjusted predicted probability"), T("로지스틱 회귀가 내는 두 숫자: 몇 배인가(오즈비)와, 다른 조건을 같게 맞춘 확률(조정 예측 확률)", "the two numbers a logit reports: how many times (odds ratio) and the probability with other factors held equal"), T("오즈 = 산 사람 ÷ 안 산 사람. A 30:70 = 0.43, B 40:60 = 0.67 → 오즈비 1.56 (확률로는 1.33배). 조정 예측 확률 = 모든 고객을 A로, 다음엔 B로 놓고 예측한 평균", "odds = bought ÷ did not. A 30:70 = 0.43, B 40:60 = 0.67 → odds ratio 1.56 (1.33× in probability). Adjusted predicted probability = mean prediction with everyone set to A, then to B")],
    [T("효과 크기 (Cramér’s V, η²)", "Effect size (Cramér’s V, η²)"), T("표본이 크면 작은 차이도 ‘유의’하게 나와서, 차이가 얼마나 큰지를 0–1로 따로 잰다", "with a huge sample even tiny gaps are ‘significant’, so we size the gap on a 0–1 scale"), T("Cramér’s V = 카이제곱 값을 표본 크기와 표 크기로 나눠 0–1로 맞춘 연관 강도 (0 무관, 1 완전 연관) · η² = 전체 분산 중 그룹이 설명하는 몫", "Cramér’s V = chi-square scaled by sample and table size to 0–1 (0 none, 1 complete association) · η² = share of variance the groups explain")],
  ];
  // two groups side by side: what measures repurchase (Q1, Q2) and what tells whether a gap is real and how big (Q1, Q3, Q4)
  [[T("재구매를 재는 도구", "Measuring repurchase"), T("얼마나 덜 돌아오나 · 언제까지가 기회인가", "how much less do they return · until when")], [T("차이를 읽는 도구", "Reading a gap"), T("얼마나 덜 돌아오나 · 누가 다시 오나 · 매장이 닫히면 온라인으로 오나", "how much less · what separates them · move online")]].forEach(([h1, h2], g) => {
    const gx = MX + g * 6.18 - 0.06;
    s.addShape(pres.shapes.RECTANGLE, { x: gx, y: 1.3, w: 6.07, h: 5.55, fill: { color: "F7F7F8" }, line: { color: LINE, width: 0.75 }, objectName: "tool-group" });
    txt(s, [{ text: h1 + "   ", options: { bold: true, color: INK } }, { text: h2, options: { color: G1, fontSize: 10 } }], { x: gx + 0.18, y: 1.34, w: 5.8, h: 0.34, fontSize: 12.5, valign: "middle" });
  });
  CARDS.forEach((c, i) => {
    const x = MX + (i < 2 ? 0 : 1) * 6.18, y = 1.72 + (i % 2) * 2.58, w = 5.95, h = 2.5;
    card(s, x, y, w, h);
    s.addText(String(i + 1), { shape: pres.shapes.OVAL, x: x + 0.22, y: y + 0.18, w: 0.36, h: 0.36, fill: { color: RED }, line: { type: "none" }, fontSize: 12, bold: true, color: WHITE, align: "center", valign: "middle", margin: 0 });
    txt(s, c[0], { x: x + 0.72, y: y + 0.17, w: w - 0.95, h: 0.38, fontSize: T(15, 14), bold: true, valign: "middle" });
    txt(s, c[1], { x: x + 0.22, y: y + 0.58, w: w - 0.44, h: 0.42, fontSize: 10.5, color: INK });
    txt(s, [{ text: T("계산: ", "How: "), options: { bold: true, color: RED } }, { text: c[2], options: { color: G1 } }], { x: x + 0.22, y: y + 1.0, w: w - 0.44, h: 0.4, fontSize: 9.5 });
    const vx = x + 0.3, vy = y + 1.5;
    txt(s, T("예시 · 가상 숫자", "example · made-up numbers"), { x: x + w - 1.85, y: y + 0.08, w: 1.65, h: 0.2, fontSize: 8, italic: true, color: G2, align: "right" });
    if (i === 0) {
      // made-up example: 100 people, 40 came back
      for (let k = 0; k < 100; k++) {
        const cx = vx + (k % 20) * 0.155, cy = vy + Math.floor(k / 20) * 0.19;
        s.addShape(pres.shapes.OVAL, { x: cx, y: cy, w: 0.11, h: 0.11, fill: { color: k < 40 ? RED : "D9D9DB" }, line: { type: "none" } });
      }
      txt(s, [{ text: "40%", options: { bold: true, fontSize: 26, color: RED, breakLine: true } }, { text: T("1월에 처음 온 100명 중 40명이 90일 안에 다시 샀다", "40 of 100 January first-time buyers came back within 90 days"), options: { fontSize: 9.5, color: G1 } }], { x: vx + 3.2, y: vy - 0.08, w: w - 3.65, h: 1.05, fontFace: "+mn-lt", valign: "middle" });
    } else if (i === 1) {
      // chance that someone not back yet returns in the next 30 days
      const B = [[T("30일째", "day 30"), 12], [T("90일째", "day 90"), 6], [T("270일째", "day 270"), 3]];
      B.forEach(([lab, v], k) => {
        const bx = vx + 0.2 + k * 0.9, bh = v / 12.5 * 0.72, base = vy + 0.82;
        s.addShape(pres.shapes.RECTANGLE, { x: bx, y: base - bh, w: 0.55, h: bh, fill: { color: k === 0 ? RED : G3 }, line: { type: "none" } });
        txt(s, v + "%", { x: bx - 0.2, y: base - bh - 0.26, w: 0.95, h: 0.24, fontSize: 11, bold: true, align: "center", color: k === 0 ? RED : INK, fontFace: "+mn-lt" });
        txt(s, lab, { x: bx - 0.2, y: base + 0.03, w: 0.95, h: 0.2, fontSize: 9, align: "center", color: G1 });
      });
      txt(s, T("아직 안 온 100명 중 다음 30일 안에 오는 사람: 30일째 12명, 90일째 6명. 오래 안 올수록 더 안 온다", "of 100 not back yet, how many return in the next 30 days: 12 at day 30, 6 at day 90; the longer away, the less likely"), { x: vx + 2.9, y: vy, w: w - 3.35, h: 0.95, fontSize: 10, color: G1, valign: "middle" });
    } else if (i === 2) {
      const BR = [[T("그룹 A", "Group A"), 30, G3], [T("그룹 B", "Group B"), 40, RED]];
      BR.forEach(([lab, v, col], k) => {
        const by = vy + 0.05 + k * 0.42;
        txt(s, lab, { x: vx, y: by, w: 1.55, h: 0.32, fontSize: 10, color: INK, valign: "middle" });
        s.addShape(pres.shapes.RECTANGLE, { x: vx + 1.6, y: by + 0.03, w: v / 45 * 3.0, h: 0.26, fill: { color: col }, line: { type: "none" } });
        txt(s, v + "%", { x: vx + 1.65 + v / 45 * 3.0, y: by, w: 0.8, h: 0.32, fontSize: 12, bold: true, color: col === RED ? RED : INK, valign: "middle", fontFace: "+mn-lt" });
      });
    } else {
      // a 0–1 ruler with the two effect sizes we report
      const rx0 = vx + 0.15, rw = w - 0.9, ry = vy + 0.45;
      s.addShape(pres.shapes.LINE, { x: rx0, y: ry, w: rw, h: 0, line: { color: G2, width: 2 } });
      [[0, T("0 차이 없음", "0 no gap")], [1, T("1 완전히 갈림", "1 fully split")]].forEach(([v, lab]) => txt(s, lab, { x: rx0 + v * rw - 0.6, y: ry + 0.08, w: 1.2, h: 0.2, fontSize: 8.5, color: G1, align: "center" }));
      [[0.5, T("0.5 · 큰 차이", "0.5 · a big gap"), RED, -0.42], [0.02, T("0.02 · p < 0.001이어도 거의 없는 차이", "0.02 · almost no gap, even at p < 0.001"), G1, 0.3]].forEach(([v, lab, col, dy]) => {
        s.addShape(pres.shapes.OVAL, { x: rx0 + v * rw - 0.08, y: ry - 0.08, w: 0.16, h: 0.16, fill: { color: col }, line: { color: WHITE, width: 1 } });
        txt(s, lab, { x: rx0 + v * rw - 0.1, y: ry + dy, w: 3.2, h: 0.22, fontSize: 9.5, bold: true, color: col });
      });
    }
  });
}
STEP = "분석";
{
  const s = content(T("3 · Q1 얼마나 덜 돌아오나 → 결과 1", "3 · Q1 HOW MUCH LESS DO THEY RETURN? → FINDING 1"), T("코로나 전에 신규 고객 재구매가 낮아졌다", "New-customer repurchase fell before COVID"), T("신규 = 첫 구매 전 12개월 구매 없음 · 2019-09 = 12개월을 볼 수 있는 첫 코호트, 2019-11 = 90일 창이 2020-02-28에 끝나는 마지막 코호트 · 6개월 기준 기간로 2019-03부터 보면 −12.4%p지만 착시가 섞임 (부록 T, L) · 블랙프라이데이 주간(11월 코호트의 40%, 29.6%)을 빼면 11월 32.0%로 −3.8%p · 비교 코호트가 셋뿐이라 계절 효과는 배제 못 함 · 계산: 부록 H", "New = no purchase in the 12 months before · 2019-09 = first cohort with 12 months visible, 2019-11 = last cohort whose 90-day window ends 2020-02-28 · a 6-month lookback from 2019-03 gives −12.4 pp but mixes in lapsed customers (left censoring, Appendix T, L) · without Black Friday week (40% of the Nov cohort, 29.6%) Nov is 32.0%: −3.8 pp · only three comparable cohorts, so seasonality is not ruled out · method: Appendix H"), "f1");
  tags(s, ["data"]);
  steps(s, T("코호트 재구매율 분석: 같은 달에 처음 온 고객끼리 90일 재구매율을 비교", "Cohort repurchase: compare the 90-day rate of customers who first bought in the same month"), [T("고객마다 첫 구매일 (앞 12개월 구매 없음 = 신규)", "First purchase date (none in the 12 months before = new)"), T("첫 구매 월로 묶기", "Group by first-purchase month"), T("90일 안에 다시 산 고객 ÷ 90일을 다 볼 수 있는 고객", "Back within 90 days ÷ customers with 90 days of follow-up"), T("끝점 비교, 로지스틱 회귀로 통제", "Compare endpoints; control with logistic regression")]);
  const labels = ["19-03", "19-04", "19-05", "19-06", "19-07", "19-08", "19-09", "19-10", "19-11", "19-12", "20-01", "20-02", "20-03", "20-04", "20-05", "20-06"];
  const v = [43.4, 43.3, 42.5, 38.4, 35.0, 34.8, 35.8, 32.5, 31.0, 29.8, 30.8, 29.8, 32.8, 32.4, 36.3, 35.2];
  // adjusted predicted probability from the logistic model (same model as Q3, first-purchase-month part); only pre-COVID cohorts are in the model
  const adj = [43.0, 42.9, 42.0, 38.1, 34.7, 34.8, 36.1, 33.3, 31.6, 30.3, 31.2, 29.8, null, null, null, null];
  const CXL = MX, CWL = 7.75, CY = 2.66, CH = 3.6, PL = { x: 0.04, y: 0.1, w: 0.93, h: 0.78 };
  const pw = CWL * PL.w, px0 = CXL + CWL * PL.x, cwz = pw / labels.length;
  // zones behind the lines: short history (illusion) · compared · overlaps the closures
  [[0, 6, "F1F1F2", T("관측 12개월 미만 · 착시", "under 12 months of history · left censoring")], [6, 9, WHITE, T("비교 구간", "compared")], [9, 16, "F6F6F7", T("90일 창이 폐쇄와 겹침", "window overlaps the closures")]].forEach(([i0, i1, f, lab]) => {
    s.addShape(pres.shapes.RECTANGLE, { x: px0 + i0 * cwz, y: CY + CH * PL.y - 0.05, w: (i1 - i0) * cwz, h: CH * PL.h + 0.05, fill: { color: f }, line: i0 === 6 ? { color: RED, width: 0.75, dashType: "dash" } : { type: "none" }, objectName: "zone" });
    txt(s, lab, { x: px0 + i0 * cwz, y: CY + CH * PL.y - 0.27, w: (i1 - i0) * cwz, h: 0.2, fontSize: 8.5, bold: i0 === 6, color: i0 === 6 ? RED : G2, align: "center" });
  });
  s.addChart([
    { type: pres.charts.LINE, data: [{ name: T("실제", "actual"), labels, values: v }], options: { chartColors: [G2], lineSize: 2.5, lineDataSymbol: "circle", lineDataSymbolSize: 5 } },
    { type: pres.charts.LINE, data: [{ name: T("조정 예측 확률", "adjusted predicted probability"), labels, values: adj }], options: { chartColors: [RED], lineSize: 2, lineDash: "dash", lineDataSymbol: "none" } },
    { type: pres.charts.LINE, data: [{ name: "ends", labels, values: v.map((x, i) => (i === 6 || i === 8 ? x : null)) }], options: { chartColors: [RED], lineSize: 0, lineDataSymbol: "circle", lineDataSymbolSize: 10 } },
  ], chartBase({ x: CXL, y: CY, w: CWL, h: CH, layout: PL, valAxisMinVal: 25, valAxisMaxVal: 47, valAxisHidden: true, valGridLine: { style: "none" }, catAxisLabelFontSize: 8.5, showLegend: false }));
  // endpoint values and the gap
  [[6, "35.8%"], [8, "31.0%"]].forEach(([i, t]) => txt(s, t, { x: px0 + i * cwz - 0.25, y: CY + CH * (PL.y + PL.h * (1 - (v[i] - 25) / 22)) - 0.36, w: cwz + 0.5, h: 0.24, fontSize: 12, bold: true, color: RED, align: "center", fontFace: "+mn-lt" }));
  txt(s, T("−4.8%p", "−4.8 pp"), { x: px0 + 6.6 * cwz, y: CY + CH * (PL.y + PL.h * (1 - (30.2 - 25) / 22)), w: cwz * 2.2, h: 0.26, fontSize: 13, bold: true, color: RED, align: "center", fontFace: "+mn-lt" });
  txt(s, [{ text: T("90일 재구매율, 첫 구매 월 코호트 (%)   ", "90-day repurchase rate by first-purchase month cohort (%)   "), options: { color: INK } }, { text: T("● 실제   ", "● actual   "), options: { color: G2, bold: true } }, { text: T("- - 조정 예측 확률", "- - adjusted predicted probability"), options: { color: RED, bold: true } }],
    { x: MX, y: 2.32, w: CWL + 0.2, h: 0.26, fontSize: 10 });
  // evidence: test → model → split
  const EX = 8.55, EW = MX + CW - EX;
  evid(s, EX, 2.42, EW, 1.3, T("① 검정 · 카이제곱", "① Test · chi-square"), T("코호트끼리 정말 다른가?", "Do cohorts really differ?"), T("다르다 (크기는 작다)", "Yes (a small gap)"), T("2019-09 ~ 11: χ²(2) = 170, p < 0.001, V = 0.04 · −4.8%p (95% CI 4.0–5.5) · 블랙프라이데이 주간 제외 −3.8%p", "2019-09 to 11: χ²(2) = 170, p < 0.001, V = 0.04 · −4.8 pp (95% CI 4.0–5.5) · −3.8 pp without Black Friday week"));
  evid(s, EX, 3.84, EW, 1.3, T("② 모형 · 로지스틱 회귀 (‘누가 다시 오나’와 같은 모형)", "② Model · logistic (same model as “what separates those who return”)"), T("고객 구성 때문 아닌가?", "Just a change in customer mix?"), T("아니다, 맞춰도 남는다", "No, it remains"), T("장바구니·채널·나이·라인을 맞춘 조정 예측 확률 36.1% → 31.6% (빨간 점선)", "adjusted predicted probability, basket, channel, age and line held equal: 36.1% → 31.6% (red dashed line)"));
  evid(s, EX, 5.26, EW, 1.12, T("③ 나눠 보기 · 첫 구매 채널", "③ Split · first-purchase channel"), T("온라인 쏠림 탓 아닌가?", "Just the online skew?"), T("아니다, 두 채널 모두 하락", "No, both channels fall"), T("온라인 33.9% → 29.4% · 매장 40.1% → 34.8% (2019-09 → 11)", "online 33.9% → 29.4% · store 40.1% → 34.8% (2019-09 → 11)"));
  txt(s, T("다음 질문 Q2: 그럼 언제까지가 기회인가? →", "Next, Q2: until when is there a chance? →"), { x: MX, y: 6.56, w: CW, h: 0.28, fontSize: 11, bold: true, color: RED, align: "right", objectName: "bridge" });
}
{
  const s = content(T("3 · Q2 언제까지가 기회인가 → 결과 2", "3 · Q2 UNTIL WHEN IS THERE A CHANCE? → FINDING 2"), T("돌아올 확률은 첫 90일 동안 가장 빠르게 줄어든다", "The chance of returning falls fastest in the first 90 days"), T("Kaplan–Meier, 2019-03 이후 첫 구매 고객(365일 관측을 위해 12개월 규칙 전 정의), 15일 간격, 미복귀 고객은 관측 끝에서 절단 · C2_U2_Repurchase · 계산: 부록 H", "Kaplan–Meier, first purchases from 2019-03 (definition before the 12-month rule, for 365-day follow-up), 15-day grid, customers not yet back censored at end of data · C2_U2_Repurchase · method: Appendix H"), "f2");
  tags(s, ["data"]);
  steps(s, T("생존분석(Kaplan–Meier): 아직 안 온 고객도 빼지 않고, 날마다 남은 비율을 갱신", "Survival analysis (Kaplan–Meier): keep customers not back yet and update the share still waiting each day"), [T("첫 구매일부터 날짜 세기", "Count days from the first purchase"), T("그날 돌아온 고객 ÷ 그날까지 안 온 고객", "Returned that day ÷ not back by that day"), T("곱해서 S(t) = 아직 안 온 비율", "Multiply: S(t) = share not back yet"), T("다음 30일 확률 = 1 − S(t+30) ÷ S(t)", "30-day conditional return probability = 1 − S(t+30) ÷ S(t)")]);
  const days = [15, 30, 45, 60, 75, 90, 105, 120, 135, 150, 165, 180, 195, 210, 225, 240, 255, 270, 285, 300, 315, 330, 345, 360, 365].map(String);
  const ret = [15.5, 21.5, 26.1, 29.8, 33.0, 35.8, 38.2, 40.2, 42.0, 43.7, 45.1, 46.5, 47.8, 49.0, 50.1, 51.1, 52.0, 52.9, 53.8, 54.6, 55.4, 56.2, 57.0, 57.8, 58.1];
  const nxt = [12.6, 10.6, 9.4, 8.5, 7.7, 6.8, 6.2, 5.8, 5.4, 5.1, 4.9, 4.7, 4.4, 4.0, 3.9, 3.7, 3.6, 3.6, 3.6, 3.6, 3.6, 3.7, 3.7, 3.6, 3.4];
  const lineOpts = (color, title, max) => chartBase({ x: 0, y: 0, w: 5.9, h: 3.0, chartColors: [color], lineSize: 2.5, lineDataSymbol: "none", showTitle: true, title, valAxisMinVal: 0, valAxisMaxVal: max, catAxisLabelFrequency: 3, catAxisTitle: T("첫 구매 후 일수", "Days since first purchase"), showCatAxisTitle: true, catAxisTitleFontSize: 9, catAxisTitleColor: G2 });
  s.addChart(pres.charts.LINE, [{ name: "ret", labels: days, values: ret }], Object.assign(lineOpts(G1, T("d일까지 돌아온 비율 (%)", "Share returned by day d (%)"), 70), { x: MX, y: 2.38 }));
  s.addChart(pres.charts.LINE, [{ name: "nxt", labels: days, values: nxt }], Object.assign(lineOpts(RED, T("아직 안 온 고객이 다음 30일에 올 확률 (%)", "Chance a customer not yet back returns in the next 30 days (%)"), 14), { x: 6.83, y: 2.38 }));
  txt(s, T("30일 21.5% · 90일 35.8% · 365일 58.1%", "Day 30: 21.5% · day 90: 35.8% · day 365: 58.1%"), { x: MX + 0.1, y: 5.42, w: 5.7, h: 0.35, fontSize: 13, bold: true });
  txt(s, T("30일째 10.6% → 90일째 6.8% → 270일째 3.6%", "At day 30: 10.6% → day 90: 6.8% → day 270: 3.6%"), { x: 6.93, y: 5.42, w: 5.7, h: 0.35, fontSize: 13, bold: true, color: RED });
  txt(s, [{ text: T("의미: ", "Meaning: "), options: { bold: true } }, { text: T("재구매 유도는 첫 90일 안에, 30–60일째에 해야 한다. 돌아온 고객의 중앙값은 47일, 80%가 154일 안에 왔다. ", "the prompt has to land inside the first 90 days, at days 30–60. Returning customers came back after a median of 47 days; 80% within 154 days. ") }, { text: T("곡선은 언제 돌아오는지를 보여 줄 뿐, 영구 이탈 시점은 아니다.", "It shows when customers return, not when they leave for good."), options: { color: G1 } }], { x: MX, y: 5.8, w: 7.75, h: 0.72, fontSize: 12 });
  evid(s, 8.55, 5.8, MX + CW - 8.55, 0.72, T("방법 · Kaplan–Meier", "Method · Kaplan–Meier"), T("아직 안 온 고객은?", "Customers not back yet?"), T("빼지 않고 절단", "Kept, censored"), T("데이터가 끝날 때까지 분모에 남김 · 15일 간격", "they stay in the risk set until the data end · 15-day grid"));
  txt(s, T("다음 질문 Q3: 그럼 누가 다시 오나? →", "Next, Q3: what separates those who return? →"), { x: MX, y: 6.56, w: CW, h: 0.28, fontSize: 11, bold: true, color: RED, align: "right", objectName: "bridge" });
}
{
  const s = content(T("3 · Q3 누가 다시 오나 → 결과 3", "3 · Q3 WHAT SEPARATES THOSE WHO RETURN? → FINDING 3"), T("첫 장바구니 크기는 일관되고, 품목군은 기간에 따라 흔들린다", "First-basket size is consistent; product group is not"), T("2019-03 이후 첫 구매 고객(365일 비교를 위해 12개월 규칙 전 정의) · 품목군은 90일 관측 가능 1,000명 이상 · 수영복: 90일 1위(38.1%) → 365일 중간(61.8%) · C2_U2_Repurchase · 계산: 부록 H", "First purchases from 2019-03 (definition before the 12-month rule, for the 365-day comparison) · product groups with 1,000+ customers with 90 days of follow-up · Swimwear: 1st at 90 days (38.1%) → mid-table at 365 (61.8%) · C2_U2_Repurchase · method: Appendix H"), "f3");
  tags(s, ["data"]);
  steps(s, T("세그먼트 비교 + 이진 로지스틱 회귀: 첫 구매의 특징별 재구매율을 서로 통제해 확인", "Segment comparison + binary logistic regression: repurchase by first-purchase traits, each controlled for the others"), [T("첫 구매일 상품 수로 4구간", "Four bands by items in the first purchase"), T("구간별 90일·365일 재구매율", "90- and 365-day repurchase per band"), T("품목군·채널·나이도 같은 방식으로", "Same for product group, channel, age"), T("로지스틱 회귀로 서로 통제", "Control each for the others with a logit")]);
  // forest plot: odds ratios with 95% CIs from the logistic model (first-purchase-trait part); reference line at 1
  txt(s, T("같은 모형의 첫 구매 특징 부분: 오즈비 (95% CI)", "Same model, first-purchase traits: odds ratios (95% CI)"), { x: MX, y: 2.32, w: 5.4, h: 0.26, fontSize: 11, bold: true });
  const FP = [
    [T("첫 장바구니 (기준: 1개)", "First basket (vs 1 item)"), null],
    [T("2–3개", "2–3 items"), [1.150, 1.132, 1.168]], [T("4–6개", "4–6 items"), [1.242, 1.220, 1.265]], [T("7개 이상", "7+ items"), [1.374, 1.346, 1.403], true],
    [T("첫 채널 (기준: 온라인)", "First channel (vs online)"), null],
    [T("매장", "store"), [1.337, 1.319, 1.355]], [T("두 채널", "both"), [2.487, 2.264, 2.732]],
  ];
  const FX0 = MX + 1.6, FX1 = MX + 4.25, lo = 0.8, hi = 2.8, fx = (v) => FX0 + (v - lo) / (hi - lo) * (FX1 - FX0), fy0 = 2.66, fdy = 0.36;
  s.addShape(pres.shapes.LINE, { x: fx(1), y: fy0 - 0.05, w: 0, h: FP.length * fdy, line: { color: G2, width: 1, dashType: "dash" } });
  txt(s, T("1 = 차이 없음", "1 = no difference"), { x: fx(1) - 0.6, y: fy0 + FP.length * fdy - 0.02, w: 1.2, h: 0.2, fontSize: 8, color: G2, align: "center" });
  [1, 1.5, 2, 2.5].forEach((t) => txt(s, String(t), { x: fx(t) - 0.2, y: fy0 + FP.length * fdy + 0.16, w: 0.4, h: 0.18, fontSize: 8, color: G2, align: "center", fontFace: "+mn-lt" }));
  FP.forEach((r, i) => {
    const y = fy0 + i * fdy;
    if (!r[1]) { txt(s, r[0], { x: MX, y, w: 3.5, h: 0.3, fontSize: 9.5, bold: true, color: G1, valign: "middle" }); return; }
    txt(s, r[0], { x: MX + 0.15, y, w: 1.4, h: 0.3, fontSize: 10, color: INK, valign: "middle" });
    const [or, l, h] = r[1], col = r[2] ? RED : INK;
    s.addShape(pres.shapes.LINE, { x: fx(l), y: y + 0.15, w: Math.max(fx(h) - fx(l), 0.02), h: 0, line: { color: col, width: 2 } });
    s.addShape(pres.shapes.RECTANGLE, { x: fx(or) - 0.06, y: y + 0.09, w: 0.12, h: 0.12, fill: { color: col }, line: { type: "none" } });
    txt(s, `${or.toFixed(2)} (${l.toFixed(2)}–${h.toFixed(2)})`, { x: FX1 + 0.1, y, w: 1.25, h: 0.3, fontSize: 9.5, bold: !!r[2], color: col, valign: "middle", fontFace: "+mn-lt" });
  });
  evid(s, MX, 5.62, 5.3, 0.62, T("모형 · 로지스틱 회귀", "Model · logistic"), T("조건이 같아도 큰 장바구니가 더 오나?", "All else equal, do big baskets return more?"), T("그렇다, 순서대로", "Yes, in order"), T("7개 이상 조정 예측 확률 33.5% → 40.8%", "7+ items: adjusted predicted probability 33.5% → 40.8%"));
  evid(s, MX, 6.29, 5.3, 0.62, T("진단", "Diagnostics"), T("믿을 만한가?", "Can we trust it?"), T("차이는 믿을 만, 예측은 못 함", "Gaps yes, predictions no"), T("VIF ≤ 1.8 · 강건 SE 2.3% 이내 · AUC 0.59", "VIF ≤ 1.8 · robust SEs within 2.3% · AUC 0.59"));
  table(s, [
    [T("첫 구매의 특징", "First purchase"), T("90일", "90 days"), T("365일", "365 days"), T("일관성", "Consistency")],
    [T("장바구니 크기", "Basket size"), "32.4 → 40.7%", "58.1 → 65.2%", { text: T("클수록 단계마다 높음", "higher at every step"), options: { bold: true, color: RED } }],
    [T("품목군 (10개)", "Product group (10)"), "29.2–38.1%", "58.0–63.8%", T("폭 축소, 순위 바뀜", "range narrows, ranking changes")],
    [T("첫 채널: 매장 vs 온라인", "First channel: store vs online"), "41.4 vs 34.2%", "67.0 vs 59.5%", T("유지", "holds")],
    [T("연령대 (6개)", "Age band (6)"), "31.7–38.0%", "52.9–64.8%", T("65+가 가장 낮음", "65+ lowest")],
  ], { x: 6.2, y: 2.45, w: 6.53, colW: [2.0, 1.35, 1.35, 1.83], fontSize: 10.5, rowH: 0.54 });
  txt(s, [{ text: T("해석: ", "Reading: "), options: { bold: true } }, { text: T("여러 구간이 있는 특징 중 90일·365일 모두 단계마다 높아지는 것은 장바구니뿐이라 실행 레버로 쓰기 좋다(첫 채널도 매장이 높지만 두 그룹뿐). 다만 큰 장바구니가 원인인지, 원래 관심 많은 고객의 표시인지는 이 데이터로 가를 수 없다.", "among traits with several bands, the only one higher at every step at both 90 and 365 days, so it makes a good lever (store first purchases also stay higher, but channel has only two groups). But this data cannot tell whether a big basket causes return visits or marks a keen customer.") }], { x: 6.2, y: 5.4, w: 6.53, h: 0.9, fontSize: 12 });
  txt(s, T("다음 질문 Q4: 매장이 닫히면 온라인으로 오나? →", "Next, Q4: do store customers move online? →"), { x: 6.2, y: 6.4, w: 6.53, h: 0.28, fontSize: 11, bold: true, color: RED, align: "right", objectName: "bridge" });
}

{
  const s = content(T("3 · Q4 매장이 닫히면 온라인으로 오나 → 결과 4", "3 · Q4 DO STORE CUSTOMERS MOVE ONLINE? → FINDING 4"), T("일시 폐쇄 때 매장 고객은 온라인으로 옮기지 않고 기다렸다", "In the 2020 shutdown, store customers did not go online"), T("재개장 후 = 2020-06-01 ~ 09-22 · 기준선 = 1년 앞당겨 같은 방식으로 정의한 그룹의 2019-06-01 ~ 09-22 · C2_U4_ChannelShift · 4월 분해: hm_closure_shift.py (2019년 4월 대비) · 계산: 부록 H", "After reopening = 2020-06-01 to 09-22 · baseline = groups defined the same way a year earlier, buying 2019-06-01 to 09-22 · C2_U4_ChannelShift · April split: hm_closure_shift.py (vs April 2019) · method: Appendix H"), "f5");
  tags(s, ["data", "asm"]);
  steps(s, T("전년 기준선 비교: 같은 방식으로 만든 1년 전 그룹과 비교", "Prior-year baseline comparison: against groups built the same way a year earlier"), [T("폐쇄 전 5개월 채널로 그룹 나누기", "Group by channel in the 5 months before closures"), T("폐쇄 중 온라인 구매율", "Share buying online during closures"), T("재개장 후 다시 산 비율", "Share buying again after reopening"), T("1년 앞당긴 같은 그룹과 차이", "Difference from the same groups a year earlier")]);
  card(s, MX, 2.4, 3.9, 1.7);
  txt(s, "19.8%", { x: MX + 0.3, y: 2.48, w: 3.3, h: 0.85, fontSize: 44, bold: true, color: RED, fontFace: "+mn-lt" });
  txt(s, T("폐쇄 전 매장 전용 고객 중 폐쇄 기간에 온라인으로 산 비율", "of pre-closure store-only customers bought online during the closures"), { x: MX + 0.3, y: 3.3, w: 3.3, h: 0.7, fontSize: 12.5 });
  card(s, MX, 4.25, 3.9, 1.7);
  txt(s, "14%", { x: MX + 0.3, y: 4.33, w: 3.3, h: 0.85, fontSize: 44, bold: true, color: INK, fontFace: "+mn-lt" });
  txt(s, T("2020년 4월(전 매장 휴점), 잃은 매장 매출 중 기존 매장 전용 고객이 온라인으로 메운 몫. 온라인이 메운 52% 중 36%p는 새 고객 (옴니 +13, 온라인 전용 −11)", "April 2020 (all stores shut): share of lost store sales that existing store-only customers made up online. Of the 52% made up online, 36 points came from new customers (omni +13, online-only −11)"), { x: MX + 0.3, y: 5.12, w: 3.45, h: 0.8, fontSize: 10.5 });
  // dumbbell: a year earlier (grey) → after reopening (red) for each pre-closure channel group; the change is the point
  txt(s, T("폐쇄 전 채널 유형별 재개장 후 다시 산 비율 (%)", "Bought again after reopening, by pre-closure channel type (%)"), { x: 4.85, y: 2.38, w: 7.88, h: 0.28, fontSize: 12, bold: true });
  txt(s, [{ text: "● ", options: { color: G3 } }, { text: T("1년 전 같은 기간   ", "same period a year earlier   ") }, { text: "● ", options: { color: RED } }, { text: T("재개장 후", "after reopening") }], { x: 4.85, y: 2.68, w: 7.88, h: 0.24, fontSize: 10, color: G1 });
  const DBR = [[T("매장 전용", "Store only"), 47.3, 55.4, T("+8.1%p", "+8.1 pp"), true], [T("온라인 전용", "Online only"), 44.5, 44.9, T("+0.4%p", "+0.4 pp")], [T("옴니", "Both (omni)"), 80.3, 79.9, T("−0.4%p", "−0.4 pp")]];
  const dx0 = 6.35, dx1 = 11.85, dv = (v) => dx0 + (v - 40) / 45 * (dx1 - dx0);
  [40, 50, 60, 70, 80].forEach((t) => { s.addShape(pres.shapes.LINE, { x: dv(t), y: 3.0, w: 0, h: 1.75, line: { color: "EEEEEF", width: 0.75 } }); txt(s, String(t), { x: dv(t) - 0.25, y: 4.76, w: 0.5, h: 0.2, fontSize: 8.5, color: G2, align: "center", fontFace: "+mn-lt" }); });
  DBR.forEach(([lab, a0, a1, d, hi], i) => {
    const y = 3.22 + i * 0.6;
    txt(s, lab, { x: 4.85, y: y - 0.15, w: 1.45, h: 0.3, fontSize: 11.5, bold: !!hi, valign: "middle" });
    s.addShape(pres.shapes.LINE, { x: Math.min(dv(a0), dv(a1)), y, w: Math.abs(dv(a1) - dv(a0)), h: 0, line: { color: hi ? RED : G2, width: 3 } });
    s.addShape(pres.shapes.OVAL, { x: dv(a0) - 0.09, y: y - 0.09, w: 0.18, h: 0.18, fill: { color: G3 }, line: { type: "none" } });
    s.addShape(pres.shapes.OVAL, { x: dv(a1) - 0.09, y: y - 0.09, w: 0.18, h: 0.18, fill: { color: RED }, line: { type: "none" } });
    txt(s, [{ text: `${a0} → ${a1}   `, options: { color: G1 } }, { text: d, options: { bold: true, color: hi ? RED : INK } }], { x: Math.max(dv(a0), dv(a1)) + 0.15, y: y - 0.15, w: 2.2, h: 0.3, fontSize: 10.5, valign: "middle", fontFace: "+mn-lt" });
  });
  txt(s, [{ text: T("시사점: ", "Implication: "), options: { bold: true } }, { text: T("매장 전용 고객은 온라인으로 가지 않고 재개장을 기다렸다(전년보다 8.1%p 더 돌아옴). ", "store-only customers did not go online; they waited for reopening (8.1 pp more came back than a year earlier)."), options: { breakLine: true } }, mk("asm"), { text: T("데이터에는 개별 매장 폐점이 없다. 재개장이 예정된 전면 폐쇄였으므로, 영구 폐점에서도 같다는 것은 가정이다.", "the data have no individual store closures. This was a temporary, chain-wide shutdown, so assuming the same for permanent closures is an assumption."), options: { color: G1 } }], { x: 4.85, y: 5.1, w: 7.88, h: 1.05, fontSize: 12 });
  evid(s, MX, 6.02, 3.9, 0.86, T("검정 · 카이제곱", "Test · chi-square"), T("채널 그룹별로 다른가?", "Do the groups differ?"), T("다르다, 중간 크기", "Yes, a medium gap"), T("χ²(2) = 51,121, V = 0.28 · 매장 전용 +8.1%p (95% CI 7.8–8.4)", "χ²(2) = 51,121, V = 0.28 · store-only +8.1 pp (95% CI 7.8–8.4)"));
  txt(s, [{ text: T("보조 분석: ", "Side analyses: "), options: { bold: true, color: INK } }, { text: T("한 채널 고객은 이듬해 휴면이 더 많다 (부록 M) · 연령별 채널 차이는 작다 (부록 N)", "single-channel customers lapse more (App. M); channel use differs little by age (App. N)") }], { x: 4.85, y: 6.2, w: 7.88, h: 0.24, fontSize: 9.5, color: G1, valign: "middle" });
  txt(s, T("그래서 무엇을 할까 → 제안", "So what do we do? → recommendations"), { x: 4.85, y: 6.56, w: 7.88, h: 0.28, fontSize: 11, bold: true, color: RED, align: "right", objectName: "bridge" });
}


{
  // board 2: the same three rows, now answered (data, verdict, what stays unknown), plus H&M's own closed-store figure
  const s = content(T("3 · 세 가설로 돌아가기", "3 · BACK TO THE THREE HYPOTHESES"), T("세 가설 중 데이터가 지지하는 것은 ‘더 비싸게’뿐이다", "Of the three hypotheses, the data back only ‘paid more’"), T("표본 = Kaggle 회원 거래 2018–20 (매장 감축 이전) · ① 결과 4, 2025 Q2 보고서 p.3 · ② 페이지 12, 결과 1 · ③ 페이지 13 (2019-10 ~ 2020-02 vs 1년 전) · H&M은 자체 가격 변화를 공개하지 않음 · 그룹 매출 +6% = FY2019 현지 통화 명목", "Sample = Kaggle member purchases 2018–20 (before the store cuts) · ① Finding 4, 2025 Q2 report p.3 · ② page 12, Finding 1 · ③ page 13 (2019-10 to 2020-02 vs a year earlier) · H&M does not disclose its own price changes · group sales +6% = FY2019, nominal, local currencies"), "threeanswers");
  tags(s, ["data", "asm"]);
  // same four columns as the board on page 15: hypothesis → what we found → evidence → what stays unknown
  const C2 = MX + 3.75, C3 = MX + 8.35, C4 = MX + 10.25, W2 = C3 - C2 - 0.15;
  [[MX + 0.22, T("처음 세운 가설", "Hypothesis from page 5")], [C2, T("발견한 것", "What we found")], [C3, T("근거 분석", "Evidence")], [C4, T("모르는 것", "Not visible")]].forEach(([x, t], k) => {
    txt(s, (k ? "→  " : "") + t, { x: x - (k ? 0.32 : 0), y: 1.4, w: 3.0, h: 0.26, fontSize: 10.5, bold: true, color: G1 });
  });
  const FOUND = [
    [T("일시 폐쇄 때 온라인으로 잘 안 따라왔다", "Few followed online (shutdown)"), RED, [{ text: T("2020년 폐쇄 때 매장만 쓰던 고객 중 온라인 구매 19.8%. H&M 보고서도: 닫은 매장 매출은 다 돌아오지 않았다 (2025 Q2: 폐점 없었다면 +3%, 실제 +1%) ", "In the 2020 shutdown 19.8% of store-only customers bought online. H&M’s report agrees: closed-store sales did not all return (2025 Q2: +3% without closures, actual +1%) ") }, { text: T("2025 Q2 p.3", "2025 Q2 p.3"), options: { color: RED, bold: true, fontSize: 8.5 } }]],
    [T("새 고객은 줄고, 덜 돌아왔다", "Fewer new customers, and fewer came back"), RED, T("신규 2.9만 → 2.5만(11월 3.7만 정점 뒤), 그리고 들어온 신규도 덜 돌아왔다(90일 재구매 35.8% → 31.0%)", "New customers 29k → 25k after a November peak (37k), and those who came returned less (90-day repurchase 35.8% → 31.0%)")],
    [T("더 비싸게는 O, 더 많이는 X", "Paid more, yes; bought more, no"), INK, T("상품당 가격 +4.1%, 방문당 상품 −6.5%, 구매 고객 −4.3% → 표본 매출 −7.5%", "Price per item +4.1%, items per visit −6.5%, buying customers −4.3% → sample sales −7.5%")],
  ];
  const EVID = [
    [[T("폐쇄기 전년 비교 ›", "Shutdown vs prior year ›"), "f5"]],
    [[T("코호트 분석 ›", "Cohort analysis ›"), "f1"], [T("생존분석 ›", "Survival analysis ›"), "f2"], [T("세그먼트 비교·회귀 ›", "Segments + regression ›"), "f3"]],
    [[T("매출 분해 ›", "Sales decomposition ›"), "diagnosis"]],
  ];
  const UNK = [T("다른 매장으로 갔는지 (매장 ID 없음), 영구 폐점에서도 같은지", "Moves to another store (no store ID); whether permanent closures behave the same"),
    T("H&M 전체 신규 고객 수 (회원 표본) · 2.9만 → 2.5만이 계절인지 (9월 → 2월, 전년 비교 없음)", "H&M-wide new-customer counts (member sample); whether 29k → 25k is seasonal (Sep → Feb, no prior year)"),
    T("H&M 자체의 가격 변화 (공개하지 않음)", "H&M’s own price changes (not disclosed)")];
  boardRows(s, 1.72, 1.05, "nwh", (i, y) => {
    let w = W2;
    if (i === 0) {
      const chh = 0.8, cvw = chh * 595 / 842;
      s.addImage({ path: path.join(PHOTO_DIR, "report_2025q2.jpg"), x: C3 - 0.18 - cvw, y: y + 0.12, w: cvw, h: chh, transparency: 35, altText: T("인용한 H&M 보고서의 표지", "Cover of the quoted H&M report"), objectName: "report-cover" });
      w = W2 - cvw - 0.12;
    }
    txt(s, FOUND[i][0], { x: C2, y: y + 0.1, w, h: 0.3, fontSize: 12.5, bold: true, color: FOUND[i][1] });
    txt(s, FOUND[i][2], { x: C2, y: y + 0.42, w, h: 0.6, fontSize: 9.5, color: G1 });
    EVID[i].forEach((e, k) => SLIDE_LINKS.push({ s, key: e[1], label: e[0], x: C3, y: y + 0.12 + k * 0.29, w: C4 - C3 - 0.15, h: 0.24 }));
    txt(s, UNK[i], { x: C4, y: y + 0.1, w: MX + CW - C4 - 0.15, h: 0.85, fontSize: 9.5, color: G1, valign: "top" });
  });
  txt(s, [{ text: T("재무제표로도 가를 수 없다: ", "Financial statements cannot settle it: "), options: { bold: true, color: INK } }, { text: T("판매가와 판매 수량은 공개하지 않는다. 매출총이익률 상승(50.7% → 53.4%, FY22 → 24)은 원가·공급망 덕으로, 매출이 아니라 이익 쪽 이야기다 (부록 S)", "no selling prices or units disclosed; the gross-margin rise (50.7% → 53.4%, FY22 → 24) comes from costs, so it is about profit, not sales (App. S)") }], { x: MX, y: 5.08, w: CW, h: 0.36, fontSize: 10.5, color: G1, valign: "middle" });
  const BY = 5.5, BH = 1.2;
  s.addShape(pres.shapes.RECTANGLE, { x: MX, y: BY, w: CW, h: BH, fill: { color: RED }, line: { type: "none" }, objectName: "key-three" });
  txt(s, [
    { text: T("매장을 줄이기 직전(2019), 표본에서 성장의 재료는 이미 약해지고 있었다", "Right before the store cuts (2019), the growth levers were already weakening in the sample"), options: { bold: true, breakLine: true } },
    { text: T("그룹 매출이 +6% 늘던 때에도 ② 신규 고객은 덜 돌아오고, ① 매장 고객은 폐쇄 때 온라인으로 옮기지 않았고, ③은 물량이 아니라 가격만 올랐다 → 그 상태로 감축에 들어가 성장이 멈췄다 [가정: 2021년 이후는 직접 보지 못함, 부록 P] → 고객이 다시 오게 만들어야 한다", "Even while group sales grew 6%, ② new customers came back less, ① store customers did not move online in the shutdown, and ③ rose on price, not volume → the cuts started from there and growth stopped [assumption: after 2020 not observed, App. P] → customers have to come back"), options: { fontSize: T(12.5, 11.5), color: "FFD9DC", bold: true } },
  ], { x: MX + 0.25, y: BY, w: CW - 0.4, h: BH, fontSize: T(16, 14.5), color: WHITE, valign: "middle" });
}
sec(T("Part 4 제안과 한계", "Part 4 Recommendations and limits"));
divider("PART 4", T("제안과 한계", "Recommendations and limits"), T("결과마다 하나씩 제안하고, 효과의 크기와 이 분석이 말할 수 없는 것을 정리한다.", "One recommendation per finding, the size of the effect, and what this analysis cannot say."), "part4",
  T("네 번째 파트, 무엇을 할지, 얼마나 가치가 있을지, 무엇을 말할 수 없는지입니다.", "Part four: what to do, how much it could be worth, and what we cannot say."));
STEP = "제안";
{
  const s = content(T("4 · 제안", "4 · RECOMMENDATIONS"), T("결과마다 하나씩, 비용과 근거 순으로 세 가지 제안", "Three recommendations, ranked by cost and evidence"), T("괄호 = 근거가 된 결과 번호 · 부록 M = 페이지 22에서 소개한 보조 분석 · 지표 기준선은 2019–20 표본", "Brackets = the finding behind it · App. M = the side analysis introduced on page 22 · metric baselines come from the 2019–20 sample"), "proposal");
  const P = [
    [T("두 번째 구매 유도", "Prompt a second purchase"), T("개인화 추천, 기한 있는 혜택", "Personalised picks, time-limited offer"), T("아직 안 돌아온 신규 고객 · 첫 구매 후 30–60일", "New customers not yet back · days 30–60"), T("낮음: 기존 앱·이메일 CRM, 비용은 쓰인 혜택만큼", "Low: existing app/email CRM; cost = redeemed offers"), T("다음 30일 복귀 확률: 30일째 10.6% → 90일째 6.8% → 270일째 3.6% (1, 2)", "Chance of returning in the next 30 days: 10.6% at day 30 → 6.8% at day 90 → 3.6% at day 270 (1, 2)"), T("신규 고객 무작위 홀드아웃 · 보내는 시점 30·60·90일 비교", "Random holdout of new customers; timing arms at day 30, 60 and 90"), T("90일 재구매율", "90-day repurchase rate")],
    [T("첫 장바구니 키우기", "Grow the first basket"), T("코디 번들, 무료배송 기준", "Outfit bundles, free-shipping threshold"), T("첫 구매 고객 · 첫 구매 시점", "First-time buyers · at the first purchase"), T("낮음–중간: 기존 추천 기능, 번들 할인만큼 마진 감소", "Low–medium: existing recommender; bundle discounts cut margin"), T("1개 32.4% → 7개 이상 40.7%, 장바구니가 클수록 90일·365일 재구매 모두 단계마다 높다 (3)", "1 item 32.4% → 7+ items 40.7%; the bigger the basket, the higher at every step, at 90 and 365 days (3)"), T("번들 제안·무료배송 기준을 무작위로 노출, 권유 효과(ITT)로 판단", "Bundle offer or shipping threshold shown at random; judge the offer’s effect (ITT)"), T("첫 장바구니 상품 수, 90일 재구매율", "First-basket items; 90-day rate")],
    [T("폐점 전 두 채널 전환", "Go omnichannel before closing"), T("앱 가입, 클릭앤콜렉트, 매장 반품", "App sign-up, click-and-collect, in-store returns"), T("폐점 예정 매장의 매장 전용 고객 · 폐점 3–6개월 전", "Store-only customers of closing stores · 3–6 months before"), T("중간: 인근 매장 인력·물류, 효과는 작게 잡음", "Medium: staff and logistics at nearby stores; effect sized small"), T("일시 폐쇄 때 19.8%만 온라인 구매 (4) · 한 채널 고객은 구매 횟수를 통제해도 휴면율이 약 5%p 높다 (부록 M)", "Only 19.8% bought online in the shutdown (4); single-channel lapse is about 5 pp higher even after controlling purchases (App. M)"), T("폐점 매장 단위 배정 · 연 160곳 정도라 준실험(단계적 도입 + 이중차분)", "Assigned by closing store; about 160 closures a year, so a quasi-experiment (staggered rollout + DiD)"), T("폐점 후 12개월 잔존율", "12-month retention after closing")],
  ];
  tags(s, ["data", "asm"]);
  const L = [T("대상·시점", "Who, when"), T("비용", "Cost"), T("근거", "Evidence"), T("시험", "Test"), T("지표", "Metric")];
  P.forEach((p, i) => {
    const x = MX + i * 4.14;
    card(s, x, 1.45, 3.85, 4.98);
    s.addShape(pres.shapes.OVAL, { x: x + 0.3, y: 1.62, w: 0.55, h: 0.55, fill: { color: RED }, line: { type: "none" } });
    txt(s, String(i + 1), { x: x + 0.3, y: 1.62, w: 0.55, h: 0.55, fontSize: 18, bold: true, color: WHITE, align: "center", valign: "middle" });
    txt(s, p[0], { x: x + 1.0, y: 1.62, w: 2.65, h: 0.6, fontSize: 16, bold: true, valign: "middle" });
    txt(s, p[1], { x: x + 0.3, y: 2.3, w: 3.3, h: 0.5, fontSize: 12, color: G1, italic: true });
    let y = 2.8;
    [p[2], p[3], p[4], p[5], p[6]].forEach((v, j) => {
      const h = j === 2 ? 0.95 : (j === 4 ? 0.45 : 0.62);
      txt(s, [{ text: L[j] + "  ", options: { bold: true, color: RED } }, { text: v }], { x: x + 0.3, y, w: 3.3, h, fontSize: 12 });
      y += h + 0.05;
    });
  });
  txt(s, [{ text: T("범위: ", "Scope: "), options: { bold: true } }, { text: T("데이터는 어디서 할지를 정한다. 구체적 수단은 소매 관행에서 고른 가설로, 공개된 현장 연구가 방향을 뒷받침하지만(부록 J) H&M의 시장·경쟁사 자료로는 확인하지 않았다. 그래서 각각 대조군을 둔 파일럿으로 시작하고, 효과가 확인된 것만 넓힌다 (설계: 부록 O).", "the data shows where to act. The tactics are hypotheses from retail practice, backed in direction by published field studies (App. J) but not by H&M market or competitor data, so each starts as a pilot with a control group and only what works is scaled (design: App. O).") }], { x: MX, y: 6.5, w: CW, h: 0.42, fontSize: 11 });
}
{
  const s = content(T("4 · 기대 효과", "4 · EXPECTED IMPACT"), T("90일 안에 돌아온 신규 고객은 첫해에 2.7배를 쓴다", "New customers who return within 90 days spend 2.7 times more in year one"), T("2019-03 ~ 09 신규 코호트 292,217명: 365일을 보려면 2019-09 이전 코호트가 필요해 12개월 규칙 전 정의를 썼다(일부는 실제 재방문 고객일 수 있음) · 전체 = 신규 첫해 구매액 변화 × 28.4%", "New cohorts 2019-03 to 09, 292,217 customers: 365 days of follow-up needs cohorts up to 2019-09, so this uses the definition before the 12-month rule (some may be returning customers) · total = change in first-year spend × 28.4%"), "impact");
  tags(s, ["data", "est", "asm"]);
  s.addChart(pres.charts.BAR, hiBars([T("90일 안에 돌아옴", "Came back within 90 days"), T("안 돌아옴", "Did not come back")], [0.49, 0.18], [0]), chartBase({ x: MX, y: 1.85, w: 5.2, h: 3.4, barDir: "col", barOverlapPct: 100, barGapWidthPct: 70, chartColors: [G3, RED], showValue: true, dataLabelPosition: "outEnd", dataLabelFormatCode: "0.00;;;", dataLabelFontSize: 14, valAxisHidden: true, valGridLine: { style: "none" }, valAxisMinVal: 0, valAxisMaxVal: 0.6, showTitle: true, title: T("신규 고객 첫해 구매액 (상대값)", "New-customer first-year spend (relative)") }));
  txt(s, T("첫 구매 금액은 거의 같다 (0.113 vs 0.103). 차이는 두 번째 구매와 함께 생긴다. 상관관계이며, 원래 충성도 높은 고객이 더 오고 더 쓸 수 있다.", "Their first purchase was almost the same (0.113 vs 0.103); the gap comes with the second purchase. A correlation: keen customers may both return and spend more."), { x: MX, y: 5.35, w: 5.2, h: 0.7, fontSize: 13, color: G1 });
  txt(s, [mk("est"), { text: T("90일 재구매율을 올리면", "If 90-day repurchase rises by") }], { x: 6.3, y: 1.95, w: 6.4, h: 0.4, fontSize: 16, bold: true });
  table(s, [
    [T("시나리오", "Scenario"), T("신규 첫해 구매액", "New-customer first-year spend"), T("표본 전체 매출", "Total sample sales")],
    ["+1%p".replace("%p", T("%p", " pp")), "+1.0%", T("약 +0.3%", "about +0.3%")],
    ["+3%p".replace("%p", T("%p", " pp")), "+3.1%", { text: T("약 +0.9%", "about +0.9%"), options: { bold: true, color: RED } }],
    [T("+5%p (2019-09 수준 회복)", "+5 pp (back to 2019-09 level)"), "+4.9%", T("약 +1.4%", "about +1.4%")],
  ], { x: 6.3, y: 2.45, w: 6.43, colW: [2.6, 2.0, 1.83], fontSize: 13, rowH: 0.5 });
  txt(s, [{ text: "28.4%  ", options: { bold: true, color: RED, fontSize: 20 } }, { text: T("표본의 최근 1년 매출 중 2019-03 이후 처음 산 고객의 몫. 표본 비율이라 H&M 그룹 매출과 직접 비교하지 않는다.", "share of the sample’s last-year sales from customers first seen from 2019-03. A sample ratio, so not compared directly with H&M group sales.") }], { x: 6.3, y: 4.65, w: 6.43, h: 0.8, fontSize: 13 });
  txt(s, [mk("asm"), { text: T("상한 추정: ", "Upper bound: "), options: { bold: true } }, { text: T("혜택으로 돌아온 고객은 스스로 온 고객보다 덜 살 수 있고, 표본 비율을 그룹에 적용하는 것도 가정이다. 실제 크기는 A/B 테스트로 잰다.", "customers brought back by an offer may buy less than those who return on their own, and applying sample ratios to the group is an assumption. An A/B test measures the real size.") }], { x: 6.3, y: 5.6, w: 6.43, h: 0.95, fontSize: 12, color: G1 });
}
{
  const s = content(T("4 · 결론 한 장", "4 · CONCLUSION ON ONE PAGE"), T("가장 뚜렷한 신호: 신규 고객이 두 번째로 덜 왔다 (2019년 표본)", "The clearest signal: new customers came back less (2019 sample)"), T("효과는 표본 기준 상한 추정 · 연결은 작업 가설 (데이터는 2020-09까지) · 출처: H&M FY2018–25 연간실적, Kaggle 거래 전체", "Impact is an upper-bound estimate on the sample · the link is a working hypothesis (data end 2020-09) · Sources: H&M FY2018–25 full-year reports; all Kaggle transactions"), "exec");
  const rows = [
    [T("문제", "Problem"), T("H&M 매출은 3년째 정체(−1%, 1%, 2%)인데 매장은 2019년 정점보다 1,053곳 줄었고(5,076 → 4,023) 2026년에 약 160곳을 더 닫는다.", "H&M sales have been flat for three years (−1%, 1%, 2%), it has 1,053 fewer stores than at the 2019 peak (5,076 → 4,023), and it will close about 160 more in 2026.")],
    [T("신호", "Signal"), T("코로나 전에도 신규 고객 90일 재구매가 36% → 31%로 낮아졌다(2019-09 → 11, −4.8%p). 2020년 일시 폐쇄 때 매장 고객의 80%는 온라인에서 사지 않았다.", "Before COVID, new-customer 90-day repurchase fell 36% → 31% (2019-09 → 11, −4.8 pp), and 80% of store customers did not buy online in the 2020 shutdown.")],
    [T("연결", "Link"), T("매장이 정점이던 2019년(매출 +6%)에도 표본의 고객 쪽은 약해지고 있었다. 이 상태가 감축기까지 이어져 매출이 명목으로만 버티고 성장은 멈췄다고 가정한다 (2021년 이후 고객 데이터 없음).", "Even in 2019, with stores at their peak and sales +6%, the customer side in the sample was weakening. We assume this carried into the years of store cuts, so sales held only in nominal terms and stopped growing (no customer data after 2020).")],
    [T("제안", "Recommendation"), T("① 첫 구매 후 30–60일 두 번째 구매 유도  ② 첫 장바구니 키우기  ③ 폐점 전 매장 고객을 두 채널 고객으로 전환. 효과는 아직 가설이라 모두 A/B 테스트로 시작.", "① Prompt a second purchase 30–60 days after the first  ② Grow the first basket  ③ Move store customers to omnichannel before closing. The effects are hypotheses, so each starts as an A/B test.")],
    [T("효과", "Impact"), T("90일 재구매 +3%p → 신규 고객 첫해 구매액 +3%, 표본 전체 매출 약 +0.9% (상한). 금액과 비용은 A/B 테스트로 잰다.", "+3 pp on 90-day repurchase → +3% first-year spend from new customers, about +0.9% of sample sales (upper bound). Money and cost are measured in an A/B test.")],
  ];
  const rowTags = [[], [], ["asm"], ["asm"], ["est", "asm"]];
  rows.forEach((r, i) => {
    const y = 1.92 + i * 0.97;
    s.addShape(pres.shapes.LINE, { x: MX, y, w: CW, h: 0, line: { color: i === 0 ? INK : LINE, width: i === 0 ? 1.25 : 0.75 } });
    let px = MX; rowTags[i].forEach((k) => { px += pill(s, k, px, y + 0.56) + 0.08; });
    txt(s, r[0], { x: MX, y: y + 0.14, w: 1.9, h: 0.4, fontSize: 16, bold: true, color: RED });
    txt(s, r[1], { x: MX + 2.45, y: y + 0.14, w: CW - 2.45, h: 0.75, fontSize: 14, color: INK, lineSpacingMultiple: 1.1 });
  });
  s.addShape(pres.shapes.LINE, { x: MX, y: 1.92 + 5 * 0.97, w: CW, h: 0, line: { color: INK, width: 1.25 } });
}
{
  const s = content(T("4 · 한계", "4 · LIMITS"), T("이 분석이 말할 수 없는 것", "What this analysis cannot say"), T("전체 목록: analysis/hm_eda_results.xlsx Z_Limitations 시트 · 부록 참고", "Full list: analysis/hm_eda_results.xlsx, Z_Limitations sheet · see appendix"), "limits");
  const L = [
    [T("표본이 온라인에 쏠림", "Sample leans online"), T("수준 수치는 H&M 전체로 일반화할 수 없다. 재구매 하락은 두 채널 모두에서 보인다", "Levels cannot be generalised to all of H&M; the repurchase drop, though, shows in both channels"), T("H&M 내부 전체 데이터", "H&M internal full data")],
    [T("데이터는 2020년까지", "Data end in 2020"), T("데이터는 매장 감축과 3년째 정체(FY23~) 전에 끝난다. 2019년의 신호와 오늘을 잇는 것은 작업 가설이다", "The data stop before the store cuts and the three flat years (from FY23); linking the 2019 signal to today is a working hypothesis"), T("최신 코호트로 재검증, 회복했다면 기각", "Re-test on recent cohorts; reject if they recovered")],
    [T("가격이 변환값", "Prices are transformed"), T("금액 단위 ROI를 바로 계산할 수 없다", "No ROI in currency directly"), T("보고서 수치로 환산 (가정)", "Convert with report figures (assumption)")],
    [T("상관관계 결과", "Correlational results"), T("옴니, 장바구니, 뉴스레터 효과를 인과로 말할 수 없다", "No causal claims on omni, basket or newsletter"), T("A/B 테스트", "A/B tests")],
    [T("계절 효과를 배제 못 함", "Seasonality not ruled out"), T("비교 가능한 신규 코호트가 2019-09 ~ 11 세 개뿐이라, 하락이 추세인지 계절인지 가를 수 없다", "Only three comparable new cohorts (2019-09 to 11), so trend and season cannot be separated"), T("다음 해 같은 달 코호트와 비교", "Compare with the same months a year later")],
    [T("전체 고객 재방문은 그대로", "All-customer repeat held"), T("전체 고객의 90일 재구매는 10–12월 기준 전년과 비슷하다(73–75%). 약해진 것은 신규 고객이다", "All-customer 90-day repeat matched the prior year in Oct–Dec (73–75%); the weakness is in new customers"), T("유입과 유지의 크기를 내부 데이터로 분해", "Split acquisition vs retention with internal data")],
  ];
  L.forEach((l, i) => {
    const x = MX + (i % 3) * 4.1, y = 1.9 + Math.floor(i / 3) * 2.45;
    card(s, x, y, 3.93, 2.3);
    picto(s, ["pie", "calendar", "tag", "link", "sun", "users"][i], x + 0.25, y + 0.2, 0.5);
    txt(s, l[0], { x: x + 0.88, y: y + 0.2, w: 2.85, h: 0.5, fontSize: 15, bold: true, valign: "middle" });
    txt(s, l[1], { x: x + 0.25, y: y + 0.82, w: 3.45, h: 0.85, fontSize: 12, color: G1 });
    txt(s, [{ text: T("보완  ", "Close it  "), options: { bold: true, color: RED } }, { text: l[2] }], { x: x + 0.25, y: y + 1.68, w: 3.45, h: 0.5, fontSize: 11.5 });
  });
}
STEP = null;
{
  const s = pres.addSlide({ masterName: "DARK", sectionTitle: section });
  bleed(s, "closing", 24);
  s.addShape(pres.shapes.RECTANGLE, { x: MX, y: 0.47, w: 0.12, h: 0.12, fill: { color: RED }, line: { type: "none" } });
  photoCredit(s, "closing", 7.5, SW - 7.5 - 0.25, "8A8A8D");
  s.addText(T("결론", "CONCLUSION"), { placeholder: "eyebrow" });
  s.addText(T("2019년 표본에서 새 고객이 두 번째로 덜 왔다.\n두 번째 구매를 잡는 것이 가장 먼저 시험할 레버다.", "In the 2019 sample, new customers came back less.\nSecuring the second purchase is the first lever to test."), { placeholder: "title" });
  const acts = [
    [T("첫 90일", "First 90 days"), T("30–60일째 두 번째 구매 유도", "Prompt a second purchase at days 30–60")],
    [T("첫 장바구니", "First basket"), T("번들과 무료배송 기준으로 크게", "Grow it with bundles and a shipping threshold")],
    [T("폐점 전", "Before closing"), T("매장 고객을 두 채널 고객으로", "Turn store customers into omnichannel customers")],
  ];
  acts.forEach((a, i) => {
    const x = MX + i * 4.14;
    s.addShape(pres.shapes.LINE, { x, y: 3.95, w: 3.8, h: 0, line: { color: "4A4A4D", width: 1 } });
    txt(s, String(i + 1).padStart(2, "0"), { x, y: 4.1, w: 1, h: 0.6, fontSize: 28, bold: true, color: RED, fontFace: "+mn-lt" });
    txt(s, a[0], { x, y: 4.75, w: 3.8, h: 0.45, fontSize: 18, bold: true, color: WHITE });
    txt(s, a[1], { x, y: 5.22, w: 3.8, h: 0.9, fontSize: 14, color: "C9C9CB" });
  });
  txt(s, T("모든 제안은 A/B 테스트로 시작한다. 데이터가 알려 주는 것은 어디에 실험을 걸지다.", "Every recommendation starts as an A/B test. The data tells us where to place the experiments."), { x: MX, y: 6.35, w: CW, h: 0.4, fontSize: 13, color: "A0A0A3" });
  notes(s, T("=마무리입니다. 2019년 표본에서 H&M의 신규 고객은 덜 돌아오고 있었습니다. 세 가지를 시험하자고 제안합니다. 첫 90일 안의 두 번째 구매 유도, 더 큰 첫 장바구니, 폐점 전 두 채널 전환입니다. 모두 A/B 테스트로 시작하고 효과가 확인된 것만 넓힙니다. 감사합니다. 질문 받겠습니다.", "=To close: in the 2019 sample, H&M’s new customers were coming back less. We recommend three tests: a second-purchase prompt in the first 90 days, a bigger first basket, and omnichannel conversion before closing. Each starts as an A/B test, and only what works is scaled. Thank you; we are happy to take questions."));
}
sec(T("부록", "Appendix"));
APPX_START = pres.slides.length + 1;
{
  const s = pres.addSlide({ masterName: "SECTION", sectionTitle: section });
  s.addText(T("부록", "Appendix"), { placeholder: "num" });
  s.addText(T("데이터와 방법론 상세", "Data and method details"), { placeholder: "title" });
  s.addText(T("A RQ별 답 · B 정정 사항 · C 데이터 출처 · D 스키마 · E 데이터 딕셔너리 · F 데이터 품질 · G 주류 방법론과 사용한 방법 · H 숫자별 계산 방법 · I 분석 절차 · J 출처 · K–P 본편에서 뺀 슬라이드 (정의, 방법 점검, 보조 A·B, 실행 순서, 시간 차) · Q 보고서 데이터 탐색 · R customer offering의 뜻과 근거 · S 무엇을 쪼개 공개하나 · T 좌측 절단 · U 회사가 직접 말해 온 것 · G·H는 두 장씩 (방법 선택표, 방법별 계산식)", "A Answers by RQ · B Corrections · C Data sources · D Schema · E Data dictionary · F Data quality · G Standard methods vs ours · H How each number was computed · I Analysis process · J References · K–P Slides moved out of the main talk (definitions, method check, supporting A and B, next steps, time gap) · Q Exploring the report data · R What ‘customer offering’ means · S What H&M breaks down · T Left censoring · U What H&M has said · G and H have two pages each (method table, method formulas)"), { placeholder: "desc" });
  notes(s, "appendix");
}
{
  const s = content(T("부록 A · RQ별 답", "APPENDIX A · ANSWERS BY RQ"), T("여섯 개 연구 질문과 데이터가 준 답", "Six research questions and what the data answered"), T("출처: Kaggle H&M Personalized Fashion Recommendations 거래 전체 (2018-09-20 ~ 2020-09-22), analysis/hm_eda_results.xlsx", "Source: all Kaggle H&M Personalized Fashion Recommendations transactions (2018-09-20 to 2020-09-22), analysis/hm_eda_results.xlsx"), "summary");
  table(s, [
    ["RQ", T("질문", "Question"), T("답 (전체 데이터)", "Answer (full data)")],
    ["1.1", T("신규 고객이 다시 사는가", "Do new customers buy again?"), T("90일 재구매 35.8% (2019-09) → 31.0% (2019-11), 코로나 전부터 하락", "90-day repurchase 35.8% (2019-09) → 31.0% (2019-11), falling before COVID")],
    ["1.2", T("언제 돌아오는가", "When do they come back?"), T("90일 안에 35.8% 복귀, 다음 30일 복귀 확률 30일째 10.6% → 270일째 3.6%", "35.8% return within 90 days; 30-day conditional return probability 10.6% at day 30 → 3.6% at day 270")],
    ["1.3", T("무엇이 재구매를 가르는가", "What separates those who return?"), T("첫 장바구니가 클수록 꾸준히 높음 (1개 32.4% → 7개 이상 40.7%), 품목군 순위는 바뀜", "Bigger first basket, steadily higher (1 item 32.4% → 7+ 40.7%); product-group ranking shifts")],
    ["2.1", T("매장이 닫히면 온라인으로 가는가", "Do customers move online when stores close?"), T("매장 전용 고객 중 19.8%만 온라인 구매, 재개장 후 55.4% 재구매 (전년 47.3%)", "Only 19.8% of store-only customers bought online; 55.4% bought after reopening (47.3% a year earlier)")],
    ["2.2", T("채널 유형별 구매액", "Spend by channel type"), T("고객당 구매액 옴니 1.24, 온라인 전용 0.37, 매장 전용 0.20 (상관)", "Spend per customer: omni 1.24, online only 0.37, store only 0.20 (correlation)")],
    ["2.3", T("어느 연령이 매장에 의존하나", "Which ages rely most on stores?"), T("65세 이상 36.6%로 최고, 55–64세(32.5%)는 16–24세(33.2%)보다 낮음", "65+ highest at 36.6%; 55–64 (32.5%) below 16–24 (33.2%)")],
  ], { colW: [0.7, 3.6, 7.833], fontSize: 12, rowH: 0.62 });
}
{
  const s = content(T("부록 B · 제출본(Phase 1–3) 정정 사항", "APPENDIX B · CORRECTIONS TO PHASES 1–3"), T("보고서 원문과 원자료로 다시 확인해 고칠 것", "Rechecked against the reports and the raw data"), T("그 외: Phase 1 일부 수치는 앞 100만 행(22일) 기준 → 전체로 교체 · Ladieswear 상품 비중 37.7% · Step 3 RQ1.3 항목 빈칸 · 결측 나이 라벨 통일", "Also: Phase 1 figures from the first 1M rows (22 days) → full data · Ladieswear 37.7% of articles · empty RQ1.3 list in Step 3 · one missing-age label"), "corrections");
  table(s, [
    [T("항목", "Item"), T("제출본", "Submitted"), T("정정", "Corrected"), T("근거", "Evidence")],
    [T("매장·시장 수", "Stores and markets"), T("FY25와 2026-08 수치 혼재", "FY25 and Aug 2026 mixed"), T("FY25: 4,101개, H&M 브랜드 3,660개, 매장 81 · 온라인 61개 시장", "FY25: 4,101 stores; H&M brand 3,660; 81 store / 61 online markets"), T("FY2025 연간실적", "FY2025 full-year report")],
    [T("공식 온라인 비중", "Reported online share"), "26–30%", T("14.5% (FY18) ~ 28% (FY20), FY19 미기재", "14.5% (FY18) to 28% (FY20); not stated for FY19"), T("연간·분기 보고서", "Full-year and quarterly reports")],
    [T("55세 이상 매장 의존", "55+ rely on stores"), T("55–64세 포함", "Includes 55–64"), T("65세 이상만 뚜렷", "Only 65+ stands out"), T("전체 거래 재계산", "Full transaction data")],
    [T("가격 범위", "Price range"), T("대부분 0.01–0.50", "Mostly 0.01–0.50"), T("대부분 0.10 이하 (p99 0.100)", "Mostly below 0.10 (p99 0.100)"), T("전체 거래", "Full transaction data")],
    [T("변수명", "Variable name"), "index_name", T("index_group_name (Sport 포함 5개)", "index_group_name (five values incl. Sport)"), "articles.csv"],
    [T("온라인 주문 금액 근거", "Online order value"), T("매출 비중 > 거래 비중", "Revenue share > volume share"), T("주문당 상품 수 4.09 vs 2.55가 주 근거", "Main reason: 4.09 vs 2.55 items per order"), "C1_07_Basket"],
  ], { colW: [2.3, 2.6, 4.6, 2.633], fontSize: 12, rowH: 0.62 });
}
{
  const s = content(T("부록 C · 데이터 출처", "APPENDIX C · DATA SOURCES"), T("행동은 Kaggle에서, 맥락은 보고서에서", "Behaviour from Kaggle, context from reports"), T("kaggle.com/competitions/h-and-m-personalized-fashion-recommendations · hmgroup.com 투자자 보고서 (저장소 data/hm/reports)", "kaggle.com/competitions/h-and-m-personalized-fashion-recommendations · hmgroup.com investor reports (repo data/hm/reports)"), "sources");
  const cols = [
    [T("Kaggle H&M 거래 데이터", "Kaggle H&M transactions"), [T("H&M이 2022년 추천 대회용으로 공개한 회원 거래 표본", "Member sample H&M released for a 2022 recommendation competition"), T("2018-09-20 ~ 2020-09-22, 734일, 일 단위", "2018-09-20 to 2020-09-22, 734 days, daily"), T("거래 31,788,324행 · 고객 1,371,980명 · 상품 105,542개", "31,788,324 transactions · 1,371,980 customers · 105,542 articles"), T("볼 수 있음: 재구매, 간격, 장바구니, 채널", "Shows: repurchase, gaps, baskets, channels"), T("볼 수 없음: 실제 금액, 국가, 매장 위치, 반품, 2020-09 이후", "Cannot show: real money, country, store location, returns, after 2020-09"), T("이용 조건: 비상업적 학술·교육 목적만, 원자료 재배포 금지", "Terms: non-commercial academic and education use only; no redistribution")]],
    [T("H&M 공식 보고서 43건", "43 official H&M reports"), [T("연차보고서 8 · 연간실적 8 · 분기보고서 27 (PDF 원문)", "8 annual · 8 full-year · 27 quarterly reports (original PDFs)"), T("FY2018 ~ FY2026 9개월 (회계연도 12월 ~ 11월)", "FY2018 to FY2026 nine months (fiscal year Dec–Nov)"), T("그룹 전체 수치: 매출 성장률, 매장 수, 온라인 비중, 회원 수", "Group figures: sales growth, stores, online share, members"), T("볼 수 있음: 2023–2026년의 정체와 매장 축소", "Shows: 2023–2026 stall and store cuts"), T("볼 수 없음: 고객 개인 행동, 재구매, 세그먼트", "Cannot show: individual behaviour, repurchase, segments")]],
  ];
  cols.forEach((c, i) => {
    const x = MX + i * 6.17;
    card(s, x, 1.9, 5.96, 3.75);
    txt(s, c[0], { x: x + 0.3, y: 2.1, w: 5.4, h: 0.45, fontSize: 18, bold: true, color: i === 0 ? INK : RED });
    txt(s, c[1].map((b, j) => ({ text: b, options: { bullet: true, breakLine: j < c[1].length - 1, paraSpaceAfter: 8 } })), { x: x + 0.3, y: 2.7, w: 5.4, h: 2.85, fontSize: 14 });
  });
  txt(s, [{ text: T("설계 원칙: ", "Design rule: "), options: { bold: true } }, { text: T("고객 행동의 메커니즘은 Kaggle에서, 문제의 크기와 현재성은 보고서에서 가져온다. 한쪽 수치로 다른 쪽을 대신하지 않는다.", "the mechanism comes from Kaggle; the size and recency of the problem from the reports. Neither substitutes for the other.") }], { x: MX, y: 5.95, w: CW, h: 0.6, fontSize: 14 });
}
{
  const s = content(T("부록 D · 스키마", "APPENDIX D · SCHEMA"), T("거래 1행 = 상품 1개, 두 차원 테이블과 N:1로 연결", "One row = one item, linked N:1 to two tables"), T("출처: analysis/hm_data_dictionary.csv, analysis/hm_data_inventory.md", "Source: analysis/hm_data_dictionary.csv, analysis/hm_data_inventory.md"), "schema");
  const B = [
    ["customers", T("1행 = 등록 고객 · 1,371,980행 · 7열", "1 row = customer · 1,371,980 rows · 7 cols"), "customer_id (PK)\nage · club_member_status\nfashion_news_frequency\nFN · Active · postal_code", G1],
    ["transactions_train", T("1행 = 상품 1개 구매 · 31,788,324행 · 5열", "1 row = one item bought · 31,788,324 rows · 5 cols"), T("t_dat (날짜, 시각 없음)\ncustomer_id (FK)\narticle_id (FK)\nprice (변환값)\nsales_channel_id (1, 2)", "t_dat (date, no time)\ncustomer_id (FK)\narticle_id (FK)\nprice (transformed)\nsales_channel_id (1, 2)"), RED],
    ["articles", T("1행 = 상품 · 105,542행 · 25열", "1 row = article · 105,542 rows · 25 cols"), T("article_id (PK)\nproduct_group_name\nindex_name · index_group_name\ngarment_group_name 외", "article_id (PK)\nproduct_group_name\nindex_name · index_group_name\ngarment_group_name and more"), G1],
  ];
  const xs = [MX, 4.85, 9.1], ws = [3.63, 3.63, 3.63];
  B.forEach((b, i) => {
    card(s, xs[i], 1.95, ws[i], 2.75, { fill: WHITE, line: b[3], lineW: 1.5 });
    txt(s, b[0], { x: xs[i] + 0.25, y: 2.1, w: ws[i] - 0.5, h: 0.4, fontSize: 16, bold: true, color: b[3] === RED ? RED : INK, fontFace: "Courier New" });
    txt(s, b[1], { x: xs[i] + 0.25, y: 2.55, w: ws[i] - 0.5, h: 0.55, fontSize: 11, color: G1 });
    txt(s, b[2], { x: xs[i] + 0.25, y: 3.1, w: ws[i] - 0.5, h: 1.5, fontSize: 12, lineSpacingMultiple: 1.15 });
  });
  [[4.23, "1 : N"], [8.48, "N : 1"]].forEach(([x, l]) => {
    s.addShape(pres.shapes.LINE, { x, y: 3.5, w: 0.62, h: 0, line: { color: G2, width: 1.5 } });
    txt(s, l, { x: x - 0.1, y: 3.05, w: 0.82, h: 0.35, fontSize: 11, bold: true, color: G1, align: "center" });
  });
  card(s, MX, 5.0, CW, 1.4);
  txt(s, [{ text: T("파생 테이블 (분석이 실제로 쓰는 단위): ", "Derived tables (the units the analysis uses): "), options: { bold: true } }, { text: T("구매 기회 = 고객 × 날짜 (9,080,179건) → 고객 단위 요약 (첫 구매일, 채널 유형, 재구매 여부). 같은 날 같은 상품을 여러 개 사면 행이 반복되고(수량 열 없음), article_id는 앞자리 0을 살리려고 문자로 읽는다.", "purchase = customer × day (9,080,179) → customer-level summary (first purchase date, channel type, repurchase). Buying the same item twice in a day repeats the row (no quantity column); article_id is read as text to keep its leading zero.") }], { x: MX + 0.3, y: 5.15, w: CW - 0.6, h: 1.15, fontSize: 13 });
}
{
  const s = content(T("부록 E · 데이터 딕셔너리", "APPENDIX E · DATA DICTIONARY"), T("열마다 함정이 있고, 해석 규칙을 먼저 정했다", "Every column has a trap; we set reading rules first"), T("전체 딕셔너리: analysis/hm_data_dictionary.csv (37열, 한·영 설명, 결측률, 고유값 수, 사용처)", "Full dictionary: analysis/hm_data_dictionary.csv (37 columns, Korean and English, missing rates, distinct counts, usage)"), "dictionary");
  table(s, [
    [T("열", "Column"), T("의미", "Meaning"), T("함정", "Trap"), T("해석 규칙", "Reading rule")],
    ["t_dat", T("구매 날짜", "Purchase date"), T("시각 없음, 첫·끝 달은 일부", "No time; first and last months partial"), T("고객 × 날짜 = 구매 기회", "customer × day = one purchase")],
    ["customer_id", T("익명 고객 키", "Anonymous customer key"), T("한 계정을 여럿이 쓸 수 있음", "One account may be shared"), T("고객 단위 집계의 키", "Key for customer totals")],
    ["price", T("변환된 가격", "Transformed price"), T("실제 통화 아님", "Not real currency"), T("비율과 변화로만 해석", "Ratios and changes only")],
    ["sales_channel_id", T("판매 채널 1, 2", "Channel 1, 2"), T("공식 정의 없음", "No official definition"), T("2 = 온라인, 1 = 매장 (가정)", "2 = online, 1 = store (assumed)")],
    ["age", T("등록 나이", "Registered age"), T("1.2% 결측", "1.2% missing"), T("16–99세, 결측은 별도 라벨", "16–99 only; missing labelled")],
    ["club_member_status", T("회원 상태", "Membership status"), T("시점 모르는 스냅샷", "Snapshot of unknown date"), T("보조 지표, 상관만", "Supporting only; correlation")],
    ["fashion_news_frequency", T("뉴스레터 구독", "Newsletter"), T("시점 모르는 스냅샷", "Snapshot of unknown date"), T("보조 지표, 상관만", "Supporting only; correlation")],
    ["index_group_name", T("상위 라인 5개", "Five top-level lines"), T("index_name(10개)과 혼동", "Confused with index_name (10)"), T("라인 비중 (Ladieswear 상품 37.7%, 거래 행 64.2%)", "Line shares (Ladieswear 37.7% of articles, 64.2% of rows)")],
    ["product_group_name", T("상품군", "Product group"), T("첫 장바구니에 여러 군 섞임", "First basket can mix groups"), T("첫 장바구니의 주 상품군", "Main group of first basket")],
  ], { colW: [2.75, 2.4, 3.4, 3.583], fontSize: 11, rowH: 0.46 });
}
{
  const s = content(T("부록 F · 데이터 품질", "APPENDIX F · DATA QUALITY"), T("발견한 문제와 각각의 처리", "Problems found and how each was handled"), T("전체 거래로 재계산 · analysis/hm_eda_results.xlsx Z_Limitations 시트", "Recomputed on all transactions · analysis/hm_eda_results.xlsx, Z_Limitations sheet"), "quality");
  table(s, [
    [T("점검", "Check"), T("발견", "Finding"), T("처리", "Handling")],
    [T("가격 분포", "Price spread"), T("99%가 0.10 이하 (p1 0.004, 최대 0.59), 9.9%는 0.01 미만", "99% at or below 0.10 (p1 0.004, max 0.59); 9.9% below 0.01"), T("금액이 아닌 비율·변화로 비교", "Compare ratios and changes, not amounts")],
    [T("채널 의미", "Channel meaning"), T("값 1, 2뿐. 매장 폐쇄 달(2020-04)에 채널 2가 100%", "Only 1 and 2; channel 2 is 100% in April 2020, when stores were shut"), T("2 = 온라인으로 가정하고 근거 명시", "Assume 2 = online and state the evidence")],
    [T("나이", "Age"), T("1.2% 결측, 21세와 51세에 봉우리", "1.2% missing; peaks at 21 and 51"), T("16–99세만, 결측은 따로 표시", "16–99 only; missing shown separately")],
    [T("우편번호", "Postcode"), T("한 코드가 120,303개 계정에 붙음 (플레이스홀더)", "One code on 120,303 accounts (placeholder)"), T("지역 분석에서 제외", "Excluded from regional analysis")],
    [T("관측 시작", "Start of data"), T("2018-09-20 이전 이력 없음", "No history before 2018-09-20"), T("신규 = 첫 구매 전 12개월 구매 없음 (비교는 2019-09부터)", "New = no purchase in the 12 months before (compared from 2019-09)")],
    [T("관측 끝", "End of data"), T("2020-09-22 이후 없음", "Nothing after 2020-09-22"), T("N일 추적이 끝난 고객만 + Kaplan–Meier", "Full N-day follow-up only + Kaplan–Meier")],
    [T("표본 추출", "Sampling"), T("앞 100만 행 = 22일치 (2018-09-20 ~ 10-11)", "First 1M rows = 22 days (2018-09-20 to 10-11)"), { text: T("전체 3,179만 행으로 재계산", "Recomputed on all 31.8M rows"), options: { bold: true, color: RED } }],
  ], { colW: [2.0, 5.6, 4.533], fontSize: 12, rowH: 0.56 });
}
{
  const s = content(T("부록 G · 주류 방법론과 사용한 방법", "APPENDIX G · STANDARD METHODS VS OURS"), T("질문마다 표준 방법을 놓고, 쓸지 말지를 이유와 함께 정했다", "Standard methods, and why we used them or not"), T("참고: Kaplan & Meier (1958) · Fader, Hardie & Lee (2005), Marketing Science 24(2) · Hughes (1994) RFM", "References: Kaplan & Meier (1958) · Fader, Hardie & Lee (2005), Marketing Science 24(2) · Hughes (1994) RFM"), "methods");
  table(s, [
    [T("질문 유형", "Question type"), T("주류 방법론", "Standard method"), T("사용한 방법", "What we used"), T("선택 이유", "Why")],
    [T("재구매 추이", "Repurchase trend"), T("코호트 리텐션 분석", "Cohort retention analysis"), T("첫 구매 월 코호트별 30·90·365일 재구매율", "30/90/365-day repurchase by first-purchase month"), T("정의가 투명하고 바로 읽힘", "Clear definition; easy to read")],
    [T("재구매까지 시간", "Time to repurchase"), T("생존분석: Kaplan–Meier, Cox", "Survival analysis: Kaplan–Meier, Cox"), T("KM 곡선 + 다음 30일 재구매 확률", "KM curve + 30-day conditional return probability"), T("아직 안 온 고객을 버리지 않음", "Keeps customers not yet back")],
    [T("고객 생애가치(CLV) 예측", "Customer lifetime value (CLV) forecasting"), "BTYD: BG/NBD, Pareto/NBD", T("사용 안 함 (확장 과제)", "Not used (extension)"), T("목적은 진단, 가격이 변환값", "Aim is diagnosis; prices transformed")],
    [T("세분화", "Segmentation"), T("RFM, 군집분석", "RFM, clustering"), T("사전 정의 그룹 비교", "Predefined group comparisons"), T("연구 질문에 직접 대응", "Maps to the RQs")],
    [T("폐쇄의 영향", "Effect of closures"), T("이중차분(DiD), 대조군", "Difference-in-differences"), T("전년 같은 달 기준선과 비교", "Prior-year same-month baseline"), T("무작위 배정 불가, 계절성 통제", "No randomisation; controls season")],
    [T("매출 변화 원인", "Cause of sales change"), T("요인 분해", "Factor decomposition"), T("고객 × 빈도 × 장바구니 × 단가", "customers × frequency × basket × price"), T("어느 요인이 하락을 이끄는지", "Shows which factor drives it")],
    [T("재구매 요인", "Drivers of repurchase"), T("로지스틱 회귀 (요인 통제)", "Logistic regression (controls)"), T("구간 비교 + 로지스틱 회귀 (요인 통제)", "Segment comparison + logistic regression"), T("통제한 연관으로 표시, 인과 아님", "Reported as an adjusted association, not a cause")],
  ], { colW: [2.2, 3.2, 3.6, 3.133], fontSize: 12, rowH: 0.58 });
}
{
  // the method-selection table from page 18, in full (predictors, controls, side analyses)
  const s = content(T("부록 G · 방법 선택 표 (본편 p.17의 상세)", "APPENDIX G · METHOD SELECTION TABLE (DETAIL OF P. 17)"), T("질문마다 한 행, 결과 변수, 설명 변수, 시작 방법, 짚은 함정", "One row per question: outcome, predictors, starting method, trap"), T("A = 부록 M 한 채널 휴면, B = 부록 N 연령별 채널 · B의 분산분석은 등분산 가정이 깨져(Levene p < 0.001) Kruskal–Wallis로도 확인 · 로지스틱: VIF 최대 2.1, 강건 표준오차로 바꿔도 2.3% 이내 · 기준: Altin, ‘Choosing and Interpreting Analytical Methods’", "A = App. M single-channel lapse, B = App. N channel by age · B’s ANOVA: unequal variances (Levene p < 0.001), so Kruskal–Wallis too · logistic: max VIF 2.1, robust SEs within 2.3% · guide: Altin, ‘Choosing and Interpreting Analytical Methods’"), "methodtable");
  table(s, [
    [T("질문", "Question"), T("한 행 =", "One row ="), T("결과 변수 (종류)", "Outcome (type)"), T("설명 변수 · 통제", "Predictors · controls"), T("시작 방법", "Starting method"), T("짚을 함정", "Trap to name")],
    [T("Q1 얼마나 덜 돌아오나", "Q1 How much less do they return?"), T("신규 고객", "new customer"), T("90일 재구매 (이진)", "90-day repurchase (binary)"), T("첫 구매 월 · 통제: 장바구니, 채널, 나이, 라인", "first-purchase month · controls: basket, channel, age, line"), T("카이제곱 → 이진 로지스틱 회귀", "Chi-square → binary logistic regression"), T("25세 미만 신규 비중 24% → 31%: 고객 구성 변화일 수 있음 → 통제", "under-25s rose from 24% to 31% of new customers: mix shift → control")],
    [T("Q2 언제까지가 기회인가", "Q2 Until when is there a chance?"), T("신규 고객", "new customer"), T("재구매까지 일수 (잘림)", "days to repurchase (censored)"), T("첫 구매 후 경과 일수", "days since first purchase"), T("가이드 밖: 생존분석 (Kaplan–Meier)", "Beyond the guide: survival analysis (Kaplan–Meier)"), T("관측 기간이 고객마다 달라 로지스틱의 고정 기간을 쓸 수 없음", "follow-up differs by customer, so no fixed window")],
    [T("Q3 누가 다시 오나", "Q3 What separates those who return?"), T("신규 고객", "new customer"), T("90일 재구매 (이진)", "90-day repurchase (binary)"), T("첫 장바구니 · 첫 채널 · 나이 · 라인 · 월", "first basket · channel · age · line · month"), T("이진 로지스틱 회귀", "Binary logistic regression"), T("조정한 연관이지 개입 효과가 아님", "an adjusted association, not an intervention effect")],
    [T("Q4 매장이 닫히면 온라인으로 오나", "Q4 Do store customers move online?"), T("고객", "customer"), T("폐쇄 중 온라인 구매 (이진)", "bought online in closures (binary)"), T("폐쇄 전 채널 유형 (범주)", "channel type before closures"), T("카이제곱 + 전년 동기 비율 차이", "Chi-square + prior-year difference"), T("계절 효과 → 전년 같은 달 기준선 (대조 시장이 없어 이중차분은 아님)", "seasonality → same months a year earlier (no control market, so not a DiD)")],
    [T("A 누가 휴면하나", "A Who lapses?"), T("첫해 고객", "year-1 customer"), T("이듬해 구매 없음 (이진)", "no purchase in year 2 (binary)"), T("첫해 채널 유형 · 통제: 구매 횟수, 관측 개월, 나이", "year-1 channel · controls: purchases, months observed, age"), T("이진 로지스틱 회귀", "Binary logistic regression"), T("원래 활발한 고객이 채널을 늘렸을 수 있음 → 구매 횟수 통제", "active customers may add channels → control frequency")],
    [T("B 누가 매장에 기대나", "B Who relies on stores?"), T("고객", "customer"), T("매장 구매 비중 (수치)", "in-store share (numeric)"), T("연령대 (6개)", "age band (6)"), T("일원 분산분석 + Kruskal–Wallis", "One-way ANOVA + Kruskal–Wallis"), T("분포가 치우쳐 순위 검정으로도 확인", "skewed, so also a rank test")],
  ], { y: 1.5, colW: [1.85, 1.05, 1.95, 2.5, 2.15, 2.633], fontSize: 9.5, rowH: 0.5 });
}
{
  const s = content(T("부록 H · 숫자별 계산 방법", "APPENDIX H · HOW EACH NUMBER WAS COMPUTED"), T("결과마다 누구를, 어떤 공식으로, 왜 그렇게 셌나", "For each finding: who was counted, with what formula, and why"), T("같은 고객의 같은 날 거래 = 구매 1회 · 신규 = 앞 12개월 구매 없음(결과 1) · 결과 2·3·효과는 2019-03-01 이후 첫 구매(이전 정의) · 데이터 끝 2020-09-22 · 코드: analysis/hm_eda_cycle2.py, hm_profile.py", "Same customer, same day = one purchase · new = no purchase in the 12 months before (finding 1); findings 2, 3 and the impact use first purchases from 2019-03-01 (earlier definition) · data end 2020-09-22 · code: analysis/hm_eda_cycle2.py, hm_profile.py"), "calc");
  table(s, [
    [T("발견", "Finding"), T("누구를 셌나", "Who was counted"), T("공식", "Formula"), T("왜 이 방법 · 쓰지 않은 대안", "Why this method · alternatives not used")],
    [T("1 재구매율", "1 Repurchase"), T("신규 고객 중 첫 구매 후 N일이 데이터 안에 드는 고객 (12개월 규칙, 2019-09 코호트 90일: 29,000명)", "New customers whose first N days fall inside the data (12-month rule; 2019-09 cohort, 90 days: about 29,000)"), T("N일 안에 두 번째 구매가 있는 고객 ÷ 관측 가능 고객", "customers with a 2nd purchase within N days ÷ customers with N days of follow-up"), T("아직 안 온 최근 고객을 이탈로 세지 않음. 1차의 달력 월 코호트(M+k)는 관측 기간이 고르지 않아 N일 기준으로 바꿈", "Recent customers not yet back are not counted as lost. Calendar-month cohorts (M+k) give uneven windows, so we switched to N days")],
    [T("2 생존곡선", "2 Survival"), T("같은 신규 고객 전원. 안 돌아온 고객은 2020-09-22에서 절단", "All the same new customers; those not back are censored at 2020-09-22"), T("S(t) = Π(1 − dᵢ ÷ nᵢ)\n다음 30일 복귀 = 1 − S(t+30) ÷ S(t)", "S(t) = Π(1 − dᵢ ÷ nᵢ)\nnext 30 days = 1 − S(t+30) ÷ S(t)"), T("Kaplan–Meier: 최근 고객도 버리지 않음. Cox 회귀·BG/NBD는 쓰지 않음 (목적이 예측이 아닌 진단)", "Kaplan–Meier keeps recent customers. Cox and BG/NBD not used: the aim is diagnosis, not forecasting")],
    [T("3 첫 장바구니", "3 First basket"), T("같은 신규 고객, 첫 구매일 상품 수 1 / 2–3 / 4–6 / 7+", "Same new customers, items on the first day: 1 / 2–3 / 4–6 / 7+"), T("구간별 90일 재구매율", "90-day repurchase by band"), T("로지스틱 회귀로 채널·나이·라인·월을 통제. 그래도 연관이지 개입 효과는 아님", "Logistic regression controls channel, age, line and month; still an association, not an intervention effect")],
    [T("4 일시 폐쇄", "4 Shutdown"), T("2019-09-20 ~ 2020-02-29 채널로 나눈 고객 (매장만 191,328명)", "Customers grouped by channel, 2019-09-20 to 2020-02-29 (store only: 191,328)"), T("폐쇄(03-15 ~ 05-31) 중 온라인 구매율 · 재개장 후(06-01 ~ 09-22) 구매율 vs 1년 전 같은 방식", "online buying in closures (03-15 to 05-31) · buying after reopening (06-01 to 09-22) vs the same a year earlier"), T("전년 기준선 비교. 대조 시장이 없어 인과 추정은 아님", "Prior-year baseline comparison; no control market, so not causal")],
    [T("A 휴면", "A Lapse"), T("첫해(2018-09-20 ~ 2019-09-19) 채널 유형별 고객", "Customers by year-1 channel type (2018-09-20 to 2019-09-19)"), T("둘째 해 구매가 없는 고객 ÷ 첫해 고객", "no purchase in year 2 ÷ year-1 customers"), T("영구 이탈은 관측할 수 없어 ‘휴면’으로 정의. 상관관계", "Permanent loss cannot be observed, hence ‘lapsed’. Correlation")],
    [T("B 매장 비중", "B Store share"), T("전체 거래 행, 나이 없는 행(0.4%) 제외", "All transaction rows, excluding rows with no age (0.4%)"), T("연령대별 채널 1 행 ÷ 그 연령대 전체 행", "channel-1 rows ÷ all rows, by age band"), T("행 기준이라 많이 사는 고객의 비중이 큼. 고객별 평균이면 25–34세 31.4% (행 기준 25.2%). 65세 이상이 가장 높은 것은 같음", "Row-based, so heavy buyers weigh more. Averaged per customer, 25–34 is 31.4% (25.2% by row); 65+ is highest either way")],
  ], { colW: [1.45, 3.1, 3.3, 4.283], fontSize: 10, rowH: 0.7 });
}
{
  // the formulas that used to sit on page 19
  const s = content(T("부록 H · 방법별 계산식 (본편 p.18)", "APPENDIX H · METHOD FORMULAS (FROM P. 18)"), T("본편에서 쉽게 읽은 네 방법, 이렇게 계산했다", "The four methods read on page 18, and how each is computed"), T("analysis/hm_eda_cycle2.py, hm_tests.py · 효과 크기 기준은 분야마다 다르므로 비교용으로만 쓴다", "analysis/hm_eda_cycle2.py, hm_tests.py · effect-size thresholds vary by field, so we use them only to compare"), "formulas");
  const E = [
    [T("코호트 재구매율", "Cohort repurchase rate"), T("같은 달에 처음 온 고객을 한 묶음(코호트)으로 보고, 묶음마다 몇 명이 다시 왔는지 센다. 달끼리 비교하면 ‘요즘 온 고객’이 예전보다 덜 오는지 보인다.", "Customers who first bought in the same month form one group (a cohort). Count how many in each come back, and compare months."),
      T("90일 재구매율(m월) = m월 첫 구매 고객 중 90일 안에 다시 산 고객 ÷ m월 첫 구매 고객 (90일을 다 지켜볼 수 있는 고객만)", "90-day rate (m) = buyers of m back within 90 days ÷ buyers of m (those with 90 days of follow-up)"),
      T("예: 2019-09 첫 구매 고객 100명 중 36명이 90일 안에 다시 샀다 → 36%", "e.g. of 100 first-time buyers in 2019-09, 36 bought again within 90 days → 36%")],
    [T("생존분석 (Kaplan–Meier)", "Survival analysis (Kaplan–Meier)"), T("‘돌아오기’를 사건으로 보고, 아직 안 돌아온 고객의 비율 S(t)를 날마다 갱신한다. 관측이 끝난 고객도 끝난 날까지는 분모에 넣는다(중도 절단). 그래서 고객마다 관측 기간이 달라도 된다.", "Treat coming back as the event and update S(t), the share not back yet, day by day. Customers whose follow-up ends stay in the denominator until it ends (censoring)."),
      T("S(t) = Π (1 − 그날 돌아온 고객 ÷ 그날까지 안 돌아온 고객)\n다음 30일 복귀 확률 = 1 − S(t+30) ÷ S(t)", "S(t) = Π (1 − returned that day ÷ not back by that day)\n30-day conditional return probability = 1 − S(t+30) ÷ S(t)"),
      T("예: 30일째까지 안 온 고객 100명 중 다음 30일에 약 11명(10.6%)이 오고, 90일째면 약 7명(6.8%)이다", "e.g. of 100 not back by day 30, about 11 return in 30 days (10.6%); by day 90, about 7 (6.8%)")],
    [T("오즈비와 조정 예측 확률 (로지스틱 회귀 읽기)", "Odds ratios and adjusted predicted probabilities"), T("오즈 = 일어날 확률 ÷ 안 일어날 확률. 오즈비 1.37은 다른 조건이 같을 때 오즈가 1.37배라는 뜻이다. 퍼센트로 읽기 쉽게, 모든 고객을 그 그룹이라고 놓고 예측해 평균 낸 값이 조정 예측 확률이다.", "Odds = p ÷ (1 − p). An odds ratio of 1.37 means 1.37 times the odds, all else equal. The adjusted predicted probability predicts every customer as if in that group and averages."),
      T("오즈비 = [p₁ ÷ (1 − p₁)] ÷ [p₀ ÷ (1 − p₀)]\n조정 예측 확률 = 모든 고객을 그 그룹으로 놓은 예측 확률의 평균", "odds ratio = [p₁ ÷ (1 − p₁)] ÷ [p₀ ÷ (1 − p₀)]\nadjusted predicted probability = mean prediction with everyone set to that group"),
      T("예: 첫 장바구니 7개 이상 40.8% vs 1개 33.5% (다른 조건이 같을 때)", "e.g. first basket of 7+ items 40.8% vs 1 item 33.5%, all else equal")],
    [T("효과 크기 (Cramér’s V, η²)", "Effect sizes (Cramér’s V, η²)"), T("표본이 수십만 명이면 아주 작은 차이도 p < 0.001이 된다. 그래서 차이가 ‘있나’보다 ‘얼마나 큰가’를 0–1 척도로 따로 본다. 0에 가까울수록 차이가 작다.", "With hundreds of thousands of customers, even tiny gaps give p < 0.001. So we read how big the gap is on a 0–1 scale; near 0 means small."),
      T("V = √[ χ² ÷ (n × (min(행, 열) − 1)) ]\nη² = 그룹 간 제곱합 ÷ 전체 제곱합", "V = √[ χ² ÷ (n × (min(rows, cols) − 1)) ]\nη² = between-group sum of squares ÷ total sum of squares"),
      T("예: 폐쇄 중 온라인 구매 V 0.28 · 연령별 매장 비중 η² 0.002 (거의 없음)", "e.g. shutdown online buying V 0.28 · in-store share by age η² 0.002")],
  ];

  E.forEach((e, i) => {
    const y = 1.5 + i * 1.32;
    card(s, MX, y, CW, 1.22, { flat: true, line: LINE, lineW: 0.75 });
    txt(s, e[0], { x: MX + 0.2, y: y + 0.08, w: 3.45, h: 0.36, fontSize: 11.5, bold: true, valign: "middle" });
    txt(s, e[1], { x: MX + 0.2, y: y + 0.5, w: 3.4, h: 0.68, fontSize: 9, color: G1 });
    s.addShape(pres.shapes.RECTANGLE, { x: MX + 3.75, y: y + 0.12, w: 5.0, h: 0.98, fill: { color: BG2 }, line: { type: "none" } });
    txt(s, e[2], { x: MX + 3.9, y: y + 0.12, w: 4.75, h: 0.98, fontSize: 10.5, bold: true, valign: "middle" });
    txt(s, e[3], { x: MX + 8.95, y: y + 0.12, w: CW - 9.1, h: 0.98, fontSize: 10, color: RED, valign: "middle" });
  });
}
{
  const s = content(T("부록 I · 분석 절차", "APPENDIX I · ANALYSIS PROCESS"), T("두 번의 사이클: 넓게 훑고, 질문을 좁혀 깊게 판다", "Two cycles: scan widely, then narrow the question and dig deep"), "Tukey (1977) · Chapman et al. (2000) CRISP-DM · Peng & Matsui (2015) · Gelman & Loken (2013) · Kerr (1998)", "process");
  const st = [[T("읽기", "Read"), T("스키마, 딕셔너리, 품질", "Schema, dictionary, quality")], [T("정의", "Define"), T("구매 기회, 신규, 재구매, 채널", "Purchase, new, repurchase, channel")], [T("사이클 1", "Cycle 1"), T("기초 표 14개", "14 base tables")], [T("질문 통합", "Merge"), T("이상 신호 → 심화 9개", "Signals → 9 topics")], [T("사이클 2", "Cycle 2"), T("심화 분석 U1–U9", "Deep dives U1–U9")], [T("좁히기", "Narrow"), T("핵심 4 + 보조 2만 남김", "Keep 4 core + 2 supporting")], [T("검증", "Verify"), T("재계산, 보고서 대조, 계보표", "Recompute, check, lineage")]];
  st.forEach((p, i) => {
    const x = MX + i * 1.745, hl = i === 2 || i === 4;
    card(s, x, 1.95, 1.62, 1.75, hl ? { fill: WHITE, line: i === 4 ? RED : INK, lineW: 1.5 } : {});
    txt(s, `${i + 1}  ${p[0]}`, { x: x + 0.13, y: 2.1, w: 1.4, h: 0.4, fontSize: 13, bold: true, color: i === 4 ? RED : INK });
    txt(s, p[1], { x: x + 0.13, y: 2.55, w: 1.4, h: 1.05, fontSize: 11, color: G1 });
  });
  const B = [
    [T("왜 두 사이클인가", "Why two cycles"), T("Tukey의 탐색적 자료분석, CRISP-DM의 반복 루프, Peng & Matsui의 ‘에피사이클’은 모두 같은 구조다: 기대를 세우고, 데이터와 비교하고, 기대를 고친다.", "Tukey’s exploratory analysis, the CRISP-DM loop and Peng & Matsui’s “epicycles” share one structure: set expectations, compare with data, revise.")],
    [T("갈림길의 함정을 막는 장치", "Guarding against forking paths"), T("정의와 연구 질문을 결과 전에 고정, 탐색 결과는 가설로만 표시, 모든 수치에 코드·시트 계보를 남김 (Gelman & Loken 2013, Kerr 1998).", "Definitions and RQs fixed before results; exploratory patterns labelled as hypotheses; code and sheet lineage for every figure (Gelman & Loken 2013; Kerr 1998).")],
  ];
  B.forEach((b, i) => {
    const x = MX + i * 6.17;
    txt(s, b[0], { x, y: 4.05, w: 5.9, h: 0.45, fontSize: 17, bold: true });
    txt(s, b[1], { x, y: 4.55, w: 5.9, h: 2.0, fontSize: 14, color: G1 });
  });
}
{
  const s = content(T("부록 J · 출처", "APPENDIX J · REFERENCES"), T("데이터, 방법론, 저작권, 재현 경로", "Data, methods, rights and how to reproduce"), T("H&M 상표는 H&M의 자산이며, 이 자료는 H&M과 무관한 비상업적 학생 과제입니다.", "H&M is a trademark of H&M. This is non-commercial student coursework, not affiliated with H&M."), "refs");
  txt(s, T("데이터", "Data"), { x: MX, y: 1.9, w: 5.6, h: 0.35, fontSize: 15, bold: true, color: RED });
  txt(s, T("H&M Group (2022). H&M Personalized Fashion Recommendations. Kaggle. 이용 조건: 비상업적 학술·교육 목적, 원자료 재배포 금지.\nH&M Group. 연차보고서 FY2018–25, 연간실적 FY2018–25, 분기보고서 FY2018 3M – FY2026 9M.", "H&M Group (2022). H&M Personalized Fashion Recommendations. Kaggle. Terms: non-commercial academic and education use; no redistribution.\nH&M Group. Annual reports FY2018–25, full-year reports FY2018–25, quarterly reports FY2018 3M to FY2026 9M."), { x: MX, y: 2.3, w: 5.6, h: 1.8, fontSize: 12, paraSpaceAfter: 6 });
  txt(s, T("재현과 저작권", "Reproduce and rights"), { x: MX, y: 4.2, w: 5.6, h: 0.35, fontSize: 15, bold: true, color: RED });
  txt(s, T("저장소 analysis/: hm_eda_cycle1.py, hm_eda_cycle2.py, hm_eda_results.xlsx (L_Lineage 시트에 수치별 계보).\n차트는 모두 직접 계산해 다시 그렸다. H&M 로고·사진·전용 글꼴은 쓰지 않았다. 포인트 컬러 #E30415는 FY2025 연차보고서 로고에서 추출했다.\n사진: Unsplash 라이선스 (무료, 출처 표기 선택) — Bernd Dittrich, Tim Mossholder, Kiko Camaclang, Andrej Lišakov, Ashim D’Silva, Charlota Blunarova. 흑백 변환·자르기만 했다.", "Repo analysis/: hm_eda_cycle1.py, hm_eda_cycle2.py, hm_eda_results.xlsx (L_Lineage traces each figure).\nAll charts are our own calculations. No H&M logo, photos or proprietary fonts are used. Accent #E30415 is sampled from the FY2025 annual report logo.\nPhotos: Unsplash License (free; credit optional) — Bernd Dittrich, Tim Mossholder, Kiko Camaclang, Andrej Lišakov, Ashim D’Silva, Charlota Blunarova. Cropped and converted to black and white only."), { x: MX, y: 4.6, w: 5.6, h: 2.25, fontSize: 11.5, paraSpaceAfter: 6 });
  txt(s, T("방법론", "Methods"), { x: 6.6, y: 1.9, w: 6.1, h: 0.35, fontSize: 15, bold: true, color: RED });
  const refs = ["Kaplan, E. L. & Meier, P. (1958). JASA 53(282), 457–481.", "Fader, P., Hardie, B. & Lee, K. L. (2005). Marketing Science 24(2), 275–286.", "Shadish, W., Cook, T. & Campbell, D. (2002). Experimental and Quasi-Experimental Designs.", "Tukey, J. W. (1977). Exploratory Data Analysis.", "Chapman, P. et al. (2000). CRISP-DM 1.0.", "Peng, R. & Matsui, E. (2015). The Art of Data Science.", "Gelman, A. & Loken, E. (2013). The garden of forking paths.", "Kerr, N. L. (1998). HARKing. PSPR 2(3), 196–217.", "Hughes, A. M. (1994). Strategic Database Marketing.", "Tactics: Sahni, N., Wheeler, S. C. & Chintagunta, P. (2018). Marketing Science 37(2), 236–258.", "Lewis, M., Singh, V. & Fay, S. (2006). Marketing Science 25(1), 51–64.", "Lewis, M. (2006). Journal of Marketing Research 43(2), 195–203.", "Kumar, V. & Venkatesan, R. (2005). Journal of Interactive Marketing 19(2), 44–62.", "Gallino, S. & Moreno, A. (2014). Management Science 60(6), 1434–1451."];
  txt(s, refs.map((r, i) => ({ text: r, options: { breakLine: i < refs.length - 1, paraSpaceAfter: 2 } })), { x: 6.6, y: 2.3, w: 6.13, h: 4.5, fontSize: 9.5 });
}

{
  const s = content(T("부록 K · 정의: 이렇게 셌다", "APPENDIX K · DEFINITIONS: HOW WE COUNTED"), T("발견을 읽기 전에: 무엇을 한 번의 구매, 재구매, 장바구니로 셌나", "Before the findings: what counts as a repurchase and a basket"), T("코드: analysis/hm_eda_common.py, hm_eda_cycle1.py, hm_eda_cycle2.py · 왼쪽·오른쪽 절단 처리는 Part 3", "Code: analysis/hm_eda_common.py, hm_eda_cycle1.py, hm_eda_cycle2.py · left and right censoring: see Part 3"), "units");
  const F = [[T("원자료 행 = 상품 1개", "Raw row = one item"), "31.8M", INK], [T("구매 기회 = 고객 × 날짜", "Purchase = customer × day"), "9.08M", RED], [T("구매 고객", "Buying customers"), "1.36M", INK]];
  F.forEach((f, i) => {
    const x = MX + i * 4.14;
    card(s, x, 1.85, 3.55, 1.2, i === 1 ? { line: RED, lineW: 1.5 } : {});
    txt(s, f[0], { x: x + 0.3, y: 1.97, w: 3.0, h: 0.3, fontSize: 12, color: G1 });
    txt(s, f[1], { x: x + 0.3, y: 2.3, w: 3.0, h: 0.6, fontSize: 30, bold: true, color: f[2], fontFace: "+mn-lt" });
    if (i < 2) s.addShape(pres.shapes.CHEVRON, { x: x + 3.7, y: 2.25, w: 0.3, h: 0.4, fill: { color: G3 }, line: { type: "none" } });
  });
  const D = [
    [T("신규 고객", "New customer"), T("첫 구매 전 12개월 동안 구매 없음 (비교는 2019-09 이후 코호트, 6개월 기준 기간는 민감도)", "no purchase in the 12 months before (compared cohorts from 2019-09; a 6-month lookback is the sensitivity)")],
    [T("N일 재구매율", "N-day repurchase rate"), T("첫 구매 후 N일 안에 두 번째 구매 기회가 있는 비율. 분모는 N일을 관측할 수 있는 신규 고객만", "share with a second purchase within N days of the first; the denominator is only new customers with N days of follow-up")],
    [T("장바구니", "Basket"), T("한 구매 기회(고객 × 날짜)에 담긴 상품 수. 수량 열이 없어 같은 상품 반복 행도 1개씩 셈", "items in one purchase (customer × day); with no quantity column, repeated rows count one each")],
    [T("휴면", "Lapsed"), T("다음 12개월 동안 구매 없음. 영구 이탈 시점은 이 데이터로 알 수 없다", "no purchase in the next 12 months. When a customer is lost for good cannot be seen in this data")],
    [T("채널 유형", "Channel type"), T("매장 전용 · 온라인 전용 · 옴니(둘 다). 채널 2 = 온라인은 가정", "store only · online only · omni (both). Channel 2 = online is an assumption")],
    [T("매장 폐쇄", "Store closure"), T("2020-03 ~ 05 코로나 일시·전면 폐쇄만. 개별 매장 폐점은 데이터에 없다", "only the temporary, chain-wide 2020-03 to 05 shutdown. Individual store closures are not in the data")],
    [T("매출(상대값)·구매액", "Sales (relative), spend"), T("price의 합. 변환된 상대값이라 비율로만 비교하며, 실제 통화도 이익·마진도 아니다. 고객 1인 기준이면 구매액", "sum of transformed prices; ratios only, not currency, profit or margin; per customer = spend")],
    [T("연령대", "Age bands"), T("16–24, 25–34, 35–44, 45–54, 55–64, 65+ (나이 결측 1.2%는 별도)", "16–24, 25–34, 35–44, 45–54, 55–64, 65+ (1.2% with no age kept apart)")],
  ];
  D.forEach((d, i) => {
    const x = MX + (i % 2) * 6.17, y = 3.35 + Math.floor(i / 2) * 0.88;
    txt(s, [{ text: d[0] + "  ", options: { bold: true, color: RED } }, { text: d[1] }], { x, y, w: 5.9, h: 0.8, fontSize: 13 });
  });
  txt(s, [{ text: T("보조 분석의 대상: ", "Side analyses: "), options: { bold: true } }, { text: T("부록 M 첫해 고객 1,005,899명 (2018-09-20 ~ 2019-09-19 구매 → 이듬해 구매 여부) · 부록 N 나이가 있는 구매 고객 1,346,520명 (전 기간, 고객별 매장 구매 비중)", "App. M year-1 customers 1,005,899 (bought 2018-09-20 to 2019-09-19 → bought in year 2?) · App. N buyers with an age 1,346,520 (whole period, each customer’s in-store share)") }], { x: MX, y: 6.5, w: CW, h: 0.3, fontSize: 10, color: G1 });
}
{
  const s = content(T("부록 L · 방법 점검: 절단·민감도·타당성", "APPENDIX L · METHOD CHECK: CENSORING, SENSITIVITY, VALIDITY"), T("기본은 12개월 기준 기간(−4.8%p). 6개월로 줄이면 착시가 섞여 −12.4%p로 커진다", "12-month lookback: −4.8 pp; 6 months inflates it to −12.4 pp"), T("민감도 분석은 이번 발표를 위해 전체 거래로 재계산 · 블랙프라이데이 주간 = 2019-11-25 ~ 30 (hm_seasonality_check.py) · 코호트 n = 24,626 ~ 52,127 · 타당성 유형: Shadish, Cook & Campbell (2002)", "Sensitivity recomputed on all transactions for this deck · Black Friday week = 2019-11-25 to 30 (hm_seasonality_check.py) · cohort n = 24,626 to 52,127 · validity types: Shadish, Cook & Campbell (2002)"), ["censoring", "validity"]);
  tags(s, ["data", "est"]);
  txt(s, T("신규 고객 기준 기간에 따른 90일 재구매 하락", "90-day repurchase drop by new-customer lookback"), { x: MX, y: 1.9, w: 5.6, h: 0.35, fontSize: 14, bold: true });
  table(s, [
    [T("기준 기간 (첫 코호트)", "Lookback (first cohort)"), T("첫 코호트", "First cohort"), "2019-11", T("변화", "Change")],
    [T("12개월 (2019-09, 기본)", "12 months (2019-09, default)"), "35.8%", "31.0%", { text: T("−4.8%p", "−4.8 pp"), options: { bold: true, color: RED } }],
    [T("6개월 (2019-03, 민감도)", "6 months (2019-03, sensitivity)"), "43.4%", "31.0%", T("−12.4%p", "−12.4 pp")],
    [T("12개월, 블랙프라이데이 주간 제외", "12 months, no Black Friday week"), "35.8%", "32.0%", T("−3.8%p", "−3.8 pp")],
  ], { x: MX, y: 2.35, w: 5.6, colW: [2.3, 1.1, 1.1, 1.1], fontSize: 11.5, rowH: 0.45 });
  txt(s, T("왼쪽 절단(오래 쉬던 기존 고객이 신규로 보임)은 12개월 기준 기간로, 오른쪽 절단(아직 안 왔을 뿐)은 관측 가능 고객 제한과 Kaplan–Meier로 다뤘다. 6개월 기준 기간면 신규 수가 43–52% 부풀고(부록 T), 2019년 봄 코호트는 6월 세일 효과도 받아 하락이 커 보인다. 끝점은 90일 창이 폐쇄 전에 끝나는 2019-11 코호트다.", "Left censoring (lapsed customers looking new) is handled by the 12-month lookback; right censoring (not back yet) by counting only customers with full follow-up and by Kaplan–Meier. A 6-month lookback inflates new customers by 43–52% (Appendix T), and spring 2019 cohorts also catch the June sale, so the drop looks larger. The endpoint is 2019-11, the last cohort whose window ends before the closures."), { x: MX, y: 4.75, w: 5.6, h: 1.6, fontSize: 11, color: G1 });
  table(s, [
    [T("타당성", "Validity"), T("처리", "What we did"), T("남은 위험", "Remaining risk")],
    [T("외적", "External"), T("표본 안 비교만, 전체 규모는 보고서", "Compare within the sample; H&M-wide sizes from reports"), { text: T("높음: 온라인 쏠림", "High: online skew"), options: { bold: true, color: RED } }],
    [T("시간적", "Temporal"), T("작업 가설 + 반증 조건", "Working hypothesis + rejection rule"), { text: T("높음: 코로나 후 변화", "High: post-COVID shift"), options: { bold: true, color: RED } }],
    [T("구성", "Construct"), T("폐쇄 달 채널 2 = 100% 확인, 가격은 비율만", "Channel 2 = 100% in closure month; price as ratios"), T("중간", "Medium")],
    [T("내적", "Internal"), T("기준 기간, 관측 가능 고객, KM, 전년 기준선", "Lookback, full follow-up only, KM, prior-year baseline"), T("중간", "Medium")],
    [T("통계적", "Statistical"), T("코호트 2.5만–5만, 표준오차 약 0.3%p", "Cohorts 25k–50k; SE about 0.3 pp"), T("낮음", "Low")],
    [T("인과", "Causal"), T("상관으로만 서술, A/B 제안", "Correlation only; A/B test recommended"), T("중간", "Medium")],
  ], { x: 6.6, y: 1.9, w: 6.13, colW: [1.2, 3.13, 1.8], fontSize: 11, rowH: 0.52 });
  txt(s, [{ text: T("핵심: ", "Key point: "), options: { bold: true } }, { text: T("표본이 커서 우연은 문제가 아니다. 문제는 편향이고, 대수의 법칙은 편향을 줄여 주지 않는다.", "with a sample this large, chance is not the problem; bias is. The law of large numbers does not remove bias.") }], { x: 6.6, y: 5.85, w: 6.13, h: 0.8, fontSize: 13 });
}
{
  const s = content(T("부록 M · 보조 A — 한 채널 고객의 휴면 (RQ2.2)", "APPENDIX M · SUPPORTING A — SINGLE-CHANNEL CUSTOMERS LAPSE (RQ2.2)"), T("한 채널 고객이 더 휴면하지만, 대부분은 적게 사서다", "Single-channel lapse is mostly about buying less"), T("휴면 = 관측 첫해 채널 유형별로 둘째 해 구매 없음 · 구매액 = 전 기간 채널 유형 기준 · C1_06_ChannelType · C2_U4_ChannelShift · 계산: 부록 H", "Lapsed = no purchase in year 2, by year-1 channel type · spend = channel type over the full period · C1_06_ChannelType · C2_U4_ChannelShift · method: Appendix H"), "f4");
  tags(s, ["data"]);
  method(s, T("고객 이동 분석 + 이진 로지스틱 회귀: 첫해 채널 유형별 이듬해 휴면 여부를, 첫해 구매 횟수·관측 개월·나이를 통제해 비교", "Customer flow + binary logistic regression: year-2 lapse by year-1 channel type, controlling year-1 purchases, months observed and age"));
  const cards = [
    [T("매장 전용", "Store only"), "47.4%", "0.20", RED],
    [T("온라인 전용", "Online only"), "48.2%", "0.37", RED],
    [T("두 채널 (옴니)", "Both channels (omni)"), "11.4%", "1.24", INK],
  ];
  cards.forEach((c, i) => {
    const x = MX + i * 4.14;
    card(s, x, 1.95, 3.85, 2.75);
    txt(s, c[0], { x: x + 0.3, y: 2.15, w: 3.3, h: 0.35, fontSize: 15, bold: true, color: G1 });
    txt(s, c[1], { x: x + 0.3, y: 2.6, w: 3.3, h: 0.9, fontSize: 48, bold: true, color: c[3], fontFace: "+mn-lt" });
    txt(s, T("이듬해 구매 없음", "bought nothing the next year"), { x: x + 0.3, y: 3.55, w: 3.3, h: 0.3, fontSize: 12, color: G1 });
    txt(s, T("고객당 구매액(전 기간) ", "Spend per customer (all period) ") + c[2], { x: x + 0.3, y: 4.05, w: 3.3, h: 0.35, fontSize: 13, bold: true });
  });
  txt(s, [{ text: T("옴니 고객은 35.5%지만 매출의 ", "Omni customers are 35.5% of customers but ") }, { text: "67.7%", options: { bold: true } }, { text: T("를 만든다. 차이는 방문 횟수(13.0회 vs 약 3회)에서 온다. 매장 전용에서 옴니로 바뀐 고객은 구매액 +79%, 매장 전용에 머문 고객은 −19%.", " of sales. The gap comes from visits (13.0 vs about 3). Store-only customers who became omni: spend +79%; those who stayed store only: −19%.") }], { x: MX, y: 5.0, w: CW, h: 0.8, fontSize: 15 });
  testline(s, MX, 5.85, CW, 0.9, T("통제 전 휴면 오즈비는 약 7 (옴니 11.4% vs 한 채널 47–48%). 첫해 구매 횟수·관측 개월·나이를 통제하면 오즈비 1.32–1.37 (95% CI 1.30–1.40), 조정 휴면율 32.5% vs 37.1–37.7%. 차이 36%p 중 약 5%p만 채널에 남는다 → 제안 ③의 효과는 작게 잡고 A/B 테스트로 확인한다. 휴면이지 영구 이탈은 아니다.", "Before controls the lapse odds ratio is about 7 (omni 11.4% vs single-channel 47–48%). Controlling year-1 purchases, months observed and age: OR 1.32–1.37 (95% CI 1.30–1.40), adjusted lapse 32.5% vs 37.1–37.7%. Only about 5 of the 36 points stay with the channel → size recommendation ③ small and test it. Lapsed, not lost for good."));
}
{
  const s = content(T("부록 N · 보조 B — 누구를 먼저 지킬 것인가 (RQ2.3)", "APPENDIX N · SUPPORTING B — WHOM TO PROTECT FIRST (RQ2.3)"), T("65세 이상이 매장 비중이 가장 높지만, 연령 차이 자체는 작다", "65+ relies most on stores, but age differences are small"), T("거래 행 기준, 나이 없는 행(0.4%) 제외 · 고객별 평균으로 내면 25–34세 31.4% · analysis/hm_profile.py · 계산: 부록 H", "By transaction row, excluding rows with no age (0.4%) · averaged per customer, 25–34 is 31.4% · analysis/hm_profile.py · method: Appendix H"), "f6");
  tags(s, ["data"]);
  method(s, T("비중 분석 + 일원 분산분석: 연령대별 매장(채널 1) 구매 비중. 막대는 거래 행 기준, 검정은 고객별 비중 기준", "Share analysis + one-way ANOVA: in-store (channel 1) share by age band. Bars by transaction row; the test uses each customer’s share"));
  const ages = ["16–24", "25–34", "35–44", "45–54", "55–64", "65+"];
  s.addChart(pres.charts.BAR, hiBars(ages, [33.2, 25.2, 27.8, 33.3, 32.5, 36.6], [5]), chartBase({ x: MX, y: 1.85, w: 7.0, h: 4.6, barDir: "col", barOverlapPct: 100, barGapWidthPct: 50, chartColors: [G3, RED], showValue: true, dataLabelPosition: "outEnd", dataLabelFormatCode: "0.0;;;", valAxisHidden: true, valGridLine: { style: "none" }, valAxisMinVal: 0, valAxisMaxVal: 42, showTitle: true, title: T("연령대별 매장 구매 비중 (거래 행 기준, %)", "In-store share by age band (transaction rows, %)") }));
  const pts = [
    ["65+", T("매장 비중 36.6%로 최고. 품목당 18.8% 더 비싸게 사지만, 고객당 구매액은 0.41로 25–34세(0.83)의 절반", "highest in-store share at 36.6%; pays 18.8% more per item, yet spend per customer is 0.41, half of 25–34 (0.83)"), RED],
    ["55–64", T("32.5%로 16–24세(33.2%), 45–54세(33.3%)보다 낮다. “55세 이상이 매장에 의존”은 지지되지 않는다", "32.5%, below 16–24 (33.2%) and 45–54 (33.3%). “Shoppers 55+ rely on stores” is not supported"), INK],
    [T("규모", "Scale"), T("16–34세가 나이를 아는 구매 고객의 55.3%", "ages 16–34 are 55.3% of buyers with a known age"), INK],
  ];
  pts.forEach((p, i) => {
    const y = 2.1 + i * 1.45;
    txt(s, p[0], { x: 8.0, y, w: 4.7, h: 0.4, fontSize: 18, bold: true, color: p[2] });
    txt(s, p[1], { x: 8.0, y: y + 0.42, w: 4.7, h: 0.95, fontSize: 13, color: INK });
  });
  testline(s, 8.0, 6.05, 4.7, 0.85, T("일원 분산분석 F = 657, η² = 0.002: 연령이 고객별 매장 비중 차이의 0.2%만 설명. Kruskal–Wallis도 같은 결론. 표본이 커서 유의할 뿐, 실무상 작은 차이", "One-way ANOVA F = 657, η² = 0.002: age explains 0.2% of the variation in customer in-store share. Kruskal–Wallis agrees. Significant only because the sample is large; small in practice"));
}
{
  const s = content(T("부록 O · 실행 순서", "APPENDIX O · NEXT STEPS"), T("발견을 결정으로: 크기를 재고, 실험으로 확인한다", "From findings to decisions: size it, then test it"), T("Δp 시나리오 값은 가정이며 확정 수치가 아님", "Scenario values are assumptions, not final figures"), "next");
  tags(s, ["est", "asm"]);
  const steps = [
    [T("금액으로 환산", "Convert to money"), T("ΔRevenue = N(신규) × Δp(90일) × V(두 번째 구매) − 비용. 표본 비율을 매출·회원 수로 환산해 비용과 비교", "ΔRevenue = N(new) × Δp(90 days) × V(second purchase) − cost. Translate sample ratios with revenue and member counts")],
    [T("A/B 테스트 설계", "Design the A/B tests"), T("1차 지표 90일 재구매율. 확대 기준 +2%p를 잡으려면 그룹당 약 8,500명 (기준 31%, 유의수준 5%, 검정력 80%): 모집 1–2개월 + 관찰 3개월. +2%p 이상이고 혜택 비용을 넘으면 확대. 마진·반품·수신 거부도 함께 본다", "Primary metric: 90-day repurchase. The +2 pp scale-up threshold needs about 8,500 per arm (base 31%, 5% level, 80% power): 1–2 months to enrol, 3 to observe. Scale if ≥ +2 pp and the offer pays for itself; watch margin, returns, unsubscribes")],
    [T("최신 데이터로 반증 시도", "Try to disprove it"), T("2023–25 코호트에서 90일 재구매가 회복됐다면 연결 가설을 기각한다", "If 90-day repurchase has recovered in 2023–25 cohorts, reject the link hypothesis")],
    [T("방법 확장", "Extend the methods"), T("BG/NBD로 고객별 예상 구매 수, Cox 모형으로 여러 요인을 함께 통제", "BG/NBD for expected purchases per customer; a Cox model to control several factors at once")],
  ];
  steps.forEach((st, i) => {
    const x = MX + i * 3.08;
    s.addShape(pres.shapes.OVAL, { x, y: 2.05, w: 0.7, h: 0.7, fill: { color: i === 1 ? RED : INK }, line: { type: "none" } });
    txt(s, String(i + 1), { x, y: 2.05, w: 0.7, h: 0.7, fontSize: 20, bold: true, color: WHITE, align: "center", valign: "middle" });
    if (i < 3) s.addShape(pres.shapes.LINE, { x: x + 0.85, y: 2.4, w: 2.08, h: 0, line: { color: G3, width: 1, endArrowType: "triangle" } });
    txt(s, st[0], { x, y: 3.0, w: 2.85, h: 0.6, fontSize: 16, bold: true });
    txt(s, st[1], { x, y: 3.65, w: 2.85, h: 2.4, fontSize: 13, color: G1 });
  });
  card(s, MX, 5.95, CW, 0.75);
  txt(s, T("지금 단계의 결론은 실행 결정이 아니라 실험 결정이다. 데이터가 말해 주는 것은 어디에 실험을 걸어야 하는지다.", "Today’s conclusion is a decision to test, not to roll out. The data tells us where to place the experiments."), { x: MX + 0.3, y: 6.1, w: CW - 0.6, h: 0.5, fontSize: 14, bold: true });
}
{
  const s = content(T("부록 P · 왜 믿을 수 있나: 시간 차", "APPENDIX P · WHY TRUST IT: THE TIME GAP"), T("행동 데이터는 2020년에 끝나고, 문제는 2023년부터 보인다", "Behaviour data ends in 2020; the problem shows from 2023"), T("회계연도 = 전년 12월 ~ 11월 · 출처: H&M 연간실적·분기보고서 (analysis/hm_report_quarterly.csv), Kaggle 데이터 날짜 범위", "Fiscal year = December to November · Sources: H&M full-year and quarterly reports (analysis/hm_report_quarterly.csv), Kaggle date range"), ["timeline", "timeuse"]);
  tags(s, ["data", "asm"]);
  const fy = ["FY18", "FY19", "FY20", "FY21", "FY22", "FY23", "FY24", "FY25", "FY26"], bw = CW / 9;
  fy.forEach((f, i) => {
    s.addShape(pres.shapes.RECTANGLE, { x: MX + i * bw, y: 1.9, w: bw - 0.04, h: 0.38, fill: { color: BG2 }, line: { type: "none" } });
    txt(s, f, { x: MX + i * bw, y: 1.9, w: bw - 0.04, h: 0.38, fontSize: 11, bold: true, align: "center", valign: "middle" });
  });
  const X = (fyIdx) => MX + fyIdx * bw;
  const bar = (x0, x1, y, color, label, lc, inside) => {
    s.addShape(pres.shapes.RECTANGLE, { x: X(x0), y, w: X(x1) - X(x0), h: 0.36, fill: { color }, line: { type: "none" } });
    txt(s, label, inside ? { x: X(x0) + 0.12, y, w: X(x1) - X(x0) - 0.2, h: 0.36, fontSize: 11, color: lc, valign: "middle", bold: true } : { x: X(x1) + 0.12, y, w: 7, h: 0.36, fontSize: 11, color: lc, valign: "middle" });
  };
  bar(0.806, 2.811, 2.45, G1, T("Kaggle 거래 2018-09-20 ~ 2020-09-22", "Kaggle transactions 2018-09-20 to 2020-09-22"), INK, false);
  bar(2.25, 2.5, 2.95, RED, T("매장 폐쇄 2020-03 ~ 05: 외부 충격 (무작위 아님)", "Store closures 2020-03 to 05: outside shock (not randomised)"), INK, false);
  bar(0, 8.75, 3.45, G3, T("H&M 보고서 43건: FY2018 ~ FY2026 9개월", "43 H&M reports: FY2018 to FY2026 nine months"), INK, true);
  bar(5, 8, 3.95, RED, T("매출 정체 −1%, 1%, 2%", "Flat sales −1%, 1%, 2%"), WHITE, true);
  const rules = [
    [T("① 역할 분리", "① Separate roles"), T("Kaggle은 메커니즘, 보고서는 크기와 현재성. 서로 대신하지 않는다", "Kaggle gives the mechanism; reports give size and recency")],
    [T("② 달력 정렬", "② Align the calendar"), T("겹치는 7개 분기(FY19 전체 + FY20 Q1–Q3)를 회계 분기로 맞춰 비교", "Compare the seven overlapping quarters (FY19 + FY20 Q1–Q3) on fiscal quarters")],
    [T("③ 수준이 아닌 방향", "③ Direction, not level"), T("표본 온라인 70.4% vs 그룹 14.5–28%. 표본 수준을 그룹으로 옮기지 않는다", "Sample online 70.4% vs group 14.5–28%; sample levels are not carried over")],
    [T("④ 연결 가정은 명시", "④ State the bridge"), T("“2019년 약화가 2023–25 정체의 한 원인”은 가설. 최신 데이터에서 회복했다면 기각", "“2019 weakening is one cause of the 2023–25 stall” is a hypothesis, rejected if recent data shows recovery")],
  ];
  rules.forEach((r, i) => {
    const x = MX + i * 3.08;
    card(s, x, 4.65, 2.9, 2.1);
    txt(s, r[0], { x: x + 0.2, y: 4.8, w: 2.5, h: 0.4, fontSize: 14, bold: true, color: i === 3 ? RED : INK });
    txt(s, r[1], { x: x + 0.2, y: 5.25, w: 2.5, h: 1.4, fontSize: 12, color: G1 });
  });
}

{
  const s = content(T("부록 Q · 보고서 데이터 탐색", "APPENDIX Q · EXPLORING THE REPORT DATA"), T("H&M 보고서는 해마다 무엇을 말했나: 주제 × 회계연도", "What H&M’s reports talked about, year by year"), T("진술 952건을 주제 17개 → 9개 묶음으로 집계 · FY2026은 1~3분기 보고서 3권뿐 · analysis/hm_report_corpus.py → data/profile/analysis_report_corpus.json", "952 statements, 17 topics grouped into 9 · FY2026 has only the three interim reports · analysis/hm_report_corpus.py → data/profile/analysis_report_corpus.json"), "appq");
  tags(s, ["data"]);
  const fy = ["FY18", "FY19", "FY20", "FY21", "FY22", "FY23", "FY24", "FY25", "FY26"];
  const G = [
    [T("채널 (옴니·온라인)", "Channels (omni, online)"), [28, 31, 37, 25, 23, 21, 26, 19, 10]],
    [T("매장", "Stores"), [22, 19, 22, 22, 23, 20, 22, 27, 11]],
    [T("매출", "Sales"), [15, 17, 7, 10, 11, 13, 14, 11, 7]],
    [T("고객 (기반·충성도·회원)", "Customers (base, loyalty, members)"), [6, 18, 14, 18, 11, 10, 7, 11, 3]],
    [T("거시 위험", "Macro risk"), [7, 5, 2, 7, 11, 7, 10, 12, 5]],
    [T("가격·할인", "Price, markdown"), [8, 8, 7, 6, 11, 7, 7, 4, 3]],
    [T("재고", "Inventory"), [7, 4, 4, 3, 6, 6, 6, 9, 1]],
    [T("코로나", "COVID"), [0, 0, 22, 17, 2, 0, 0, 0, 0]],
    [T("기타 (비용·브랜드·출점 등)", "Other (cost, brands, expansion…)"), [14, 13, 12, 10, 13, 18, 20, 22, 5]],
  ];
  const shade = (v) => (v >= 25 ? "E30415" : v >= 18 ? "F07C86" : v >= 11 ? "F5B7BD" : v >= 5 ? "FBE3E5" : "FFFFFF");
  const hdr = [{ text: T("주제", "Topic"), options: { bold: true, fill: { color: BG2 } } }, ...fy.map((f) => ({ text: f, options: { bold: true, fill: { color: BG2 }, align: "center" } })), { text: T("합계", "Total"), options: { bold: true, fill: { color: BG2 }, align: "center" } }];
  const body = G.map((g) => [{ text: g[0], options: { bold: g[0].startsWith("고객") || g[0].startsWith("Customers"), color: g[0].startsWith("고객") || g[0].startsWith("Customers") ? RED : INK } }, ...g[1].map((v) => ({ text: String(v), options: { align: "center", fill: { color: shade(v) }, color: v >= 25 ? WHITE : INK } })), { text: String(g[1].reduce((a, b) => a + b, 0)), options: { align: "center", bold: true } }]);
  s.addTable([hdr, ...body], { x: MX, y: 1.45, w: 8.0, colW: [2.2, ...fy.map(() => 0.53), 0.83], fontSize: 10, color: INK, border: { type: "solid", pt: 0.5, color: LINE }, margin: [0.03, 0.06, 0.03, 0.06], valign: "middle", rowH: 0.38 });
  txt(s, T("읽는 법: 코로나 진술은 FY20–21에만, 고객 진술은 FY19·FY21에 많고 FY24 이후 줄었다. 매장·채널은 해마다 가장 많다.", "Reading it: COVID statements only in FY20–21; customer statements peak in FY19 and FY21 and fall after FY24; stores and channels lead every year."), { x: MX, y: 5.35, w: 8.0, h: 0.5, fontSize: 11, color: G1 });
  // how the quotes in the talk were narrowed down
  const fq = [[T("1,688쪽", "1,688 pages"), T("43권 전체", "all 43 reports")], [T("진술 952건", "952 statements"), T("원문 대조, 69건 수정", "page-checked, 69 fixed")], [T("고객 관련 98건", "98 on customers"), T("기반·충성도·회원", "base, loyalty, members")], [T("본편 인용 9건", "9 quoted in the talk"), T("긍정 진술 1건 포함", "incl. 1 positive")]];
  txt(s, T("본편 인용을 고른 과정", "How the quotes in the talk were chosen"), { x: MX, y: 5.9, w: 8.0, h: 0.28, fontSize: 11, bold: true });
  fq.forEach((f, i) => {
    const w = 1.92, x = MX + i * (w + 0.11);
    s.addShape(pres.shapes.RECTANGLE, { x, y: 6.22, w, h: 0.55, fill: { color: i === 3 ? RED : i === 2 ? "F5B7BD" : BG2 }, line: { type: "none" } });
    txt(s, [{ text: f[0], options: { bold: true, breakLine: true } }, { text: f[1], options: { fontSize: 8.5 } }], { x: x + 0.1, y: 6.22, w: w - 0.15, h: 0.55, fontSize: 10.5, color: i === 3 ? WHITE : INK, valign: "middle" });
    if (i < 3) txt(s, "›", { x: x + w - 0.02, y: 6.27, w: 0.15, h: 0.4, fontSize: 14, color: G2, align: "center" });
  });
  // right: statement types, verification, keyword search
  const RX = 9.0, RW = MX + CW - RX;
  txt(s, T("진술 952건의 구성", "The 952 statements"), { x: RX, y: 1.45, w: RW, h: 0.3, fontSize: 12.5, bold: true });
  const kinds = [[T("사실", "Fact"), 397], [T("계획", "Plan"), 230], [T("우려", "Concern"), 163], [T("평가", "Assessment"), 162]];
  kinds.forEach((k, i) => {
    const y = 1.85 + i * 0.34, w = (RW - 1.4) * k[1] / 397;
    txt(s, k[0], { x: RX, y, w: 0.9, h: 0.28, fontSize: 10.5, valign: "middle" });
    s.addShape(pres.shapes.RECTANGLE, { x: RX + 0.9, y: y + 0.04, w, h: 0.2, fill: { color: i === 2 ? RED : G3 }, line: { type: "none" } });
    txt(s, String(k[1]), { x: RX + 0.95 + w, y, w: 0.5, h: 0.28, fontSize: 10, valign: "middle" });
  });
  txt(s, T("원문 대조: 그대로 883 · 요약 수정 46 · 유형 수정 22 · 쪽 수정 1", "Checked against the page: 883 as is · 46 summaries fixed · 22 types fixed · 1 page fixed"), { x: RX, y: 3.25, w: RW, h: 0.5, fontSize: 10, color: G1 });
  txt(s, T("전문 키워드 검색 (43권 1,688쪽)", "Whole-text keyword search (43 reports, 1,688 pages)"), { x: RX, y: 3.85, w: RW, h: 0.3, fontSize: 12.5, bold: true });
  txt(s, [
    { text: T("retention, churn, repeat purchase, purchase frequency, lapsed, inactive customers: ", "retention, churn, repeat purchase, purchase frequency, lapsed, inactive customers: "), options: {} }, { text: T("모두 0회", "0 hits each"), options: { bold: true, color: RED, breakLine: true } },
    { text: "average order · basket size · conversion rate: ", options: {} }, { text: T("모두 0회", "0 hits each"), options: { bold: true, color: RED, breakLine: true } },
    { text: "returning customers: ", options: {} }, { text: T("1회 (2018 연간보고서 p.6)", "1 hit (annual report 2018 p.6)"), options: { bold: true, breakLine: true } },
    { text: "repurchase: ", options: {} }, { text: T("148회, 23권 → 앞뒤 문맥 모두 자사주 매입", "148 hits in 23 reports, all about share buybacks"), options: { bold: true, breakLine: true } },
    { text: T("로열티·회원 프로그램: ", "loyalty programme / H&M Club / membership: "), options: {} }, { text: T("95회, 30권", "95 hits in 30 reports"), options: { bold: true } },
  ], { x: RX, y: 4.2, w: RW, h: 1.75, fontSize: 10, color: INK, paraSpaceAfter: 3 });
}

{
  const s = content(T("부록 R · ‘customer offering’은 무엇이고, 얼마나 자주 개선 대상인가", "APPENDIX R · WHAT ‘CUSTOMER OFFERING’ IS, AND HOW OFTEN IT IS THE TARGET"), T("개선 대상 상위 3위, FY25엔 1위. 그러나 개선 이유에 숫자는 거의 없다", "Top-3 improvement target, rarely backed by a figure"), T("경영진 코멘트 = 분기보고서·연간실적 앞 6쪽(35권), 개선 동사(improve, strengthen, invest 등)가 든 문장 594개 · 키워드 규칙이라 근사치 · analysis/hm_report_offering.py", "Management commentary = first 6 pages of the 35 interim and full-year reports; 594 sentences with an improvement verb (improve, strengthen, invest…) · keyword rules, approximate · analysis/hm_report_offering.py"), "appr");
  tags(s, ["data"]);
  txt(s, [
    { text: T("뜻: ", "Meaning: "), options: { bold: true } },
    { text: T("상품 구색·가격·품질·재고 가용성·쇼핑 경험 등 회사가 고객에게 내놓는 것 전체(영국계 리테일 용어 ‘the offer’). 진단할 땐 하위 지표로 쪼개야 하는 묶음 개념이다.", "everything put in front of customers: range, price, quality, availability, shopping experience (UK retail’s ‘the offer’). An umbrella term that must be broken down to diagnose anything.") },
  ], { x: MX, y: 1.33, w: CW, h: 0.5, fontSize: 11.5 });
  // left: what management says it will improve
  const LW = 6.0;
  txt(s, T("경영진이 ‘개선하겠다’고 한 대상 (문장 수)", "What management says it will improve (sentences)"), { x: MX, y: 1.95, w: LW, h: 0.3, fontSize: 12.5, bold: true });
  const tl = [T("디지털·기술", "Digital, tech"), T("고객·쇼핑 경험", "Customer, shopping experience"), "customer offering", T("비용 효율", "Cost efficiency"), T("매장 포트폴리오", "Store portfolio"), T("지속가능성", "Sustainability"), T("상품·구색", "Assortment, product"), T("브랜드", "Brand"), T("공급망", "Supply chain"), T("매출총이익률", "Gross margin"), T("재고", "Inventory")];
  s.addChart(pres.charts.BAR, hiBars(tl, [69, 60, 58, 56, 52, 52, 46, 42, 41, 36, 31], [2]), chartBase({ x: MX, y: 2.25, w: LW, h: 3.0, barDir: "bar", barOverlapPct: 100, barGapWidthPct: 35, chartColors: [G3, RED], catAxisOrientation: "maxMin", showValue: true, dataLabelPosition: "outEnd", dataLabelFormatCode: "0;;;", dataLabelFontSize: 9.5, valAxisHidden: true, valGridLine: { style: "none" }, valAxisMaxVal: 80, catAxisLabelFontSize: 9.5, catAxisLabelFrequency: 1 }));
  txt(s, [
    { text: T("‘늘 1위’는 아니다: ", "Not always first: "), options: { bold: true, color: RED } },
    { text: T("전 기간 3위(디지털 69, 경험 60, offering 58). 해마다 1위가 바뀌고(FY19 경험, FY21 지속가능성, FY23–24 공급망), offering이 1위인 해는 FY25(24문장)뿐이다.", "third over the whole period (digital 69, experience 60, offering 58). The leader changes by year (FY19 experience, FY21 sustainability, FY23–24 supply chain); the offering leads only in FY25 (24 sentences).") },
  ], { x: MX, y: 5.3, w: LW, h: 0.8, fontSize: 10.5, color: INK });
  // right: is the improvement backed by data?
  const RX = 7.0, RW = MX + CW - RX;
  txt(s, T("개선 이유에 숫자가 붙나", "Is the improvement backed by a figure?"), { x: RX, y: 1.95, w: RW, h: 0.3, fontSize: 12.5, bold: true });
  txt(s, [{ text: "4 / 143", options: { bold: true, fontSize: 30, color: RED, breakLine: true } }, { text: T("‘offering을 개선한다’ 문장 중 숫자(%)가 붙은 문장", "‘improve the offering’ sentences that carry a figure (%)"), options: { fontSize: 10.5, color: G1 } }], { x: RX, y: 2.3, w: RW, h: 1.05, fontFace: "+mn-lt" });
  txt(s, [
    { text: T("그 4개도 결과 숫자다: ", "And those four are outcomes: "), options: { bold: true } },
    { text: T("매출 +12%(2022), 영업이익 +40%(2025 Q3), 할인 −1.5%p(2019 Q1) 등. 무엇이 약해서 고치는지(구색·가격·품절)를 재는 숫자는 없다.", "sales +12% (2022), operating profit +40% (2025 Q3), markdowns −1.5 pp (2019 Q1). No figure says what was weak (range, price, stock-outs).") , options: { breakLine: true } },
    { text: T("보고서가 드는 이유: ", "Reasons given: "), options: { bold: true } },
    { text: T("매출 회복(2024 Q1), 신중하고 가격에 민감한 소비자(2025–26), 경쟁(2023), 컬렉션이 안 팔릴 위험(2024 위험 항목). 모두 서술뿐이다.", "win back sales (2024 Q1), cautious, price-sensitive consumers (2025–26), competition (2023), collections may not sell (2024 risks). All narrative.") },
  ], { x: RX, y: 3.45, w: RW, h: 2.2, fontSize: 10.5, color: INK, paraSpaceAfter: 4 });
}
{
  const s = content(T("부록 S · H&M은 offering을 얼마나 쪼개서 보여 주나", "APPENDIX S · HOW FAR DOES H&M BREAK THE OFFERING DOWN?"), T("마진·재고는 숫자로 쪼개 공개하고, 고객 쪽 진단 지표는 공개하지 않는다", "Margins in figures, customer diagnostics hidden"), T("왼쪽: 43권 전문 키워드 검색 · 오른쪽: 경영진 코멘트에서 실적이 좋았다/나빴다를 설명하는 문장, 원인으로 무엇을 드는지 · 키워드 규칙이라 근사치, offering을 든 ‘나쁜 결과’ 문장은 직접 읽어 확인 · analysis/hm_report_offering.py", "Left: whole-text keyword search of 43 reports · right: commentary sentences explaining a good or bad result, and the cause named · keyword rules, approximate; ‘bad result’ sentences naming the offering read by hand · analysis/hm_report_offering.py"), "apps");
  tags(s, ["data"]);
  const LW = 6.0;
  txt(s, T("offering의 하위 지표, 보고서에 숫자로 나오나", "The offering’s sub-metrics: do figures appear?"), { x: MX, y: 1.4, w: LW, h: 0.3, fontSize: 12.5, bold: true });
  const rows = [
    [T("하위 지표", "Sub-metric"), T("숫자로 나온 횟수", "Times with a figure"), T("판단", "Verdict")],
    [T("재고 비율 (매출 대비)", "Stock-in-trade, % of sales"), T("153 (43권 전부)", "153 (all 43)"), T("공개", "Disclosed")],
    [T("할인(마크다운) 변화", "Markdowns"), T("37 (20권)", "37 (20)"), T("공개", "Disclosed")],
    [T("매출총이익률", "Gross margin"), T("매년 (FY22 50.7% → FY24 53.4%)", "yearly (FY22 50.7% → 24 53.4%)"), T("공개", "Disclosed")],
    [T("정가 판매율", "Full-price sales"), "3", T("거의 없음", "Rare")],
    [T("셀스루(판매율)", "Sell-through"), "2", T("거의 없음", "Rare")],
    [T("구색(옵션·스타일 수)", "Options, styles"), "0", T("없음", "None")],
    [T("경쟁사 대비 가격", "Price vs competitors"), "0", T("없음", "None")],
    [T("품절률·가용성", "Stock-outs, availability"), "0", T("없음", "None")],
    [T("전환율", "Conversion rate"), "0", T("없음", "None")],
    [T("고객 만족·NPS", "Satisfaction, NPS"), "0", T("없음", "None")],
    [T("재구매·유지율", "Repurchase, retention"), "0", T("없음", "None")],
  ];
  s.addTable(rows.map((r, i) => r.map((c, j) => ({ text: c, options: i === 0 ? { bold: true, fill: { color: BG2 } } : { bold: j === 2, color: j === 2 ? (i <= 3 ? INK : RED) : INK, fill: { color: i <= 3 ? WHITE : i <= 5 ? "FBE3E5" : "F5B7BD" } } }))), { x: MX, y: 1.78, w: LW, colW: [2.2, 2.6, 1.2], fontSize: 10, color: INK, border: { type: "solid", pt: 0.5, color: LINE }, margin: [0.03, 0.06, 0.03, 0.06], valign: "middle", rowH: 0.3 });
  txt(s, T("마진·재고처럼 투자자가 보는 결과는 쪼개 공개하고, 고객이 왜 덜 사는지를 진단할 지표는 공개하지 않는다.", "Investor-facing outcomes (margin, inventory) are broken down; the metrics that would diagnose why customers buy less are not."), { x: MX, y: 5.5, w: LW, h: 0.55, fontSize: 10.5, color: G1 });
  txt(s, [{ text: T("이익률이 오른 이유로 H&M이 드는 것: ", "Why gross margin rose, in H&M’s words: "), options: { bold: true } }, { text: T("공급망 개선, 비용·효율 프로그램, 구매 원가에 영향을 주는 외부 요인의 정상화, 환율 재평가 (FY2023·2024 연간실적). 판매가 인상은 언급하지 않는다", "supply-chain improvements, the cost and efficiency programme, normalising external factors behind purchasing costs, currency remeasurement (FY2023, FY2024 full-year reports); selling-price increases are not mentioned") }], { x: MX, y: 6.08, w: LW, h: 0.75, fontSize: 9.5, color: INK });
  // right: attribution of good and bad results
  const RX = 7.0, RW = MX + CW - RX;
  txt(s, T("실적이 좋을 때와 나쁠 때, 무엇을 원인으로 드나", "Good results vs bad results: what gets the credit or blame?"), { x: RX, y: 1.4, w: RW, h: 0.3, fontSize: 12.5, bold: true });
  s.addChart(pres.charts.BAR, [
    { name: T("외부 요인 (환율·운임·날씨·팬데믹 등)", "External factors (currency, freight, weather, pandemic…)"), labels: [T("좋은 결과 (185문장)", "Good result (185)"), T("나쁜 결과 (83문장)", "Bad result (83)")], values: [8.1, 22.9] },
    { name: T("offering·컬렉션", "Offering, collections"), labels: [T("좋은 결과 (185문장)", "Good result (185)"), T("나쁜 결과 (83문장)", "Bad result (83)")], values: [7.0, 6.0] },
  ], chartBase({ x: RX, y: 1.75, w: RW, h: 2.6, barDir: "bar", barGapWidthPct: 45, chartColors: [G1, RED], showValue: true, dataLabelPosition: "outEnd", dataLabelFormatCode: "0.0\"%\"", valAxisHidden: true, valGridLine: { style: "none" }, valAxisMaxVal: 30, showLegend: true, legendPos: "b", legendFontSize: 9, catAxisLabelFontSize: 10 }));
  txt(s, [
    { text: T("나쁜 결과의 원인으로는 외부 요인을 세 배 가까이 더 자주 든다. ", "Bad results name external factors almost three times as often. "), options: { bold: true } },
    { text: T("offering은 좋은 결과에선 ‘좋은 반응을 얻은 컬렉션’ 같은 공으로, 나쁜 결과에선 ‘offering에 대한 투자’라는 비용으로만 나온다. ‘offering이 약했다’는 문장은 0건(위험 항목의 일반 문구 제외).", "The offering appears as credit in good results (‘well-received collections’) and in bad results only as a cost (‘investments in the customer offering’). No sentence says the offering was weak (beyond boilerplate risk text)."), options: { breakLine: true } },
    { text: T("의도는 알 수 없다. 다만 경영진 해설에서 흔히 보고되는 ‘좋은 건 우리 덕, 나쁜 건 환경 탓’(자기본위 귀인)과 같은 모양이다.", "Intent cannot be known; the pattern matches the self-serving attribution often reported in management commentary."), options: { color: G1 } },
  ], { x: RX, y: 4.45, w: RW, h: 1.65, fontSize: 10, color: INK, paraSpaceAfter: 4 });
}

{
  const s = content(T("부록 T · 좌측 절단: 2019-03 ~ 08 신규 고객", "APPENDIX T · LEFT CENSORING: 2019-03 TO 08 NEW CUSTOMERS"), T("첫 구매 전 관측이 짧으면, 오래 쉰 기존 고객이 신규로 잡힌다", "With a short history, lapsed customers look new"), T("데이터 시작 2018-09-20 · 2019-03 코호트는 그 전 약 6개월만 볼 수 있음 · 검증: 12개월 이상 보이는 2019-09 ~ 2020-01 코호트에서 6개월 기준과 12개월 기준을 비교 (hm_history_artefact.py) · C1_03_NewCustomers · C1_04_Cohorts", "Data start 2018-09-20 · a 2019-03 cohort sees only ~6 months before · check: on 2019-09 to 2020-01 cohorts (12+ months visible), compare a 6-month and a 12-month rule (hm_history_artefact.py) · C1_03_NewCustomers · C1_04_Cohorts"), "lookback");
  tags(s, ["data"]);
  const m = ["19-03", "19-04", "19-05", "19-06", "19-07", "19-08", "19-09", "19-10", "19-11", "19-12", "20-01", "20-02"];
  s.addChart(pres.charts.BAR, hiBars(m, [51.2, 49.9, 48.6, 52.1, 43.4, 27.9, 29.0, 31.6, 37.0, 30.6, 25.1, 25.1], [6, 7, 8, 9, 10, 11]), chartBase({ x: MX, y: 1.4, w: 5.9, h: 3.2, barDir: "col", barOverlapPct: 100, barGapWidthPct: 45, chartColors: ["DEDEDF", G2], showValue: true, dataLabelPosition: "outEnd", dataLabelFormatCode: "0;-0;;", dataLabelFontSize: 9, valAxisHidden: true, valGridLine: { style: "none" }, valAxisMinVal: 0, valAxisMaxVal: 60, showTitle: true, title: T("월별 신규 고객 수 (천 명)", "New customers per month (thousands)") }));
  s.addChart(pres.charts.LINE, [{ name: "m1", labels: m.slice(0, 11), values: [19.5, 19.2, 20.5, 19.5, 13.5, 13.9, 16.0, 14.9, 14.2, 12.3, 12.7] }], chartBase({ x: 6.83, y: 1.4, w: 5.9, h: 3.2, chartColors: [RED], lineSize: 2.5, lineDataSymbol: "circle", lineDataSymbolSize: 5, showValue: true, dataLabelPosition: "t", dataLabelFormatCode: "0.0", dataLabelFontSize: 9, valAxisMinVal: 0, valAxisMaxVal: 25, valAxisHidden: true, valGridLine: { style: "none" }, showTitle: true, title: T("다음 달에 다시 산 비율 (%) · 2020-02 제외 (다음 달 폐쇄)", "Bought again next month (%) · 2020-02 out (next month = shutdown)") }));
  txt(s, [{ text: "■ ", options: { color: "DEDEDF" } }, { text: T("2019-03 ~ 08: 첫 구매 전 관측 12개월 미만   ", "2019-03 to 08: under 12 months of history   ") }, { text: "■ ", options: { color: G2 } }, { text: T("2019-09 이후: 12개월 이상 (본편에 쓴 구간)", "2019-09 on: 12+ months (used in the main deck)") }], { x: MX, y: 4.65, w: CW, h: 0.28, fontSize: 10, color: G1 });
  txt(s, [
    { text: T("검증: ", "Check: "), options: { bold: true } }, { text: T("12개월 이상 보이는 2019-09 ~ 2020-01 코호트에 ‘앞 6개월만 보고 신규로 판단’하는 규칙을 적용하면", "on 2019-09 to 2020-01 cohorts, which see 12+ months back, apply the rule a 2019-03 cohort is stuck with, ‘new = no purchase in the last 6 months’"), options: { breakLine: true } },
    { text: T("신규 고객 수가 43–52% 부풀려진다 (2019-09: 2.9만 → 4.2만)", "new customers are inflated by 43–52% (2019-09: 29k → 42k)"), options: { bullet: true, breakLine: true } },
    { text: T("다음 달 재구매율도 2.0–2.4%p 높게 나온다 (2019-09: 16.0% → 18.0%). 오래 쉬다 돌아온 고객은 다음 달에 19–23% 다시 산다", "next-month repurchase reads 2.0–2.4 pp higher (2019-09: 16.0% → 18.0%); lapsed customers who come back buy again next month at 19–23%"), options: { bullet: true, breakLine: true } },
    { text: T("→ 2019-03 ~ 08의 큰 신규 수(약 5만)와 높은 재구매율(19–20%)은 상당 부분 이 착시다. 그래서 본편은 2019-09 이후만 쓴다", "→ much of the large new-customer counts (~50k) and high rates (19–20%) of 2019-03 to 08 is this left censoring, so the main deck uses 2019-09 on"), options: { bold: true, color: RED } },
  ], { x: MX, y: 5.0, w: CW, h: 1.8, fontSize: 12, color: INK, paraSpaceAfter: 4 });
}
{
  const s = content(T("부록 U · 회사가 직접 말해 온 것 (본편 p.6의 상세)", "APPENDIX U · WHAT H&M HAS SAID OVER THE YEARS (DETAIL OF P. 6)"), T("회원 수는 늘었다고 말해 왔지만, 세 가설을 가릴 숫자는 없었다", "Member growth reported, but no figure that tests the three"), T("회원 수: 각 회계연도에 마지막으로 보고된 값(FY21은 Q2, FY24는 Q1) · FY20 = 연간보고서 1.14억 명 (연간실적은 약 1.07억 명) · 요약은 우리 번역, 인용은 원문 그대로, 쪽 = PDF 쪽 · analysis/hm_report_statements_full.csv", "Members: last value reported in each fiscal year (FY21 = Q2, FY24 = Q1) · FY20 = annual report, 114M (full-year report: about 107M) · summaries ours, quotes verbatim, page = PDF page · analysis/hm_report_statements_full.csv"), "concerns");
  tags(s, ["data"]);
  // top: loyalty-programme members as reported, with the years H&M stopped reporting them
  const fy = ["FY18", "FY19", "FY20", "FY21", "FY22", "FY23", "FY24", "FY25", "FY26"];
  const mem = [30, 65, 114, 130, null, null, 200, null, null];
  const cw = CW / 9, top = 1.72, ch = 1.25, maxV = 240;
  txt(s, T("H&M이 보고한 로열티 회원 수 (백만 명)", "Loyalty-programme members reported by H&M (millions)"), { x: MX, y: 1.32, w: 6, h: 0.3, fontSize: 11.5, bold: true });
  const pt = (i) => ({ x: MX + cw * (i + 0.5), y: top + ch - (mem[i] / maxV) * ch });
  s.addShape(pres.shapes.LINE, { x: MX, y: top + ch + 0.02, w: CW, h: 0, line: { color: G3, width: 0.75 } });
  for (let i = 0; i < 9; i++) {
    txt(s, fy[i], { x: MX + cw * i, y: top + ch + 0.06, w: cw, h: 0.22, fontSize: 9, color: G2, align: "center" });
    if (mem[i] == null) { txt(s, T("숫자 없음", "not reported"), { x: MX + cw * i, y: top + ch - 0.3, w: cw, h: 0.24, fontSize: 9, italic: true, color: RED, align: "center" }); continue; }
    const p = pt(i);
    if (i > 0 && mem[i - 1] != null) {
      const q = pt(i - 1);
      s.addShape(pres.shapes.LINE, { x: q.x, y: Math.min(p.y, q.y), w: p.x - q.x, h: Math.abs(p.y - q.y), flipV: p.y < q.y, line: { color: INK, width: 2 } });
    }
    s.addShape(pres.shapes.OVAL, { x: p.x - 0.07, y: p.y - 0.07, w: 0.14, h: 0.14, fill: { color: INK }, line: { color: WHITE, width: 1 } });
    txt(s, String(mem[i]) + (i === 6 ? "+" : ""), { x: p.x - 0.4, y: p.y - 0.33, w: 0.8, h: 0.24, fontSize: 10, bold: true, align: "center" });
  }
  // bottom: what the reports said, each tagged with the explanation it bears on
  // [year, takeaway, quote, label, cover, aspect, tag]
  const E = [
    ["2018", T("CEO: 재방문 고객 증가,\n숫자는 없음", "CEO: more returning\ncustomers, no figure"), "more returning customers", T("연간보고서 2018 · p.6", "Annual report 2018 · p.6"), "report_annual_2018.jpg", 0.767, "①"],
    ["2020", T("휴점 중 온라인은 매장\n매출을 일부만 메움", "Online only partly made\nup for closed stores"), "rapid online growth partly compensated for the drop in physical store sales", T("연간보고서 2020 · p.4", "Annual report 2020 · p.4"), "report_annual_2020.jpg", 0.767, "①"],
    ["2021", T("회원 1년 새 +5천만.\n가입 ≠ 구매", "Members +50M in a year;\njoining ≠ buying"), "An increase of 50 million members in one year.", T("2021 Q2 보고서 · p.1", "2021 Q2 report · p.1"), "report_quarterly_2021-6m.jpg", 0.707, "②"],
    ["2024 Q1", T("회원 2억 명 돌파.\n몇 명이 사는지는 없음", "Over 200M members;\nhow many buy is not said"), "more than 200 million customers in our loyalty programme", T("2024 Q1 보고서 · p.4", "2024 Q1 report · p.4"), "report_quarterly_2024-3m.jpg", 0.707, "②"],
    ["2024 Q2", T("유리한 진술: 모든 고객층\n성장. 수치는 없음", "Favourable: all groups\ngrowing, no figure"), "We are seeing growth within all customer groups", T("2024 Q2 보고서 · p.4", "2024 Q2 report · p.4"), "report_quarterly_2024-6m.jpg", 0.707, "②"],
    ["2025", T("취향이 빨리 바뀌면\n고객을 잃을 위험", "Risk of losing sales\nif tastes shift fast"), "Risk of reduced sales or loss of market relevance if customer preferences change rapidly", T("연간보고서 2025 · p.23", "Annual report 2025 · p.23"), "report_annual_2025.jpg", 0.767, "①"],
  ];
  const n = E.length, colW = CW / n, Y = 3.42;
  s.addShape(pres.shapes.LINE, { x: MX, y: Y - 0.12, w: CW, h: 0, line: { color: LINE, width: 0.75 } });
  E.forEach((e, i) => {
    const cx = MX + colW * (i + 0.5);
    const chh = 0.98, cww = chh * e[5];
    txt(s, e[0], { x: cx - 0.9, y: Y, w: 1.0, h: 0.26, fontSize: 12, bold: true, align: "right", fontFace: "+mn-lt" });
    s.addText(T("가설 ", "Hyp. ") + e[6], { shape: pres.shapes.ROUNDED_RECTANGLE, rectRadius: 0.12, x: cx + 0.18, y: Y + 0.01, w: T(0.72, 0.78), h: 0.24, fill: { color: "FDECEE" }, line: { color: RED, width: 0.75 }, fontSize: 9, bold: true, color: RED, align: "center", valign: "middle", margin: 0 });
    s.addImage({ path: path.join(PHOTO_DIR, e[4]), x: cx - cww / 2, y: Y + 0.36, w: cww, h: chh, altText: T("인용한 H&M 보고서의 표지", "Cover of the quoted H&M report"), objectName: "report-cover", shadow: shadow() });
    txt(s, e[3], { x: cx - colW / 2 + 0.05, y: Y + 1.38, w: colW - 0.1, h: 0.22, fontSize: 8.5, bold: true, color: RED, align: "center" });
    txt(s, e[1], { x: cx - colW / 2 + 0.08, y: Y + 1.62, w: colW - 0.16, h: 0.48, fontSize: 10.5, bold: true, align: "center" });
    txt(s, `“${e[2]}”`, { x: cx - colW / 2 + 0.08, y: Y + 2.1, w: colW - 0.16, h: 0.5, fontSize: 8, italic: true, color: G1, align: "center" });
  });
  // what is missing, per explanation
  s.addShape(pres.shapes.RECTANGLE, { x: MX, y: 6.05, w: CW, h: 0.82, fill: { color: RED }, line: { type: "none" }, objectName: "key-missing" });
  txt(s, [
    { text: T("빠진 숫자: ① 재구매율·구매 주기  ② 신규 구매 고객 수  ③ 객단가. 있는 건 회원 수뿐, 그마저 FY22부터는 거의 보고하지 않았다", "Missing: ① repurchase, purchase cycle  ② new buyers  ③ spend per visit. Members only, rarely reported after FY21"), options: { bold: true, breakLine: true } },
    { text: T("→ 그래서 본편은 H&M이 공개한 고객 거래 표본(Kaggle 3,179만 건)으로 빠진 고객 지표를 잰다", "→ So the main talk measures the missing customer metrics on H&M’s public sample of 31.8M Kaggle transactions"), options: { bold: true, color: "FFD9DC", fontSize: T(13, 12) } },
  ], { x: MX + 0.25, y: 6.05, w: CW - 0.4, h: 0.82, fontSize: T(15.5, 14), color: WHITE, valign: "middle" });
}
// chips that jump to a later main slide (e.g. "Finding 1 ›" on the hypothesis board)
SLIDE_LINKS.forEach((l) => {
  const n = PAGE_OF[l.key];
  l.s.addText([{ text: l.label, options: n ? { hyperlink: { slide: n, tooltip: T(`p. ${n}로 이동`, `Go to p. ${n}`) } } : {} }], { shape: pres.shapes.ROUNDED_RECTANGLE, rectRadius: 0.1, x: l.x, y: l.y, w: l.w, h: l.h, fill: { color: l.fill || WHITE }, line: { color: l.line || RED, width: 1 }, fontSize: 10, bold: true, color: l.color || RED, align: "center", valign: "middle", margin: 0, objectName: "slide-link" });
});
// appendix chips on main slides, and a way back on each appendix slide
{
  const back = {};
  LINK_FROM.forEach((f) => {
    [...f.to].reverse().forEach((L) => {
      const a = APPX_PAGE[L];
      if (!a) return;
      linkChip(f.s, T(`부록 ${L[0]} ${APPX_TITLE[L][0]} ›`, `App. ${L[0]} ${APPX_TITLE[L][1]} ›`), a.n, T(`부록 ${L[0]} (p. ${a.n})로 이동`, `Go to Appendix ${L[0]} (p. ${a.n})`));
      if (!back[L]) back[L] = f.n;
    });
  });
  Object.entries(back).forEach(([L, n]) => linkChip(APPX_PAGE[L].s, T(`‹ 본편 p. ${n}`, `‹ Main p. ${n}`), n, T(`본편 p. ${n}로 돌아가기`, `Back to p. ${n}`)));
}
// page ranges on the contents slide, now that every slide exists
{
  const ends = PART_START.slice(1).map((p) => p - 1).concat([APPX_START - 1]);
  PART_START.forEach((p, i) => {
    const x = MX + i * (TOC.w + TOC.gap);
    txt(TOC.s, `p. ${p}–${ends[i]}`, { x: x + 0.3, y: 1.75 + 3.55, w: TOC.w - 0.6, h: 0.3, fontSize: 11, bold: true, color: G2 });
  });
  { const y = 6.55; let x = MX;
    txt(TOC.s, T("표시", "Marks"), { x, y, w: 0.6, h: 0.26, fontSize: 10, bold: true, color: G1, valign: "middle" }); x += 0.6;
    [["asm", T("공식 정의가 없어 우리가 정한 해석", "our reading where no definition exists"), T(2.75, 2.75)], ["est", T("데이터로 계산한 효과 크기", "an effect size we calculated"), T(1.95, 2.0)]].forEach(([k, t, w]) => {
      x += pill(TOC.s, k, x, y) + 0.08; txt(TOC.s, t, { x, y, w, h: 0.26, fontSize: 9.5, color: G1, valign: "middle" }); x += w + 0.2;
    });
    txt(TOC.s, T("① 유지 ? = 가설이 지금 어디에 있나 · 부록 › = 누르면 부록으로", "① Retention ? = where a hypothesis stands · App. › = jumps to the appendix"), { x, y, w: MX + CW - x, h: 0.26, fontSize: 9.5, color: G1, valign: "middle" });
  }
  txt(TOC.s, T(`부록 A–U (p. ${APPX_START}–${pres.slides.length}): 데이터·방법·보고서 분석 상세`, `Appendix A–U (pp. ${APPX_START}–${pres.slides.length}): data, methods and report analysis in detail`), { x: MX, y: 6.15, w: CW, h: 0.35, fontSize: 12, color: G1 });
}
(async () => {
  await pres.writeFile({ fileName: OUT });
  await applyTheme(OUT, THEME);
  console.log("wrote", OUT);
})();
