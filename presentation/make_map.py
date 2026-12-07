"""Draw the H&M market map for the company slide (Equal Earth projection, no extra packages).

Usage: py make_map.py <ne_50m_admin_0_countries.geojson> <out.png>
Boundaries: Natural Earth 1:50m admin-0 countries (public domain), not stored in the repo.
Markets: H&M brand store markets at 30 Nov 2025 = 81 (full-year report 2025 p.10).
H&M publishes the count, not a country list, so the list is rebuilt:
- own-operated: countries in the FY2025 annual report employee table (p.81), Russia excluded
  (wound down 2022), plus Brazil (opened Aug 2025);
- franchise: annual report 2018 p.17 footnote, minus Egypt (franchise partner closed the
  H&M stores in 2024, press reports), plus later franchise openings named in the reports:
  Panama 2021; Costa Rica, Guatemala, Cambodia 2022; Dominican Republic 2024;
  El Salvador and Venezuela 2025. Tunisia (franchise, 2019) was later exited (press reports).
The list adds up to 81, matching the reported counts (78 at FY2024, +Brazil, El Salvador, Venezuela).
"""
import json
import math
import sys

import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
from matplotlib.patches import Polygon

OWN = """SWE NOR DNK GBR CHE DEU NLD BEL AUT LUX FIN FRA USA ESP POL CZE PRT ITA CAN SVN IRL HUN
SVK GRC CHN HKG JPN KOR TUR ROU HRV SGP BGR LVA MYS MEX CHL LTU SRB EST AUS PHL TWN PER IND
ZAF PRI CYP NZL KAZ COL ISL VNM GEO UKR URY BIH MKD ECU KOS ALB BRA""".split()
FRANCHISE = """ARE KWT QAT SAU BHR OMN LBN ISR MAR JOR THA IDN PAN CRI GTM KHM DOM SLV VEN""".split()
MARKETS = set(OWN) | set(FRANCHISE)
assert len(MARKETS) == 81, len(MARKETS)

RED, LAND, EDGE = "#111111", "#E4E4E6", "#FFFFFF"


def equal_earth(lon, lat):
    A1, A2, A3, A4 = 1.340264, -0.081106, 0.000893, 0.003796
    t = math.asin(math.sqrt(3) / 2 * math.sin(math.radians(lat)))
    t2 = t * t
    t6 = t2 * t2 * t2
    x = 2 * math.sqrt(3) * math.radians(lon) * math.cos(t) / (3 * (A1 + 3 * A2 * t2 + t6 * (7 * A3 + 9 * A4 * t2)))
    y = t * (A1 + A2 * t2 + t6 * (A3 + A4 * t2))
    return x, y


def main(src, out):
    g = json.load(open(src, encoding="utf-8"))
    fig = plt.figure(figsize=(14, 6.2), dpi=220)
    ax = fig.add_axes([0, 0, 1, 1])
    ax.set_axis_off()
    found, small = set(), []
    for f in g["features"]:
        code = f["properties"]["ADM0_A3"]
        if code == "ATA":
            continue
        hit = code in MARKETS
        if hit:
            found.add(code)
        geom = f["geometry"]
        polys = geom["coordinates"] if geom["type"] == "MultiPolygon" else [geom["coordinates"]]
        area = 0
        for poly in polys:
            ring = [equal_earth(x, y) for x, y in poly[0]]
            xs, ys = zip(*ring)
            area += abs(sum(xs[i] * ys[i - 1] - xs[i - 1] * ys[i] for i in range(len(xs)))) / 2
            ax.add_patch(Polygon(ring, closed=True, facecolor=RED if hit else LAND, edgecolor=EDGE, linewidth=0.35))
        if hit and area < 0.0004:  # too small to see: mark with a dot
            lon, lat = f["properties"]["LABEL_X"], f["properties"]["LABEL_Y"]
            small.append(equal_earth(lon, lat))
    for x, y in small:
        ax.plot(x, y, "o", ms=3.2, color=RED, mec="white", mew=0.5)
    missing = MARKETS - found
    assert not missing, missing
    x0, _ = equal_earth(-180, 0)
    _, ylo = equal_earth(0, -57)
    _, yhi = equal_earth(0, 84)
    ax.set_xlim(x0 * 0.985, -x0 * 1.0)
    ax.set_ylim(ylo, yhi)
    ax.set_aspect("equal")
    fig.set_size_inches(14, 14 * (yhi - ylo) / (-2 * x0 * 0.9925))
    fig.savefig(out, transparent=True)
    print("ok", len(found), "markets,", len(small), "dots,", fig.get_size_inches())


if __name__ == "__main__":
    main(sys.argv[1], sys.argv[2])
