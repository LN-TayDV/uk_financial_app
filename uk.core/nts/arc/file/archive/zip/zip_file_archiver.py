"""nts.arc.file.archive.zip.ZipFileArchiver."""
from __future__ import annotations

import zipfile
from pathlib import Path

from nts.arc.file.archive.extract_status import ExtractStatus
from nts.arc.file.archive.file_archiver import FileArchiver


class ZipFileArchiver(FileArchiver):
    def packToStream(self, sourceDirectory, destination, *args, **kwargs):
        include_root = True
        if args:
            if isinstance(args[0], str):
                # password ignored in stdlib shell
                if len(args) >= 3:
                    include_root = bool(args[2])
            elif isinstance(args[0], bool):
                include_root = args[0]
            elif len(args) >= 2 and isinstance(args[1], bool):
                include_root = args[1]
        src = Path(sourceDirectory)
        with zipfile.ZipFile(destination, "w", compression=zipfile.ZIP_DEFLATED) as zf:
            root_name = src.name
            for path in src.rglob("*"):
                if path.is_file():
                    if include_root:
                        arc = Path(root_name) / path.relative_to(src)
                    else:
                        arc = path.relative_to(src)
                    zf.write(path, arc.as_posix())

    def extractFromStream(self, source, destinationDirectory, *args, **kwargs) -> ExtractStatus:
        dest = Path(destinationDirectory)
        dest.mkdir(parents=True, exist_ok=True)
        try:
            with zipfile.ZipFile(source, "r") as zf:
                zf.extractall(dest)
            return ExtractStatus.SUCCESS
        except zipfile.BadZipFile:
            return ExtractStatus.NOT_VALID_FILE
        except RuntimeError as e:
            if "password" in str(e).lower():
                return ExtractStatus.NONE_CORRECT_PASSWORD
            return ExtractStatus.NOT_VALID_FILE
