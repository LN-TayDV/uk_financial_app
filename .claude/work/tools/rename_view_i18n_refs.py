# -*- coding: utf-8 -*-
"""Thay key i18n cũ → mới trong code màn hình đã port.

Sau khi đổi key trong bundle (`rename_i18n_keys.py`) và prototype
(`sync_prototype_i18n_keys.py`), code `uk.fn/.../view/{mod}/{num}/{var}/`
vẫn tham chiếu key cũ. Tool này thay đúng key (word boundary) trong
`*.vm.ts`, `*.vm.test.ts`, `index.vue`.

An toàn:
* chỉ thay khi key xuất hiện dưới dạng chuỗi nguyên vẹn (không phải substring);
* mỗi key chỉ thay trong thư mục màn hình của nó;
* ghi UTF-8 qua `io.open`, không qua PowerShell.

Usage:
  python .claude/work/tools/rename_view_i18n_refs.py <map.json> [--apply]
"""
from __future__ import annotations

import io
import json
import os
import re
import sys

REPO = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..", ".."))
VIEW = os.path.join(REPO, "uk.fn", "fn.web", "nts.uk.fn.web", "src", "main", "webapp", "view")
EXTS = (".vm.ts", ".vm.test.ts", ".vue", ".css")

for _stream in (sys.stdout, sys.stderr):
    try:
        _stream.reconfigure(encoding="utf-8", errors="replace")
    except (AttributeError, ValueError):
        pass


def files_of(rel: str) -> list[str]:
    directory = os.path.join(VIEW, *rel.split("/"))
    if not os.path.isdir(directory):
        return []
    out = []
    for entry in sorted(os.listdir(directory)):
        full = os.path.join(directory, entry)
        if os.path.isfile(full) and full.endswith(EXTS):
            out.append(full)
    return out


def rewrite(text: str, rename: dict[str, str]) -> tuple[str, dict[str, int]]:
    """Thay từng key cũ bằng key mới (word boundary, không đụng substring)."""
    counts: dict[str, int] = {}
    for old, new in rename.items():
        if old == new:
            continue
        pattern = re.compile(rf"(?<![A-Za-z0-9_]){re.escape(old)}(?![A-Za-z0-9_])")
        text, n = pattern.subn(new, text)
        if n:
            counts[old] = n
    return text, counts


def main() -> int:
    if len(sys.argv) < 2:
        print(__doc__)
        return 2
    apply = "--apply" in sys.argv

    raw = io.open(sys.argv[1], encoding="utf-8-sig").read()
    mapping = json.loads(raw[raw.index("{"): raw.rindex("}") + 1])

    total_files = 0
    total_hits = 0
    no_view: list[str] = []
    unchanged: list[str] = []

    for rel, rename in sorted(mapping.items()):
        targets = files_of(rel)
        if not targets:
            no_view.append(rel)
            continue

        touched = 0
        for path in targets:
            original = io.open(path, encoding="utf-8").read()
            rewritten, counts = rewrite(original, rename)
            if not counts:
                continue
            touched += 1
            total_hits += sum(counts.values())
            if apply:
                io.open(path, "w", encoding="utf-8", newline="\n").write(rewritten)
        if touched:
            total_files += touched
        else:
            unchanged.append(rel)

    print(f"files touched={total_files}  key refs replaced={total_hits}")
    print(f"screens without view (chưa port): {len(no_view)}")
    print(f"screens with no stale ref (đã đúng): {len(unchanged)}")
    print("applied." if apply else "dry-run — thêm --apply để ghi.")
    return 0


if __name__ == "__main__":
    sys.exit(main())