# -*- coding: utf-8 -*-
"""Inventory interactive health of Setting/Main screens."""
from __future__ import annotations

import json
import os
import re

ROOT = os.path.join(os.path.dirname(__file__), "..", "src")


def role_of(html: str) -> str:
    m = re.search(r'data-dd-role=["\']([^"\']+)["\']', html)
    return m.group(1) if m else "unknown"


def spa_id(html: str) -> str:
    m = re.search(r'<section[^>]*\bid=["\']([^"\']+)["\']', html)
    return m.group(1) if m else "?"


def main() -> None:
    dead = []
    thin = []
    okish = []
    for name in sorted(os.listdir(ROOT)):
        if not name.startswith("FIN"):
            continue
        d = os.path.join(ROOT, name)
        js_p = os.path.join(d, "screen.js")
        html_p = os.path.join(d, "section.html")
        if not os.path.isfile(js_p) or not os.path.isfile(html_p):
            continue
        js = open(js_p, encoding="utf-8").read()
        html = open(html_p, encoding="utf-8").read()
        role = role_of(html)
        if role not in ("setting", "intake", "decision", "modal"):
            # keep setting + intake + modal stubs
            if role not in ("setting", "modal"):
                continue
        sz = os.path.getsize(js_p)
        n_listen = len(re.findall(r"addEventListener\s*\(", js))
        has_fix = bool(re.search(r"\bFIXTURE\b|\bstate\s*=\s*\{", js))
        # count array-ish data rows
        banks = (
            len(re.findall(r"bankCode\s*:", js))
            + len(re.findall(r"partnerId\s*:", js))
            + len(re.findall(r"equityVnd\s*:", js))
            + len(re.findall(r'"20\d{2}-Q[1-4]"\s*:\s*\{', js))
            + len(re.findall(r'period:\s*"20\d{2}-Q[1-4]"', js))
            + len(re.findall(r"name:\s*\"[^\"]+\".*instruments", js))
            + len(re.findall(r"isDefault\s*:", js))  # CF scenarios
            + len(re.findall(r'id:\s*"[A-Z0-9\-]+".*label:', js))
            + len(re.findall(r'id:\s*"(ROE|DSO|CFO|DSCR|ICR|DE|CCC|EFN|LGD|MISA|EXCEL|FAST|API|EMAIL)"', js))
            + len(re.findall(r"labels:\s*\[", js)) * 8
        )
        # DATA maps / thresholds arrays
        if "MAPS" in js or "THRESHOLDS" in js or "SOURCES" in js:
            banks = max(
                banks,
                len(re.findall(r'id:\s*"[^"]+"', js)),
                len(re.findall(r'code:\s*"[^"]+"', js)),
            )
        has_paint = "paint" in js or "innerHTML" in js
        has_crud = "FdCrud.open" in js or "modalMask" in html
        n_btn = len(re.findall(r"<button", html, re.I))
        spa = spa_id(html)
        row = {
            "fin": name,
            "spa": spa,
            "role": role,
            "js_bytes": sz,
            "listeners": n_listen,
            "fixture": has_fix,
            "data_keys": banks,
            "paint": has_paint,
            "crud_modal": has_crud,
            "buttons": n_btn,
        }
        dead_flag = (
            sz < 1024
            or n_listen == 0
            or (role == "setting" and n_btn >= 2 and not has_fix)
            or (role == "setting" and has_fix and banks < 3 and "FIXTURE" in js)
        )
        if sz < 1024 or n_listen == 0:
            dead.append(row)
        elif role == "setting" and (banks < 8 and has_fix):
            thin.append(row)
        else:
            okish.append(row)

    out = {
        "dead_or_stub": dead,
        "thin_fixture_lt8": thin,
        "n_dead": len(dead),
        "n_thin": len(thin),
    }
    path = os.path.join(os.path.dirname(__file__), "interactive-inventory.json")
    json.dump(out, open(path, "w", encoding="utf-8"), ensure_ascii=False, indent=2)
    print("dead_or_stub", len(dead))
    for r in dead[:30]:
        print(f"  DEAD {r['fin']} {r['spa']} js={r['js_bytes']} listen={r['listeners']}")
    print("thin_fixture(<8 keys)", len(thin))
    for r in thin[:20]:
        print(f"  THIN {r['fin']} {r['spa']} keys={r['data_keys']} js={r['js_bytes']}")
    print("report", path)


if __name__ == "__main__":
    main()
