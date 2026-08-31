"""nts.arc.layer.infra.file.storage.DefaultFileStorage — abstract persist shell."""
from __future__ import annotations

from abc import ABC, abstractmethod
from pathlib import Path
from typing import BinaryIO, Optional

from nts.arc.file.mime.file_util import FileUtil
from nts.arc.file.mime.mime_type_util import MimeTypeUtil
from nts.arc.layer.app.file.storage.stored_file_info import StoredFileInfo
from nts.arc.layer.infra.file.storage.stored_file_info_repository import StoredFileInfoRepository
from nts.arc.layer.infra.file.storage.stored_file_stream_service import StoredFileStreamService
from nts.arc.layer.infra.file.temp.application_temporary_file_factory import (
    ApplicationTemporaryFileFactory,
)


class DefaultFileStorage(ABC):
    def __init__(
        self,
        file_info_repository: StoredFileInfoRepository | None = None,
        file_stream_service: StoredFileStreamService | None = None,
        temp_file_factory: ApplicationTemporaryFileFactory | None = None,
    ) -> None:
        self.fileInfoRepository = file_info_repository
        self.fileStreamService = file_stream_service
        self._temp_file_factory = temp_file_factory or ApplicationTemporaryFileFactory()

    def store(
        self,
        source: Path | BinaryIO | bytes,
        original_file_name: str,
        file_type: str,
    ) -> StoredFileInfo:
        if isinstance(source, Path):
            mime = MimeTypeUtil.detect(str(source))
            size = FileUtil.NoCheck.size(source)
            file_info = StoredFileInfo.createNew(original_file_name, file_type, mime, size)
            self.persist(source, file_info)
            return file_info

        temp = self._temp_file_factory.createTempFile()
        try:
            temp.write(source if isinstance(source, (bytes, bytearray)) else source)
            return self.store(temp.getPath(), original_file_name, file_type)
        finally:
            temp.dispose()

    def getInfo(self, file_id: str) -> Optional[StoredFileInfo]:
        if self.fileInfoRepository is None:
            return None
        return self.fileInfoRepository.find(file_id)

    def getZipEntryInfo(self, file_id: str, entry_name: str) -> Optional[StoredFileInfo]:
        if self.fileInfoRepository is None:
            return None
        return self.fileInfoRepository.findZipEntry(file_id, entry_name)

    def getStream(self, file_id_or_info: str | StoredFileInfo) -> BinaryIO | None:
        if self.fileStreamService is None or self.fileInfoRepository is None:
            return None
        if isinstance(file_id_or_info, StoredFileInfo):
            info = file_id_or_info
        else:
            info = self.fileInfoRepository.find(file_id_or_info)
            if info is None:
                return None
        if info.isTemporary():
            return self.fileStreamService.takeOutDeleteOnClosed(info)
        return self.fileStreamService.takeOut(info)

    def delete(self, file_id: str) -> None:
        if self.fileInfoRepository is not None:
            self.fileInfoRepository.delete(file_id)
        if self.fileStreamService is not None:
            self.fileStreamService.delete(file_id)

    @abstractmethod
    def persist(self, path_to_source: Path, file_info: StoredFileInfo) -> None:
        raise NotImplementedError
