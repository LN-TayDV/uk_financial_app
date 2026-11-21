"""nts.arc.layer.infra.file.storage — FileGate upload/download in-memory stub."""
from __future__ import annotations

from dataclasses import dataclass, field
from threading import RLock
from typing import Any
from uuid import uuid4


@dataclass
class StoredFileInfo:
    id: str
    original_name: str
    stereotype: str = "samplefile"
    mime_type: str = "application/octet-stream"
    content: bytes = field(default=b"", repr=False)

    def toDict(self) -> dict[str, Any]:
        return {
            "id": self.id,
            "originalName": self.original_name,
            "stereotype": self.stereotype,
            "mimeType": self.mime_type,
            "size": len(self.content),
        }


class InMemoryFileStorage:
    def __init__(self) -> None:
        self._lock = RLock()
        self._files: dict[str, StoredFileInfo] = {}

    def store(
        self,
        content: bytes,
        original_name: str,
        stereotype: str = "samplefile",
        mime_type: str = "application/octet-stream",
    ) -> StoredFileInfo:
        info = StoredFileInfo(
            id=str(uuid4()),
            original_name=original_name,
            stereotype=stereotype,
            mime_type=mime_type,
            content=content,
        )
        with self._lock:
            self._files[info.id] = info
        return info

    def getInfo(self, file_id: str) -> StoredFileInfo | None:
        with self._lock:
            return self._files.get(file_id)

    def getBytes(self, file_id: str) -> bytes | None:
        info = self.getInfo(file_id)
        return None if info is None else info.content

    def delete(self, file_id: str) -> None:
        with self._lock:
            self._files.pop(file_id, None)

    def clear(self) -> None:
        with self._lock:
            self._files.clear()


_STORAGE = InMemoryFileStorage()


def getStorage() -> InMemoryFileStorage:
    return _STORAGE


class FileGate:
    """Parity helper for FileGateWebService upload/download."""

    def __init__(self, storage: InMemoryFileStorage | None = None) -> None:
        self.storage = storage or getStorage()

    def upload(
        self,
        content: bytes,
        filename: str,
        stereotype: str = "samplefile",
        mime_type: str = "application/octet-stream",
    ) -> dict[str, str]:
        if not content:
            raise RuntimeError("userfile is required")
        stored = self.storage.store(content, filename, stereotype=stereotype, mime_type=mime_type)
        return {"id": stored.id}

    def download(self, file_id: str) -> StoredFileInfo:
        info = self.storage.getInfo(file_id)
        if info is None:
            raise RuntimeError("stored file general-info is not found.")
        return info
