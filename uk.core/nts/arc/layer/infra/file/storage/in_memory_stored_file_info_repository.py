"""nts.arc.layer.infra.file.storage.InMemoryStoredFileInfoRepository."""
from __future__ import annotations

from threading import RLock
from typing import Optional

from nts.arc.layer.app.file.storage.stored_file_info import StoredFileInfo
from nts.arc.layer.infra.file.storage.local_stored_file_stream_service import (
    LocalStoredFileStreamService,
)
from nts.arc.layer.infra.file.storage.stored_file_info_repository import StoredFileInfoRepository


class InMemoryStoredFileInfoRepository(StoredFileInfoRepository):
    def __init__(self, stream_service: LocalStoredFileStreamService | None = None) -> None:
        self._stream_service = stream_service or LocalStoredFileStreamService()
        self._files: dict[str, StoredFileInfo] = {}
        self._lock = RLock()

    def find(self, file_id: str) -> Optional[StoredFileInfo]:
        with self._lock:
            return self._files.get(file_id)

    def findZipEntry(self, file_id: str, entry_name: str) -> Optional[StoredFileInfo]:
        parent = self.find(file_id)
        if parent is None:
            return None
        return self._stream_service.findZipEntryInfo(parent, entry_name)

    def add(self, file_info: StoredFileInfo) -> None:
        with self._lock:
            self._files[file_info.id] = file_info

    def delete(self, file_id: str) -> None:
        with self._lock:
            self._files.pop(file_id, None)
