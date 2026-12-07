"""90-day repurchase of new-customer cohorts, split by the channel of the first purchase.

Question: the sample is 70% online rows, so is the cohort drop (43.4% -> 31.0%) just online behaviour,
or a mix shift towards online first purchases? Same definitions as hm_eda_cycle2.py:
new customer = first purchase on/after 2019-03-01, purchase = customer x day, repurchase = another
purchase day within 1-90 days after the first. Channel 2 = online (assumed).
Output: data/profile/analysis_cohort_channel.json (aggregates only).
"""
import json
from pathlib import Path

import pandas as pd

ROOT = Path(__file__).resolve().parents[1]
tx = pd.read_parquet(ROOT / "data/hm/tx.parquet", columns=["t_dat", "c", "sales_channel_id"])
tx["on"] = tx["sales_channel_id"] == 2
day = tx.groupby(["c", "t_dat"])["on"].agg(["min", "max"]).reset_index()
first = day.groupby("c")["t_dat"].min().rename("first")
day = day.join(first, on="c")
f = day[day["t_dat"] == day["first"]].set_index("c")
f["ch"] = "both"
f.loc[f["min"] & f["max"], "ch"] = "online"
f.loc[~f["min"] & ~f["max"], "ch"] = "store"
f = f[f["first"] >= pd.Timestamp("2019-03-01")]
later = day[(day["t_dat"] > day["first"]) & (day["t_dat"] <= day["first"] + pd.Timedelta(days=90))]
f["rep90"] = f.index.isin(later["c"].unique())
f["cohort"] = f["first"].dt.to_period("M").astype(str)
f = f[f["cohort"] <= "2019-11"]  # last cohort whose 90-day window ends before the closures
out = []
for (co, ch), g in f.groupby(["cohort", "ch"]):
    out.append({"cohort": co, "channel": ch, "n": int(len(g)), "repurchase_90d_pct": round(g["rep90"].mean() * 100, 2)})
for co, g in f.groupby("cohort"):
    out.append({"cohort": co, "channel": "all", "n": int(len(g)), "repurchase_90d_pct": round(g["rep90"].mean() * 100, 2),
                "online_first_share_pct": round((g["ch"] == "online").mean() * 100, 2)})
(ROOT / "data/profile/analysis_cohort_channel.json").write_text(json.dumps(out, indent=1), encoding="utf-8")
t = pd.DataFrame(out)
print(t.pivot(index="cohort", columns="channel", values="repurchase_90d_pct"))
print(t[t.channel == "all"][["cohort", "n", "online_first_share_pct"]].to_string(index=False))
