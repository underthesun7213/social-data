"""Pages 10 and 12-14 of the deck, split by channel (1 = store, 2 = online, assumed).

A. Evidence for the channel reading: monthly rows per channel; in the spring-2020 store closures
   channel 1 should collapse while channel 2 keeps going.
B. Page 12: purchases per customer by channel type (store only / online only / both).
C. Page 13: next-calendar-month repurchase of new customers by first-purchase channel.
D. Page 14: sales decomposition (Oct-Feb vs a year earlier) inside each channel.
purchase = customer x day (x channel in D). Output: data/profile/analysis_channel_split.json (aggregates only).
"""
import json
from pathlib import Path

import pandas as pd

ROOT = Path(__file__).resolve().parents[1]
tx = pd.read_parquet(ROOT / "data/hm/tx.parquet", columns=["t_dat", "c", "price", "sales_channel_id"])
tx["on"] = tx["sales_channel_id"] == 2
tx["m"] = tx["t_dat"].dt.to_period("M")
out = {}

# A. rows per channel by month
a = tx.groupby(["m", "on"]).size().unstack(fill_value=0)
a.columns = ["store_rows", "online_rows"]
a["online_share_pct"] = (a["online_rows"] / a.sum(axis=1) * 100).round(1)
out["A_monthly_rows"] = [{"month": str(k), **{c: (float(v) if c.endswith("pct") else int(v)) for c, v in r.items()}} for k, r in a.iterrows()]

# purchases = customer x day, with which channels were used that day
day = tx.groupby(["c", "t_dat"])["on"].agg(["min", "max"]).reset_index()

# B. channel type over the two years
ct = tx.groupby("c")["on"].agg(["min", "max"])
ctype = pd.Series("both", index=ct.index)
ctype[ct["min"] & ct["max"]] = "online only"
ctype[~ct["min"] & ~ct["max"]] = "store only"
n = day.groupby("c").size()
b = pd.DataFrame({"type": ctype, "n": n})
B = []
for t, g in b.groupby("type"):
    B.append({"type": t, "customers": int(len(g)), "once_pct": round((g["n"] == 1).mean() * 100, 1),
              "mean": round(g["n"].mean(), 2), "median": float(g["n"].median())})
out["B_purchases_by_type"] = B

# C. next-calendar-month repurchase by first-purchase channel
first = day.groupby("c")["t_dat"].min().rename("first")
d2 = day.join(first, on="c")
f = d2[d2["t_dat"] == d2["first"]].set_index("c")
f["ch"] = "both"
f.loc[f["min"] & f["max"], "ch"] = "online"
f.loc[~f["min"] & ~f["max"], "ch"] = "store"
f = f[f["first"] >= pd.Timestamp("2019-03-01")]
f["fm"] = f["first"].dt.to_period("M")
dm = d2[["c", "t_dat"]].assign(m=d2["t_dat"].dt.to_period("M")).drop_duplicates(["c", "m"])
nxt = set(zip(dm["c"], dm["m"]))
f["next"] = [(c, m + 1) in nxt for c, m in zip(f.index, f["fm"])]
C = []
for (m, ch), g in f[f["fm"] <= pd.Period("2020-01", "M")].groupby(["fm", "ch"]):
    C.append({"cohort": str(m), "channel": ch, "n": int(len(g)), "next_month_pct": round(g["next"].mean() * 100, 1)})
out["C_next_month_by_first_channel"] = C

# D. decomposition inside each channel, Oct-Feb vs a year earlier
occ = tx.groupby(["on", "c", "t_dat"]).agg(items=("price", "size"), value=("price", "sum")).reset_index()
mon = occ["t_dat"].dt.to_period("M").astype(str)
cur_m = ["2019-10", "2019-11", "2019-12", "2020-01", "2020-02"]
prev_m = ["2018-10", "2018-11", "2018-12", "2019-01", "2019-02"]
D = []
for on, name in [(False, "store"), (True, "online"), (None, "all")]:
    def parts(ms):
        o = occ[mon.isin(ms)]
        if on is not None:
            o = o[o["on"] == on]
        else:  # all channels: one purchase per customer x day
            o = o.groupby(["c", "t_dat"]).agg(items=("items", "sum"), value=("value", "sum")).reset_index()
        c = o["c"].nunique()
        return {"value": o["value"].sum(), "customers": c, "visits": len(o) / c, "items_per_visit": o["items"].sum() / len(o),
                "price_per_item": o["value"].sum() / o["items"].sum()}
    x, y = parts(cur_m), parts(prev_m)
    D.append({"channel": name, **{k + "_yoy_pct": round((x[k] / y[k] - 1) * 100, 1) for k in x}})
out["D_decomp_by_channel"] = D

(ROOT / "data/profile/analysis_channel_split.json").write_text(json.dumps(out, indent=1, default=float), encoding="utf-8")
print(a.loc["2019-12":"2020-07"].to_string())
print(pd.DataFrame(B).to_string(index=False))
cc = pd.DataFrame(C).pivot(index="cohort", columns="channel", values="next_month_pct")
print(cc.to_string())
print(pd.DataFrame(D).to_string(index=False))
