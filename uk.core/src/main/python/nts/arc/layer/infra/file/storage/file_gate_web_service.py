"""nts.arc.layer.infra.file.storage.FileGateWebService — upload/download API shell."""
from __future__ import annotations

from typing import Any
from urllib.parse import quote

from nts.arc.layer.infra.file.storage.file_gate import FileGate, StoredFileInfo, getStorage


class FileGateWebService:
    """Parity surface for Java FileGateWebService (Django views can wrap this)."""

    def __init__(self, storage: Any | None = None) -> None:
        self._gate = FileGate(storage or getStorage())

    @staticmethod
    def contentDisposition(file_info: StoredFileInfo) -> str:
        original_name = file_info.original_name
        if "/" in original_name:
            original_name = original_name.split("/", 1)[1]
        encoded = quote(original_name, safe="")
        return f'attachment; filename="{encoded}"'

    def download(self, file_id: str) -> StoredFileInfo:
        return self._gate.download(file_id)

    def upload(
        self,
        content: bytes,
        filename: str | None = None,
        stereotype: str = "samplefile",
        mime_type: str = "application/octet-stream",
    ) -> dict[str, str]:
        if not content:
            raise RuntimeError("userfile is required")
        name = filename or "upload.bin"
        return self._gate.upload(content, name, stereotype=stereotype, mime_type=mime_type)
