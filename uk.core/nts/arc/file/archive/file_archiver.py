"""nts.arc.file.archive.FileArchiver."""
from __future__ import annotations

from abc import ABC, abstractmethod
from pathlib import Path
from typing import Callable

from nts.arc.file.archive.archive_format import ArchiveFormat
from nts.arc.file.archive.extract_status import ExtractStatus


class FileArchiver(ABC):
    @staticmethod
    def create(format: ArchiveFormat) -> "FileArchiver":
        if format is ArchiveFormat.ZIP:
            from nts.arc.file.archive.zip.zip_file_archiver import ZipFileArchiver

            return ZipFileArchiver()
        raise ValueError(f"Unsupported archive format: {format}")

    @staticmethod
    def tryWithInputStream(sourceArchiveFile, task: Callable):
        with Path(sourceArchiveFile).open("rb") as is_:
            return task(is_)

    @staticmethod
    def tryWithOutputStream(destinationArchiveFile, task: Callable) -> None:
        with Path(destinationArchiveFile).open("wb") as os_:
            task(os_)

    def pack(self, sourceDirectory, destinationArchiveFile, *args, **kwargs):
        if hasattr(destinationArchiveFile, "write"):
            return self.packToStream(sourceDirectory, destinationArchiveFile, *args, **kwargs)
        Path(destinationArchiveFile).parent.mkdir(parents=True, exist_ok=True)
        with Path(destinationArchiveFile).open("wb") as os_:
            return self.packToStream(sourceDirectory, os_, *args, **kwargs)

    def extract(self, sourceArchiveFile, destinationDirectory, *args, **kwargs) -> ExtractStatus:
        if hasattr(sourceArchiveFile, "read"):
            return self.extractFromStream(sourceArchiveFile, destinationDirectory, *args, **kwargs)
        with Path(sourceArchiveFile).open("rb") as is_:
            return self.extractFromStream(is_, destinationDirectory, *args, **kwargs)

    @abstractmethod
    def packToStream(self, sourceDirectory, destination, *args, **kwargs):
        ...

    @abstractmethod
    def extractFromStream(self, source, destinationDirectory, *args, **kwargs) -> ExtractStatus:
        ...
