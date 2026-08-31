"""nts.arc.text.StringUtil — common string helpers."""
from __future__ import annotations

from nts.arc.text.string_length import StringLength

_SPECIAL_CHARS = ("\\", "/", ":", "*", "?", '"', "<", ">", "|")


class StringUtil:
    @staticmethod
    def lengthHalf(text_or_code: str | int) -> int:
        return StringLength.lengthHalf(text_or_code)

    @staticmethod
    def cutOffAsLengthHalf(text: str, max_length: int) -> str:
        return StringLength.cutOffAsLengthHalf(text, max_length)

    @staticmethod
    def asHex(data: bytes | bytearray) -> str:
        return "".join(f"{b:02x}" for b in data)

    @staticmethod
    def isNullOrEmpty(data: str | None, trim: bool = False) -> bool:
        if data is None:
            return True
        if trim:
            data = data.strip()
        return data == ""

    @staticmethod
    def replaceSpecialChars(text: str) -> str:
        out: list[str] = []
        for ch in text:
            if ch in _SPECIAL_CHARS:
                out.append("-")
            else:
                out.append(ch)
        return "".join(out)

    @staticmethod
    def padLeft(source: str | None, size: int, padder: str = " ") -> str:
        src = "" if source is None else source
        pad = padder[0] if padder else " "
        return src.rjust(size, pad)

    @staticmethod
    def padRight(source: str | None, size: int, padder: str = " ") -> str:
        src = "" if source is None else source
        pad = padder[0] if padder else " "
        return src.ljust(size, pad)

