# -*- coding: utf-8 -*-
import os, re, json
root = os.path.join(os.path.dirname(__file__), "..", "src")
fins = {
    "SET-DATA-01": "FIN035", "SET-DATA-02": "FIN036", "SET-DATA-03": "FIN037",
    "SET-APAR-01": "FIN034", "SET-CF-01": "FIN027", "SET-CF-02": "FIN028", "SET-CF-03": "FIN029",
    "SET-CFO-01": "FIN030", "SET-CFO-02": "FIN031", "SET-CFO-03": "FIN032", "SET-CFO-04": "FIN033",
    "SET-SYS-01": "FIN038", "SET-SYS-02": "FIN039", "SET-SYS-03": "FIN040", "SET-SYS-04": "FIN041",
    "SET-SYS-05": "FIN042", "SET-SYS-07": "FIN043",
    "MAIN-FORM-01": "FIN024", "MAIN-FORM-02": "FIN025", "SET-FORM-01": "FIN044", "SET-FORM-02": "FIN045",
}
rows = []
for spa, fin in fins.items():
    sec_p = os.path.join(root, fin, "section.html")
    js_p = os.path.join(root, fin, "screen.js")
    doc_p = os.path.join(root, fin, fin + "-doc.md")
    s = open(sec_p, encoding="utf-8").read() if os.path.exists(sec_p) else ""
    j = open(js_p, encoding="utf-8").read() if os.path.exists(js_p) else ""
    d = open(doc_p, encoding="utf-8").read() if os.path.exists(doc_p) else ""
    has_fd = "FEATURE_DETAIL" in d
    has_flow = "DATA_FLOW" in d
    has_loop = "interaction_loop" in d
    listeners = len(re.findall(r"addEventListener", j))
    live_signals = []
    checks = [
        (r"dd-row--focus|classList\.(add|toggle).*focus", "row-focus"),
        (r"\.textContent\s*=|\.innerHTML\s*=|\.value\s*=", "dom-update"),
        (r"echarts", "echarts"),
        (r"period|Period|data-q[0-9]|col-current", "period"),
        (r"flash\(|PublishedDraft", "toast"),
        (r"badge-warn|classList\.toggle\(\s*['\"]neg|recolor|WATCH|VƯỢT", "recolor"),
        (r"delta|Override|Δ|baseline", "delta"),
        (r"filter|search|querySelectorAll.*display", "filter"),
        (r"preview|recompute|WACC|headroom|breach", "preview"),
    ]
    for pat, name in checks:
        if re.search(pat, j, re.I):
            live_signals.append(name)
    chart_html = bool(re.search(r"id=\"[^\"]*chart\"|chart-box|echarts", s, re.I))
    chart_js = "echarts" in j
    dead_chart = chart_html and not chart_js
    agg_table = bool(re.search(r"<table", s))
    gap = 0
    reasons = []
    if not has_fd:
        gap += 2; reasons.append("no FEATURE_DETAIL")
    if not has_flow:
        gap += 2; reasons.append("no DATA_FLOW")
    if not has_loop:
        gap += 2; reasons.append("no interaction_loop")
    if listeners < 2:
        gap += 2; reasons.append("js_weak listeners=%d" % listeners)
    if "dom-update" not in live_signals:
        gap += 2; reasons.append("no_dom_mutate")
    if dead_chart:
        gap += 1; reasons.append("dead_chart")
    nontrivial = sorted(set(live_signals) - {"toast"})
    if len(nontrivial) < 2:
        gap += 2; reasons.append("live_cats=%s" % nontrivial)
    has_feed_prev = bool(re.search(r"feed-preview", s + j, re.I))
    if not has_feed_prev:
        gap += 2; reasons.append("no_feed_preview")
    strong = set(nontrivial) & {"period", "recolor", "echarts", "filter", "preview", "row-focus", "delta"}
    if len(strong) < 2:
        gap += 1; reasons.append("agg_weak strong=%s" % sorted(strong))
    status = "PASS" if gap == 0 else "UNSEAL"
    rows.append({
        "gap": gap, "status": status, "spa": spa, "fin": fin,
        "listeners": listeners, "live": nontrivial, "dead_chart": dead_chart,
        "reasons": reasons, "agg": agg_table, "fd": has_fd, "flow": has_flow, "loop": has_loop,
    })
rows.sort(key=lambda r: (-r["gap"], r["spa"]))
print("GAP\tSTATUS\tSPA\tFIN\tlisteners\tlive\tdead_chart\treasons")
for r in rows:
    print("%d\t%s\t%s\t%s\t%d\t%s\t%s\t%s" % (
        r["gap"], r["status"], r["spa"], r["fin"], r["listeners"],
        ",".join(r["live"]), r["dead_chart"], "; ".join(r["reasons"]) or "ok"))
unseal = [r for r in rows if r["status"] == "UNSEAL"]
print("---")
print("UNSEAL=%d PASS=%d" % (len(unseal), len(rows) - len(unseal)))
out = os.path.join(os.path.dirname(__file__), "nurture-live-audit.json")
json.dump({"unseal": unseal, "all": rows}, open(out, "w", encoding="utf-8"), ensure_ascii=False, indent=2)
print("wrote", out)
