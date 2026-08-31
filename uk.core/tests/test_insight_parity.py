from __future__ import annotations

import json

import pytest
from django.test import Client


@pytest.mark.django_db
def test_insight_import_demo_periods_dupont_pulse():
    c = Client()
    base = "/api/v1/insight"

    r = c.post(f"{base}/bctc/import-demo", data="{}", content_type="application/json")
    assert r.status_code == 200
    imported = r.json()
    assert imported["imported"] >= 5

    r = c.post(f"{base}/periods", data="{}", content_type="application/json")
    assert r.status_code == 200
    periods = r.json()
    assert any(p["periodId"] == "2026-Q2" and p["dupontReady"] for p in periods)

    r = c.post(
        f"{base}/dupont",
        data=json.dumps({"from": "2026-Q2", "to": "2026-Q2"}),
        content_type="application/json",
    )
    assert r.status_code == 200
    rows = r.json()
    assert len(rows) == 1
    assert rows[0]["missing"] is False
    assert abs(rows[0]["roe"] - 0.185) < 0.001

    r = c.post(f"{base}/home-pulse", data="{}", content_type="application/json")
    assert r.status_code == 200
    pulse = r.json()
    assert pulse["currentPeriod"] == "2026-Q2"
    assert pulse["stubApp"] is True
    assert pulse["roe"] is not None


@pytest.mark.django_db
def test_insight_compat_path():
    c = Client()
    r = c.post(
        "/nts.uk.fn.web/webapi/ctx/func/insight/home-pulse",
        data="{}",
        content_type="application/json",
    )
    assert r.status_code == 200
    assert "certStatus" in r.json()
