"""Speaker script for the team: speaker notes from the v2 deck, as a Word file.

Usage: python make_script_docx.py [en|ko]   (default en)
Reads presentation/hm_retention_deck_{lang}_v2.pptx (slide titles and notes) and writes
presentation/hm_speaker_script_{lang}_v2.docx: main talk (pp. 1-29) grouped by speaker, then appendix notes for Q&A.
The English deck is the one presented; the Korean script is a check copy.
"""
import re
import sys
from pathlib import Path
from pptx import Presentation
from docx import Document
from docx.shared import Pt, RGBColor, Cm

HERE = Path(__file__).parent
LANG = sys.argv[1] if len(sys.argv) > 1 else "en"
KO = LANG == "ko"
deck = Presentation(HERE / f"hm_retention_deck_{LANG}_v2.pptx")
RED, GREY = RGBColor(0xE3, 0x04, 0x15), RGBColor(0x58, 0x58, 0x5B)
MAIN_LAST = 29
WPM = 145


# slides whose biggest text is a number, not the title
TITLE_FIX = {1: "Secure the new customer’s second purchase", 2: "From problem to recommendation in four steps", 4: "How well do you know H&M?",
             22: "In the 2020 shutdown, store customers did not go online", 29: "Conclusion: secure the second purchase",
             43: "Before the findings: what counts as a repurchase and a basket", 45: "Single-channel lapse is mostly about buying less",
             50: "Top-3 improvement target, rarely backed by a figure"}
if KO:
    TITLE_FIX = {1: "신규 고객의 ‘두 번째 구매’를 잡자", 2: "문제에서 제안까지, 네 단계로 간다", 4: "H&M, 얼마나 알고 있나요?",
                 22: "일시 폐쇄 때 매장 고객은 온라인으로 옮기지 않고 기다렸다", 29: "결론: 두 번째 구매를 잡자",
                 43: "발견을 읽기 전에: 무엇을 한 번의 구매, 재구매, 장바구니로 셌나", 45: "한 채널 고객이 더 휴면하지만, 대부분은 적게 사서다",
                 50: "개선 대상 상위 3위, FY25엔 1위. 그러나 개선 이유에 숫자는 거의 없다"}
# labels by language
L = dict(title="H&M talk · speaker script (draft)", who="Who says what", cols=["Speaker", "Pages", "Name", "About"],
         spk="Speaker", main="Main talk (pages 1–29)", appx="Appendix notes (for questions)", hand="Handoff:",
         marker=r"\[Speaker (\d)[^\]]*\]\s*",
         intro="Version 2. From the speaker notes of hm_retention_deck_en_v2.pptx. Speakers 1–4 are placeholders: write in who takes each block. "
               "Times assume about 145 words a minute. Appendix notes are for questions only.")
if KO:
    L = dict(title="H&M 발표 · 발표자 대본 (초안, 국문 확인용)", who="누가 무엇을 말하나", cols=["발표자", "쪽", "이름", "분량"],
             spk="발표자", main="본발표 (1–29쪽)", appx="부록 노트 (질문 대비)", hand="넘김:",
             marker=r"\[발표자 (\d)[^\]]*\]\s*",
             intro="버전 2. hm_retention_deck_ko_v2.pptx의 발표자 노트로 만든 국문 확인용 대본입니다. 실제 발표는 영문 덱과 영문 대본"
                   "(hm_speaker_script_en_v2.docx)으로 하며, 시간도 영문 기준입니다. 발표자 1–4 칸에 맡을 사람을 적으세요. 부록 노트는 질문 대비용입니다.")


def title_of(slide, i=None):
    if i in TITLE_FIX:
        return TITLE_FIX[i]
    if slide.shapes.title is not None and slide.shapes.title.text.strip():
        return slide.shapes.title.text.strip().replace("\n", " ")
    # pick the largest-font text box as the title
    best, size = "", 0
    for sh in slide.shapes:
        if not sh.has_text_frame:
            continue
        for para in sh.text_frame.paragraphs:
            for r in para.runs:
                sz = r.font.size.pt if r.font.size else 0
                if sz > size and r.text.strip():
                    best, size = para.text.strip(), sz
    return best


def notes_of(slide):
    if not slide.has_notes_slide:
        return ""
    return slide.notes_slide.notes_text_frame.text.strip()


doc = Document()
st = doc.styles["Normal"]
st.font.name, st.font.size = "Calibri", Pt(11)
if KO:
    from docx.oxml.ns import qn
    st.element.rPr.rFonts.set(qn("w:eastAsia"), "Malgun Gothic")
for sec in doc.sections:
    sec.left_margin = sec.right_margin = Cm(2.2)

doc.add_heading(L["title"], level=0)
p = doc.add_paragraph()
r = p.add_run(L["intro"])
r.font.color.rgb, r.font.size = GREY, Pt(9.5)

slides = list(deck.slides)
rows, blocks = [], []
for i, s in enumerate(slides, 1):
    n = notes_of(s)
    m = re.match(L["marker"], n)
    if m:
        blocks.append([int(m.group(1)), i, 0])
        n = n[m.end():]
    rows.append((i, title_of(s, i), n))
    if i <= MAIN_LAST and blocks:
        blocks[-1][2] += len(re.sub(r"\s", "", n)) if KO else len(n.split())

# overview table
doc.add_heading(L["who"], level=1)
t = doc.add_table(rows=1, cols=4)
t.style = "Light Grid Accent 1"
for c, h in zip(t.rows[0].cells, L["cols"]):
    c.text = h
for k, (spk, start, words) in enumerate(blocks):
    end = (blocks[k + 1][1] - 1) if k + 1 < len(blocks) else MAIN_LAST
    cells = t.add_row().cells
    cells[0].text, cells[1].text, cells[2].text = f"{L['spk']} {spk}", f"{start}–{end}", ""
    cells[3].text = f"{words:,}자 (공백 제외)" if KO else f"{words} words · {words / WPM:.1f} min"
total = sum(b[2] for b in blocks)
summary = (f"본발표: {total:,}자 (공백 제외). 시간은 영문 대본 기준으로 잡습니다." if KO
           else f"Main talk: {total} words, about {total / WPM:.1f} minutes.")
doc.add_paragraph(summary).runs[0].font.color.rgb = GREY

# main talk
doc.add_heading(L["main"], level=1)
starts = {b[1]: b[0] for b in blocks}
for i, title, n in rows[:MAIN_LAST]:
    if i in starts:
        doc.add_heading(f"{L['spk']} {starts[i]}", level=2)
    h = doc.add_paragraph()
    a = h.add_run(f"{i}쪽  " if KO else f"p. {i}  "); a.bold = True; a.font.color.rgb = RED
    b = h.add_run(title); b.bold = True
    h.paragraph_format.space_before, h.paragraph_format.keep_with_next = Pt(8), True
    body = n
    hand = ""
    if L["hand"] in body:
        body, hand = body.split(L["hand"], 1)
    for chunk in [x for x in body.split("\n") if x.strip()]:
        doc.add_paragraph(chunk.strip())
    if hand:
        q = doc.add_paragraph()
        x = q.add_run(L["hand"] + " "); x.bold = True; x.font.color.rgb = RED
        y = q.add_run(hand.strip()); y.italic = True

# appendix for Q&A
doc.add_page_break()
doc.add_heading(L["appx"], level=1)
for i, title, n in rows[MAIN_LAST:]:
    if not n:
        continue
    h = doc.add_paragraph()
    a = h.add_run(f"{i}쪽  " if KO else f"p. {i}  "); a.bold = True; a.font.color.rgb = RED
    b = h.add_run(title); b.bold = True
    h.paragraph_format.space_before, h.paragraph_format.keep_with_next = Pt(8), True
    for chunk in [x for x in n.split("\n") if x.strip()]:
        doc.add_paragraph(chunk.strip()).runs[0].font.size = Pt(10)

out = HERE / f"hm_speaker_script_{LANG}_v2.docx"
doc.save(out)
print("wrote", out, "| main", total, "chars" if KO else "words")
