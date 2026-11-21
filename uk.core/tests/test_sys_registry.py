from __future__ import annotations

import json

import pytest
from django.test import Client


@pytest.mark.django_db
def test_sys_enterprise_get_put():
    c = Client()
    r = c.get("/api/v1/sys/enterprise")
    assert r.status_code == 200
    data = r.json()
    assert "enterprise" in data or "taxId" in data or isinstance(data, dict)

    payload = {**data, "note": "pytest-update"}
    r2 = c.put(
        "/api/v1/sys/enterprise",
        data=json.dumps(payload),
        content_type="application/json",
    )
    assert r2.status_code == 200
    assert r2.json().get("note") == "pytest-update"

    r3 = c.get("/api/v1/sys/enterprise")
    assert r3.json().get("note") == "pytest-update"


@pytest.mark.django_db
def test_sys_tax_and_locale():
    c = Client()
    assert c.get("/api/v1/sys/tax").status_code == 200
    assert c.get("/api/v1/sys/locale").status_code == 200
    assert c.get("/api/v1/sys/period").status_code == 200
    assert c.get("/api/v1/sys/rbac").status_code == 200
    assert c.get("/api/v1/sys/coa-defaults").status_code == 200
