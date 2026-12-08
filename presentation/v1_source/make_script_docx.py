"""Speaker script for the team: English speaker notes from the presented deck, as a Word file.

Reads presentation/hm_retention_deck_en.pptx (slide titles and notes) and writes
presentation/hm_speaker_script_en.docx: main talk (pp. 1-30) grouped by speaker, then appendix notes for Q&A.
"""
import re
from pathlib import Path
from pptx import Presentation
from docx import Document
from docx.shared import Pt, RGBColor, Cm

HERE = Path(__file__).parent
deck = Presentation(HERE / "hm_retention_deck_en.pptx")
RED, GREY = RGBColor(0xE3, 0x04, 0x15), RGBColor(0x58, 0x58, 0x5B)
MAIN_LAST = 30
WPM = 145


# slides whose biggest text is a number, not the title
TITLE_FIX = {1: "Win back the new customer’s second purchase", 2: "From problem to proposal in four steps", 4: "How well do you know H&M?",
             23: "In the 2020 shutdown, store customers did not go online", 30: "Conclusion: win back the second purchase",
             44: "Before the findings: what counts as a repurchase and a basket", 46: "Single-channel lapse is mostly about buying less",
             51: "Top-3 improvement target, rarely backed by a figure"}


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
for sec in doc.sections:
    sec.left_margin = sec.right_margin = Cm(2.2)

doc.add_heading("H&M talk · speaker script (draft)", level=0)
p = doc.add_paragraph()
r = p.add_run("From the speaker notes of hm_retention_deck_en.pptx. Speakers 1–4 are placeholders: write in who takes each block. "
              "Times assume about 145 words a minute. Appendix notes are for questions only.")
r.font.color.rgb, r.font.size = GREY, Pt(9.5)

slides = list(deck.slides)
rows, blocks = [], []
for i, s in enumerate(slides, 1):
    n = notes_of(s)
    m = re.match(r"\[Speaker (\d)[^\]]*\]\s*", n)
    if m:
        blocks.append([int(m.group(1)), i, 0])
        n = n[m.end():]
    rows.append((i, title_of(s, i), n))
    if i <= MAIN_LAST and blocks:
        blocks[-1][2] += len(n.split())

# overview table
doc.add_heading("Who says what", level=1)
t = doc.add_table(rows=1, cols=4)
t.style = "Light Grid Accent 1"
for c, h in zip(t.rows[0].cells, ["Speaker", "Pages", "Name", "About"]):
    c.text = h
for k, (spk, start, words) in enumerate(blocks):
    end = (blocks[k + 1][1] - 1) if k + 1 < len(blocks) else MAIN_LAST
    cells = t.add_row().cells
    cells[0].text, cells[1].text, cells[2].text = f"Speaker {spk}", f"{start}–{end}", ""
    cells[3].text = f"{words} words · {words / WPM:.1f} min"
total = sum(b[2] for b in blocks)
doc.add_paragraph(f"Main talk: {total} words, about {total / WPM:.1f} minutes.").runs[0].font.color.rgb = GREY

# main talk
doc.add_heading("Main talk (pages 1–30)", level=1)
starts = {b[1]: b[0] for b in blocks}
for i, title, n in rows[:MAIN_LAST]:
    if i in starts:
        doc.add_heading(f"Speaker {starts[i]}", level=2)
    h = doc.add_paragraph()
    a = h.add_run(f"p. {i}  "); a.bold = True; a.font.color.rgb = RED
    b = h.add_run(title); b.bold = True
    h.paragraph_format.space_before, h.paragraph_format.keep_with_next = Pt(8), True
    body = n
    hand = ""
    if "Handoff:" in body:
        body, hand = body.split("Handoff:", 1)
    for chunk in [x for x in body.split("\n") if x.strip()]:
        doc.add_paragraph(chunk.strip())
    if hand:
        q = doc.add_paragraph()
        x = q.add_run("Handoff: "); x.bold = True; x.font.color.rgb = RED
        y = q.add_run(hand.strip()); y.italic = True

# appendix for Q&A
doc.add_page_break()
doc.add_heading("Appendix notes (for questions)", level=1)
for i, title, n in rows[MAIN_LAST:]:
    if not n:
        continue
    h = doc.add_paragraph()
    a = h.add_run(f"p. {i}  "); a.bold = True; a.font.color.rgb = RED
    b = h.add_run(title); b.bold = True
    h.paragraph_format.space_before, h.paragraph_format.keep_with_next = Pt(8), True
    for chunk in [x for x in n.split("\n") if x.strip()]:
        doc.add_paragraph(chunk.strip()).runs[0].font.size = Pt(10)

out = HERE / "hm_speaker_script_en.docx"
doc.save(out)
print("wrote", out, "| main words", total)
