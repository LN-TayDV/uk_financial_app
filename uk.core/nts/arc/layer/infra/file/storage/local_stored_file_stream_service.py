"""nts.arc.layer.infra.file.storage.LocalStoredFileStreamService — local disk shell."""
from __future__ import annotations

import tempfile
from io import BytesIO
from pathlib import Path
from typing import BinaryIO, Optional

from nts.arc.layer.app.file.storage.stored_file_info import StoredFileInfo
from nts.arc.layer.infra.file.storage.stored_file_stream_service import StoredFileStreamService


class LocalStoredFileStreamService(StoredFileStreamService):
    def __init__(self, application_name: str = "uk.be", base_dir: Path | None = None) -> None:
        self.applicationName = application_name
        self._base = Path(base_dir or Path(tempfile.gettempdir()) / application_name / "files")
        self._base.mkdir(parents=True, exist_ok=True)

    def store(self, file_info: StoredFileInfo, stream_to_store: BinaryIO | bytes) -> None:
        path = self._resolve(file_info.id)
        data = stream_to_store if isinstance(stream_to_store, (bytes, bytearray)) else stream_to_store.read()
        path.write_bytes(data)

    def storeZipEntry(
        self, file_info: StoredFileInfo, stream_to_store: BinaryIO | bytes
    ) -> None:
        self.store(file_info, stream_to_store)

    def takeOut(self, file_info: StoredFileInfo) -> BinaryIO:
        return open(self._resolve(file_info.id), "rb")

    def takeOutFromFileId(self, file_id: str) -> BinaryIO:
        return open(self._resolve(file_id), "rb")

    def takeOutDeleteOnClosed(self, file_info: StoredFileInfo) -> BinaryIO:
        path = self._resolve(file_info.id)
        data = path.read_bytes()
        try:
            path.unlink(missing_ok=True)
        except OSError:
            pass
        return BytesIO(data)

    def delete(self, file_id: str) -> None:
        self._resolve(file_id).unlink(missing_ok=True)

    def findZipEntryInfo(
        self, parent: StoredFileInfo, entry_name: str
    ) -> Optional[StoredFileInfo]:
        # Zip entry resolution deferred; return None unless subclassed.
        return None

    def _resolve(self, file_id: str) -> Path:
        return self._base / file_id
