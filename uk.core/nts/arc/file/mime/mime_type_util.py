"""nts.arc.file.mime.MimeTypeUtil."""
from __future__ import annotations

import mimetypes
from pathlib import Path


class MimeTypeUtil:
    def __init__(self) -> None:
        raise TypeError("MimeTypeUtil is a static utility")

    @staticmethod
    def detect(file) -> str:
        path = Path(file)
        guessed, _ = mimetypes.guess_type(str(path))
        return guessed or "application/octet-stream"
