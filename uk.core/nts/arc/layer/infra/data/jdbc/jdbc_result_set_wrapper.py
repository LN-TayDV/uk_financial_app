"""nts.arc.layer.infra.data.jdbc.JdbcResultSetWrapper."""
from __future__ import annotations

from typing import Any, Iterator


class JdbcResultSetWrapper:
    def __init__(self, rows: list[dict[str, Any]] | None = None) -> None:
        self._rows = list(rows or [])
        self._index = -1

    def next(self) -> bool:
        self._index += 1
        return self._index < len(self._rows)

    def get(self, column: str) -> Any:
        if self._index < 0 or self._index >= len(self._rows):
            return None
        return self._rows[self._index].get(column)

    def getString(self, column: str) -> str | None:  # noqa: N802
        value = self.get(column)
        return None if value is None else str(value)


    def __iter__(self) -> Iterator[dict[str, Any]]:
        return iter(self._rows)
