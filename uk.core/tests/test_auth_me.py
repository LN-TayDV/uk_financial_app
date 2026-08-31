from __future__ import annotations

import json

import pytest
from django.test import Client


@pytest.mark.django_db
def test_auth_me_guest():
    c = Client()
    r = c.get("/api/v1/auth/me")
    assert r.status_code == 200
    body = r.json()
    assert body["guest"] is True
    assert body["companyId"]


@pytest.mark.django_db
def test_auth_login_demo_and_me():
    c = Client()
    r = c.post(
        "/api/v1/auth/login",
        data=json.dumps({"username": "demo", "password": "demo"}),
        content_type="application/json",
    )
    assert r.status_code == 200
    assert r.json()["ok"] is True

    r2 = c.get("/api/v1/auth/me")
    assert r2.status_code == 200
    me = r2.json()
    assert me["authenticated"] is True
    assert me["username"] == "demo"

    r3 = c.post("/api/v1/auth/logout", data={}, content_type="application/json")
    assert r3.status_code == 200


@pytest.mark.django_db
def test_company_header_context():
    c = Client()
    r = c.get("/api/v1/auth/me", HTTP_X_COMPANY_ID="9988776655", HTTP_X_EMPLOYEE_CODE="E001")
    assert r.status_code == 200
    assert r.json()["companyId"] == "9988776655"
    assert r.json()["employeeCode"] == "E001"
