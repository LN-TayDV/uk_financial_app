"""application.web.api.ImageEditorWebService — image editor API shell."""
from __future__ import annotations

from typing import Any


class ImageEditorWebService:
    def process(self, payload: dict[str, Any] | None = None) -> dict[str, Any]:
        return {"status": "OK", "payload": dict(payload or {})}
