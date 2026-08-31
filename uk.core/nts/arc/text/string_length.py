"""nts.arc.text.StringLength — half-width length counting."""
from __future__ import annotations


class StringLength:
    def __init__(self) -> None:
        raise TypeError("StringLength is a static utility")

    @staticmethod
    def lengthHalf(text_or_code: str | int) -> int:
        if isinstance(text_or_code, int):
            return StringLength._lengthHalfCode(text_or_code)
        count = 0
        for ch in text_or_code:
            count += StringLength._lengthHalfCode(ord(ch))
        return count

    @staticmethod
    def _lengthHalfCode(code: int) -> int:
        if (
            (0x20 <= code <= 0x7E)
            or (0xFF61 <= code <= 0xFF9F)
            or code == 0x0A
            or code == 0x0D
        ):
            return 1
        return 2

    @staticmethod
    def cutOffAsLengthHalf(
        text: str, max_length: int, start_index: int | None = None
    ) -> str:
        if start_index is None or start_index == 0:
            result_length = 0
            result: list[str] = []
            for ch in text:
                char_length = StringLength._lengthHalfCode(ord(ch))
                if max_length < result_length + char_length:
                    break
                result.append(ch)
                result_length += char_length
            return "".join(result)

        current_index = 0
        last_index = start_index + max_length
        result = []
        for ch in text:
            current_char_length = StringLength._lengthHalfCode(ord(ch))
            if current_index + current_char_length > last_index:
                break
            if current_index >= start_index:
                result.append(ch)
            current_index += current_char_length
        return "".join(result)

