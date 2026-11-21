"""application.web.api.HcShareFileWebService — share/file API shell."""
from __future__ import annotations

from typing import Any
from uuid import uuid4


class HcShareFileWebService:
    def ack(self, file_type: str, file_sub_type: str) -> dict[str, str]:
        return {"key": str(uuid4()), "fileType": file_type, "fileSubType": file_sub_type}

    def upload(self, files: list[Any] | None = None, key: str | None = None) -> list[dict[str, str]]:
        if not files:
            return []
        return [{"id": str(uuid4()), "key": key or "", "name": getattr(f, "name", "file")} for f in files]
