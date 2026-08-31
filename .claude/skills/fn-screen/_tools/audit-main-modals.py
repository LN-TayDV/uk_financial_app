# -*- coding: utf-8 -*-
import os, re, json
root = r"c:\Users\tay.dv_3si\Desktop\.claude\skills\fn-screen\src"
mains = {
    "MAIN-CF-01": "FIN002", "MAIN-CF-02": "FIN003", "MAIN-CF-03": "FIN004", "MAIN-CF-04": "FIN005",
    "MAIN-APAR-01": "FIN006", "MAIN-APAR-02": "FIN007", "MAIN-CFO-02": "FIN009",
    "MAIN-DATA-03": "FIN019", "HOME-00": "FIN001",
}
rows = []
for spa, fin in mains.items():
    for suf, role in [("A", "result"), ("B", "sim"), ("C", "evidence"), ("D", "guide")]:
        d = os.path.join(root, fin + suf)
        mid = spa + "::" + role
        if not os.path.isdir(d):
            rows.append({"gap": 5, "status": "UNSEAL", "id": mid, "fin": fin + suf, "reasons": ["MISSING_DIR"]})
            continue
        sec = os.path.join(d, "section.html")
        js = os.path.join(d, "screen.js")
        doc = os.path.join(d, fin + suf + "-doc.md")
        s = open(sec, encoding="utf-8").read() if os.path.exists(sec) else ""
        j = open(js, encoding="utf-8").read() if os.path.exists(js) else ""
        doc_t = open(doc, encoding="utf-8").read() if os.path.exists(doc) else ""
        blank = (not s.strip()) or len(s) < 400
        listeners = len(re.findall(r"addEventListener", j))
        has_fd = "FEATURE_DETAIL" in doc_t
        has_flow = "DATA_FLOW" in doc_t
        has_table = "<table" in s
        has_chart = "chart" in s.lower() or "echarts" in j
        has_kpi = 'class="kpi"' in s or "class='kpi'" in s or "class=\"kpis\"" in s
        has_sim = "data-sim-key" in s or 'type="range"' in s
        stub = ("reserved" in j) and listeners == 0
        gap = 0
        reasons = []
        if blank:
            gap += 3
            reasons.append("blank_html")
        if not has_fd:
            gap += 2
            reasons.append("no_FEATURE_DETAIL")
        if not has_flow:
            gap += 1
            reasons.append("no_DATA_FLOW")
        if role in ("result", "evidence", "sim") and stub:
            gap += 2
            reasons.append("stub_js")
        if role in ("result", "evidence", "sim") and not blank and not has_table and not has_chart and not has_kpi and not has_sim:
            gap += 1
            reasons.append("no_agg_viz")
        # guide: need FEATURE_DETAIL + non-blank
        if role == "guide" and blank:
            gap += 1
        status = "PASS" if gap == 0 else "UNSEAL"
        rows.append({
            "gap": gap, "status": status, "id": mid, "fin": fin + suf,
            "listeners": listeners, "blank": blank, "fd": has_fd,
            "reasons": reasons or ["ok"], "len_html": len(s),
        })
rows.sort(key=lambda r: (-r["gap"], r["id"]))
print("GAP\tSTATUS\tID\tFIN\treasons")
for r in rows:
    print("%d\t%s\t%s\t%s\t%s" % (r["gap"], r["status"], r["id"], r["fin"], "; ".join(r["reasons"])))
print("--- UNSEAL=%d PASS=%d" % (sum(1 for r in rows if r["status"] == "UNSEAL"), sum(1 for r in rows if r["status"] == "PASS")))
out = os.path.join(os.path.dirname(__file__), "audit-main-modals.json")
json.dump(rows, open(out, "w", encoding="utf-8"), ensure_ascii=False, indent=2)
print("wrote", out)
