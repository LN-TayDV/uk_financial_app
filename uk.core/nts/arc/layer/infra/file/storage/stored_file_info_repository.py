"""nts.arc.layer.infra.file.storage.StoredFileInfoRepository."""
from __future__ import annotations

from abc import ABC, abstractmethod
from typing import Optional

from nts.arc.layer.app.file.storage.stored_file_info import StoredFileInfo


class StoredFileInfoRepository(ABC):
    @abstractmethod
    def find(self, file_id: str) -> Optional[StoredFileInfo]:
        raise NotImplementedError

    @abstractmethod
    def findZipEntry(self, file_id: str, entry_name: str) -> Optional[StoredFileInfo]:
        raise NotImplementedError

    @abstractmethod
    def add(self, file_info: StoredFileInfo) -> None:
        raise NotImplementedError

    @abstractmethod
    def delete(self, file_id: str) -> None:
        raise NotImplementedError
