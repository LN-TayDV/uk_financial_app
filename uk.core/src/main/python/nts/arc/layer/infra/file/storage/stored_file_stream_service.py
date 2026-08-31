"""nts.arc.layer.infra.file.storage.StoredFileStreamService."""
from __future__ import annotations

from abc import ABC, abstractmethod
from typing import BinaryIO

from nts.arc.layer.app.file.storage.stored_file_info import StoredFileInfo


class StoredFileStreamService(ABC):
    @abstractmethod
    def store(self, file_info: StoredFileInfo, stream_to_store: BinaryIO | bytes) -> None:
        raise NotImplementedError

    @abstractmethod
    def storeZipEntry(
        self, file_info: StoredFileInfo, stream_to_store: BinaryIO | bytes
    ) -> None:
        raise NotImplementedError

    @abstractmethod
    def takeOut(self, file_info: StoredFileInfo) -> BinaryIO:
        raise NotImplementedError

    @abstractmethod
    def takeOutFromFileId(self, file_id: str) -> BinaryIO:
        raise NotImplementedError

    @abstractmethod
    def takeOutDeleteOnClosed(self, file_info: StoredFileInfo) -> BinaryIO:
        raise NotImplementedError

    @abstractmethod
    def delete(self, file_id: str) -> None:
        raise NotImplementedError
