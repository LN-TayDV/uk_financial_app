"""nts.arc.primitive.PrimitiveValueBase — Java path parity."""
from __future__ import annotations

from typing import Callable, Generic, TypeVar

V = TypeVar("V")
S = TypeVar("S", bound="PrimitiveValueBase")


class PrimitiveValueBase(Generic[V]):
    def __init__(
        self,
        raw_value: V,
        reviser: Callable[[list], V] | None = None,
    ) -> None:
        if reviser is not None:
            self._raw_value = reviser([raw_value, self])
        else:
            self._raw_value = self.reviseRawValue(raw_value)

    def v(self) -> V:
        return self._raw_value

    def validate(self) -> None:
        """Subclass / constraint layer may override; default no-op."""
        return None

    def reviseRawValue(self, raw_value: V) -> V:
        return raw_value

    def __str__(self) -> str:
        return str(self._raw_value)

    def __hash__(self) -> int:
        return hash(self._raw_value)

    def __eq__(self, other: object) -> bool:
        return (
            other is not None
            and type(self) is type(other)
            and self._raw_value == other.v()  # type: ignore[attr-defined]
        )
