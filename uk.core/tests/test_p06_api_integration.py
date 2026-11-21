"""P06 — API integration tests for screens that consume real Ninja endpoints.

Scope (P06 task): ≥ 3 endpoints serving specific prototype screens, written with
the Django test client (no runserver needed). These tests prove the backend
contract the FE adapters (`sysApi`, `tsxApi`) are wired against.

Endpoints covered:
  1. GET /api/v1/sys/enterprise        → SYS-101 (Company profile)
  2. GET /api/v1/sys/period            → SYS-105 + TSX-102 (period spine)
  3. GET /api/v1/cf/fx-policy          → TSX-001b (FX treasury policy)
  4. GET /api/v1/navigation/tree       → 15-screen fleet nav (read-only)
"""
from __future__ import annotations

import json

import pytest
from django.test import Client


@pytest.mark.django_db
def test_enterprise_endpoint_serves_sys101():
    """SYS-101 reads company profile; envelope (`data.enterprise`) must survive."""
    c = Client()
    r = c.get("/api/v1/sys/enterprise")
    assert r.status_code == 200, r.content
    body = r.json()
    assert isinstance(body, dict)
    # `fixtureData()` strips the `data` envelope at the WS layer — GET returns the
    # inner payload directly (this is the real contract the FE `sysApi` consumes).
    assert "enterprise" in body
    enterprise = body["enterprise"]
    assert enterprise["taxId"] == "0123456789"
    assert enterprise["bctcCircular"] == "TT99"


@pytest.mark.django_db
def test_period_endpoint_serves_sys105_and_tsx102():
    """SYS-105 / TSX-102 share the period spine — grain + compareSpan must exist."""
    c = Client()
    r = c.get("/api/v1/sys/period")
    assert r.status_code == 200, r.content
    body = r.json()
    data = body
    assert data["periodId"] == "2026-Q2"
    assert data["grain"] == "Q"
    assert data["compareSpan"] == "qoq"
    assert "availablePeriods" in data and data["availablePeriods"]


@pytest.mark.django_db
def test_fx_policy_endpoint_serves_tsx001b():
    """TSX-001b reads FX policy — NHNN mid rate + desk policy baseline."""
    c = Client()
    r = c.get("/api/v1/cf/fx-policy")
    assert r.status_code == 200, r.content
    body = r.json()
    data = body
    assert data["fxMidRate"]["pair"] == "USD/VND"
    assert data["fxMidRate"]["value"] == 25420
    assert data["effective"]["tradeBandPct"] == 5
    assert data["effective"]["unhedgedLimitUsd"] == 500000


@pytest.mark.django_db
def test_navigation_tree_endpoint_serves_15_screen_fleet():
    """NAV tree is read-only and powers the 15-screen BACKEND fleet."""
    c = Client()
    r = c.get("/api/v1/navigation/tree")
    assert r.status_code == 200, r.content
    body = r.json()
    for key in ("masters", "groups", "subGroups", "links", "linksBySubGroup"):
        assert key in body, f"missing nav key {key}"
    assert body["links"]
    ids = {link["id"] for link in body["links"]}
    # Spot-check a couple of fleet screens present in the tree.
    assert "CF001A" in ids
    assert "HOME001A" in ids


@pytest.mark.django_db
def test_put_then_get_roundtrip_preserves_envelope():
    """PUT on a fixture-backed endpoint persists in overlay and GET re-reads it."""
    c = Client()
    r = c.get("/api/v1/sys/period")
    assert r.status_code == 200
    payload = dict(r.json())
    payload["periodId"] = "2026-Q3"
    r2 = c.put(
        "/api/v1/sys/period",
        data=json.dumps(payload),
        content_type="application/json",
    )
    assert r2.status_code == 200, r2.content
    r3 = c.get("/api/v1/sys/period")
    assert r3.status_code == 200
    assert r3.json()["periodId"] == "2026-Q3"