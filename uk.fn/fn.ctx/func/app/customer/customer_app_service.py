"""CustomerStore — canonical AR-customer persistence (T-025).

Same JSON-file-singleton pattern as func.app.invoice.InvoiceStore (T-020) / func.app.sbiz.SbizStore
— proven durable-persistence pattern in this codebase. No seed/demo data, matching Invoice's own
"zero production mock" decision: every Customer here comes from the real CRUD API.
"""
from __future__ import annotations

import json
import threading
from copy import deepcopy
from pathlib import Path
from typing import Any

from .customer import Customer, CustomerValidationError

_lock = threading.RLock()
_instance: CustomerStore | None = None


def getCustomerStore() -> CustomerStore:
    global _instance
    with _lock:
        if _instance is None:
            from django.conf import settings

            path = getattr(settings, "CUSTOMER_STORE_PATH", "") or ""
            persist = bool(path)
            _instance = CustomerStore(persist_enabled=persist, persist_path=path)
        return _instance


def resetCustomerStoreSingleton() -> None:
    global _instance
    with _lock:
        _instance = None


def _newCustomerId(existing: dict[str, Any]) -> str:
    n = 1
    while f"CUST{n:03d}" in existing:
        n += 1
    return f"CUST{n:03d}"


class CustomerStore:
    def __init__(self, persist_enabled: bool = False, persist_path: str = ""):
        self.persist_enabled = persist_enabled and bool(persist_path)
        self.persist_path = Path(persist_path) if persist_path else None
        self.customers: dict[str, dict[str, Any]] = {}
        loaded = False
        if self.persist_enabled and self.persist_path and self.persist_path.exists():
            try:
                loaded = self._loadFromDisk()
            except Exception:
                loaded = False
        if not loaded:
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
        self.customers.clear()
        self._persist()
        return self.storeStatus()

    # ── Customer CRUD ────────────────────────────────────────────────────
    def listCustomers(self) -> list[dict[str, Any]]:
        return [deepcopy(r) for r in sorted(self.customers.values(), key=lambda r: r["id"])]

    def getCustomer(self, customer_id: str) -> dict[str, Any] | None:
        row = self.customers.get(customer_id)
        return deepcopy(row) if row is not None else None

    def getCustomerByName(self, name: str) -> dict[str, Any] | None:
        for row in self.customers.values():
            if row["name"] == name:
                return deepcopy(row)
        return None

    def createCustomer(self, row: dict[str, Any]) -> dict[str, Any]:
        name = row.get("name")
        if name and self.getCustomerByName(name) is not None:
            raise CustomerValidationError(f"customer name already exists: {name}")
        new_id = _newCustomerId(self.customers)
        entity = Customer.create(
            id=new_id,
            name=name,
            creditLimit=row.get("creditLimit"),
            paymentTermDays=row.get("paymentTermDays", 30),
            earlyPaymentDiscountPercent=row.get("earlyPaymentDiscountPercent", 0),
            alertThresholdPercent=row.get("alertThresholdPercent", 80),
        )
        rec = entity.toDict()
        self.customers[new_id] = rec
        self._persist()
        return deepcopy(rec)

    def updateCustomer(self, customer_id: str, patch: dict[str, Any]) -> dict[str, Any]:
        existing = self.customers.get(customer_id)
        if existing is None:
            raise CustomerValidationError(f"customer not found: {customer_id}")
        new_name = patch.get("name")
        if new_name and new_name != existing["name"]:
            clash = self.getCustomerByName(new_name)
            if clash is not None and clash["id"] != customer_id:
                raise CustomerValidationError(f"customer name already exists: {new_name}")
        current = Customer.fromDict(existing)
        changes = {
            k: patch[k]
            for k in ("name", "creditLimit", "paymentTermDays", "earlyPaymentDiscountPercent", "alertThresholdPercent")
            if k in patch and patch[k] is not None
        }
        updated = current.withUpdates(**changes)
        rec = updated.toDict()
        self.customers[customer_id] = rec
        self._persist()
        return deepcopy(rec)

    def deleteCustomer(self, customer_id: str) -> bool:
        existed = self.customers.pop(customer_id, None) is not None
        if existed:
            self._persist()
        return existed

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
        if "customers" not in snap:
            return False
        self.customers = {c["id"]: c for c in snap.get("customers") or []}
        return True

    def _toSnapshot(self) -> dict[str, Any]:
        return {"customers": [deepcopy(c) for c in self.customers.values()]}
