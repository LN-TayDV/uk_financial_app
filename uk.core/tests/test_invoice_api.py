"""InvoiceStore + Ninja router — canonical AR transaction persistence (T-020).

No seed/demo data (unlike SbizStore) — T-020's scope is strictly "no production mock Invoice
source," so every test starts from an empty store and proves state transitions explicitly, not
just HTTP 200s.
"""
from __future__ import annotations

import pytest

pytest.importorskip("ninja")

import django

django.setup()

from ninja.testing import TestClient  # noqa: E402

from config.api import api  # noqa: E402
from func.app.invoice import (  # noqa: E402
    Invoice,
    InvoiceStore,
    InvoiceValidationError,
    getInvoiceStore,
    resetInvoiceStoreSingleton,
)


@pytest.fixture(autouse=True)
def _reset_store():
    resetInvoiceStoreSingleton()
    yield
    resetInvoiceStoreSingleton()


# ── Entity construction / invariants ────────────────────────────────────────

def test_valid_invoice_constructs():
    inv = Invoice.create(
        id="INV001", customerName="Cty CP ABC", issueDate="2026-06-01", dueDate="2026-07-01", amount=1000
    )
    assert inv.id == "INV001"
    assert inv.status == "OPEN"
    assert inv.currency == "VND"
    assert float(inv.amount) == 1000.0


@pytest.mark.parametrize(
    "kwargs,match",
    [
        ({"customerName": ""}, "customerName"),
        ({"amount": 0}, "amount"),
        ({"amount": -5}, "amount"),
        ({"issueDate": "not-a-date"}, "issueDate"),
        ({"dueDate": "2099-99-99"}, "dueDate"),
        ({"dueDate": "2026-05-01"}, "dueDate"),  # before issueDate 2026-06-01
        ({"status": "CANCELLED"}, "status"),
    ],
)
def test_invalid_invoice_rejected(kwargs, match):
    base = dict(id="INV001", customerName="Cty CP ABC", issueDate="2026-06-01", dueDate="2026-07-01", amount=1000)
    base.update(kwargs)
    with pytest.raises(InvoiceValidationError, match=match):
        Invoice.create(**base)


# ── Store CRUD — proving actual state transitions ───────────────────────────

def test_create_then_read_round_trips_business_fields():
    store = getInvoiceStore()
    created = store.createInvoice(
        {"customerName": "Cty CP ABC", "issueDate": "2026-06-01", "dueDate": "2026-07-01", "amount": 20_000_000}
    )
    assert created["id"] == "INV001"
    assert created["status"] == "OPEN"

    fetched = store.getInvoice(created["id"])
    assert fetched == created
    assert fetched["customerName"] == "Cty CP ABC"
    assert fetched["amount"] == 20_000_000.0


def test_create_rejects_invalid_payload_and_does_not_persist_partial_row():
    store = getInvoiceStore()
    with pytest.raises(InvoiceValidationError):
        store.createInvoice({"customerName": "", "issueDate": "2026-06-01", "dueDate": "2026-07-01", "amount": 100})
    assert store.listInvoices() == []


def test_create_then_update_then_read_shows_updated_value():
    store = getInvoiceStore()
    created = store.createInvoice(
        {"customerName": "Cty CP ABC", "issueDate": "2026-06-01", "dueDate": "2026-07-01", "amount": 1000}
    )
    updated = store.updateInvoice(created["id"], {"status": "PAID", "amount": 1500})
    assert updated["status"] == "PAID"
    assert updated["amount"] == 1500.0
    # untouched field survives the patch
    assert updated["customerName"] == "Cty CP ABC"

    fetched = store.getInvoice(created["id"])
    assert fetched["status"] == "PAID"
    assert fetched["amount"] == 1500.0


def test_update_rejects_invariant_violation_and_leaves_row_unchanged():
    store = getInvoiceStore()
    created = store.createInvoice(
        {"customerName": "Cty CP ABC", "issueDate": "2026-06-01", "dueDate": "2026-07-01", "amount": 1000}
    )
    with pytest.raises(InvoiceValidationError):
        store.updateInvoice(created["id"], {"amount": -1})
    assert store.getInvoice(created["id"])["amount"] == 1000.0


def test_update_unknown_id_raises():
    store = getInvoiceStore()
    with pytest.raises(InvoiceValidationError, match="not found"):
        store.updateInvoice("INV999", {"status": "PAID"})


def test_create_then_delete_then_read_and_list_show_absence():
    store = getInvoiceStore()
    created = store.createInvoice(
        {"customerName": "Cty CP ABC", "issueDate": "2026-06-01", "dueDate": "2026-07-01", "amount": 1000}
    )
    assert store.deleteInvoice(created["id"]) is True
    assert store.getInvoice(created["id"]) is None
    assert store.listInvoices() == []
    assert store.deleteInvoice(created["id"]) is False  # already gone


def test_multi_invoice_isolation():
    store = getInvoiceStore()
    a = store.createInvoice(
        {"customerName": "Cty A", "issueDate": "2026-06-01", "dueDate": "2026-07-01", "amount": 1000}
    )
    b = store.createInvoice(
        {"customerName": "Cty B", "issueDate": "2026-06-05", "dueDate": "2026-07-05", "amount": 2000}
    )
    store.updateInvoice(a["id"], {"status": "PAID"})
    store.deleteInvoice(a["id"])

    assert store.getInvoice(a["id"]) is None
    remaining = store.getInvoice(b["id"])
    assert remaining is not None
    assert remaining["status"] == "OPEN"
    assert remaining["customerName"] == "Cty B"
    assert [r["id"] for r in store.listInvoices()] == [b["id"]]


# ── Durable persistence — survives singleton reload / process restart ──────

def test_persistence_survives_store_reinitialize(tmp_path):
    path = str(tmp_path / "invoices.json")
    store1 = InvoiceStore(persist_enabled=True, persist_path=path)
    created = store1.createInvoice(
        {"customerName": "Cty CP ABC", "issueDate": "2026-06-01", "dueDate": "2026-07-01", "amount": 5_000_000}
    )

    # Simulate a fresh process: brand-new InvoiceStore instance reading the same file.
    store2 = InvoiceStore(persist_enabled=True, persist_path=path)
    reloaded = store2.getInvoice(created["id"])
    assert reloaded is not None
    assert reloaded["customerName"] == "Cty CP ABC"
    assert reloaded["amount"] == 5_000_000.0
    assert reloaded["status"] == "OPEN"


def test_persistence_survives_delete_across_reinitialize(tmp_path):
    path = str(tmp_path / "invoices.json")
    store1 = InvoiceStore(persist_enabled=True, persist_path=path)
    created = store1.createInvoice(
        {"customerName": "Cty CP ABC", "issueDate": "2026-06-01", "dueDate": "2026-07-01", "amount": 1000}
    )
    store1.deleteInvoice(created["id"])

    store2 = InvoiceStore(persist_enabled=True, persist_path=path)
    assert store2.listInvoices() == []


def test_store_status_memory_only_in_tests():
    """INVOICE_STORE_PATH is "" under settings/test.py — must report memory-only, not silently
    succeed a file write."""
    store = getInvoiceStore()
    status = store.storeStatus()
    assert status["persistEnabled"] is False
    assert status["mode"] == "memory-only"


# ── Router — POST-only, one path per action ─────────────────────────────────

def test_router_create_read_update_delete_roundtrip():
    """Exercised through the full mounted `api` app (config.api), not a bare Router — HttpError
    payloads here are dicts, and only the app's own registered exception handler (api.py's
    on_http_error) knows how to render a dict message; Ninja's default handler calls str(exc) and
    crashes on non-string messages, so a bare-router TestClient would not reflect real behavior."""
    resetInvoiceStoreSingleton()
    client = TestClient(api)
    base = "/api/v1/invoice"

    res = client.post(f"{base}/list")
    assert res.status_code == 200
    assert res.json() == []

    res2 = client.post(
        f"{base}/save",
        json={"customerName": "Cty CP ABC", "issueDate": "2026-06-01", "dueDate": "2026-07-01", "amount": 1000},
    )
    assert res2.status_code == 200
    created = res2.json()
    assert created["id"] == "INV001"

    res3 = client.post(f"{base}/get", json={"id": created["id"]})
    assert res3.status_code == 200
    assert res3.json()["customerName"] == "Cty CP ABC"

    res4 = client.post(f"{base}/update", json={"id": created["id"], "status": "PAID"})
    assert res4.status_code == 200
    assert res4.json()["status"] == "PAID"

    res5 = client.post(f"{base}/delete", json={"id": created["id"]})
    assert res5.status_code == 200
    assert res5.json()["deleted"] is True

    res6 = client.post(f"{base}/get", json={"id": created["id"]})
    assert res6.status_code == 404


def test_router_save_rejects_invalid_payload_with_400():
    resetInvoiceStoreSingleton()
    client = TestClient(api)
    res = client.post(
        "/api/v1/invoice/save",
        json={"customerName": "Cty CP ABC", "issueDate": "2026-06-01", "dueDate": "2026-07-01", "amount": -1},
    )
    assert res.status_code == 400
    assert res.json()["code"] == "INVOICE_VALIDATION_ERROR"


def test_compat_router_mounted_at_legacy_path():
    """Legacy-compat mount (the path the FE's ajax() helper actually calls) must resolve too."""
    resetInvoiceStoreSingleton()
    client = TestClient(api)
    res = client.post("/nts.uk.fn.web/webapi/ctx/func/invoice/list")
    assert res.status_code == 200
    assert res.json() == []
