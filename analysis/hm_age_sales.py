"""Sales share by age band (sales = sum of transformed prices, relative units), with customer share,
spend per customer and in-store share, so the deck can say whether age changes the picture.
Output: data/profile/analysis_age_sales.json (aggregates only).
"""
import json
from pathlib import Path

import pandas as pd

ROOT = Path(__file__).resolve().parents[1]
tx = pd.read_parquet(ROOT / "data/hm/tx.parquet", columns=["c", "price", "sales_channel_id"])
cu = pd.read_parquet(ROOT / "data/hm/customers.parquet")
print(cu.columns.tolist()[:10])
idcol = "c" if "c" in cu.columns else cu.columns[0]
age = cu.set_index(idcol)["age"]
bins = [15, 24, 34, 44, 54, 64, 200]
labs = ["16–24", "25–34", "35–44", "45–54", "55–64", "65+"]
band = pd.cut(age, bins=bins, labels=labs).astype(object).fillna("unknown")
tx["band"] = tx["c"].map(band)
tx["store"] = tx["sales_channel_id"] == 1
g = tx.groupby("band")
t = pd.DataFrame({"sales": g["price"].sum(), "rows": g.size(), "customers": g["c"].nunique(),
                  "store_sales": tx[tx["store"]].groupby("band")["price"].sum()})
t["sales_share_pct"] = (t["sales"] / t["sales"].sum() * 100).round(1)
t["customer_share_pct"] = (t["customers"] / t["customers"].sum() * 100).round(1)
t["spend_per_customer"] = (t["sales"] / t["customers"]).round(3)
t["store_sales_share_pct"] = (t["store_sales"] / t["sales"] * 100).round(1)
t = t.reindex(labs + ["unknown"])
print(t[["customer_share_pct", "sales_share_pct", "spend_per_customer", "store_sales_share_pct"]].to_string())
(ROOT / "data/profile/analysis_age_sales.json").write_text(json.dumps([{"age_band": k, **{c: float(v) for c, v in r.items()}} for k, r in t.iterrows()], indent=1, ensure_ascii=False), encoding="utf-8")
