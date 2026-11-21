# -*- coding: utf-8 -*-
"""Đối chiếu số key trên đĩa với `window.names` BE nạp được."""
from __future__ import annotations

import io
import json
import os
import sys

REPO = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..", ".."))
sys.path.insert(0, os.path.join(REPO, "uk.core"))
os.environ.setdefault("DJANGO_SETTINGS_MODULE", "config.settings.test")

import django

django.setup()

from application.web.api.i18n_screen_router import _loadNames, screensRoot  # noqa: E402

META = {"screenId", "screenName", "$schema"}

for _stream in (sys.stdout, sys.stderr):
    try:
        _stream.reconfigure(encoding="utf-8", errors="replace")
    except (AttributeError, ValueError):
        pass


def main() -> int:
    root = screensRoot()
    disk: set[str] = set()
    for path in root.rglob("i18n/vi.json"):
        if "_messages" in path.parts:
            continue
        payload = json.loads(io.open(path, encoding="utf-8").read())
        disk.update(k for k in payload if k not in META)

    names = _loadNames("vi")
    extra = set(names) - disk
    missing = disk - set(names)

    print(f"screensRoot       = {root}")
    print(f"disk keys         = {len(disk)}")
    print(f"loaded window.names = {len(names)}")
    print(f"only in names     = {len(extra)}  {sorted(extra)[:5]}")
    print(f"only on disk      = {len(missing)}  {sorted(missing)[:5]}")
    return 0


if __name__ == "__main__":
    sys.exit(main())