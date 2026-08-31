"""nts.arc.layer.app.file.storage.FileStorage."""
from __future__ import annotations

from pathlib import Path
from typing import BinaryIO, Protocol, runtime_checkable

from nts.arc.layer.app.file.storage.stored_file_info import StoredFileInfo


@runtime_checkable
class FileStorage(Protocol):
    def store(self, path_to_source: Path, original_file_name: str, file_type: str) -> StoredFileInfo: ...

    def storeTemporary(self, path_to_source: Path, original_file_name: str) -> StoredFileInfo: ...

    def getInfo(self, file_id: str) -> StoredFileInfo | None: ...

    def delete(self, file_id: str) -> None: ...
