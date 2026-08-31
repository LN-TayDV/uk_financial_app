"""nts.arc.layer.infra.file.temp.ApplicationTemporaryFileFactory."""
from __future__ import annotations

import tempfile
from pathlib import Path

from nts.arc.layer.infra.file.temp.application_temporary_file import ApplicationTemporaryFile


class ApplicationTemporaryFileFactory:
    def __init__(self, application_name: str = "uk.be") -> None:
        self.applicationName = application_name

    def createTempFile(self) -> ApplicationTemporaryFile:
        temp_dir = self._prepareTempDir()
        fd, name = tempfile.mkstemp(dir=str(temp_dir))
        import os

        os.close(fd)
        path = Path(name)
        return ApplicationTemporaryFile(path)

    def _prepareTempDir(self) -> Path:
        application_temp_dir = Path(tempfile.gettempdir()) / self.applicationName
        application_temp_dir.mkdir(parents=True, exist_ok=True)
        return application_temp_dir
