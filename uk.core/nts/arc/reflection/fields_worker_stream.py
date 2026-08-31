"""nts.arc.reflection.FieldsWorkerStream — iterable of field names shell."""
from __future__ import annotations

from collections.abc import Iterable, Iterator
from typing import Any


class FieldsWorkerStream:
    def __init__(self, fields: Iterable[Any]) -> None:
        self._fields = list(fields)

    def __iter__(self) -> Iterator[Any]:
        return iter(self._fields)

    def findAny(self) -> Any | None:
        return self._fields[0] if self._fields else None

    def toList(self) -> list[Any]:
        return list(self._fields)

