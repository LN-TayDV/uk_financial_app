"""Pytest wrapper for uk.core/scripts/audit_uk_screens.py — key UK hub screens."""
from __future__ import annotations

import subprocess
import sys
from pathlib import Path

import pytest

SCRIPT = Path(__file__).resolve().parents[1] / "scripts" / "audit_uk_screens.py"
ROOT = Path(__file__).resolve().parents[2]

EXPECTED = {
    "HOME001_A": "PASS",
    "CFO001_A": "PASS",
    "CFO002_A": "PASS",
    "CF002_A": "PASS",
    "DATA001_A": "PASS",
    "APAR001_A": "PASS",
    "SIIF001_A": "WARN",
}


def test_uk_screen_audit_key_screens():
    proc = subprocess.run(
        [sys.executable, str(SCRIPT), "--json"],
        cwd=str(ROOT),
        capture_output=True,
        text=True,
        check=True,
    )
    import json

    rows = json.loads(proc.stdout)
    by_id = {r["screenId"]: r["status"] for r in rows}
    assert by_id == EXPECTED, f"audit mismatch: {by_id}"


def test_navigation_tree_com_compat():
    """Legacy COM webapp prefix — same NAV_TREE as FN (mega menu backward compat)."""
    from ninja.testing import TestClient

    from config.api import api

    client = TestClient(api)
    fn = client.post("/nts.uk.fn.web/webapi/navigation/tree", json={})
    com = client.post("/nts.uk.com.web/webapi/navigation/tree", json={})
    assert fn.status_code == 200
    assert com.status_code == 200
    assert fn.json()["masters"] == com.json()["masters"]
    assert len(fn.json()["links"]) == len(com.json()["links"])
