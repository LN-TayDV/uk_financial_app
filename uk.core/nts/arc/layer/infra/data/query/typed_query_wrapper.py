"""nts.arc.layer.infra.data.query.TypedQueryWrapper."""
from __future__ import annotations

from typing import Any, Generic, TypeVar

from nts.arc.layer.infra.data.query.query_hint import QueryHint

T = TypeVar("T")


class TypedQueryWrapper(Generic[T]):
    def __init__(self, result_type: type[T], rows: list[T] | None = None) -> None:
        self.result_type = result_type
        self._rows = list(rows or [])
        self._params: dict[str, Any] = {}
        self._hints: list[QueryHint] = []

    def setParameter(self, name: str, value: Any) -> "TypedQueryWrapper[T]":  # noqa: N802
        self._params[name] = value
        return self


    def setHint(self, hint: QueryHint) -> "TypedQueryWrapper[T]":  # noqa: N802
        self._hints.append(hint)
        return self


    def getResultList(self) -> list[T]:  # noqa: N802
        return list(self._rows)


    def getSingleResult(self) -> T | None:  # noqa: N802
        return self._rows[0] if self._rows else None

