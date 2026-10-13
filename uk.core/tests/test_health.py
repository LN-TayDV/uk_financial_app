from __future__ import annotations

import pytest
from django.test import Client


@pytest.mark.django_db
def test_healthz():
    c = Client()
    r = c.get("/healthz")
    assert r.status_code == 200
    assert r.json() == {"status": "ok"}


@pytest.mark.django_db
def test_openapi_available():
    c = Client()
    r = c.get("/api/v1/openapi.json")
    assert r.status_code == 200
    body = r.json()
    assert body.get("general-info", {}).get("title") == "UK FN API"
