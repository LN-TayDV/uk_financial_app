#!/usr/bin/env python
"""Root shim — real Django host is uk.core/. Forwards manage.py commands there."""
from __future__ import annotations

import os
import sys
from pathlib import Path

_CORE = Path(__file__).resolve().parent / "uk.core"
if not (_CORE / "manage.py").is_file():
    sys.stderr.write(f"Missing Django host: {_CORE / 'manage.py'}\n")
    sys.exit(1)

os.chdir(_CORE)
if str(_CORE) not in sys.path:
    sys.path.insert(0, str(_CORE))

import pathsetup  # noqa: E402

pathsetup.setup()
os.environ.setdefault("DJANGO_SETTINGS_MODULE", "config.settings.dev")

from django.core.management import execute_from_command_line  # noqa: E402

execute_from_command_line(sys.argv)
