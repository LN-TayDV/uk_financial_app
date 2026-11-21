"""Smoke parity for fn.ctx ffr cashflow (Java CashFlowWebService paths)."""
from __future__ import annotations

import json

import pytest
from django.test import Client

from ffr.ws.cashflow.cashflow_web_service import getCashflowWebService


BASE = "/nts.uk.fn.web/webapi/ctx/ffr/cashflow"


@pytest.mark.django_db
def test_get_setting_empty_then_save():
    c = Client()
    r = c.post(f"{BASE}/setting", data=json.dumps({}), content_type="application/json")
    assert r.status_code == 200
    body = r.json()
    assert body["configured"] is False
    assert body["transactionCost"] is None

    payload = {
        "transactionCost": 10,
        "cashFlowVariance": 100,
        "opportunityCost": 0.1,
        "lowerLimit": 50,
    }
    r2 = c.post(
        f"{BASE}/setting/save",
        data=json.dumps(payload),
        content_type="application/json",
    )
    assert r2.status_code == 200
    saved = r2.json()
    assert saved["configured"] is True
    assert saved["transactionCost"] == 10
    assert saved["cashFlowVariance"] == 100
    assert saved["opportunityCost"] == 0.1
    assert saved["lowerLimit"] == 50

    r3 = c.post(f"{BASE}/setting", data=json.dumps({}), content_type="application/json")
    assert r3.status_code == 200
    assert r3.json()["configured"] is True


@pytest.mark.django_db
def test_get_actual_for_period():
    c = Client()
    r = c.post(
        f"{BASE}/actual",
        data=json.dumps({"period": "2026/06"}),
        content_type="application/json",
    )
    assert r.status_code == 200
    body = r.json()
    assert body["period"] == "2026/06"
    assert body["cfo"] is not None
    assert body["cfi"] is not None
    assert body["cff"] is not None
    assert body["capex"] is None
    assert body["changeNwc"] is None

    # deterministic fake baseline (Java Random parity)
    svc = getCashflowWebService()
    again = svc.findActual("2026/06").toWire()
    assert again["cfo"] == body["cfo"]


@pytest.mark.django_db
def test_save_actual_round_trip():
    c = Client()
    payload = {
        "period": "2026/07",
        "cfo": 300,
        "cfi": -60,
        "cff": -30,
        "capex": 20,
        "changeNwc": 10,
    }
    r = c.post(
        f"{BASE}/actual/save",
        data=json.dumps(payload),
        content_type="application/json",
    )
    assert r.status_code == 200
    body = r.json()
    assert body["cfo"] == 300
    assert body["capex"] == 20
    assert body["changeNwc"] == 10


@pytest.mark.django_db
def test_get_series():
    c = Client()
    r = c.post(
        f"{BASE}/series",
        data=json.dumps(
            {
                "granularity": "MONTH",
                "year": 2026,
                "month": 6,
                "day": 30,
                "bucketCount": 3,
            }
        ),
        content_type="application/json",
    )
    assert r.status_code == 200
    body = r.json()
    assert body["granularity"] == "MONTH"
    assert isinstance(body["points"], list)
    assert len(body["points"]) == 3
    point = body["points"][0]
    assert "periodLabel" in point
    assert "categoryAmounts" in point
    assert "CUSTOMER_RECEIPTS" in point["categoryAmounts"]
    assert "totalInflow" in point
    assert "balance" in point
