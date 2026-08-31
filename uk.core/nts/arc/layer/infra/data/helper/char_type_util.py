"""nts.arc.layer.infra.data.helper.CharTypeUtil."""
from __future__ import annotations

from nts.arc.layer.infra.data.query.db_char_padding_as import DBCharPaddingAs


class CharTypeUtil:
    @staticmethod
    def pad(value: str | None, length: int) -> str:
        if value is None:
            value = ""
        if length <= 0:
            return value
        return value.ljust(length)[:length]

    @staticmethod
    def padAs(value: str | None, annotation: DBCharPaddingAs | None) -> str:  # noqa: N802
        if annotation is None:
            return value or ""
        return CharTypeUtil.pad(value, annotation.length)

