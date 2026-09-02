"""SbizStore + Ninja router — Business/Material/Unit settings persistence."""
from __future__ import annotations

import pytest

pytest.importorskip("ninja")

import django

django.setup()

from ninja.testing import TestClient  # noqa: E402

from func.app.sbiz import getSbiz, resetSbizSingleton  # noqa: E402
from func.ws.sbiz.sbiz_web_service import router  # noqa: E402


@pytest.fixture(autouse=True)
def _reset_store():
    resetSbizSingleton()
    yield
    resetSbizSingleton()


def test_seed_is_tagged_seed_demo_not_observed():
    """Honesty rule: seed content must never present itself as USER_OBSERVED."""
    store = getSbiz()
    assert store.getBusiness()["provenance"] == "SEED_DEMO"
    assert all(m["provenance"] == "SEED_DEMO" for m in store.listMaterials())
    assert all(u["provenance"] == "SEED_DEMO" for u in store.listUnits())
    assert all(c["provenance"] == "SEED_DEMO" for c in store.listCategories())
    assert all(s["provenance"] == "SEED_DEMO" for s in store.listSuppliers())
    assert all(c["provenance"] == "SEED_DEMO" for c in store.listChannels())
    assert len(store.listMaterials()) == 3
    assert len(store.listUnits()) == 5
    assert len(store.listCategories()) == 2
    assert len(store.listSuppliers()) == 1
    assert len(store.listChannels()) == 1


def test_save_business_flips_provenance_to_user_observed():
    store = getSbiz()
    updated = store.saveBusiness({"name": "Quán Bún Chả Cá Thật"})
    assert updated["name"] == "Quán Bún Chả Cá Thật"
    assert updated["provenance"] == "USER_OBSERVED"
    # untouched fields survive the patch
    assert updated["currency"] == "VND"


def test_save_material_new_row_gets_stable_id_and_user_observed():
    store = getSbiz()
    created = store.saveMaterial({"name": "Ớt", "unitCode": "kg", "unitCost": 60000, "supplier": "Chợ", "active": True})
    assert created["id"] == "MAT004"
    assert created["provenance"] == "USER_OBSERVED"
    assert len(store.listMaterials()) == 4


def test_save_material_existing_row_edits_in_place_and_flips_provenance():
    store = getSbiz()
    edited = store.saveMaterial({"id": "MAT001", "unitCost": 195000})
    assert edited["id"] == "MAT001"
    assert edited["unitCost"] == 195000
    assert edited["name"] == "Chả cá"  # untouched field survives
    assert edited["provenance"] == "USER_OBSERVED"
    assert len(store.listMaterials()) == 3  # no duplicate row created


def test_delete_material():
    store = getSbiz()
    assert store.deleteMaterial("MAT002") is True
    assert len(store.listMaterials()) == 2
    assert store.deleteMaterial("MAT002") is False  # already gone


def test_unit_crud():
    store = getSbiz()
    created = store.saveUnit({"code": "bao", "label": "Bao (25kg)", "category": "weight", "factorToBase": 25.0})
    assert created["id"] == "UNIT006"
    assert len(store.listUnits()) == 6
    assert store.deleteUnit(created["id"]) is True
    assert len(store.listUnits()) == 5


def test_category_crud():
    store = getSbiz()
    created = store.saveCategory({"code": "dessert", "label": "Tráng miệng"})
    assert created["id"] == "CAT003"
    assert len(store.listCategories()) == 3
    assert store.deleteCategory(created["id"]) is True
    assert len(store.listCategories()) == 2


def test_supplier_crud():
    store = getSbiz()
    created = store.saveSupplier({"name": "Cơ sở bún Minh Tâm", "paymentTerms": "7 ngày", "leadTimeDays": 1})
    assert created["id"] == "SUP002"
    assert len(store.listSuppliers()) == 2
    assert store.deleteSupplier(created["id"]) is True
    assert len(store.listSuppliers()) == 1


def test_channel_crud():
    store = getSbiz()
    created = store.saveChannel({"name": "Giao hàng", "type": "delivery"})
    assert created["id"] == "CH002"
    assert len(store.listChannels()) == 2
    assert store.deleteChannel(created["id"]) is True
    assert len(store.listChannels()) == 1


def test_router_business_roundtrip():
    """FE's ajax() always POSTs regardless of read/write semantics (insight_web_service.py
    precedent) — every route here is POST-only, one path per action."""
    resetSbizSingleton()
    client = TestClient(router)
    res = client.post("/business")
    assert res.status_code == 200
    assert res.json()["provenance"] == "SEED_DEMO"

    res2 = client.post("/business/save", json={"name": "Tiệm Cà Phê Góc Phố"})
    assert res2.status_code == 200
    assert res2.json()["name"] == "Tiệm Cà Phê Góc Phố"
    assert res2.json()["provenance"] == "USER_OBSERVED"


def test_router_materials_roundtrip():
    resetSbizSingleton()
    client = TestClient(router)
    res = client.post("/materials")
    assert res.status_code == 200
    assert len(res.json()) == 3

    res2 = client.post("/materials/save", json={"name": "Hành lá", "unitCode": "kg", "unitCost": 30000, "supplier": "Chợ", "active": True})
    assert res2.status_code == 200
    assert res2.json()["id"] == "MAT004"

    res3 = client.post("/materials/delete", json={"id": "MAT004"})
    assert res3.status_code == 200
    assert res3.json()["deleted"] is True


def test_store_status_memory_only_in_tests():
    """SBIZ_STORE_PATH is "" under settings/test.py — must report memory-only, not silently succeed a file write."""
    store = getSbiz()
    status = store.storeStatus()
    assert status["persistEnabled"] is False
    assert status["mode"] == "memory-only"
