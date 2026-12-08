"""How much does a short pre-purchase history inflate 'new' customers and their repurchase?

The data start 2018-09-20, so a customer first seen in 2019-03 has only ~6 months of history: someone who
last bought in, say, 2018-06 looks new. Test on cohorts that have 12+ months of history (2019-09 to 2020-01):
'new6'  = no purchase in the 6 months before (what a 2019-03 cohort can check)
'new12' = no purchase in the 12 months before (the clean definition)
The gap new6 - new12 = lapsed customers who would be miscounted as new with only 6 months of history.
Output: data/profile/analysis_history_artefact.json (aggregates only).
"""
import json
from pathlib import Path

import pandas as pd

ROOT = Path(__file__).resolve().parents[1]
tx = pd.read_parquet(ROOT / "data/hm/tx.parquet", columns=["t_dat", "c"])
tx["m"] = tx["t_dat"].dt.to_period("M")
cm = tx[["c", "m"]].drop_duplicates()
by_c = cm.groupby("c")["m"].apply(lambda x: sorted(set(x)))
months = set(zip(cm["c"], cm["m"]))
out = []
for mm in pd.period_range("2019-09", "2020-01", freq="M"):
    buyers = cm.loc[cm["m"] == mm, "c"].unique()
    prev6 = {mm - k for k in range(1, 7)}
    prev12 = {mm - k for k in range(1, 13)}
    new6, new12 = [], []
    for c in buyers:
        ms = by_c[c]
        before = [x for x in ms if x < mm]
        if not any(x in prev6 for x in before):
            new6.append(c)
            if not any(x in prev12 for x in before):
                new12.append(c)
    lapsed = set(new6) - set(new12)
    nxt = lambda cs: sum((c, mm + 1) in months for c in cs) / max(len(cs), 1) * 100
    out.append({"cohort": str(mm), "new6": len(new6), "new12": len(new12), "inflation_pct": round((len(new6) / len(new12) - 1) * 100, 1),
                "next_month_new6_pct": round(nxt(new6), 1), "next_month_new12_pct": round(nxt(new12), 1), "next_month_lapsed_pct": round(nxt(lapsed), 1)})
(ROOT / "data/profile/analysis_history_artefact.json").write_text(json.dumps(out, indent=1), encoding="utf-8")
print(pd.DataFrame(out).to_string(index=False))
