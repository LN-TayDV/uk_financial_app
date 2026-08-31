"""nts.arc.layer.infra.file.temp.ApplicationTemporaryFile."""
from __future__ import annotations

from pathlib import Path
from typing import BinaryIO


class ApplicationTemporaryFile:
    def __init__(self, path: Path) -> None:
        self.path = Path(path)
        self._output: BinaryIO | None = None
        self._input: BinaryIO | None = None

    def getPath(self) -> Path:
        return self.path

    def write(self, source: BinaryIO | bytes) -> None:
        with self.createOutputStream() as target:
            if isinstance(source, (bytes, bytearray)):
                target.write(source)
            else:
                target.write(source.read())

    def createOutputStream(self) -> BinaryIO:
        self._output = open(self.path, "wb")
        return self._output

    def createInputStream(self) -> BinaryIO:
        self._input = open(self.path, "rb")
        return self._input

    def closeOutputStream(self) -> None:
        if self._output is not None:
            try:
                self._output.close()
            except OSError:
                pass

    def closeInputStream(self) -> None:
        if self._input is not None:
            try:
                self._input.close()
            except OSError:
                pass

    def dispose(self) -> None:
        self.closeOutputStream()
        self._output = None
        self.closeInputStream()
        self._input = None
        try:
            self.path.unlink(missing_ok=True)
        except OSError:
            pass
