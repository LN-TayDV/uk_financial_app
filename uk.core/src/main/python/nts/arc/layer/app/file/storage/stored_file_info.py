"""nts.arc.layer.app.file.storage.StoredFileInfo."""
from __future__ import annotations

from dataclasses import dataclass, field
from uuid import uuid4

from nts.arc.time.general_date_time import GeneralDateTime

_FILE_TYPE_TEMPORARY = "temporary"


@dataclass
class StoredFileInfo:
    id: str
    originalName: str
    fileType: str
    mimeType: str
    originalSize: int
    storedAt: GeneralDateTime
    zipEntryFile: bool = False
    zipParentFileId: str | None = None
    zipEntryName: str | None = None

    @staticmethod
    def createNew(
        original_name: str, file_type: str, mime_type: str, original_size: int
    ) -> "StoredFileInfo":
        return StoredFileInfo.createNewWithId(
            str(uuid4()), original_name, file_type, mime_type, original_size
        )

    @staticmethod
    def createNewTemporary(
        original_name: str, mime_type: str, original_size: int
    ) -> "StoredFileInfo":
        return StoredFileInfo.createNewTemporaryWithId(
            str(uuid4()), original_name, mime_type, original_size
        )

    @staticmethod
    def createNewWithId(
        file_id: str, original_name: str, file_type: str, mime_type: str, original_size: int
    ) -> "StoredFileInfo":
        return StoredFileInfo(
            id=file_id,
            originalName=original_name,
            fileType=file_type,
            mimeType=mime_type,
            originalSize=original_size,
            storedAt=GeneralDateTime.now(),
        )

    @staticmethod
    def createNewTemporaryWithId(
        file_id: str, original_name: str, mime_type: str, original_size: int
    ) -> "StoredFileInfo":
        return StoredFileInfo(
            id=file_id,
            originalName=original_name,
            fileType=_FILE_TYPE_TEMPORARY,
            mimeType=mime_type,
            originalSize=original_size,
            storedAt=GeneralDateTime.now(),
        )

    def getZipParentFileId(self) -> str | None:  # noqa: N802
        return self.zipParentFileId

    def getZipEntryName(self) -> str | None:  # noqa: N802
        return self.zipEntryName

    def asZipEntryFile(self) -> None:  # noqa: N802
        self.zipEntryFile = True

    def isTemporary(self) -> bool:  # noqa: N802
        return self.fileType == _FILE_TYPE_TEMPORARY
