"""SbizStore — Small Business master-data persistence (Business/Material/Unit settings).

Same shape as func.app.insight.InsightService (singleton + JSON-file snapshot via Django
settings.SBIZ_STORE_PATH, seeded on first run/missing file) — that is the one real, working
persistence pattern already proven in this codebase; no Django ORM model exists anywhere in this
repo outside the empty accounts stub, so this follows the established convention rather than
introducing a first-of-its-kind DB migration path for a single new module.

Scope (Part 12 of the Small Business master prompt — SETTINGS only, no cost/price/transaction
fields here): Business identity, Material master, Unit master, Category lookup, Supplier/Channel
directory. Product master already has a real, shipped, tested owner (SBIZ001A, `sbiz/001/a`) —
deliberately not duplicated or split apart here; see SMALL_BUSINESS_IMPLEMENTATION_PROGRESS.md for
the reasoning.

Collections here are consumed by four separate screens per SMALL_BUSINESS_SCREEN_BY_SCREEN_SPEC.md's
authoritative numbering (A01/A02/A04/A05) — one store, four FE screens, not one store per screen:
SBIZ002A (business only), SBIZ003A (units + categories), SBIZ004A (materials), SBIZ005A
(suppliers + channels).
"""
from __future__ import annotations

import json
import threading
from copy import deepcopy
from datetime import datetime, timedelta, timezone
from pathlib import Path
from typing import Any

VN_TZ = timezone(timedelta(hours=7))

_lock = threading.RLock()
_instance: SbizStore | None = None


def getSbiz() -> SbizStore:
    global _instance
    with _lock:
        if _instance is None:
            from django.conf import settings

            path = getattr(settings, "SBIZ_STORE_PATH", "") or ""
            persist = bool(path)
            _instance = SbizStore(persist_enabled=persist, persist_path=path)
        return _instance


def resetSbizSingleton() -> None:
    global _instance
    with _lock:
        _instance = None


def _nowIso() -> str:
    return datetime.now(VN_TZ).isoformat()


def _newId(prefix: str, existing: dict[str, Any]) -> str:
    n = 1
    while f"{prefix}{n:03d}" in existing:
        n += 1
    return f"{prefix}{n:03d}"


class SbizStore:
    def __init__(self, persist_enabled: bool = False, persist_path: str = ""):
        self.persist_enabled = persist_enabled and bool(persist_path)
        self.persist_path = Path(persist_path) if persist_path else None
        self.business: dict[str, Any] = {}
        self.materials: dict[str, dict[str, Any]] = {}
        self.units: dict[str, dict[str, Any]] = {}
        self.categories: dict[str, dict[str, Any]] = {}
        self.suppliers: dict[str, dict[str, Any]] = {}
        self.channels: dict[str, dict[str, Any]] = {}
        loaded = False
        if self.persist_enabled and self.persist_path and self.persist_path.exists():
            try:
                loaded = self._loadFromDisk()
            except Exception:
                loaded = False
        if not loaded:
            self._seed()
            self._persist()

    # ── store ────────────────────────────────────────────────────────────
    def storeStatus(self) -> dict[str, Any]:
        if not self.persist_enabled or self.persist_path is None:
            return {"persistEnabled": False, "path": None, "fileExists": False, "mode": "memory-only"}
        return {
            "persistEnabled": True,
            "path": str(self.persist_path),
            "fileExists": self.persist_path.exists(),
            "mode": "file-json",
        }

    def resetStore(self) -> dict[str, Any]:
        self.business = {}
        self.materials.clear()
        self.units.clear()
        self.categories.clear()
        self.suppliers.clear()
        self.channels.clear()
        self._seed()
        self._persist()
        return self.storeStatus()

    # ── Business (single settings record) ───────────────────────────────
    def getBusiness(self) -> dict[str, Any]:
        return deepcopy(self.business)

    def saveBusiness(self, patch: dict[str, Any]) -> dict[str, Any]:
        for k in ("name", "type", "currency", "openedDate"):
            if k in patch and patch[k] is not None:
                self.business[k] = patch[k]
        self.business["provenance"] = "USER_OBSERVED"
        self.business["updatedAt"] = _nowIso()
        self._persist()
        return self.getBusiness()

    # ── Material master ─────────────────────────────────────────────────
    def listMaterials(self) -> list[dict[str, Any]]:
        return [deepcopy(m) for m in sorted(self.materials.values(), key=lambda r: r["id"])]

    def saveMaterial(self, row: dict[str, Any]) -> dict[str, Any]:
        rid = row.get("id")
        if rid and rid in self.materials:
            existing = self.materials[rid]
            for k in ("name", "unitCode", "unitCost", "supplier", "active"):
                if k in row and row[k] is not None:
                    existing[k] = row[k]
            existing["provenance"] = "USER_OBSERVED"
            existing["updatedAt"] = _nowIso()
            self._persist()
            return deepcopy(existing)
        new_id = _newId("MAT", self.materials)
        rec = {
            "id": new_id,
            "name": row.get("name", ""),
            "unitCode": row.get("unitCode", ""),
            "unitCost": float(row.get("unitCost") or 0),
            "supplier": row.get("supplier", ""),
            "active": bool(row.get("active", True)),
            "provenance": "USER_OBSERVED",
            "updatedAt": _nowIso(),
        }
        self.materials[new_id] = rec
        self._persist()
        return deepcopy(rec)

    def deleteMaterial(self, material_id: str) -> bool:
        existed = self.materials.pop(material_id, None) is not None
        if existed:
            self._persist()
        return existed

    # ── Unit master ──────────────────────────────────────────────────────
    def listUnits(self) -> list[dict[str, Any]]:
        return [deepcopy(u) for u in sorted(self.units.values(), key=lambda r: r["id"])]

    def saveUnit(self, row: dict[str, Any]) -> dict[str, Any]:
        rid = row.get("id")
        if rid and rid in self.units:
            existing = self.units[rid]
            for k in ("code", "label", "category", "factorToBase"):
                if k in row and row[k] is not None:
                    existing[k] = row[k]
            existing["provenance"] = "USER_OBSERVED"
            existing["updatedAt"] = _nowIso()
            self._persist()
            return deepcopy(existing)
        new_id = _newId("UNIT", self.units)
        rec = {
            "id": new_id,
            "code": row.get("code", ""),
            "label": row.get("label", ""),
            "category": row.get("category", "count"),
            "factorToBase": float(row.get("factorToBase") or 1.0),
            "provenance": "USER_OBSERVED",
            "updatedAt": _nowIso(),
        }
        self.units[new_id] = rec
        self._persist()
        return deepcopy(rec)

    def deleteUnit(self, unit_id: str) -> bool:
        existed = self.units.pop(unit_id, None) is not None
        if existed:
            self._persist()
        return existed

    # ── Category lookup ─────────────────────────────────────────────────
    def listCategories(self) -> list[dict[str, Any]]:
        return [deepcopy(c) for c in sorted(self.categories.values(), key=lambda r: r["id"])]

    def saveCategory(self, row: dict[str, Any]) -> dict[str, Any]:
        rid = row.get("id")
        if rid and rid in self.categories:
            existing = self.categories[rid]
            for k in ("code", "label"):
                if k in row and row[k] is not None:
                    existing[k] = row[k]
            existing["provenance"] = "USER_OBSERVED"
            existing["updatedAt"] = _nowIso()
            self._persist()
            return deepcopy(existing)
        new_id = _newId("CAT", self.categories)
        rec = {
            "id": new_id,
            "code": row.get("code", ""),
            "label": row.get("label", ""),
            "provenance": "USER_OBSERVED",
            "updatedAt": _nowIso(),
        }
        self.categories[new_id] = rec
        self._persist()
        return deepcopy(rec)

    def deleteCategory(self, category_id: str) -> bool:
        existed = self.categories.pop(category_id, None) is not None
        if existed:
            self._persist()
        return existed

    # ── Supplier directory ──────────────────────────────────────────────
    def listSuppliers(self) -> list[dict[str, Any]]:
        return [deepcopy(s) for s in sorted(self.suppliers.values(), key=lambda r: r["id"])]

    def saveSupplier(self, row: dict[str, Any]) -> dict[str, Any]:
        rid = row.get("id")
        if rid and rid in self.suppliers:
            existing = self.suppliers[rid]
            for k in ("name", "paymentTerms", "leadTimeDays"):
                if k in row and row[k] is not None:
                    existing[k] = row[k]
            existing["provenance"] = "USER_OBSERVED"
            existing["updatedAt"] = _nowIso()
            self._persist()
            return deepcopy(existing)
        new_id = _newId("SUP", self.suppliers)
        rec = {
            "id": new_id,
            "name": row.get("name", ""),
            "paymentTerms": row.get("paymentTerms", ""),
            "leadTimeDays": float(row.get("leadTimeDays") or 0),
            "provenance": "USER_OBSERVED",
            "updatedAt": _nowIso(),
        }
        self.suppliers[new_id] = rec
        self._persist()
        return deepcopy(rec)

    def deleteSupplier(self, supplier_id: str) -> bool:
        existed = self.suppliers.pop(supplier_id, None) is not None
        if existed:
            self._persist()
        return existed

    # ── Sales channel directory ─────────────────────────────────────────
    def listChannels(self) -> list[dict[str, Any]]:
        return [deepcopy(c) for c in sorted(self.channels.values(), key=lambda r: r["id"])]

    def saveChannel(self, row: dict[str, Any]) -> dict[str, Any]:
        rid = row.get("id")
        if rid and rid in self.channels:
            existing = self.channels[rid]
            for k in ("name", "type"):
                if k in row and row[k] is not None:
                    existing[k] = row[k]
            existing["provenance"] = "USER_OBSERVED"
            existing["updatedAt"] = _nowIso()
            self._persist()
            return deepcopy(existing)
        new_id = _newId("CH", self.channels)
        rec = {
            "id": new_id,
            "name": row.get("name", ""),
            "type": row.get("type", ""),
            "provenance": "USER_OBSERVED",
            "updatedAt": _nowIso(),
        }
        self.channels[new_id] = rec
        self._persist()
        return deepcopy(rec)

    def deleteChannel(self, channel_id: str) -> bool:
        existed = self.channels.pop(channel_id, None) is not None
        if existed:
            self._persist()
        return existed

    # ── seed (SEED_DEMO, explicit — never presented as USER_OBSERVED) ─────
    def _seed(self) -> None:
        self.business = {
            "name": "Quán Bún Chả Cá Minh Hoạ",
            "type": "food-stall",
            "currency": "VND",
            "openedDate": "2025-01-01",
            "provenance": "SEED_DEMO",
            "updatedAt": _nowIso(),
        }
        self.units = {
            "UNIT001": {"id": "UNIT001", "code": "kg", "label": "Kilôgam", "category": "weight", "factorToBase": 1.0, "provenance": "SEED_DEMO", "updatedAt": _nowIso()},
            "UNIT002": {"id": "UNIT002", "code": "g", "label": "Gam", "category": "weight", "factorToBase": 0.001, "provenance": "SEED_DEMO", "updatedAt": _nowIso()},
            "UNIT003": {"id": "UNIT003", "code": "l", "label": "Lít", "category": "volume", "factorToBase": 1.0, "provenance": "SEED_DEMO", "updatedAt": _nowIso()},
            "UNIT004": {"id": "UNIT004", "code": "ml", "label": "Mililít", "category": "volume", "factorToBase": 0.001, "provenance": "SEED_DEMO", "updatedAt": _nowIso()},
            "UNIT005": {"id": "UNIT005", "code": "cai", "label": "Cái", "category": "count", "factorToBase": 1.0, "provenance": "SEED_DEMO", "updatedAt": _nowIso()},
        }
        self.materials = {
            "MAT001": {"id": "MAT001", "name": "Chả cá", "unitCode": "kg", "unitCost": 180000.0, "supplier": "Chợ đầu mối Hoà Bình", "active": True, "provenance": "SEED_DEMO", "updatedAt": _nowIso()},
            "MAT002": {"id": "MAT002", "name": "Bún tươi", "unitCode": "kg", "unitCost": 15000.0, "supplier": "Cơ sở bún Minh Tâm", "active": True, "provenance": "SEED_DEMO", "updatedAt": _nowIso()},
            "MAT003": {"id": "MAT003", "name": "Rau sống", "unitCode": "kg", "unitCost": 25000.0, "supplier": "Chợ đầu mối Hoà Bình", "active": True, "provenance": "SEED_DEMO", "updatedAt": _nowIso()},
        }
        self.categories = {
            "CAT001": {"id": "CAT001", "code": "food", "label": "Thực phẩm", "provenance": "SEED_DEMO", "updatedAt": _nowIso()},
            "CAT002": {"id": "CAT002", "code": "beverage", "label": "Đồ uống", "provenance": "SEED_DEMO", "updatedAt": _nowIso()},
        }
        self.suppliers = {
            "SUP001": {"id": "SUP001", "name": "Chợ đầu mối Hoà Bình", "paymentTerms": "Trả ngay", "leadTimeDays": 0.0, "provenance": "SEED_DEMO", "updatedAt": _nowIso()},
        }
        self.channels = {
            "CH001": {"id": "CH001", "name": "Bán tại quán", "type": "dine-in", "provenance": "SEED_DEMO", "updatedAt": _nowIso()},
        }

    # ── persist ──────────────────────────────────────────────────────────
    def _persist(self) -> None:
        if not self.persist_enabled or self.persist_path is None:
            return
        try:
            self.persist_path.parent.mkdir(parents=True, exist_ok=True)
            with self.persist_path.open("w", encoding="utf-8") as f:
                json.dump(self._toSnapshot(), f, ensure_ascii=False, indent=2)
        except OSError:
            pass

    def _loadFromDisk(self) -> bool:
        assert self.persist_path is not None
        with self.persist_path.open(encoding="utf-8") as f:
            snap = json.load(f)
        if not snap.get("business") and not snap.get("materials") and not snap.get("units"):
            return False
        self.business = snap.get("business") or {}
        self.materials = {m["id"]: m for m in snap.get("materials") or []}
        self.units = {u["id"]: u for u in snap.get("units") or []}
        self.categories = {c["id"]: c for c in snap.get("categories") or []}
        self.suppliers = {s["id"]: s for s in snap.get("suppliers") or []}
        self.channels = {c["id"]: c for c in snap.get("channels") or []}
        return True

    def _toSnapshot(self) -> dict[str, Any]:
        return {
            "business": deepcopy(self.business),
            "materials": [deepcopy(m) for m in self.materials.values()],
            "units": [deepcopy(u) for u in self.units.values()],
            "categories": [deepcopy(c) for c in self.categories.values()],
            "suppliers": [deepcopy(s) for s in self.suppliers.values()],
            "channels": [deepcopy(c) for c in self.channels.values()],
        }
