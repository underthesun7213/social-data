"""Is the 2019-09 -> 2019-11 drop in new-customer 90-day repurchase a Black Friday effect?

Same definitions as the deck's Finding 1: purchase = customer x day, new customer = first purchase in the
data from 2019-09 (12+ months of history), repurchase = another purchase day within 1-90 days.
Checks:
  1. 2019-11 cohort without first purchases in Black Friday week (2019-11-25 to 11-30; Black Friday = 11-29).
  2. 90-day repurchase by first-purchase week, 2019-09 to 2019-11.
  3. Price per item of the first basket (transformed price, read as a ratio) by cohort: did November
     bring in more discount-driven first purchases?
Output: data/profile/analysis_seasonality_check.json (aggregates only).
"""
import json
from pathlib import Path

import pandas as pd

ROOT = Path(__file__).resolve().parents[1]
tx = pd.read_parquet(ROOT / "data/hm/tx.parquet", columns=["t_dat", "c", "price"])
first = tx.groupby("c")["t_dat"].min().rename("first")
tx = tx.join(first, on="c")
fb = tx[tx["t_dat"] == tx["first"]].groupby("c").agg(first=("first", "first"), items=("price", "size"), ppi=("price", "mean"))
days = tx[["c", "t_dat", "first"]].drop_duplicates(["c", "t_dat"])
later = days[(days["t_dat"] > days["first"]) & (days["t_dat"] <= days["first"] + pd.Timedelta(days=90))]
fb["rep90"] = fb.index.isin(later["c"].unique())
fb = fb[(fb["first"] >= "2019-09-01") & (fb["first"] <= "2019-11-30")]
fb["cohort"] = fb["first"].dt.to_period("M").astype(str)

out = {}
base_ppi = fb.loc[fb["cohort"] == "2019-09", "ppi"].median()
out["by_cohort"] = [{"cohort": k, "n": int(len(g)), "rep90_pct": round(g["rep90"].mean() * 100, 2),
                     "median_price_per_item_vs_sep": round(g["ppi"].median() / base_ppi, 3),
                     "mean_items": round(g["items"].mean(), 2)} for k, g in fb.groupby("cohort")]
bf = (fb["first"] >= "2019-11-25") & (fb["first"] <= "2019-11-30")
nov = fb[fb["cohort"] == "2019-11"]
out["black_friday_week"] = {
    "share_of_nov_cohort_pct": round(bf[fb["cohort"] == "2019-11"].mean() * 100, 2),
    "rep90_bf_week_pct": round(fb.loc[bf, "rep90"].mean() * 100, 2),
    "rep90_nov_without_bf_week_pct": round(nov.loc[~bf[nov.index], "rep90"].mean() * 100, 2),
    "n_nov_without_bf_week": int((~bf[nov.index]).sum()),
    "median_price_per_item_bf_vs_sep": round(fb.loc[bf, "ppi"].median() / base_ppi, 3),
}
sep = fb.loc[fb["cohort"] == "2019-09", "rep90"].mean() * 100
out["black_friday_week"]["drop_sep_to_nov_without_bf_pp"] = round(sep - out["black_friday_week"]["rep90_nov_without_bf_week_pct"], 2)
wk = fb.groupby(fb["first"].dt.to_period("W-SUN"))
out["by_week"] = [{"week_start": str(k.start_time.date()), "n": int(len(g)), "rep90_pct": round(g["rep90"].mean() * 100, 2)} for k, g in wk]
(ROOT / "data/profile/analysis_seasonality_check.json").write_text(json.dumps(out, indent=1, default=float), encoding="utf-8")
print(json.dumps({k: v for k, v in out.items() if k != "by_week"}, indent=1, default=float))
print(pd.DataFrame(out["by_week"]).to_string(index=False))
