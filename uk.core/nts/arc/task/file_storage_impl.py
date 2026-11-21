"""nts.arc.task.FileStorageImpl — DefaultFileStorage persist via stream service."""
from __future__ import annotations

from pathlib import Path

from nts.arc.layer.app.file.storage.stored_file_info import StoredFileInfo
from nts.arc.layer.infra.file.storage.default_file_storage import DefaultFileStorage
from nts.arc.layer.infra.file.storage.stored_file_info_repository import StoredFileInfoRepository
from nts.arc.layer.infra.file.storage.stored_file_stream_service import StoredFileStreamService


class FileStorageImpl(DefaultFileStorage):
    def __init__(
        self,
        file_info_repository: StoredFileInfoRepository | None = None,
        file_stream_service: StoredFileStreamService | None = None,
    ) -> None:
        super().__init__(
            file_info_repository=file_info_repository,
            file_stream_service=file_stream_service,
        )

    def persist(self, path_to_source: Path, file_info: StoredFileInfo) -> None:
        if self.fileStreamService is None:
            raise RuntimeError("fileStreamService is not configured")
        try:
            with path_to_source.open("rb") as input_stream:
                self.fileStreamService.store(file_info, input_stream)
        except OSError as e:
            raise RuntimeError(str(e)) from e
        if self.fileInfoRepository is not None:
            self.fileInfoRepository.add(file_info)
