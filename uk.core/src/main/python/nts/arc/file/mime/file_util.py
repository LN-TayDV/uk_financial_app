"""nts.arc.file.mime.FileUtil."""
from __future__ import annotations

from pathlib import Path


ZIP_HEX = bytes([0x50, 0x4B, 0x03, 0x04])


class FileUtil:
    @staticmethod
    def isZip(file, originalName: str) -> bool:
        path = Path(file)
        if path.is_dir():
            return False
        if not path.is_file():
            raise RuntimeError(f"Cannot read file {path.resolve()}")
        with path.open("rb") as f:
            header = f.read(4)
        if len(header) != 4:
            return False
        return header == ZIP_HEX and str(originalName).lower().endswith(".zip")

    class NoCheck:
        @staticmethod
        def size(path) -> int:
            return Path(path).stat().st_size

        @staticmethod
        def newInputStream(path, *options):
            return Path(path).open("rb")

        @staticmethod
        def newOutputStream(path, *options):
            return Path(path).open("wb")

        @staticmethod
        def stream2file(in_stream, name: str, extension: str):
            import tempfile

            suffix = extension if str(extension).startswith(".") else f".{extension}"
            tmp = tempfile.NamedTemporaryFile(prefix=name, suffix=suffix, delete=False)
            try:
                data = in_stream.read() if hasattr(in_stream, "read") else bytes(in_stream)
                tmp.write(data)
            finally:
                tmp.close()
            return Path(tmp.name)
