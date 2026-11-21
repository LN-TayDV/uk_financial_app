# -*- coding: utf-8 -*-
"""Kiểm tra bundle dùng chung `TSX/_shared` — không thuộc màn hình nào.

Bundle này không có `{MOD}{NUM}/{VAR}` nên quy ước `{MOD}{NUM}{VAR}_{N}`
không áp dụng được. Tool in prefix thực tế để quyết định: giữ nguyên (shared
namespace riêng) hay đổi sang `TSXSHARED_N`.

Usage: python .claude/work/tools/check_shared_bundle.py [rel]
"""
from __future__ import annotations

import io
import json
import os
import re
import sys
from collections import Counter

REPO = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..", ".."))
SCREENS = os.path.join(REPO, ".claude", "screens")
META = {"screenId", "screenName", "$schema"}
CONVENTION = re.compile(r"^[A-Z]{3}\d{3}[A-Z]_[1-9]\d*[a-z]?$")

for _stream in (sys.stdout, sys.stderr):
    try:
        _stream.reconfigure(encoding="utf-8", errors="replace")
    except (AttributeError, ValueError):
        pass


def main() -> int:
    rel = sys.argv[1] if len(sys.argv) > 1 else "TSX/_shared"
    path = os.path.join(SCREENS, *rel.split("/"), "i18n", "vi.json")
    payload = json.loads(io.open(path, encoding="utf-8").read())
    keys = [k for k in payload if k not in META]

    prefixes = Counter(re.sub(r"\d+$", "", k) for k in keys)
    bad = [k for k in keys if not CONVENTION.match(k)]

    print(f"bundle={rel}  keys={len(keys)}  non_conforming={len(bad)}")
    print("prefixes:")
    for prefix, count in prefixes.most_common(10):
        print(f"  {prefix:20} {count}")
    print("sample:")
    for key in keys[:8]:
        print(f"  {key} = {payload[key]}")
    return 0


if __name__ == "__main__":
    sys.exit(main())