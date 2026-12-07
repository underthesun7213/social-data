"""Profile the H&M report corpus: what we collected, what H&M writes about, and what it never reports.

Inputs: data/hm/reports/*/*.pdf (43 PDFs) and analysis/hm_report_statements_full.csv (952 statements).
Output: data/profile/analysis_report_corpus.json (counts only).

- corpus: reports and pages by type
- topics: statement counts by topic group, overall and by fiscal year
- keywords: whole-text search (all pages, not only the extracted statements) for
  customer-retention measures, so the "no repurchase rate" claim does not rest on our own selection
"""

import glob
import json
import re
from pathlib import Path

import pandas as pd
import pymupdf

ROOT = Path(__file__).resolve().parent.parent
REPORTS = ROOT / "data" / "hm" / "reports"

GROUP = {
    "store_network": "stores", "omnichannel": "channels", "online_channel": "channels",
    "sales_performance": "sales", "customer_base": "customers", "customer_loyalty": "customers",
    "membership_program": "customers", "macro_risk": "macro", "pricing_markdown": "price & markdown",
    "inventory": "inventory", "covid": "covid", "cost_efficiency": "other", "other": "other",
    "product_assortment": "other", "brand_portfolio": "other", "market_expansion": "other", "sustainability": "other",
}
KEYWORDS = {
    "retention": r"customer retention|retain(?:ing)? (?:our )?customers|retention rate",
    "churn": r"\bchurn",
    "repeat purchase": r"repeat (?:purchase|customer|buyer)",
    "purchase frequency": r"purchase frequency|frequency of purchase|purchasing frequency",
    "lapsed / inactive": r"\blapsed\b|inactive (?:customers|members)",
    "returning customers": r"returning customers",
    "repurchase (any use)": r"repurchas\w*",
    "loyalty programme": r"loyalty programme|loyalty program|H&M Club|membership",
}
SHARE_CTX = r"share|buy-?back|own shares|capital|authori"
# tone of each sentence that contains "customer offering" (simple keyword rules; checked by reading the FY2023-26 sentences)
OFF_NEG = r"not (?:been )?(?:well|sufficient|good enough)|weak|disappoint|did not|didn.t|lack|less (?:attractive|relevant)|not .{0,20}relevant|challeng|problem"
OFF_IMP = r"improv|strengthen|develop|enhanc|upgrad|invest|work(?:ing)? on|focus on|continue to|further|step up|elevat|sharpen|accelerat"
OFF_POS = r"well[- ]received|appreciat|strong(?:er)? customer offering|attractive|positive|successful|reception|liked|popular|good response"
# collocation: the word right after "customer(s)", function words dropped
STOP = set("and to in the of a with who are is can will have as that for at on by was we more be an do it from also all both want "
           "through or has had not into were their our there use around even find which make makes always move wherever paying "
           "achieve locate new rate".split())


def main():
    corpus, hits, files_hit, repurchase_ctx = [], {k: 0 for k in KEYWORDS}, {k: 0 for k in KEYWORDS}, {"share buyback": 0, "other": 0}
    colloc, colloc_fy = {}, {}
    offering = {"total": 0, "by_tone": {}, "improve_by_fy": {}}
    for f in sorted(glob.glob(str(REPORTS / "*" / "*.pdf"))):
        doc = pymupdf.open(f)
        text = " ".join(" ".join(p.get_text() for p in doc).split())
        kind = Path(f).parent.name
        fy = re.search(r"(\d{4})", Path(f).name).group(1)
        low = re.sub(r"[’']s\b", "", text.lower())
        for m in re.finditer(r"\bcustomers?(?:[’']s?)?\s+([a-z\-]+)", low):
            w = m.group(1)
            if w in STOP:
                continue
            colloc[w] = colloc.get(w, 0) + 1
            colloc_fy.setdefault(w, {}).setdefault("FY" + fy, 0)
            colloc_fy[w]["FY" + fy] += 1
        corpus.append({"type": kind, "file": f"{kind}/{Path(f).name}", "pages": doc.page_count, "words": len(text.split())})
        for pg in doc:
            pt = " ".join(pg.get_text().split()).replace("\u00ad", "")
            for m in re.finditer(r"customer(?:s’|s'|’s)?\s+offering", pt, re.I):
                a = pt.rfind(". ", 0, m.start()); a = 0 if a < 0 else a + 2
                b = pt.find(". ", m.end()); b = len(pt) if b < 0 else b + 1
                sent = pt[a:b].lower()
                tone = "risk / cost" if re.search(OFF_NEG, sent) else "improve" if re.search(OFF_IMP, sent) else "positive" if re.search(OFF_POS, sent) else "strategy / governance"
                offering["total"] += 1
                offering["by_tone"][tone] = offering["by_tone"].get(tone, 0) + 1
                if tone == "improve":
                    offering["improve_by_fy"]["FY" + fy] = offering["improve_by_fy"].get("FY" + fy, 0) + 1
        for k, pat in KEYWORDS.items():
            m = list(re.finditer(pat, text, re.I))
            hits[k] += len(m)
            files_hit[k] += bool(m)
            if k == "repurchase (any use)":
                for x in m:
                    ctx = text[max(0, x.start() - 120): x.end() + 120]
                    repurchase_ctx["share buyback" if re.search(SHARE_CTX, ctx, re.I) else "other"] += 1
    c = pd.DataFrame(corpus)
    st = pd.read_csv(ROOT / "analysis" / "hm_report_statements_full.csv")
    st["group"] = st["topic"].map(GROUP)
    st["fy"] = st["fiscal_period"].str[:6]
    cust = st[st["group"] == "customers"]
    out = {
        "corpus": {
            "by_type": c.groupby("type").agg(reports=("file", "size"), pages=("pages", "sum"), mean_pages=("pages", "mean")).round(1).reset_index().to_dict("records"),
            "reports": len(c), "pages": int(c["pages"].sum()), "words": int(c["words"].sum()),
        },
        "statements": {
            "total": len(st), "by_kind": st["kind"].value_counts().to_dict(),
            "verification": st["verification"].value_counts().to_dict(),
            "overlap_kaggle_period": int((st["overlaps_kaggle_period"] == "Y").sum()),
        },
        "topic_groups_pct": (st["group"].value_counts(normalize=True) * 100).round(1).to_dict(),
        "topic_groups_by_fy": pd.crosstab(st["group"], st["fy"]).to_dict(),
        "customer_statements": {"total": len(cust), "by_topic_kind": pd.crosstab(cust["topic"], cust["kind"]).to_dict()},
        "keywords": {k: {"hits": hits[k], "reports": files_hit[k]} for k in KEYWORDS},
        "repurchase_context": repurchase_ctx,
        "customer_next_word": {
            "total": sum(colloc.values()),
            "top": dict(sorted(colloc.items(), key=lambda kv: -kv[1])[:20]),
            "absent": {w: colloc.get(w, 0) for w in ["retention", "lifetime", "frequency", "churn", "repurchase", "return"]},
            "loyalty_by_fy": colloc_fy.get("loyalty", {}),
        },
        "customer_offering_sentences": offering,
    }
    path = ROOT / "data" / "profile" / "analysis_report_corpus.json"
    path.write_text(json.dumps(out, indent=1, ensure_ascii=False), encoding="utf-8")
    print(json.dumps({k: out[k] for k in ["customer_next_word", "customer_offering_sentences"]}, indent=1))
    print(pd.crosstab(st["group"], st["fy"]))


if __name__ == "__main__":
    main()

