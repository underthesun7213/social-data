"""How H&M talks about improving its 'customer offering', and what it does and does not break down.

Inputs: data/hm/reports/*/*.pdf. Output: data/profile/analysis_report_offering.json (counts only).

1. targets   : what H&M says it will improve. Sentences with an improvement verb in the management
               commentary (first 6 pages of every interim and full-year report), counted by target.
2. evidence  : of the sentences that say the customer offering will be improved, how many carry a figure.
3. disclosed : which parts of the 'offer' are broken down with numbers anywhere in the 43 reports.
4. attribution: in management commentary, sentences that explain a good or a bad result, and how
               often they name the offering or external factors as the cause.
All counts come from keyword rules, so they are approximate; the sentences behind the attribution
counts that name the offering were read by hand.
"""

import glob
import json
import re
from collections import Counter, defaultdict
from pathlib import Path

import pymupdf

ROOT = Path(__file__).resolve().parent.parent
REPORTS = ROOT / "data" / "hm" / "reports"

VERB = r"\b(?:improv\w*|strengthen\w*|enhanc\w*|develop\w*|elevat\w*|upgrad\w*|invest\w*|focus\w*|priorit\w*|optimi[sz]\w*)\b"
TARGETS = {
    "digital / tech": r"digital|tech(?:nology)?\b|\bai\b",
    "customer / shopping experience": r"(?:customer|shopping) experience",
    "customer offering": r"customer offering",
    "cost efficiency": r"cost (?:efficiency|control)|costs?\b",
    "store portfolio": r"store portfolio|store optimi",
    "sustainability": r"sustainab|climate|emission",
    "assortment / product": r"assortment|product offering|collections?\b",
    "brand": r"\bbrands?\b",
    "supply chain": r"supply chain",
    "gross margin": r"gross margin",
    "inventory": r"inventory|stock-in-trade",
}
OFF_IMP = r"improv|strengthen|develop|enhanc|upgrad|invest|work(?:ing)? on|focus on|continue to|further|step up|elevat|sharpen|accelerat"
FIGURE = r"\d+(?:[.,]\d+)?\s*(?:%|percent|per cent|percentage points?)"
DISCLOSED = {
    "stock-in-trade as % of sales": r"stock-in-trade[^.]{0,80}?\d+(?:[.,]\d+)?\s*percent",
    "markdowns with a figure": r"markdowns?[^.]{0,120}?\d+(?:[.,]\d+)?\s*(?:percentage points?|percent|%)",
    "full-price sales with a figure": r"full[- ]price sales[^.]{0,80}?\d+(?:[.,]\d+)?\s*(?:percent|%)",
    "sell-through rate": r"sell[- ]through",
    "number of options / styles": r"number of (?:options|styles)",
    "price index vs competitors": r"price index|relative price",
    "stock-outs / availability rate": r"out[- ]of[- ]stock|stock[- ]?out|availability rate",
    "conversion rate": r"conversion rate",
    "customer satisfaction / NPS figure": r"customer satisfaction[^.]{0,80}?\d|net promoter|\bnps\b",
    "repurchase / retention rate": r"retention rate|repeat purchase|purchase frequency",
}
GOOD = r"positively (?:affected|impacted)|sales increased|increase in (?:sales|operating profit|profit)|(?:higher|improved|stronger|strengthened|increased) (?:sales|gross margin|operating profit|operating margin|result|profit)|best (?:result|profit)"
BAD = r"negatively (?:affected|impacted)|weaker (?:sales|demand|gross margin)|sales decreased|decrease in (?:sales|operating profit|profit)|(?:lower|weaker|reduced) (?:sales|operating profit|gross margin|operating margin|profit|demand)|sales (?:fell|declined)"
EXTERNAL = r"external factors|weather|currency effects|exchange rate|(?:stronger|more expensive) (?:us )?dollar|freight|calendar|inflation|pandemic|covid|corona|geopolit|macroeconomic|purchasing power|interest rates|tariff|black friday"
OFFER = r"customer offering|collections?\b|assortment|product offering"


def sentences(text):
    return re.split(r"(?<=[.!?])\s+", " ".join(text.split()).replace("­", "").lower())


def main():
    targets, targets_fy, n_improve = Counter(), defaultdict(Counter), 0
    off_imp, off_imp_fig, off_fig_examples = 0, 0, []
    disclosed, disclosed_reports = Counter(), Counter()
    attr = Counter()
    for f in sorted(glob.glob(str(REPORTS / "*" / "*.pdf"))):
        doc = pymupdf.open(f)
        kind = Path(f).parent.name
        fy = "FY" + re.search(r"(\d{4})", Path(f).name).group(1)
        full = " ".join(p.get_text() for p in doc)
        for k, pat in DISCLOSED.items():
            n = len(re.findall(pat, " ".join(full.split()), re.I))
            disclosed[k] += n
            disclosed_reports[k] += bool(n)
        for sen in sentences(full):
            if "customer offering" in sen and re.search(OFF_IMP, sen):
                off_imp += 1
                if re.search(FIGURE, sen):
                    off_imp_fig += 1
                    off_fig_examples.append(f"{kind}/{Path(f).name}: {sen[:160]}")
        if kind == "annual":
            continue
        head = " ".join(p.get_text() for p in doc.pages(0, min(6, doc.page_count)))
        for sen in set(sentences(head)):
            if re.search(VERB, sen):
                n_improve += 1
                for k, pat in TARGETS.items():
                    if re.search(pat, sen):
                        targets[k] += 1
                        targets_fy[fy][k] += 1
            g, b = bool(re.search(GOOD, sen)), bool(re.search(BAD, sen))
            if g != b:
                side = "good" if g else "bad"
                attr[(side, "n")] += 1
                attr[(side, "offering")] += bool(re.search(OFFER, sen))
                attr[(side, "external")] += bool(re.search(EXTERNAL, sen))
    out = {
        "targets": {"improvement_sentences": n_improve, "count": dict(targets.most_common()),
                    "top_by_fy": {y: targets_fy[y].most_common(3) for y in sorted(targets_fy)}},
        "evidence": {"offering_improve_sentences": off_imp, "with_a_figure": off_imp_fig, "examples": off_fig_examples},
        "disclosed": {k: {"hits": disclosed[k], "reports": disclosed_reports[k]} for k in DISCLOSED},
        "attribution": {side: {"sentences": attr[(side, "n")], "name_offering": attr[(side, "offering")],
                               "name_external": attr[(side, "external")]} for side in ["good", "bad"]},
    }
    path = ROOT / "data" / "profile" / "analysis_report_offering.json"
    path.write_text(json.dumps(out, indent=1, ensure_ascii=False), encoding="utf-8")
    print(json.dumps(out, indent=1, ensure_ascii=False))


if __name__ == "__main__":
    main()
