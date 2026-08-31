# -*- coding: utf-8 -*-
"""Inventory Zone1 orphan fails: L1 dropzone / footer export when Zone1 Import exists."""
from __future__ import annotations

import json
import os
import re

ROOT = os.path.join(os.path.dirname(__file__), "..", "src")


def main() -> None:
    fails = []
    for name in sorted(os.listdir(ROOT)):
        d = os.path.join(ROOT, name)
        if not re.match(r"FIN\d{3}$", name) or not os.path.isdir(d):
            continue
        sec = os.path.join(d, "section.html")
        if not os.path.exists(sec):
            continue
        html = open(sec, encoding="utf-8").read()
        m = re.search(r'id="(MAIN-[A-Z0-9-]+|SET-[A-Z0-9-]+|HOME-[A-Z0-9-]+)"', html)
        spa = m.group(1) if m else name

        # L1 dropzone outside modalMask
        for dm in re.finditer(r'<div[^>]*class="[^"]*dropzone[^"]*"[^>]*>.*?</div>\s*</div>', html, re.I | re.S):
            chunk = dm.group(0)
            # find position - if before any modalMask or not nested in modalMask
            start = dm.start()
            before = html[:start]
            # count modalMask opens/closes roughly: if last open modalMask without close
            in_modal = before.rfind("modalMask") > before.rfind("</div>\n    </main>")  # weak
            # better: dropzone whose nearest ancestor isn't modal — check no modalMask between last 800 chars of before without close
            tail = before[-1200:] if len(before) > 1200 else before
            opens = len(re.findall(r'class="modalMask"|id="[^"]*modal', tail))
            # if dropzone appears and is NOT inside a modalMask block
            # Simple heuristic: if "modalMask" appears after this dropzone's start before next dropzone... 
            # Check: is this dropzone between modalMask open and its closing?
            pass

        # Simpler rules:
        # 1) dropzone with data-fd-l1="keep" = fail
        if 'data-fd-l1="keep"' in html and "dropzone" in html:
            # check if any dropzone still has data-fd-l1 keep
            if re.search(r'dropzone[^>]*data-fd-l1="keep"|data-fd-l1="keep"[^>]*dropzone', html):
                fails.append({"id": f"{spa}::l1-dropzone", "fin": name, "why": "dropzone data-fd-l1=keep"})

        # 2) Zone1 has Import but L1 still has bare dropzone text outside modal
        has_zone1_import = bool(
            re.search(r'data-fd-zone="1"[^>]*>[\s\S]{0,800}?Import|id="[^"]*btn-import"', html, re.I)
        )
        # strip modalMask blocks
        stripped = re.sub(r'<div class="modalMask"[\s\S]*?</div>\s*</div>\s*(?=<div class="modalMask"|</main>)', "", html)
        # also try removing modalMasks greedily
        stripped = re.sub(r'<div class="modalMask"[\s\S]*?(?=<div class="modalMask"|</main>)', "", html)
        if has_zone1_import and re.search(r'class="[^"]*dropzone', stripped) and "Kéo thả" in stripped:
            # verify dropzone not only in remaining modal - check MAIN content before first modalMask
            main_part = html.split("modalMask")[0] if "modalMask" in html else html
            if "dropzone" in main_part and "Kéo thả" in main_part:
                fails.append({"id": f"{spa}::l1-dropzone-with-zone1-import", "fin": name, "why": "Kéo thả on L1"})

        # 3) orphan export in btn-row near end (footer) when export also in zone1 or import bar
        # Find last btn-row before </main> that has Xuất but is not inside modal
        main_only = html.split("modalMask")[0] if "modalMask" in html else html
        # footer-ish: btn-row after feed/chart with Xuất
        footer_exports = list(
            re.finditer(
                r'<div class="btn-row"[^>]*>[\s\S]{0,400}?Xuất (dữ liệu|Excel|log)',
                main_only,
                re.I,
            )
        )
        has_zone1_export = bool(
            re.search(
                r'data-fd-zone="1"[^>]*>[\s\S]{0,900}?data-fd-action="export"|'
                r'fd-zone1[^>]*>[\s\S]{0,900}?data-fd-action="export"',
                html,
                re.I,
            )
        )
        for fe in footer_exports:
            # skip if this btn-row is the zone1 import-bar
            ctx = main_only[max(0, fe.start() - 80) : fe.start()]
            if "import-bar" in ctx or "fd-zone1" in ctx or 'data-fd-zone="1"' in ctx:
                continue
            if "data-fd-sim-actions" in ctx or "fd-sim-actions" in ctx:
                continue
            if has_zone1_export or has_zone1_import:
                fails.append(
                    {
                        "id": f"{spa}::orphan-export-footer",
                        "fin": name,
                        "why": "Xuất in footer btn-row outside Zone1",
                    }
                )
                break
            # orphan even without zone1 when it's a bare footer Xuất dữ liệu (intake pattern)
            if re.search(r"Xuất dữ liệu", fe.group(0), re.I):
                fails.append(
                    {
                        "id": f"{spa}::orphan-export-footer",
                        "fin": name,
                        "why": "Xuất dữ liệu footer orphan",
                    }
                )
                break

        # 4) duplicate Import in fd-intake-actions footer
        if "fd-intake-actions" in html and re.search(r"Import", html[html.find("fd-intake-actions") : html.find("fd-intake-actions") + 400]):
            fails.append({"id": f"{spa}::orphan-import-footer", "fin": name, "why": "Import in fd-intake-actions"})

    # dedupe
    seen = set()
    out = []
    for f in fails:
        k = f["fin"] + f["id"]
        if k in seen:
            continue
        seen.add(k)
        out.append(f)

    path = os.path.join(os.path.dirname(__file__), "zone1-orphan-fail.json")
    json.dump(out, open(path, "w", encoding="utf-8"), ensure_ascii=False, indent=2)
    print("zone1_orphan_fail", len(out))
    for f in out:
        try:
            print(f["fin"], f["id"], f["why"])
        except UnicodeEncodeError:
            print(f["fin"], f["id"], f["why"].encode("ascii", "replace").decode("ascii"))
    print("wrote", path)


if __name__ == "__main__":
    main()
