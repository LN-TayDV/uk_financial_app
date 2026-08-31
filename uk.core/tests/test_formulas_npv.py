from __future__ import annotations

import json

import pytest
from django.test import Client

from func.dom.formula.eval.mathlib import gordonGrowth, npv


def test_npv_math():
    # CF0=-100, CF1=60, CF2=60 @ 10% → -100 + 54.545 + 49.587 ≈ 4.132
    v = npv(0.10, [-100, 60, 60])
    assert abs(v - 4.132) < 0.01


def test_gordon_math():
    assert abs(gordonGrowth(2, 0.10, 0.04) - 2 / 0.06) < 1e-9


@pytest.mark.django_db
def test_npv_endpoint():
    c = Client()
    r = c.post(
        "/api/v1/formulas/npv",
        data=json.dumps({"rate": 0.10, "cashFlows": [-100, 60, 60]}),
        content_type="application/json",
    )
    assert r.status_code == 200
    body = r.json()
    value = body if isinstance(body, (int, float)) else body.get("value", body.get("result"))
    assert abs(float(value) - 4.132) < 0.01


@pytest.mark.django_db
def test_formula_compat_gordon():
    c = Client()
    r = c.post(
        "/nts.uk.fn.web/webapi/ctx/func/formula/gordon-growth",
        data=json.dumps({"dividend1": 2, "requiredReturn": 0.10, "growth": 0.04}),
        content_type="application/json",
    )
    assert r.status_code == 200
    assert abs(float(r.json()) - (2 / 0.06)) < 1e-6
