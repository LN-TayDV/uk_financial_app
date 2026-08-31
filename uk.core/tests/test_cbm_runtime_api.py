"""CBM runtime bundle API — serves excel-analysis artifacts (no DAG on server)."""
from __future__ import annotations

import pytest

pytest.importorskip("ninja")

import django

django.setup()

from func.ws.cbm.cbm_web_service import (  # noqa: E402
    ApplyAssumptionsIn,
    cbmPilotBundle,
    cbmResolveLiveInputs,
    cbmRuntimeMeta,
)


def test_cbm_runtime_meta_finds_xlsx_and_bundles():
    meta = cbmRuntimeMeta(None)
    assert meta["files"]["pilot"] is True
    assert meta["files"]["assumptions"] is True
    assert "Company Business Model" in meta["xlsx"]


def test_cbm_pilot_bundle_schema():
    body = cbmPilotBundle(None)
    assert body["ok"] is True
    assert body["schemaVersion"] == "cbm-pilot-bundle-11"
    assert len(body["bundle"]["formulas"]) >= 1000


def test_cbm_resolve_live_inputs_empty():
    out = cbmResolveLiveInputs(None, ApplyAssumptionsIn(values={}))
    assert out["ok"] is True
    assert out["liveInputCount"] == 0
