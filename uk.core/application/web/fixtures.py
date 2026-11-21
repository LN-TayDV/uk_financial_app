"""application.web.fixtures — API_REGISTRY JSON load/overlay (host platform)."""
from __future__ import annotations

import copy
import json
import threading
from pathlib import Path
from typing import Any

from django.conf import settings

_lock = threading.RLock()
_overlay: dict[str, Any] = {}

#: Khoá envelope của fixture — metadata nguồn, KHÔNG phải payload form.
#: `putFixtureData` giữ nguyên các khoá này khi ghi đè `data`.
FIXTURE_ENVELOPE_KEYS = frozenset({"sourceClass", "source", "how", "quality", "links"})


def fixturesDir() -> Path:
    return Path(
        getattr(
            settings,
            "FIXTURES_DIR",
            Path(__file__).resolve().parents[2] / "fixtures" / "api_registry",
        )
    )


def loadFixture(name: str) -> Any:
    """Load API_REGISTRY fixture JSON. Overlay wins for PUT mutations."""
    key = name if name.endswith(".json") else f"{name}.json"
    with _lock:
        if key in _overlay:
            return copy.deepcopy(_overlay[key])
        path = fixturesDir() / key
        if not path.exists():
            return None
        with path.open(encoding="utf-8") as f:
            return json.load(f)


def saveFixture(name: str, data: Any) -> Any:
    """In-memory overlay for PUT (does not rewrite committed fixtures)."""
    key = name if name.endswith(".json") else f"{name}.json"
    with _lock:
        _overlay[key] = copy.deepcopy(data)
        return copy.deepcopy(data)


def fixtureData(name: str) -> Any:
    """Return fixture `data` field when present, else whole document."""
    doc = loadFixture(name)
    if doc is None:
        return None
    if isinstance(doc, dict) and "data" in doc:
        return copy.deepcopy(doc["data"])
    return doc


def putFixtureData(name: str, data: Any) -> Any:
    """Ghi `data` mới nhưng GIỮ envelope metadata của fixture gốc.

    PUT chỉ thay phần payload nghiệp vụ; các khoá mô tả nguồn (`sourceClass`,
    `source`, `how`, `quality`, `links`) là metadata do fixture khai báo, không
    phải input của form — xoá chúng làm mất ngữ cảnh dữ liệu (DOMAIN_GAP-01).
    """
    doc = loadFixture(name) or {"endpoint": name, "data": data}
    if isinstance(doc, dict):
        doc = copy.deepcopy(doc)
        if isinstance(doc.get("data"), dict) and isinstance(data, dict):
            preserved = {
                key: value
                for key, value in doc["data"].items()
                if key in FIXTURE_ENVELOPE_KEYS
            }
            doc["data"] = {**data, **preserved}
        else:
            doc["data"] = data
        return saveFixture(name, doc)
    return saveFixture(name, data)


def resetOverlay() -> None:
    with _lock:
        _overlay.clear()
