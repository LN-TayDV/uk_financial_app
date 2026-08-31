"""application.web.api.ShrInfraFileStorageWebService — Java path parity (FileGate)."""
from __future__ import annotations

from typing import Any

from nts.arc.layer.infra.file.storage.file_gate import FileGate, InMemoryFileStorage, StoredFileInfo, getStorage


class ShrInfraFileStorageWebService:
    def __init__(self, storage: InMemoryFileStorage | None = None, gate: FileGate | None = None) -> None:
        self.storage = storage or getStorage()
        self.gate = gate or FileGate(self.storage)

    def getInfo(self, file_id: str) -> dict[str, Any]:
        info = self.storage.getInfo(file_id)
        if info is None:
            return {
                "name": file_id,
                "fileName": file_id,
                "originalName": file_id,
                "size": 0,
                "fileSize": 0,
            }
        return self._toInfoMap(info)

    def delete(self, file_id: str) -> None:
        self.storage.delete(file_id)

    def isExist(self, file_id: str) -> dict[str, bool]:
        return {"value": self.storage.getInfo(file_id) is not None}

    def download(self, file_id: str) -> StoredFileInfo | None:
        return self.storage.getInfo(file_id)

    def liveView(self, file_id: str) -> StoredFileInfo | None:
        return self.download(file_id)

    def _toInfoMap(self, info: StoredFileInfo) -> dict[str, Any]:
        return {
            "id": info.id,
            "name": info.original_name,
            "fileName": info.original_name,
            "originalName": info.original_name,
            "size": len(info.content),
            "fileSize": len(info.content),
            "mimeType": info.mime_type,
        }
