"""CustomerStore + Ninja router — canonical AR-customer persistence (T-025)."""
from __future__ import annotations

import pytest

pytest.importorskip("ninja")

import django

django.setup()

from ninja.testing import TestClient  # noqa: E402

from config.api import api  # noqa: E402
from func.app.customer import (  # noqa: E402
    Customer,
    CustomerStore,
    CustomerValidationError,
    getCustomerStore,
    resetCustomerStoreSingleton,
)
from func.ws.customer.customer_web_service import router  # noqa: E402


@pytest.fixture(autouse=True)
def _reset_store():
    resetCustomerStoreSingleton()
    yield
    resetCustomerStoreSingleton()


# ── Entity construction / invariants ────────────────────────────────────────

def test_valid_customer_constructs():
    c = Customer.create(id="CUST001", name="Cty CP ABC", creditLimit=25_000_000_000)
    assert c.id == "CUST001"
    assert c.paymentTermDays == 30
    assert float(c.alertThresholdPercent) == 80


@pytest.mark.parametrize(
    "kwargs,match",
    [
        ({"name": ""}, "name"),
        ({"creditLimit": 0}, "creditLimit"),
        ({"creditLimit": -1}, "creditLimit"),
        ({"paymentTermDays": -1}, "paymentTermDays"),
        ({"earlyPaymentDiscountPercent": 101}, "earlyPaymentDiscountPercent"),
        ({"earlyPaymentDiscountPercent": -1}, "earlyPaymentDiscountPercent"),
        ({"alertThresholdPercent": 0}, "alertThresholdPercent"),
        ({"alertThresholdPercent": 101}, "alertThresholdPercent"),
    ],
)
def test_invalid_customer_rejected(kwargs, match):
    base = dict(id="CUST001", name="Cty CP ABC", creditLimit=1000)
    base.update(kwargs)
    with pytest.raises(CustomerValidationError, match=match):
        Customer.create(**base)


# ── Store CRUD ───────────────────────────────────────────────────────────────

def test_create_then_read_round_trips_fields():
    store = getCustomerStore()
    created = store.createCustomer({"name": "Cty CP ABC", "creditLimit": 25_000_000_000})
    assert created["id"] == "CUST001"
    assert created["alertThresholdPercent"] == 80.0

    fetched = store.getCustomer(created["id"])
    assert fetched == created
    assert fetched["name"] == "Cty CP ABC"


def test_create_rejects_duplicate_name():
    store = getCustomerStore()
    store.createCustomer({"name": "Cty CP ABC", "creditLimit": 1000})
    with pytest.raises(CustomerValidationError, match="already exists"):
        store.createCustomer({"name": "Cty CP ABC", "creditLimit": 2000})
    assert len(store.listCustomers()) == 1


def test_create_then_update_then_read_shows_updated_value():
    store = getCustomerStore()
    created = store.createCustomer({"name": "Cty CP ABC", "creditLimit": 1000})
    updated = store.updateCustomer(created["id"], {"creditLimit": 2000})
    assert updated["creditLimit"] == 2000.0
    assert updated["name"] == "Cty CP ABC"
    assert store.getCustomer(created["id"])["creditLimit"] == 2000.0


def test_update_rejects_renaming_to_an_existing_name():
    store = getCustomerStore()
    a = store.createCustomer({"name": "Cty A", "creditLimit": 1000})
    store.createCustomer({"name": "Cty B", "creditLimit": 1000})
    with pytest.raises(CustomerValidationError, match="already exists"):
        store.updateCustomer(a["id"], {"name": "Cty B"})


def test_create_then_delete_then_read_and_list_show_absence():
    store = getCustomerStore()
    created = store.createCustomer({"name": "Cty CP ABC", "creditLimit": 1000})
    assert store.deleteCustomer(created["id"]) is True
    assert store.getCustomer(created["id"]) is None
    assert store.listCustomers() == []
    assert store.deleteCustomer(created["id"]) is False


def test_get_customer_by_name():
    store = getCustomerStore()
    store.createCustomer({"name": "Cty CP ABC", "creditLimit": 1000})
    assert store.getCustomerByName("Cty CP ABC") is not None
    assert store.getCustomerByName("Không tồn tại") is None


# ── Durable persistence ──────────────────────────────────────────────────────

def test_persistence_survives_store_reinitialize(tmp_path):
    path = str(tmp_path / "customers.json")
    store1 = CustomerStore(persist_enabled=True, persist_path=path)
    created = store1.createCustomer({"name": "Cty CP ABC", "creditLimit": 25_000_000_000})

    store2 = CustomerStore(persist_enabled=True, persist_path=path)
    reloaded = store2.getCustomer(created["id"])
    assert reloaded is not None
    assert reloaded["name"] == "Cty CP ABC"
    assert reloaded["creditLimit"] == 25_000_000_000.0


def test_store_status_memory_only_in_tests():
    store = getCustomerStore()
    status = store.storeStatus()
    assert status["persistEnabled"] is False
    assert status["mode"] == "memory-only"


# ── Router ───────────────────────────────────────────────────────────────────

def test_router_create_read_update_delete_roundtrip():
    resetCustomerStoreSingleton()
    client = TestClient(api)
    base = "/api/v1/customer"

    res = client.post(f"{base}/list")
    assert res.status_code == 200
    assert res.json() == []

    res2 = client.post(f"{base}/save", json={"name": "Cty CP ABC", "creditLimit": 25_000_000_000})
    assert res2.status_code == 200
    created = res2.json()
    assert created["id"] == "CUST001"

    res3 = client.post(f"{base}/get", json={"id": created["id"]})
    assert res3.status_code == 200
    assert res3.json()["name"] == "Cty CP ABC"

    res4 = client.post(f"{base}/update", json={"id": created["id"], "creditLimit": 30_000_000_000})
    assert res4.status_code == 200
    assert res4.json()["creditLimit"] == 30_000_000_000.0

    res5 = client.post(f"{base}/delete", json={"id": created["id"]})
    assert res5.status_code == 200
    assert res5.json()["deleted"] is True

    res6 = client.post(f"{base}/get", json={"id": created["id"]})
    assert res6.status_code == 404


def test_router_save_rejects_invalid_payload_with_400():
    resetCustomerStoreSingleton()
    client = TestClient(api)
    res = client.post("/api/v1/customer/save", json={"name": "Cty CP ABC", "creditLimit": -1})
    assert res.status_code == 400
    assert res.json()["code"] == "CUSTOMER_VALIDATION_ERROR"


def test_compat_router_mounted_at_legacy_path():
    resetCustomerStoreSingleton()
    client = TestClient(api)
    res = client.post("/nts.uk.fn.web/webapi/ctx/func/customer/list")
    assert res.status_code == 200
    assert res.json() == []
