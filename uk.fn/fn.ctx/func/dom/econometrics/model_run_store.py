"""EconometricsRunStore — append-only Model Run Record + Quantification Record persistence.

Follows the ONLY sanctioned persistence pattern in this codebase (func.app.insight.InsightService:
process-wide singleton, threading.RLock, JSON-file snapshot via a settings-driven path) — no
Django ORM model/migration exists anywhere in this repo, so introducing one here would be new,
unreviewed database architecture, which the Architecture Contract (point 11: no unnecessary DB
architecture changes) explicitly asks to avoid.

Unlike InsightService's mutate-in-place PeriodFact, this store is APPEND-ONLY: a run is never
edited after creation (Architecture Contract point 6 — full provenance/versioning). Re-running the
same configuration creates a new record with a new run_id.
"""
from __future__ import annotations

import json
import threading
import uuid
from dataclasses import asdict, dataclass
from datetime import datetime, timedelta, timezone
from pathlib import Path
from typing import Any

from django.conf import settings

VN_TZ = timezone(timedelta(hours=7))

MODEL_REGISTRY_VERSION = "1.0.0"
FORMULA_CATALOG_VERSION = "phase6-1.0.0"

_lock = threading.RLock()
_instance: "EconometricsRunStore | None" = None


def nowIso() -> str:
    return datetime.now(VN_TZ).isoformat()


@dataclass(frozen=True, slots=True)
class ModelRunRecord:
    run_id: str
    model_id: str
    model_registry_version: str
    engine_id: str
    engine_version: str
    timestamp: str
    data_source_refs: tuple[dict[str, Any], ...]
    config: dict[str, Any]
    estimation_method: str
    referenced_formula_ids: tuple[dict[str, Any], ...]
    estimated_by: str
    coefficients: tuple[dict[str, Any], ...]
    diagnostic_results: dict[str, Any]
    warnings: tuple[str, ...]
    forecast: dict[str, Any] | None
    reliability_label: str
    status: str


@dataclass(frozen=True, slots=True)
class QuantificationRecord:
    quantification_id: str
    question_vi: str
    steps: tuple[dict[str, Any], ...]
    result: Any
    reliability_label: str
    timestamp: str
    certified_by: str


class EconometricsRunStore:
    def __init__(self, persist_enabled: bool = False, persist_path: str = "") -> None:
        self.persist_enabled = persist_enabled and bool(persist_path)
        self.persist_path = Path(persist_path) if persist_path else None
        self.runs: list[ModelRunRecord] = []
        self.quantifications: list[QuantificationRecord] = []
        loaded = False
        if self.persist_enabled and self.persist_path and self.persist_path.exists():
            try:
                loaded = self._loadFromDisk()
            except Exception:
                loaded = False
        if not loaded:
            self._persist()

    def appendRun(self, record: ModelRunRecord) -> ModelRunRecord:
        with _lock:
            self.runs.append(record)
            self._persist()
        return record

    def appendQuantification(self, record: QuantificationRecord) -> QuantificationRecord:
        with _lock:
            self.quantifications.append(record)
            self._persist()
        return record

    def listRuns(self, model_id: str | None = None) -> list[ModelRunRecord]:
        if model_id is None:
            return list(self.runs)
        return [r for r in self.runs if r.model_id == model_id]

    def getRun(self, run_id: str) -> ModelRunRecord | None:
        return next((r for r in self.runs if r.run_id == run_id), None)

    def listQuantifications(self) -> list[QuantificationRecord]:
        return list(self.quantifications)

    def _persist(self) -> None:
        if not self.persist_enabled or self.persist_path is None:
            return
        try:
            self.persist_path.parent.mkdir(parents=True, exist_ok=True)
            with self.persist_path.open("w", encoding="utf-8") as f:
                json.dump(self._toSnapshot(), f, ensure_ascii=False, indent=2, default=str)
        except OSError:
            pass

    def _loadFromDisk(self) -> bool:
        assert self.persist_path is not None
        with self.persist_path.open(encoding="utf-8") as f:
            snap = json.load(f)
        runs = snap.get("runs") or []
        quants = snap.get("quantifications") or []
        self.runs = [
            ModelRunRecord(**_tupleize(r, ("data_source_refs", "referenced_formula_ids", "coefficients", "warnings")))
            for r in runs]
        self.quantifications = [QuantificationRecord(**_tupleize(q, ("steps",))) for q in quants]
        return True

    def _toSnapshot(self) -> dict[str, Any]:
        return {
            "runs": [asdict(r) for r in self.runs],
            "quantifications": [asdict(q) for q in self.quantifications],
        }


def _tupleize(d: dict[str, Any], keys: tuple[str, ...]) -> dict[str, Any]:
    out = dict(d)
    for k in keys:
        if k in out and isinstance(out[k], list):
            out[k] = tuple(out[k])
    return out


def newRunId() -> str:
    return f"run_{uuid.uuid4().hex[:16]}"


def newQuantificationId() -> str:
    return f"quant_{uuid.uuid4().hex[:16]}"


def getRunStore() -> EconometricsRunStore:
    global _instance
    with _lock:
        if _instance is None:
            path = getattr(settings, "MODEL_RUN_STORE_PATH", "") or ""
            _instance = EconometricsRunStore(persist_enabled=bool(path), persist_path=path)
        return _instance


def resetRunStoreSingleton() -> None:
    global _instance
    with _lock:
        _instance = None
