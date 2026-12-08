"""When the stores closed in spring 2020, did the sales move online, and whose sales were they?

The data have a customer id and a channel (store or online) but no store id, so a single store
closing cannot be traced. The 2020 shutdown is the closest thing: every store in the sample market
closed (April 2020 has no store rows at all). We compare the closure window with the same dates a
year earlier and split the change in value by what each customer did in the months before:

  store only / online only / omni (both) / not seen before (new, or back after a long gap)

Groups are set on the same 5.4-month stretch before each window, so the two years are built
the same way. Output: data/profile/analysis_closure_shift.json (aggregates only).
"""

import json
from pathlib import Path

import pandas as pd

from hm_eda_common import ONLINE, ROOT, load

WINDOWS = {
    # every store closed: April 2020 has no store rows
    "april": {2019: {"pre": ("2018-09-20", "2019-03-01"), "win": ("2019-04-01", "2019-05-01")},
              2020: {"pre": ("2019-09-20", "2020-03-01"), "win": ("2020-04-01", "2020-05-01")}},
    # the wider closure window used in the channel-switch analysis (stores open again during May)
    "mar15_may": {2019: {"pre": ("2018-09-20", "2019-03-01"), "win": ("2019-03-15", "2019-06-01")},
                  2020: {"pre": ("2019-09-20", "2020-03-01"), "win": ("2020-03-15", "2020-06-01")}},
}
ORDER = ["store only", "online only", "omni", "not seen before"]


def between(s, a, b):
    return (s >= pd.Timestamp(a)) & (s < pd.Timestamp(b))


def year_table(tx, pre, win):
    p = tx[between(tx["t_dat"], *pre)]
    g = p.groupby("c")["on"].agg(["max", "min"])
    kind = pd.Series("omni", index=g.index)
    kind[~g["max"]] = "store only"
    kind[g["min"]] = "online only"
    w = tx[between(tx["t_dat"], *win)].copy()
    w["group"] = kind.reindex(w["c"]).fillna("not seen before").to_numpy()
    w["channel"] = w["on"].map({True: "online", False: "store"})
    v = w.pivot_table(index="group", columns="channel", values="price", aggfunc="sum", fill_value=0)
    buyers = w.groupby("group")["c"].nunique()
    size = kind.value_counts()
    out = {}
    for k in ORDER:
        out[k] = {
            "pre_customers": int(size.get(k, 0)),
            "store_value": float(v.loc[k, "store"]) if k in v.index and "store" in v else 0.0,
            "online_value": float(v.loc[k, "online"]) if k in v.index and "online" in v else 0.0,
            "buyers_in_window": int(buyers.get(k, 0)),
        }
    return out


def compare(tx, YEARS):
    t = {y: year_table(tx, **YEARS[y]) for y in YEARS}

    def tot(y, ch):
        return sum(t[y][k][f"{ch}_value"] for k in ORDER)

    s19, s20, o19, o20 = tot(2019, "store"), tot(2020, "store"), tot(2019, "online"), tot(2020, "online")
    store_lost = s19 - s20
    rows = []
    for k in ORDER:
        a, b = t[2019][k], t[2020][k]
        d_on = b["online_value"] - a["online_value"]
        rows.append({
            "group": k,
            "pre_customers_2019": a["pre_customers"], "pre_customers_2020": b["pre_customers"],
            "value_2019": a["store_value"] + a["online_value"], "value_2020": b["store_value"] + b["online_value"],
            "store_value_2019": a["store_value"], "store_value_2020": b["store_value"],
            "online_value_2019": a["online_value"], "online_value_2020": b["online_value"],
            "online_gain": d_on,
            "online_gain_share_of_store_lost_pct": d_on / store_lost * 100,
            "value_per_pre_customer_change_pct": (
                ((b["store_value"] + b["online_value"]) / b["pre_customers"])
                / ((a["store_value"] + a["online_value"]) / a["pre_customers"]) * 100 - 100
            ) if k != "not seen before" else None,
        })
    summary = {
        "window_2020": YEARS[2020]["win"], "window_2019": YEARS[2019]["win"],
        "total_change_pct": ((s20 + o20) / (s19 + o19) - 1) * 100,
        "store_change_pct": (s20 / s19 - 1) * 100,
        "online_change_pct": (o20 / o19 - 1) * 100,
        "online_gain_over_store_lost_pct": (o20 - o19) / store_lost * 100,
        "april_2020_store_rows": int(((tx["t_dat"].dt.to_period("M") == pd.Period("2020-04")) & ~tx["on"]).sum()),
        "note": "value = sum of transformed prices (relative only); group = channel use in the 5.4 months before the window",
    }
    return {"summary": summary, "groups": rows}


def main():
    tx, _, _ = load()
    tx = tx[["t_dat", "price", "sales_channel_id", "c"]].copy()
    tx["on"] = tx["sales_channel_id"] == ONLINE
    out = {k: compare(tx, w) for k, w in WINDOWS.items()}
    path = ROOT / "data" / "profile" / "analysis_closure_shift.json"
    Path(path).write_text(json.dumps(out, indent=1), encoding="utf-8")
    print(json.dumps(out, indent=1))


if __name__ == "__main__":
    main()
