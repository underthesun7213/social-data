"""Build the Phase 4 final report (.docx) from the figures in fig/ and the numbers verified in
analysis/hm_tests_results.json and data/profile/analysis_*.json. Run make_figs.py first."""
import re
from pathlib import Path

from docx import Document
from docx.enum.table import WD_TABLE_ALIGNMENT
from docx.enum.text import WD_ALIGN_PARAGRAPH, WD_BREAK
from docx.oxml import OxmlElement
from docx.oxml.ns import qn
from docx.shared import Cm, Pt, RGBColor

HERE = Path(__file__).resolve().parent
FIG = HERE / "fig"
OUT = HERE / "hm_phase4_final_report_v2.docx"
RED = RGBColor(0xE3, 0x04, 0x15)
GREY = RGBColor(0x58, 0x58, 0x5B)

doc = Document()
sec = doc.sections[0]
sec.page_width, sec.page_height = Cm(21.0), Cm(29.7)
sec.left_margin = sec.right_margin = Cm(2.2)
sec.top_margin = sec.bottom_margin = Cm(2.0)
st = doc.styles["Normal"]
st.font.name = "Times New Roman"   # same family as the Phase 1-3 report
st.element.rPr.rFonts.set(qn("w:eastAsia"), "Times New Roman")
st.font.size = Pt(11)
st.paragraph_format.space_after = Pt(6)
st.paragraph_format.line_spacing = 1.15
for name, size in [("Title", 22), ("Heading 1", 15), ("Heading 2", 12), ("Heading 3", 11)]:
    s = doc.styles[name]
    s.font.name = "Times New Roman"
    rf = s.element.rPr.rFonts
    rf.set(qn("w:eastAsia"), "Times New Roman")
    for a in ("w:asciiTheme", "w:hAnsiTheme", "w:eastAsiaTheme", "w:cstheme"):   # theme fonts would override the name
        if rf.get(qn(a)) is not None:
            del rf.attrib[qn(a)]
    s.font.size = Pt(size)
    s.font.color.rgb = RGBColor(0x11, 0x11, 0x11)
    s.font.bold = True
doc.styles["Heading 1"].paragraph_format.space_before = Pt(14)
doc.styles["Heading 2"].paragraph_format.space_before = Pt(10)

FIGNO = [0]
TABNO = [0]


def p(text="", bold_lead=None, italic=False, size=None, color=None, align=None, after=None):
    para = doc.add_paragraph()
    if bold_lead:
        r = para.add_run(bold_lead)
        r.bold = True
    r = para.add_run(text)
    r.italic = italic
    if size:
        r.font.size = Pt(size)
    if color:
        r.font.color.rgb = color
    if align:
        para.alignment = align
    if after is not None:
        para.paragraph_format.space_after = Pt(after)
    return para


URL_RE = re.compile(r"https?://\S+?(?=[.,;)]?(?:\s|$))")


def hyperlink(para, url):
    rel = para.part.relate_to(url, "http://schemas.openxmlformats.org/officeDocument/2006/relationships/hyperlink", is_external=True)
    h = OxmlElement("w:hyperlink")
    h.set(qn("r:id"), rel)
    r = OxmlElement("w:r")
    rpr = OxmlElement("w:rPr")
    c = OxmlElement("w:color")
    c.set(qn("w:val"), "0563C1")
    u = OxmlElement("w:u")
    u.set(qn("w:val"), "single")
    rpr.append(c)
    rpr.append(u)
    r.append(rpr)
    t = OxmlElement("w:t")
    t.text = url
    r.append(t)
    h.append(r)
    para._p.append(h)


def add_linked(para, text):
    # plain text with any URL in it turned into a clickable link
    pos = 0
    for m in URL_RE.finditer(text):
        if m.start() > pos:
            para.add_run(text[pos:m.start()])
        hyperlink(para, m.group(0))
        pos = m.end()
    if pos < len(text):
        para.add_run(text[pos:])


def bullets(items, style="List Bullet"):
    for it in items:
        para = doc.add_paragraph(style=style)
        if isinstance(it, tuple):
            r = para.add_run(it[0])
            r.bold = True
            add_linked(para, it[1])
        else:
            add_linked(para, it)
        para.paragraph_format.space_after = Pt(2)


def shade(cell, hexcolor):
    tcPr = cell._tc.get_or_add_tcPr()
    sh = OxmlElement("w:shd")
    sh.set(qn("w:val"), "clear")
    sh.set(qn("w:color"), "auto")
    sh.set(qn("w:fill"), hexcolor)
    tcPr.append(sh)


def table(rows, widths=None, caption=None, size=9):
    if caption:
        TABNO[0] += 1
        cp = p(f"Table {TABNO[0]}. {caption}", size=9, color=GREY, after=2)
        cp.runs[0].bold = True
    t = doc.add_table(rows=len(rows), cols=len(rows[0]))
    t.style = "Table Grid"
    t.alignment = WD_TABLE_ALIGNMENT.CENTER
    for i, row in enumerate(rows):
        for j, val in enumerate(row):
            c = t.cell(i, j)
            c.text = ""
            r = c.paragraphs[0].add_run(str(val))
            r.font.size = Pt(size)
            c.paragraphs[0].paragraph_format.space_after = Pt(0)
            if i == 0:
                r.bold = True
                shade(c, "F1F1F2")
            if widths:
                c.width = Cm(widths[j])
    from docx.oxml import OxmlElement
    from docx.oxml.ns import qn
    for i, row in enumerate(t.rows):
        trPr = row._tr.get_or_add_trPr()
        cs = OxmlElement("w:cantSplit")
        trPr.append(cs)
        if i == 0:
            trPr.append(OxmlElement("w:tblHeader"))
        if len(t.rows) <= 8 and i < len(t.rows) - 1:
            for c in row.cells:
                for para in c.paragraphs:
                    para.paragraph_format.keep_with_next = True
    doc.add_paragraph().paragraph_format.space_after = Pt(2)
    return t


def figure(fname, caption, width=16.5):
    FIGNO[0] += 1
    doc.add_picture(str(FIG / fname), width=Cm(width))
    doc.paragraphs[-1].alignment = WD_ALIGN_PARAGRAPH.CENTER
    cp = p(f"Figure {FIGNO[0]}. {caption}", size=8.5, color=GREY, after=8)
    cp.runs[0].italic = True


_PB = [False]
_add_heading = doc.add_heading


def _heading(*a, **k):
    h = _add_heading(*a, **k)
    if _PB[0]:
        h.paragraph_format.page_break_before = True
        _PB[0] = False
    return h


doc.add_heading = _heading


def page_break():
    # start the next heading on a new page instead of adding an empty paragraph that can spill onto its own page
    _PB[0] = True


# ------------------------------------------------------------------ cover (same layout as the Phase 1-3 report)
COVER_DATE = "December 2026"
TNR = "Times New Roman"


def cover_line(text="", bold=False, size=12):
    para = doc.add_paragraph()
    para.alignment = WD_ALIGN_PARAGRAPH.CENTER
    para.paragraph_format.line_spacing = 1.5
    para.paragraph_format.space_after = Pt(0)
    para.paragraph_format.space_before = Pt(0)
    if text:
        r = para.add_run(text)
        r.bold = bold
        r.font.size = Pt(size)
        r.font.name = TNR
        r.element.rPr.rFonts.set(qn("w:eastAsia"), TNR)
    return para


cover_line()
cover_line()
cover_line().add_run().add_picture(str(FIG / "cover_logo.png"), width=Cm(15.9))
cover_line()
cover_line()
cover_line("Data-Driven Decision Making for Managers", bold=True)
cover_line("Asian Studies Program Course No. 5601", bold=True)
cover_line()
cover_line()
cover_line("Dr. Mehmet Altin")
cover_line()
cover_line()
cover_line("Group project - Customer Retention and Channel Challenges at H&M", bold=True)
cover_line("Phase 4 Final Report: Are H&M's New Customers Coming Back?", bold=True)
cover_line()
cover_line()
for name in ("Derek Alejandro Ledezma Alcacio", "Juan Martín Puente", "Juha Bak", "Saddam"):
    cover_line(name)
cover_line()
cover_line()
cover_line(COVER_DATE).runs[0].add_break(WD_BREAK.PAGE)

# ------------------------------------------------------------------ table of contents (field; make_report fills it through Word)
toc_p = doc.add_paragraph()
r = toc_p.add_run()
for kind, instr in (("begin", None), (None, 'TOC \\o "1-2" \\h \\z \\u'), ("separate", None)):
    if kind:
        fc = OxmlElement("w:fldChar"); fc.set(qn("w:fldCharType"), kind); r._r.append(fc)
    else:
        it = OxmlElement("w:instrText"); it.set(qn("xml:space"), "preserve"); it.text = instr; r._r.append(it)
toc_p.add_run("Table of contents: open in Word and update fields.")
fc = OxmlElement("w:fldChar"); fc.set(qn("w:fldCharType"), "end"); toc_p.add_run()._r.append(fc)
p("Data: Kaggle H&M Personalized Fashion Recommendations (non-commercial academic use; raw data not redistributed) and 43 H&M annual, full-year and quarterly reports. "
  "Every number in this report can be reproduced with the scripts listed in Appendix C.", size=8.5, color=GREY)
page_break()

# ------------------------------------------------------------------ 1 executive summary
doc.add_heading("1. Executive Summary", level=1)
p("H&M's sales have been flat for three years (local-currency growth of −1%, 1% and 2% in FY2023–FY2025) while it has 1,053 fewer stores than at the 2019 peak (5,076 → 4,023 by FY2026 Q3) and plans about 160 more closures in 2026. "
  "Its own reports worry that consumers are \"more price-conscious and inclined to change\", yet none of the 952 statements we extracted from 43 reports gives a repurchase or lapse rate. "
  "We therefore asked the transaction data two questions: do new customers come back, and do store customers move online when stores close?")
p("", bold_lead="Key findings")
bullets([
    ("New customers were already coming back less before COVID. ", "The 90-day repurchase rate fell from 35.8% for customers who first bought in September 2019, the first cohort with a full 12 months of history, to 31.0% for November 2019, the last cohort whose 90-day window closes before the 2020 store closures. "
     "H&M's reported sales were still growing at the time, which we treat only as context. The 4.8-point drop holds after controlling for basket, channel, age and product line (36.1% → 31.6%), and it appears in both channels. Earlier cohorts look higher, but they mix in lapsed customers. With only three comparable cohorts we cannot rule out seasonality, although the drop is still 3.8 points without Black Friday week."),
    ("The window to win a second purchase is the first 90 days. ", "Of customers not yet back, 10.6% return in the next 30 days at day 30, 6.8% at day 90 and about 3.6% by day 270."),
    ("The first basket is the most consistent lever. ", "Repurchase rises steadily with the number of items in the first purchase (32.4% for one item to 40.7% for seven or more at 90 days), at every horizon and after controls; the product group a customer starts with does not hold its ranking."),
    ("Store customers waited rather than moving online in the 2020 shutdown. ", "Only 19.8% of store-only customers bought online during the closures, but 55.4% bought after reopening, 8.1 points more than in the same months a year earlier."),
    ("New customers who return early spend more. ", "New customers who returned within 90 days had first-year spend 2.7 times that of those who did not, with almost the same first purchase; this is a correlation, since keen customers may both return and spend more."),
])
p("", bold_lead="Recommendations (ranked by impact relative to cost; each starts as an A/B test)")
bullets([
    ("1. Second-purchase prompt between day 30 and day 60 ", "(personalised picks, time-limited offer). Low cost, uses existing CRM. +3 points of 90-day repurchase would add about 3% to new customers' first-year spend and about 0.9% to total sample sales (upper bound)."),
    ("2. Grow the first basket ", "(outfit bundles, free-shipping threshold). Low to medium cost; the measured gap is a correlation, so the test decides."),
    ("3. Convert store-only customers to omnichannel before a store closes ", "(app sign-up, click-and-collect, in-store returns). Medium cost; sized small because most of the single-channel lapse gap is explained by buying less."),
], style="List Bullet")
p("Scope: the transaction data is a 2018–2020 sample of H&M members that leans online (70% of rows vs 14.5–28% reported for the group in FY2018–20), so our numbers describe direction and relative size inside the sample; company-wide figures come from H&M's reports.", italic=True, size=9.5, color=GREY)
page_break()

# ------------------------------------------------------------------ 2 introduction
doc.add_heading("2. Introduction", level=1)
doc.add_heading("2.1 The business issue", level=2)
p("H&M is one of the world's largest fashion houses: 81 markets, about 4,100 stores, just over 30% of sales online and net sales of SEK 228 billion in FY2025. "
  "After growth of 12% in FY2021 and 6% in FY2022, sales stalled in FY2023–FY2025, and the store count fell from 4,801 to 4,101 (5,076 at the end of FY2019, 4,023 by FY2026 Q3). "
  "H&M's reports name the concern but not its size. Consumers are price-conscious and switch easily (Annual Report 2025, p.9). Store closures cost short-term sales: Q2 2025 growth was +1%, against +3% excluding closures (Six-month Report 2025, p.3). And the physical store is \"becoming more important than ever\" (Annual Report 2025, p.13). "
  "Member counts are reported, repurchase rates are not.")
figure("fig1_context.png", "H&M group net sales growth and store count, FY2021–FY2025. Source: H&M full-year reports.")
doc.add_heading("2.2 Issues and research questions", level=2)
p("We carry forward the two issues and six research questions from Phases 2–3 unchanged. Issue 3 from Phase 1 (age concentration) is answered inside RQ 2.3.")
table([
    ["Issue", "RQ", "Question"],
    ["1. Stagnant sales and weak retention", "1.1", "What share of new customers buy again within 30, 90 and 365 days, and how does it differ by first-purchase month?"],
    ["", "1.2", "How many days pass between the first and second purchase, and when does the chance of returning drop?"],
    ["", "1.3", "Which first purchases turn a customer into a repeat buyer?"],
    ["2. Store closures and channel shifts", "2.1", "How did online buying behave before, during and after the 2020 closures, and did store customers move online?"],
    ["", "2.2", "How do store-only, online-only and omni customers differ in basket, spend and lapse?"],
    ["", "2.3", "Which age groups rely most on stores?"],
], widths=[4.2, 1.0, 11.3], caption="Issues and research questions (unchanged from Phase 3)")
p("The questions are unchanged; the answers are not. Section 2.3 summarises what changed since Phase 3, and Section 3.4 lists each method change with its reason.")
doc.add_heading("2.3 What changed since Phase 3", level=2)
p("The questions stayed the same, but the answers and the recommendations moved. Three of the five outcomes we expected in Phase 3 were not supported, and the centre of the recommendations shifted from protecting channels and older shoppers to winning new customers' second purchase.")
bullets([
    ("Not supported. ", "Everyday basics as the best first purchase: product-group rankings change between 90 and 365 days, and only first-basket size keeps its order. Omni customers buying more per trip: online-only customers buy more per trip (3.98 vs 3.45 items); omni spend comes from visiting more often, and after controlling purchase frequency only about 5 of the 36 points of the lapse gap stay with the channel. Shoppers aged 55+ relying on stores: 55–64 is below 16–24, only 65+ is higher, and age explains 0.2% of the variation."),
    ("Narrowed. ", "Phases 1–3 described weak retention across H&M's customers (23.5% of customers observed for a year never returned). The all-customer repeat rate held level with the year before; what weakened was new customers' second purchase (35.8% → 31.0%, a drop of 4.8 points), so we present it as an early signal rather than the cause of today's stagnation."),
    ("Confirmed and strengthened. ", "Store customers did not follow the closures online: only 19.8% of store-only customers bought online during the 2020 closures, and they came back after reopening."),
    ("Recommendations. ", "The re-engagement prompt is kept and now timed at days 30–60. Advertising everyday basics is replaced by growing the first basket. The closure response becomes converting store-only customers to omnichannel before a store closes, sized small. The in-store app pilot is folded into it, and keeping stores in older neighbourhoods is dropped."),
    ("Measurement. ", "All figures were recomputed on the full data, with a 12-month new-customer lookback (6 months as a sensitivity check), denominators limited to customers with full follow-up, a pre-shutdown cohort endpoint and formal tests (Section 3.4)."),
])

# ------------------------------------------------------------------ 3 methodology
doc.add_heading("3. Methodology", level=1)
doc.add_heading("3.1 Data", level=2)
table([
    ["Source", "Content", "Size and period"],
    ["Kaggle transactions_train.csv", "One row per item bought: date, customer, article, price (transformed), sales channel 1/2", "31,788,324 rows; 2018-09-20 to 2020-09-22"],
    ["Kaggle customers.csv", "Age, club membership, newsletter flags", "1,371,980 registered customers (1,362,281 bought)"],
    ["Kaggle articles.csv", "Product group, line (index group), department, colour", "105,542 articles, 25 columns"],
    ["H&M reports", "Sales growth, store counts, online share, loyalty members; 952 extracted statements", "43 annual, full-year and quarterly reports, FY2018 to FY2026 Q3"],
], widths=[3.8, 7.7, 5.0], caption="Data sources")
p("The three Kaggle tables join on customer and article IDs; every transaction matches a customer and an article. Missing values are rare (transactions 0%, age 1.2%). "
  "The FN and Active flags in customers.csv are 65–66% blank, but their only value is 1, so a blank means 0 (not set), not missing.")
doc.add_heading("3.2 Preparation and definitions", level=2)
bullets([
    ("Purchase: ", "there is no receipt ID, so all items one customer bought on one day form one purchase (31.8 million rows → 9,080,179 purchases)."),
    ("Online: ", "channel 2 is treated as online. This is an assumption with support: channel 2 is 100% of rows in April 2020, when stores were closed."),
    ("Sales (relative) and spend: ", "sales are the sum of transformed prices, and spend is the same sum per customer. Prices are rescaled by H&M, so we compare only shares, ratios and changes, never currency amounts. Neither is profit or margin."),
    ("New customer: ", "no purchase in the 12 months before the first purchase, so the main comparison starts with the 2019-09 cohort. With a shorter history, lapsed customers look new (left censoring): a 6-month rule inflates new customers by 43–52% and next-month repurchase by about 2 points. The 6-month lookback from 2019-03 is kept only as a sensitivity check. RQ 1.2, RQ 1.3 and the impact sizing need up to a year of follow-up, so they use all first purchases from March 2019, the earlier definition; RQ 1.1 uses the 12-month rule."),
    ("Repurchase within N days: ", "counted only for customers who can be observed for N days after their first purchase, so late joiners are not counted as non-returners (right censoring)."),
    ("Clean cohorts: ", "for comparisons labelled \"before COVID\", only cohorts whose 90-day window ends before the 2020 closures (first purchase up to November 2019)."),
    ("Analysis tables: ", "from the 9.08 million purchases we built one table per question. RQ 1.1–1.3 use 646,685 new customers (451,476 with 90 days of follow-up). RQ 2.1 uses 675,387 customers grouped by their channel before the closures, RQ 2.2 uses 1,005,899 year-1 customers, and RQ 2.3 uses 1,346,520 buyers with a known age."),
    ("First basket: ", "the number of items in a customer's first purchase, grouped as 1, 2–3, 4–6 and 7+."),
    ("Lapsed: ", "bought in the first year of the data (2018-09-20 to 2019-09-19) and made no purchase in the second year; it is not permanent churn."),
])
doc.add_heading("3.3 Methods", level=2)
p("For each question we followed the course's method-selection steps: name the outcome and its type, decide what one row is, pick the starting method, and name the main trap. "
  "With hundreds of thousands of customers almost every p-value is near zero, so results are read by effect size (percentage points, odds ratios, Cramér's V, η²) and confidence intervals. The need for controls shows in the data: under-25s rose from 23.7% to 30.9% of new customers between March and November 2019, so a falling repurchase rate could simply reflect a younger mix. For model checks, the maximum VIF is 1.8 in the repurchase model and 2.1 in the lapse model, and robust (HC1) standard errors change no standard error by more than 2.3%. The ANOVA's equal-variance assumption fails (Levene p < 0.001), so we also ran a Kruskal–Wallis test. The repurchase model's explanatory power is low (AUC 0.59), so we use it to compare groups, not to predict individuals. We did not use lifetime-value models such as BG/NBD (Fader, Hardie & Lee, 2005), because the aim is diagnosis and prices are transformed. Validity is assessed with the types in Shadish, Cook & Campbell (2002).")
table([
    ["RQ", "Outcome (type) · row", "Method", "Main trap and how we handled it"],
    ["1.1", "Bought again within 90 days (yes/no) · one new customer", "Cohort rates; chi-square; binary logistic regression with first month, basket, channel, age, line", "Left censoring → 12-month lookback (6 months as a check); COVID → clean cohorts only"],
    ["1.2", "Days to second purchase (time, censored) · one new customer", "Kaplan–Meier survival curve; conditional 30-day return probability 1 − S(t+30)/S(t)", "Customers not yet back are censored, not dropped"],
    ["1.3", "Bought again within 90 days (yes/no) · one new customer", "Segment comparison by first-basket size and product group; same logistic model", "Seasonality and keen customers → consistency check across horizons and controls"],
    ["2.1", "Bought online during / after closures (yes/no) · one customer", "Prior-year baseline comparison (no control market, so not a difference-in-differences); chi-square", "No untreated market → compare with the same months a year earlier"],
    ["2.2", "No purchase in year 2 (yes/no) · one year-1 customer", "Customer-flow table; binary logistic regression controlling year-1 purchases, months observed, age", "Heavy buyers use both channels → control purchase frequency"],
    ["2.3", "In-store share (numeric) · one customer", "One-way ANOVA with η²; Kruskal–Wallis because the share is skewed", "Large n makes tiny gaps significant → read η²"],
], widths=[1.0, 4.3, 5.6, 5.6], caption="Analytical methods by research question", size=8.5)
doc.add_heading("3.4 Changes from the Phase 3 plan", level=2)
p("The Phase 4 instructions allow changes to methods if they are documented with a justification. These are ours:")
table([
    ["Change", "Phase 3 plan", "Now", "Why"],
    ["Figures recalculated", "Phase 1–2 figures from a preliminary audit", "All figures from the full 31.8M rows", "The audit read the first 1,000,000 rows, which cover only 20 Sep–11 Oct 2018, not a random sample"],
    ["New-customer definition", "First purchase = earliest date in the data", "No purchase in the 12 months before (from 2019-09); 6-month lookback as a check", "Earlier first purchases include customers who shopped before the data starts"],
    ["RQ 1.1 endpoint", "Compare cohorts across the period", "Endpoint 2019-11", "Later cohorts' 90-day windows overlap the 2020 closures"],
    ["RQ 1.2 measure", "Gaps between all purchases (median 22 days)", "First-to-second gap with Kaplan–Meier", "The question is about the first return; all gaps are dominated by frequent buyers"],
    ["RQ 1.3 outcome", "Ever bought again", "Bought again within 90 days, customers with 90 days of follow-up; basket size added", "\"Ever\" favours customers who started early"],
    ["RQ 2.1 view", "Monthly online share only", "Plus customer-level comparison with a prior-year baseline", "The share cannot show whether store customers waited, switched or left"],
    ["Formal tests", "Group comparisons", "Chi-square, logistic regression, ANOVA, Kruskal–Wallis", "To check that gaps are not explained by customer mix"],
], widths=[3.0, 3.8, 4.4, 5.3], caption="Changes from the Phase 3 proposal", size=8.5)
doc.add_heading("3.5 Tools", level=2)
p("All transaction work was done in Python 3, with pandas and numpy for data, statsmodels and scipy for the tests, and matplotlib for figures. We wrote the Kaplan–Meier estimator directly from its product formula. "
  "An Excel workbook (analysis/hm_eda_results.xlsx) holds the result tables and data lineage. The H&M reports were read from the PDFs, and every quoted statement was checked against its source page (analysis/hm_report_statements_full.csv).")

# ------------------------------------------------------------------ 4 findings
doc.add_heading("4. Findings", level=1)
p("Each subsection answers one of four questions, in the order the presentation follows: how much less new customers return (RQ 1.1), how long the chance to win them back lasts (RQ 1.2), what separates those who return (RQ 1.3), and whether store customers move online when stores close (RQ 2.1). RQ 2.2 and 2.3 support the recommendations. Before the questions, the descriptive statistics set the scene. Two thirds of transaction rows are womenswear (64.2%), 70.4% are online (channel 2), the median customer is 32 years old, and sales peak in June. A third of customers (32.9%) bought only once in two years and made 4.8% of sales, while the 7.8% who bought 20 or more times made 38.5%. "
  )
p("From October 2019 to February 2020 the sample's sales fell 7.5% year on year while group sales grew about 5%: buying customers fell 4.3% and items per visit fell 6.5%, while price per item rose 4.1% and visits per customer barely moved. "
  "Fewer customers and smaller baskets pointed us to the first questions below. New customers per month also appear to halve (from about 51,000 in March 2019 to 25,000 in February 2020), but much of that is left censoring: spring 2019 \"new\" customers can include existing customers returning after a long gap. From September 2019, when customers have more than 12 months of history, new customers still fall from about 29,000 to 25,000 a month. That covers only one autumn and winter with no prior-year comparison, so it may be seasonal. Next-month repurchase falls from 16.0% to 12.7% (January 2020), which is why the questions focus on repurchase.")

doc.add_heading("4.1 RQ 1.1 New-customer repurchase by first-purchase month", level=2)
p("New customers' 90-day repurchase rate fell from 35.8% (first purchase September 2019) to 31.0% (November 2019), a drop of 4.8 points (95% CI 4.0–5.5). The 30-day rate fell from 20.8% to 19.9%; the 365-day rate is 57.3% for September 2019, the only comparable cohort with a full year. By first-purchase channel the drop is 33.9% → 29.4% online and 40.1% → 34.8% in store.", bold_lead="Result. ")
figure("fig2_cohort.png", "90-day repurchase rate by first-purchase month. Red bars are the compared endpoints (2019-09, 2019-11); the palest bars have under 12 months of history and mix in lapsed customers; light grey bars overlap the 2020 closures. n = 24,626 to 52,127 per cohort.")
p("The three comparable cohorts differ significantly (2019-09 to 2019-11, χ²(2) = 170, p < 0.001, Cramér's V = 0.04). A logistic regression on 451,476 new customers controlling first-basket size, first channel, age and product line gives adjusted rates of 36.1% (September) and 31.6% (November 2019), so the decline is not just a change in who the new customers were.")
p("Before COVID, new customers in the sample were becoming less likely to make a second purchase, while H&M's reported sales were still growing (context only). This is an early signal consistent with, but not proof of, the retention concern in H&M's recent reports.", bold_lead="Meaning. ")
p("With a 6-month lookback from March 2019 the drop looks like 12.4 points (43.4% → 31.0%), but those cohorts mix in lapsed existing customers, so we lead with the 12-month figure. With three comparable cohorts, the fall could partly be seasonal. We tested the most obvious seasonal cause: Black Friday week (25–30 November 2019) brought 40% of the November cohort, at a 12% lower price per item and a 29.6% repurchase rate; without that week November is 32.0%, a drop of 3.8 points. Weekly rates sit at 34–37% through September and 31–33% from October, so most of the drop is one step at the turn of the month, and with no comparable September 2018 cohort a September-specific high cannot be ruled out (analysis/hm_seasonality_check.py). "
  "And the all-customer 90-day repeat rate in October–December 2019 was close to the year before (73.9% → 74.8%, 73.3% → 73.6%, 73.6% → 72.3%): the weakness is specific to new customers.", bold_lead="Caveats. ")

doc.add_heading("4.2 RQ 1.2 Time to the second purchase", level=2)
p("Kaplan–Meier estimates that 21.5% of new customers return by day 30, 35.8% by day 90 and 58.1% by day 365. The chance that a customer not yet back returns in the next 30 days is 10.6% at day 30, 6.8% at day 90 and about 3.6% by day 270, after which it flattens at 3.4–3.7%. "
  "Among new customers who returned, the median gap was 47 days and 80% came back within 154 days. The 58.1% covers all new customers from March 2019 with censoring, so it differs from the 365-day rates in RQ 1.3, which count only customers with a full year of follow-up, mostly earlier cohorts with higher rates.", bold_lead="Result. ")
figure("fig3_km.png", "Left: cumulative share returned (Kaplan–Meier). Right: chance of returning in the next 30 days for customers not yet back; the shaded band is days 30–90.")
p("There is no single cliff, but most of the decline happens in the first 90 days, so a reminder has to land between about day 30 and day 60. The Phase 3 figure of 22 days was the median gap between all consecutive purchases, which frequent buyers dominate; it does not describe the first return.", bold_lead="Meaning. ")
p("The curve shows when customers return, not when they are lost for good; a customer who has not returned by the end of the data may still return later.")

doc.add_heading("4.3 RQ 1.3 What turns a first purchase into a repeat purchase", level=2)
p("Repurchase rises steadily with the number of items in the first purchase: 32.4%, 35.9%, 38.2% and 40.7% at 90 days for 1, 2–3, 4–6 and 7+ items, and 58.1% to 65.2% at 365 days. "
  "By first product group the 90-day rate ranges from 29.2% (Nightwear) to 38.1% (Swimwear), a spread similar to basket size, but the spread narrows to 5.8 points at 365 days and the ranking changes; Swimwear's lead is most likely the June sale reaching spring buyers.", bold_lead="Result. ")
figure("fig4_basket.png", "Repurchase rate by number of items in the first purchase, new customers from March 2019 with full follow-up for each horizon.")
p("In the same logistic model, a first basket of 7+ items has 1.37 times the odds of a single item (95% CI 1.35–1.40); the adjusted predicted probability of repurchase rises from 33.5% to 40.8%. A store first purchase has 1.34 times the odds of an online one. "
  "The model's explanatory power is low (McFadden R² 0.016, AUC 0.59), so it shows the direction and size of differences but cannot pick out who will return.")
p("Among traits with several bands, basket size is the only one that is higher at every step, at every horizon and after controls (store first purchases also stay higher, but channel has two groups), which makes it a usable lever. Phase 3 expected everyday basics to convert best; they do not (Underwear 34.0%, Socks & Tights 32.8%).", bold_lead="Meaning. ")
p("A big first basket may mark a customer who already likes H&M rather than cause the return; only an experiment can separate the two.")

doc.add_heading("4.4 RQ 2.1 The 2020 store closures", level=2)
p("Online's share of rows rose to 85.4% in March–May 2020 (70.1% a year earlier) and 100% in April, then fell to 64.7% in June–August 2020, below 68.8% a year earlier. "
  "At customer level, only 19.8% of the 191,328 customers who used only stores before the closures bought online during them. After reopening, 55.4% bought again, against 47.3% for a group built the same way a year earlier (+8.1 points, 95% CI 7.8–8.4), and most of what they bought (77%) was back in stores. In April 2020, with every store shut, online made up 52% of the lost store sales, but 36 points of that came from new customers and only 14 points from existing store-only customers (omni customers added about 13 points and online-only customers about −11).", bold_lead="Result. ")
figure("fig5_online.png", "Monthly online share of transaction rows; the shaded band is March–May 2020.")
figure("fig6_shutdown.png", "Left: share of each pre-closure group that bought online during the closures. Right: share that bought after reopening, against the same months of 2019.")
p("Purchase behaviour during the closures differs by pre-closure channel type (χ²(2) = 51,121, V = 0.28). Online-only and omni customers were almost exactly at their baselines after reopening.")
p("Store customers did not switch online; they waited and came back, apparently with pent-up demand. The assumption behind store closures, that a closed store's customers follow it online, did not hold in 2020.", bold_lead="Meaning. ")
p("This was a temporary, chain-wide shutdown with reopening expected. Whether the same holds when a single store closes for good is an assumption, and the data has no store or country column to test it. 67,000 customers sit in both years' groups, so the interval is approximate.")

doc.add_heading("4.5 RQ 2.2 Store-only, online-only and omni customers", level=2)
p("Omni customers are 35.5% of customers but 67.7% of sales; spend per customer is 1.24 for omni, 0.37 for online only and 0.20 for store only. The gap comes from frequency (13.0 purchases vs about 3.1–3.2), not basket size: items per purchase are 3.98 online only, 3.45 omni and 2.72 store only. "
  "Of customers active in the first year, 11.4% of omni customers bought nothing in the second year, against 48.2% of online-only and 47.4% of store-only customers.", bold_lead="Result. ")
figure("fig7_lapse.png", "No purchase in year 2 by year-1 channel type, raw and adjusted (logistic regression on 1,005,899 customers).")
p("Before controls, single-channel customers have about 7 times the lapse odds of omni customers. Controlling year-1 purchases, months observed and age, the odds ratio falls to 1.32 (online only) and 1.37 (store only), 95% CI 1.30–1.40, and adjusted lapse rates are 32.5%, 37.1% and 37.7% (McFadden R² 0.26, AUC 0.83).")
p("Most of the single-channel lapse gap, about 31 of 36 points, is explained by single-channel customers buying less to begin with; about 5 points stay with the channel. Phase 3 expected omni customers to buy more per trip; they do not, they come more often. "
  "Store-only customers who became omni raised their spend by 79%, while those who stayed store-only lost 19%, but this is correlation.", bold_lead="Meaning. ")

doc.add_heading("4.6 RQ 2.3 Store dependence by age", level=2)
p("The in-store share of transaction rows is lowest at 25–34 (25.2%) and highest at 65+ (36.6%), in a U shape: 55–64 (32.5%) is below 16–24 (33.2%) and 45–54 (33.3%). Customers aged 65+ pay 18.8% more per item (a price, not a margin) but have half the spend per customer of 25–34 (0.41 vs 0.83), and customers aged 16–34 are 55.3% of buyers with a known age.", bold_lead="Result. ")
figure("fig8_age.png", "In-store share of transaction rows by age band (rows with no age, 0.4%, excluded).")
p("A one-way ANOVA of each customer's in-store share across age bands is significant (F = 657) but age explains only 0.2% of the variation (η² = 0.002); Kruskal–Wallis agrees.")
p("Only 65+ supports the Phase 2–3 claim that older shoppers rely on stores, and the effect is small. Age differences are too small to target a closure programme by age, and not a reason to keep stores.", bold_lead="Meaning. ")

doc.add_heading("4.7 Synthesis: what the findings say about H&M's stagnation", level=2)
p("The issues are about 2023–2025, but the transaction data ends in 2020, so we present it as an early signal in four steps. "
  "(1) Today: group sales flat since FY2023 and 1,053 fewer stores between FY2019 Q4 and FY2026 Q3. "
  "(2) Earlier: while the group grew 4–8% a quarter, new customers in the sample were already less likely to return (RQ 1.1), and customers bought fewer items per visit. "
  "(3) H&M reported fast growth in loyalty members over the same period (from 35 million in FY2019 Q1 to about 107 million in the FY2020 full-year report, more than 114 million in the Annual Report 2020), which says nothing about whether those members came back. "
  "(4) The boundary: in the same quarters the sample's sales fell while group sales grew, and the sample is 70% online against 14.5–28% for the group in the same years. "
  "So we claim that the sample's new customers became less likely to return, not that this caused the group's stagnation; testing that link needs H&M's internal data after 2020.")

# ------------------------------------------------------------------ 5 recommendations
doc.add_heading("5. Recommendations", level=1)
p("Each recommendation is tied to a finding, ranked by expected impact relative to cost (which here also runs from lowest to highest cost), and starts as a pilot with a control group, because every gap above is correlational. Scope: the data shows where H&M should act (the first 90 days, the first basket, customers of closing stores); the specific tactics are hypotheses drawn from retail practice. Published field studies support their direction. In randomised email tests, even a personalised subject line raised opening and leads (Sahni, Wheeler & Chintagunta, 2018). Free-shipping thresholds raised order size but could be unprofitable (Lewis, Singh & Fay, 2006), so the test also tracks margin and repurchase. In one manufacturer's data, multichannel shoppers bought more (Kumar & Venkatesan, 2005); this is a correlation, and in our data most of it is purchase frequency (Section 4.5). Buy-online-pick-up-in-store brought more store visits and store sales (Gallino & Moreno, 2014). H&M's own market and competitor data were beyond this project, so the pilots decide whether the tactics work for H&M.")
table([
    ["Rank", "Action", "Evidence", "Cost and doability", "Primary metric", "Test"],
    ["1", "Second-purchase prompt (app/email) between day 30 and 60: personalised picks, time-limited offer", "RQ 1.1, 1.2: return chance falls to about a third between day 30 and day 270; repurchase falling across cohorts", "Low: existing CRM and member contacts; cost = discount on redeemed offers", "90-day repurchase", "Random holdout of new members, with timing arms at day 30, 60 and 90"],
    ["2", "Grow the first basket: outfit bundles, 'complete the look', free-shipping threshold", "RQ 1.3: 32.4% → 40.7%; OR 1.37 after controls", "Low to medium: recommendation engine exists; margin cost of bundles", "Items in first basket; 90-day repurchase", "Bundle offer or shipping threshold shown at random to first-time buyers; judged on the offer's effect (intention to treat), since basket size itself is confounded by keen, high-spending customers"],
    ["3", "Before a store closes, convert its store-only customers: app sign-up, click-and-collect and returns at the nearest store", "RQ 2.1: only 19.8% went online in 2020; RQ 2.2: +5 points lapse for single-channel", "Medium: staff time and logistics at nearby stores", "12-month retention of the closed store's customers", "Closing stores assigned to the programme or not; with about 160 closures a year this is a quasi-experiment (staggered rollout, difference-in-differences), not a full randomised test"],
], widths=[0.9, 3.3, 3.3, 2.8, 2.2, 4.0], caption="Ranked recommendations", size=8.5)
doc.add_heading("5.1 Sizing the return", level=2)
p("We followed 292,217 new customers who first bought between March and September 2019 for a full year. Those who returned within 90 days had almost the same first purchase as those who did not (0.113 vs 0.103). Their first-year spend, however, was 0.49 against 0.18, 2.7 times higher. "
  "Each additional point of 90-day repurchase therefore adds about 1% to a new cohort's first-year spend; because customers first seen from March 2019 made 28.4% of the sample's last-year sales, that is about 0.3% of total sample sales.")
table([
    ["Uplift in 90-day repurchase", "New-customer first-year spend", "Total sample sales"],
    ["+1 point", "+1.0%", "about +0.3%"],
    ["+3 points (planning case)", "+3.1%", "about +0.9%"],
    ["+5 points (back to the September 2019 level)", "+4.9%", "about +1.4%"],
], widths=[6.5, 5.0, 5.0], caption="Impact scenarios for recommendation 1 (sample ratios, upper bound)")
p("Return on investment is ΔRevenue − Cost, with ΔRevenue = N(new) × Δp(90) × V(second purchase). Prices are transformed, so V has to be translated with H&M's reported revenue and customer counts, which is an assumption. "
  "These figures are an upper bound: customers brought back by an offer may spend less than those who return on their own. The A/B test measures the real uplift and the cost of redeemed offers, which together give ROI.")
p("If the sample ratio held for the group, which is an assumption, +3 points would be about 0.9% of FY2019 net sales of SEK 232.8 billion, or about SEK 2.1 billion of sales. At the FY2019 gross margin of 52.6%, that is about SEK 1.1 billion of gross profit a year, before the cost of redeemed offers. The prompt pays for itself as long as the offers it redeems cost less than that, which the test measures directly. Recommendations 2 and 3 are not sized in money. The basket effect is confounded by keen customers, and the closure effect rests on a temporary shutdown, so any figure would be a guess. Their ranking rests on cost and on the strength of the evidence, and the pilots will give the first estimates.", bold_lead="Illustration in money. ")
p("The scale-up threshold is +2 points, so each group needs about 8,500 new customers (31% baseline, 5% level, 80% power; +3 points would need about 3,800): one to two months to enrol and three to observe at H&M's scale. Decision rule: scale if the uplift is at least 2 points and covers the cost of redeemed offers; also watch margin, returns and unsubscribes. The test measures the effect of the offer, which is what H&M would roll out.", bold_lead="Test design. ")
doc.add_heading("5.2 Feasibility and broader implications", level=2)
bullets([
    ("Why recommendation 1 comes first: ", "it reuses systems H&M already runs (member app, email), its timing comes directly from RQ 1.2, and it can be switched off if the test fails."),
    ("Why recommendation 3 is sized small: ", "after controls only about 5 points of the single-channel lapse gap remain. The 2020 evidence also comes from a temporary closure, after which store-only customers came back (+8.1 points), so the loss from a permanent closure is assumed, not observed. It is still worth testing because each permanent closure is irreversible."),
    ("Risks to manage: ", "offers can teach customers to wait for discounts and cut margin, and customers won with deeper discounts tend to repeat less (Lewis, 2006). The tests therefore track full-price share and margin as well as repurchase. CRM messages need marketing consent and must follow privacy rules. Converting customers at closing stores also adds work for staff at nearby stores, which the pilot has to cost."),
    ("Organisational impact: ", "the three tests share one metric family (repurchase and retention), so they can run in one experimentation programme and inform how H&M reports customer health; today its reports give member counts but no repurchase rate."),
    ("A rule to reject our hypothesis: ", "if H&M's internal data shows that 90-day repurchase of 2023–2025 cohorts has recovered to early-2019 levels, the retention signal is not the driver of today's stagnation and recommendation 1 should be deprioritised."),
])

# ------------------------------------------------------------------ 6 reflection
doc.add_heading("6. Reflection", level=1)
p("Each item below is written as what happened, how we handled it, and the lesson for the next project.")
table([
    ["Challenge", "What happened", "How we handled it", "Lesson"],
    ["A non-random early sample", "Phase 1–2 figures came from the first 1,000,000 rows, which cover only 20 Sep–11 Oct 2018 (214,936 customers; a random sample of that size has about 499,000)", "Recomputed every figure on the full data", "Check the date range and customer count of any subset; sample randomly"],
    ["Censoring at both ends", "Customers first seen early may be old customers; late joiners have not had time to return; later cohorts overlap COVID", "12-month lookback with a 6-month check, denominators limited to customers with full follow-up, Kaplan–Meier, clean-cohort endpoint", "Decide what each customer could have done in the window before counting"],
    ["Our own expectations", "Basics did not convert best; omni customers do not buy more per trip; 55–64 are not store-reliant", "Reported as findings and corrected the Phase 2–3 wording", "Treat expected outcomes as hypotheses"],
    ["Mix and causation", "Big gaps (lapse odds of 7) shrank to 1.3 after controlling purchase frequency", "Logistic regression with controls; recommendations start as A/B tests", "Ask who the customers in each group are before reading a gap as an effect"],
    ["Sample vs group", "Sample is 70% online vs 14.5–28% for the group; its sales fell while group sales grew", "Claims limited to direction inside the sample; levels from H&M's reports", "Benchmark a sample against official totals early"],
    ["Time gap", "The issues are 2023–2025; the data ends in 2020", "Framed as an early signal with a rejection rule", "State the period each claim is about"],
    ["A thin headline", "The 4.8-point drop rests on three cohorts, and November includes Black Friday", "Checked weekly rates and removed Black Friday week (3.8 points remain); reported the range and the seasonality caveat", "Stress-test the one number the story rests on before building on it"],
    ["Large n", "Almost every p-value was near zero", "Read effect sizes (V, η², odds ratios) and intervals", "Significance is not importance"],
], widths=[2.8, 4.6, 4.6, 4.5], caption="Challenges, how they were handled, and lessons", size=8.5)
doc.add_heading("6.1 Limitations", level=2)
bullets([
    "The Kaggle data is a sample of H&M members that leans online; levels such as a 31% repurchase rate are not H&M-wide figures.",
    "Prices are transformed, so sales are relative and ROI in currency needs outside figures and an experiment.",
    "Channel 2 = online is an assumption, well supported by April 2020.",
    "There is no store, country, promotion or returns data, so permanent closures and discount-driven first purchases cannot be tested.",
    "Membership and newsletter fields are snapshots at the end of the data, so they were not used as first-purchase features.",
    "With only three comparable new cohorts (2019-09 to 2019-11), the RQ 1.1 decline could be partly seasonal.",
    "The recommended tactics (offers, bundles, click-and-collect) are supported in direction by published field studies but not by H&M's own market or competitor data; only the pilots can establish whether they work for H&M.",
])
doc.add_heading("6.2 Lessons and use of AI", level=2)
p("Three lessons carry to future analytics work. First, define the observation window before computing any rate; most of our corrections fixed the window; the arithmetic was rarely wrong. "
  "Second, run the formal test even when the chart looks obvious; the channel-lapse result changed from \"half of single-channel customers lapse\" to \"they mostly buy less\". "
  "Third, keep official statements and our own data apart: we extracted 952 statements from H&M's reports, checked each summary against its source page, and marked every assumption and estimate in the presentation where it occurs.")
p("Code and drafts were produced with an AI assistant (Claude). Several of its errors were caught in review, including a wrong observation window, partial months in a comparison and a mislabelled survival-curve value; "
  "every figure in this report was re-derived from the scripts and checked against the aggregate outputs before use.")
doc.add_heading("6.3 Response to the Phase 1–3 feedback", level=2)
p("The instructor's feedback on Phases 1–3 raised eight points. Each is answered in this report as follows.")
bullets([
    ("Higher item prices are not higher margins. ", "Sales are a sum of transformed prices, relative only and never profit or margin; the 65+ price premium is stated as a price, and ROI is left to the A/B tests (Sections 3.2, 5.1, RQ 2.3)."),
    ("The sample's online share is not H&M's. ", "We compare direction inside the sample and take levels only from H&M's reports; group sales growth appears only as context (Sections 3.1, 4.7, 6.1)."),
    ("2018–2020 data vs 2025–2026 issues. ", "The link is a working hypothesis with a rejection rule: if 2023–2025 cohorts have recovered, it is rejected (Sections 4.7, 5.2)."),
    ("Purchase gaps do not show when a customer is lost for good. ", "We use \"lapsed\" (no purchase in the next year) instead of churn, and read the survival curve only as time to return (RQ 1.2, RQ 2.2)."),
    ("Individual store closures are not in the data. ", "Only the temporary 2020 shutdown is analysed; carrying the result to permanent closures is stated as an assumption (RQ 2.1, Section 5)."),
    ("Define first-time customers, retention and baskets. ", "Section 3.2 defines each, together with the analysis tables they produce."),
    ("Focus on a few well-executed analyses. ", "Four questions carry the argument (RQ 1.1–1.3, 2.1); RQ 2.2 and 2.3 only support the recommendations (Section 4)."),
    ("Keep data, estimates and assumptions apart. ", "The presentation marks assumptions and estimates where they occur, and so does this report (impact scenarios in Section 5.1; channel and price assumptions in Section 3.2)."),
])

# ------------------------------------------------------------------ 7 conclusion
doc.add_heading("7. Conclusion and Next Steps", level=1)
p("The clearest signal in H&M's transaction data is that new customers were becoming less likely to make a second purchase in 2019, while the group was still growing, and that the window to change this is the first 90 days. "
  "The size of the first basket is the most consistent marker of a returning customer. When stores closed in 2020, store customers waited rather than moving online, so a closing store's customers should not be assumed to follow it online.")
bullets([
    "Run the three A/B tests in Section 5, starting with the day 30–60 second-purchase prompt.",
    "Add store-level, promotion and returns data to test permanent closures and discount-driven first purchases.",
    "Repeat the cohort analysis on 2021–2025 cohorts with H&M's internal data to test the link to today's stagnation.",
])

# ------------------------------------------------------------------ appendices
# appendices follow the conclusion on the same page to stay within 15 pages
doc.add_heading("Appendix A. Statistical outputs", level=1)
table([
    ["Model", "Row / dependent", "n", "Fit", "Key estimates (95% CI)"],
    ["M1 logistic", "New customer · repurchase within 90 days", "451,476 (165,855 events)", "LR χ²(26) = 9,494; McFadden R² 0.016; AUC 0.59; max VIF 1.8", "First month 2019-11 vs 2019-03 OR 0.61 (0.59–0.63); 2019-09 OR 0.75 (0.73–0.77); basket 7+ vs 1 OR 1.37 (1.35–1.40); 4–6 OR 1.24; 2–3 OR 1.15; store vs online OR 1.34 (1.32–1.35); both OR 2.49"],
    ["M2 logistic", "Year-1 customer · no purchase in year 2", "1,005,899 (365,979 events)", "LR χ²(10) = 346,750; McFadden R² 0.26; AUC 0.83; max VIF 2.1", "Online only vs omni OR 1.32 (1.30–1.34); store only OR 1.37 (1.35–1.40); unadjusted 7.21 and 6.98; log year-1 purchases OR 0.18"],
    ["T1 chi-square", "Clean cohorts 2019-03 to 2019-11 × repurchase", "9 cohorts", "χ²(8) = 3,143", "Cramér's V 0.09; 2019-09 minus 2019-11 = 4.8 points (4.0–5.5), the headline (2019-09 to 11: χ²(2) = 170, V = 0.04); 2019-03 minus 2019-11 = 12.4 (11.7–13.0), 6-month sensitivity"],
    ["T2 chi-square", "Pre-closure channel type × bought online in closures", "675,387 customers", "χ²(2) = 51,121", "Cramér's V 0.28; 19.8% / 36.2% / 55.7%"],
    ["T3 difference", "Store-only customers bought after reopening", "191,328 vs 222,848", "", "55.4% vs 47.3%: +8.1 points (7.8–8.4)"],
    ["T4 ANOVA", "Customer in-store share × age band", "1,346,520", "F = 657; Kruskal–Wallis H = 743", "η² = 0.002"],
], widths=[2.2, 3.6, 2.6, 3.6, 4.5], caption="Model and test summary; every odds ratio, fit statistic and test output is in analysis/hm_tests_results.json; robust (HC1) standard errors change no SE by more than 2.3%", size=8)
doc.add_heading("Appendix B. Formulas", level=1)
bullets([
    "90-day repurchase rate (cohort m) = customers first buying in month m who buy again within 90 days ÷ customers first buying in m who can be observed for 90 days.",
    "Kaplan–Meier: S(t) = Π (1 − dᵢ/nᵢ) over days up to t, where dᵢ returned on day i and nᵢ had not returned and were still observed; 30-day conditional return probability = 1 − S(t+30)/S(t).",
    "Odds ratio = [p₁/(1 − p₁)] ÷ [p₀/(1 − p₀)]; adjusted rate = mean predicted probability with every customer set to the group (g-computation).",
    "Cramér's V = √[χ² ÷ (n × (min(rows, columns) − 1))]; η² = between-group sum of squares ÷ total sum of squares.",
    "Sales decomposition: sales = customers × visits per customer × items per visit × price per item, each compared with the same months a year earlier.",
])
doc.add_heading("Appendix C. Files to reproduce the analysis", level=1)
p("All files are in the project repository; the raw Kaggle data is not redistributed and must be downloaded from Kaggle under its terms.")
bullets([
    "Project repository (code, workbook, aggregates, report and deck): https://github.com/underthesun7213/social-data",
    "Raw data (transactions_train.csv, customers.csv, articles.csv): https://www.kaggle.com/competitions/h-and-m-personalized-fashion-recommendations/data",
    "H&M Group reports: https://hmgroup.com/investors/reports/",
])
p("Files in the repository:", after=2)
bullets([
    "analysis/hm_eda_cycle1.py, analysis/hm_eda_cycle2.py: cohorts, Kaplan–Meier, channel and closure analyses.",
    "analysis/hm_tests.py → analysis/hm_tests_results.json: chi-square, logistic regressions, ANOVA.",
    "analysis/hm_seasonality_check.py: weekly repurchase rates and the Black Friday check (RQ 1.1).",
    "analysis/hm_cohort_by_channel.py, hm_history_artefact.py: cohort drop by first-purchase channel, and the short-history check on 'new' customers (RQ 1.1).",
    "analysis/hm_closure_shift.py, hm_channel_split.py: whose store sales moved online in spring 2020, and channel splits (RQ 2.1–2.2).",
    "analysis/hm_age_sales.py: sales, spend and in-store share by age band (RQ 2.3).",
    "analysis/hm_report_corpus.py, hm_report_offering.py: profile of the 43 H&M reports and how they discuss the customer offering.",
    "analysis/hm_profile.py: column profile and descriptive statistics (aggregates in data/profile/).",
    "analysis/hm_eda_results.xlsx: result tables, charts and the L_Lineage sheet mapping every figure to its source.",
    "analysis/hm_report_quarterly.csv, hm_report_statements_full.csv, hm_report_statements_essential.csv: figures and verified statements from 43 H&M reports.",
    "report/phase4/make_figs.py, make_report.py: this report's figures and document.",
])
doc.add_heading("Appendix D. References", level=1)
bullets([
    "Fader, P. S., Hardie, B. G. S. & Lee, K. L. (2005). \"Counting your customers\" the easy way. Marketing Science, 24(2), 275–286.",
    "Gallino, S. & Moreno, A. (2014). Integration of online and offline channels in retail: The impact of sharing reliable inventory availability information. Management Science, 60(6), 1434–1451.",
    "H&M Group (2022). H&M Personalized Fashion Recommendations [dataset]. Kaggle. https://www.kaggle.com/competitions/h-and-m-personalized-fashion-recommendations/data",
    "H&M Group. Annual reports FY2018–FY2025; full-year reports FY2018–FY2025; quarterly reports FY2018–FY2026 Q3. https://hmgroup.com/investors/reports/",
    "Kaplan, E. L. & Meier, P. (1958). Nonparametric estimation from incomplete observations. Journal of the American Statistical Association, 53(282), 457–481.",
    "Kumar, V. & Venkatesan, R. (2005). Who are the multichannel shoppers and how do they perform? Journal of Interactive Marketing, 19(2), 44–62.",
    "Lewis, M. (2006). Customer acquisition promotions and customer asset value. Journal of Marketing Research, 43(2), 195–203.",
    "Lewis, M., Singh, V. & Fay, S. (2006). An empirical study of the impact of nonlinear shipping and handling fees on purchase incidence and expenditure decisions. Marketing Science, 25(1), 51–64.",
    "Sahni, N. S., Wheeler, S. C. & Chintagunta, P. (2018). Personalization in email marketing: The role of noninformative advertising content. Marketing Science, 37(2), 236–258.",
    "Shadish, W. R., Cook, T. D. & Campbell, D. T. (2002). Experimental and Quasi-Experimental Designs for Generalized Causal Inference. Houghton Mifflin.",
])

doc.save(OUT)
import subprocess
subprocess.run(["powershell", "-NoProfile", "-ExecutionPolicy", "Bypass", "-File", str(HERE / "update_toc.ps1"), "-Path", str(OUT)], check=True)
print("wrote", OUT)
