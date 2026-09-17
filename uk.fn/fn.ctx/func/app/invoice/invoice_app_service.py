"""InvoiceStore — canonical AR transaction persistence (T-020).

Same shape as func.app.sbiz.SbizStore / func.app.insight.InsightService (singleton + JSON-file
snapshot via a Django settings path, RLock-guarded) — the one proven durable-persistence pattern in
this codebase. A new, separate store rather than folding into SbizStore: Invoice is a cross-module
concern (AR Aging, Cash Forecast, Liquidity, Covenant — see docs/research/system_audit/
FINAL_IMPLEMENTATION_ORDER.md T-020..T-023), not a small-business setting, so it gets its own
ownership boundary while reusing the same *pattern*.

Deliberately NO seed/demo data (unlike SbizStore, which seeds a demo business). T-020's scope is
strictly "no production mock Invoice source" — every invoice in this store is created via the real
CRUD API, so there is no SEED_DEMO/USER_OBSERVED provenance split to track either (that field was
considered and dropped: it would always read USER_OBSERVED here, adding no information).

T-021/T-022/T-023 (transaction-capture UI, AR Aging wiring, real AR alert) are explicitly NOT
implemented by this module — this is persistence + validation only, per the T-020 directive.
"""
from __future__ import annotations

import json
import threading
from copy import deepcopy
from pathlib import Path
from typing import Any

from .invoice import Invoice, InvoiceValidationError

_lock = threading.RLock()
_instance: InvoiceStore | None = None


def getInvoiceStore() -> InvoiceStore:
    global _instance
    with _lock:
        if _instance is None:
            from django.conf import settings

            path = getattr(settings, "INVOICE_STORE_PATH", "") or ""
            persist = bool(path)
            _instance = InvoiceStore(persist_enabled=persist, persist_path=path)
        return _instance


def resetInvoiceStoreSingleton() -> None:
    global _instance
    with _lock:
        _instance = None


def _newInvoiceId(existing: dict[str, Any]) -> str:
    n = 1
    while f"INV{n:03d}" in existing:
        n += 1
    return f"INV{n:03d}"


class InvoiceStore:
    def __init__(self, persist_enabled: bool = False, persist_path: str = ""):
        self.persist_enabled = persist_enabled and bool(persist_path)
        self.persist_path = Path(persist_path) if persist_path else None
        self.invoices: dict[str, dict[str, Any]] = {}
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
        self.invoices.clear()
        self._persist()
        return self.storeStatus()

    # ── Invoice CRUD ─────────────────────────────────────────────────────
    def listInvoices(self) -> list[dict[str, Any]]:
        return [deepcopy(r) for r in sorted(self.invoices.values(), key=lambda r: r["id"])]

    def getInvoice(self, invoice_id: str) -> dict[str, Any] | None:
        row = self.invoices.get(invoice_id)
        return deepcopy(row) if row is not None else None

    def createInvoice(self, row: dict[str, Any]) -> dict[str, Any]:
        new_id = _newInvoiceId(self.invoices)
        entity = Invoice.create(
            id=new_id,
            customerName=row.get("customerName"),
            issueDate=row.get("issueDate"),
            dueDate=row.get("dueDate"),
            amount=row.get("amount"),
            currency=row.get("currency", "VND"),
            status=row.get("status", "OPEN"),
        )
        rec = entity.toDict()
        self.invoices[new_id] = rec
        self._persist()
        return deepcopy(rec)

    def updateInvoice(self, invoice_id: str, patch: dict[str, Any]) -> dict[str, Any]:
        existing = self.invoices.get(invoice_id)
        if existing is None:
            raise InvoiceValidationError(f"invoice not found: {invoice_id}")
        current = Invoice.fromDict(existing)
        changes = {
            k: patch[k]
            for k in ("customerName", "issueDate", "dueDate", "amount", "currency", "status")
            if k in patch and patch[k] is not None
        }
        updated = current.withUpdates(**changes)
        rec = updated.toDict()
        self.invoices[invoice_id] = rec
        self._persist()
        return deepcopy(rec)

    def deleteInvoice(self, invoice_id: str) -> bool:
        existed = self.invoices.pop(invoice_id, None) is not None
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
        if "invoices" not in snap:
            return False
        self.invoices = {i["id"]: i for i in snap.get("invoices") or []}
        return True

    def _toSnapshot(self) -> dict[str, Any]:
        return {"invoices": [deepcopy(i) for i in self.invoices.values()]}
