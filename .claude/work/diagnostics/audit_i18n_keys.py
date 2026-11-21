# -*- coding: utf-8 -*-
"""Audit i18n key conformance across `.claude/screens/**/i18n/vi.json`.

Convention: label keys `{MOD}{NUM}{VAR}_{N}` (e.g. `SYS001A_1`).
Metadata keys `screenId` / `screenName` / `$schema` are excluded.

Usage: python .claude/work/diagnostics/audit_i18n_keys.py [--json]
"""
from __future__ import annotations

import glob
import io
import json
import os
import re
import sys

CONVENTION = re.compile(r"^[A-Z]{3}\d{3}[A-Z]_[1-9]\d*[a-z]?$")
META = {"screenId", "screenName", "$schema"}
ROOT = ".claude/screens"


def collect() -> list[tuple[str, int, int, list[str]]]:
    rows = []
    for path in sorted(glob.glob(os.path.join(ROOT, "*", "*", "*", "i18n", "vi.json"))):
        rel = os.path.relpath(path, ROOT).replace(os.sep, "/")
        rel = rel.rsplit("/i18n/", 1)[0]
        try:
            with io.open(path, encoding="utf-8") as fh:
                payload = json.load(fh)
        except (OSError, ValueError) as exc:
            print(f"ERR  {rel}: {exc}")
            continue
        keys = [k for k in payload if k not in META]
        bad = [k for k in keys if not CONVENTION.match(k)]
        rows.append((rel, len(keys), len(bad), bad[:5]))
    return rows


def main() -> None:
    rows = collect()
    broken = [r for r in rows if r[2]]
    print(f"screens={len(rows)}  conforming={len(rows) - len(broken)}  "
          f"non_conforming={len(broken)}  keys_total={sum(r[1] for r in rows)}")
    for rel, total, bad, sample in broken:
        print(f"  {rel:22} keys={total:4}  bad={bad:4}  e.g. {sample}")


if __name__ == "__main__":
    main()