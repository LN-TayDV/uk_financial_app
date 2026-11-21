# -*- coding: utf-8 -*-
"""Đối chiếu 3 nguồn đếm key i18n để phát hiện bundle bị bỏ sót.

* `audit_i18n_keys.py`  — glob `*/*/*/i18n/vi.json` (depth-3)
* BE `_loadNames`       — `rglob('i18n/vi.json')` (mọi độ sâu)
* đếm trực tiếp         — `rglob` + loại `_messages`

Ba số phải khớp nhau; lệch nghĩa là có bundle nằm ngoài glob của audit.
"""
from __future__ import annotations

import glob
import io
import json
import os
import sys

REPO = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..", ".."))
SCREENS = os.path.join(REPO, ".claude", "screens")
META = {"screenId", "screenName", "$schema"}

for _stream in (sys.stdout, sys.stderr):
    try:
        _stream.reconfigure(encoding="utf-8", errors="replace")
    except (AttributeError, ValueError):
        pass


def count(paths: list[str]) -> tuple[int, int]:
    total = 0
    files = 0
    for path in paths:
        payload = json.loads(io.open(path, encoding="utf-8").read())
        keys = [k for k in payload if k not in META]
        if not keys:
            continue
        files += 1
        total += len(keys)
    return files, total


def main() -> int:
    audit = glob.glob(os.path.join(SCREENS, "*", "*", "*", "i18n", "vi.json"))
    deep = [p for p in glob.glob(os.path.join(SCREENS, "**", "i18n", "vi.json"), recursive=True)
            if "_messages" not in p.replace(os.sep, "/").split("/")]

    a_files, a_keys = count(audit)
    d_files, d_keys = count(deep)

    print(f"audit glob  (*/*/*/i18n)      files={a_files:3}  keys={a_keys}")
    print(f"recursive   (**/i18n, no _msg) files={d_files:3}  keys={d_keys}")

    only_deep = sorted(set(deep) - set(audit))
    if only_deep:
        print(f"\nbundle ngoài glob audit ({len(only_deep)}):")
        for path in only_deep:
            rel = os.path.relpath(path, SCREENS).replace(os.sep, "/")
            print(f"  {rel}")

    return 0 if a_keys == d_keys else 1


if __name__ == "__main__":
    sys.exit(main())