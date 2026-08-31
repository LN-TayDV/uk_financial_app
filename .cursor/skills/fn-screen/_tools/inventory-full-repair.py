# -*- coding: utf-8 -*-
"""Wave 0 — SPA FULL-REPAIR inventory."""
from __future__ import annotations

import json
import os
import re
from collections import Counter

from bs4 import BeautifulSoup, Tag

ROOT = os.path.join(os.path.dirname(__file__), "..", "src")
OUT = os.path.join(os.path.dirname(__file__), "full-repair-inventory.json")

JARGON = re.compile(
    r"\b(asOf|headroom|partnerId|TruthStore|Override\s*E|Map\s*OK|Publish|recon|"
    r"WACC|DSCR|CAPM|Rf|ERP|headroomPct|bankCode)\b",
    re.I,
)
HEX = re.compile(r"(?:style\s*=\s*[\"'][^\"']*|:\s*)#(?:[0-9a-fA-F]{3}|[0-9a-fA-F]{6})\b")
N16 = re.compile(r"N1\s*Nguồn|Chuỗi xử lý nuôi N1|data-fd-pipeline=\"N1-N6\"")


def is_inside_ig(el: Tag) -> bool:
    for p in el.parents:
        if isinstance(p, Tag) and "fd-ig-grid" in (p.get("class") or []):
            return True
    return False


def main() -> None:
    stub, plain, jargon, hexstyle, setting_n16, modal_stub, blank = (
        [],
        [],
        [],
        [],
        [],
        [],
        [],
    )
    deadish = []

    for name in sorted(os.listdir(ROOT)):
        if not name.startswith("FIN"):
            continue
        d = os.path.join(ROOT, name)
        hp = os.path.join(d, "section.html")
        jp = os.path.join(d, "screen.js")
        cp = os.path.join(d, "screen.css")
        if not os.path.isfile(hp):
            continue
        html = open(hp, encoding="utf-8").read()
        soup = BeautifulSoup(html, "html.parser")
        section = soup.find("section") or soup.find(attrs={"data-fin": True})
        spa = (section.get("id") if section and section.get("id") else name)
        role = (section.get("data-dd-role") if section else "?") or "?"
        jsz = os.path.getsize(jp) if os.path.isfile(jp) else 0
        js = open(jp, encoding="utf-8").read() if os.path.isfile(jp) else ""

        if jsz < 800 or (
            jsz > 0
            and "addEventListener" not in js
            and "FIXTURE" not in js
            and "__FD_PROOF" not in js
        ):
            stub.append({"fin": name, "spa": spa, "role": role, "js": jsz})

        for t in soup.find_all("table"):
            if not is_inside_ig(t):
                plain.append({"fin": name, "spa": spa})

        # Setting still showing N1–N6 pipeline grid on L1
        if role == "setting" and (
            soup.find(string=re.compile(r"N1\s*Nguồn"))
            or soup.find(attrs={"aria-label": re.compile(r"N1")})
            or ("Chuỗi xử lý nuôi N1" in html)
        ):
            setting_n16.append({"fin": name, "spa": spa})

        vis = re.sub(r"<script[\s\S]*?</script>", "", html)
        vis = re.sub(r'data-fd-chi-tiet-json="[^"]*"', "", vis)
        vis = re.sub(r"data-fd-chi-tiet-json='[^']*'", "", vis)
        # also strip JSON attr with BS-escaped quotes somewhat
        vis = re.sub(r"data-fd-chi-tiet-json='\{.*?\}'", "", vis, flags=re.S)
        for jm in JARGON.finditer(vis):
            jargon.append({"fin": name, "spa": spa, "term": jm.group(0)})

        css = open(cp, encoding="utf-8").read() if os.path.isfile(cp) else ""
        if HEX.search(html) or HEX.search(css):
            hexstyle.append({"fin": name, "spa": spa})

        if re.match(r"FIN\d+[ABCD]$", name) and jsz < 1024:
            modal_stub.append({"fin": name, "spa": spa, "js": jsz, "parent": re.sub(r"[ABCD]$", "", name)})

        for panel in soup.select(".panel"):
            txt = panel.get_text(" ", strip=True)
            has = panel.find(["table", "canvas"]) or panel.select_one(
                "[id^=ech], .chart-host, .kpis, .fd-ig-grid"
            )
            if panel.get("id") and len(txt) < 48 and not has:
                blank.append({"fin": name, "spa": spa, "panel": panel.get("id")})

        # dead-ish: many buttons, tiny js
        n_btn = len(soup.find_all("button"))
        if n_btn >= 3 and jsz < 1500 and "paint" not in js:
            deadish.append({"fin": name, "spa": spa, "js": jsz, "buttons": n_btn})

    seen = set()
    j2 = []
    for x in jargon:
        k = (x["fin"], x["term"].lower())
        if k in seen:
            continue
        seen.add(k)
        j2.append(x)

    out = {
        "n_plain": len(plain),
        "n_stub": len(stub),
        "n_setting_n16": len(setting_n16),
        "n_jargon": len(j2),
        "n_hex": len(hexstyle),
        "n_modal_stub": len(modal_stub),
        "n_blank": len(blank),
        "n_deadish": len(deadish),
        "plain_table": plain,
        "stub_js": sorted(stub, key=lambda x: x["js"]),
        "setting_layout_fail": setting_n16,
        "jargon_l1": j2,
        "hex_style": hexstyle,
        "modal_stub": sorted(modal_stub, key=lambda x: x["js"]),
        "blank_surface": blank,
        "dead_button_suspect": sorted(deadish, key=lambda x: -x["buttons"]),
    }
    json.dump(out, open(OUT, "w", encoding="utf-8"), ensure_ascii=False, indent=2)
    print("plain", len(plain))
    print("stub", len(stub))
    print("setting_n16", len(setting_n16))
    print("jargon", len(j2), Counter(x["term"] for x in j2).most_common(10))
    print("hex", len(hexstyle))
    print("modal_stub", len(modal_stub))
    print("blank", len(blank))
    print("deadish", len(deadish))
    print("TOP setting_n16:")
    for s in setting_n16[:20]:
        print(" ", s["fin"], s["spa"])
    print("TOP modal_stub:")
    for s in sorted(modal_stub, key=lambda x: x["js"])[:15]:
        print(" ", s["fin"], "js=", s["js"], "parent", s["parent"])
    print("report", OUT)


if __name__ == "__main__":
    main()
