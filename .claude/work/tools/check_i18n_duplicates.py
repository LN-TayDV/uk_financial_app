# -*- coding: utf-8 -*-
"""Đối chiếu tổng key bundle với `window.names` do BE trả ra.

`window.names` là map gộp: hai bundle có cùng key thì key sau ghi đè key
trước → tổng số entry nhỏ hơn tổng key trên đĩa. Tool này chỉ ra các key
bị trùng để phát hiện bundle đặt sai prefix (ví dụ thiếu variant).

Usage: python .claude/work/tools/check_i18n_duplicates.py
"""
from __future__ import annotations

import io
import json
import os
import sys
from collections import defaultdict

REPO = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..", ".."))
SCREENS = os.path.join(REPO, ".claude", "screens")
META = {"screenId", "screenName", "$schema"}

for _stream in (sys.stdout, sys.stderr):
    try:
        _stream.reconfigure(encoding="utf-8", errors="replace")
    except (AttributeError, ValueError):
        pass


def main() -> int:
    import glob

    owners: dict[str, list[str]] = defaultdict(list)
    total = 0
    files = 0

    for path in sorted(glob.glob(os.path.join(SCREENS, "*", "*", "*", "i18n", "vi.json"))):
        rel = os.path.relpath(path, SCREENS).replace(os.sep, "/").rsplit("/i18n/", 1)[0]
        if rel.startswith("_"):
            continue
        try:
            payload = json.loads(io.open(path, encoding="utf-8").read())
        except (OSError, ValueError):
            continue
        files += 1
        for key in payload:
            if key in META:
                continue
            owners[key].append(rel)
            total += 1

    dups = {k: v for k, v in owners.items() if len(v) > 1}

    print(f"bundle files={files}  total entries={total}  unique keys={len(owners)}")
    print(f"duplicate keys={len(dups)}")
    for key, rels in sorted(dups.items())[:20]:
        print(f"  {key}  <- {', '.join(rels)}")

    return 0


if __name__ == "__main__":
    sys.exit(main())