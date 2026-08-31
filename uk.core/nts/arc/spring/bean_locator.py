"""nts.arc.spring.BeanLocator — simple type→instance registry (Python stand-in for Spring)."""
from __future__ import annotations

from typing import Any, Optional, TypeVar

T = TypeVar("T")


class BeanLocator:
    """Dict-backed bean registry with get/put (not a full ApplicationContext)."""

    _beans: dict[type, Any] = {}

    @classmethod
    def put(cls, type_: type[T], bean: T) -> T:
        cls._beans[type_] = bean
        return bean

    @classmethod
    def get(cls, type_: type[T]) -> T:
        bean = cls._beans.get(type_)
        if bean is None:
            raise IllegalStateError(
                "BeanLocator chưa được khởi tạo — bean chưa sẵn sàng: " + getattr(type_, "__name__", str(type_))
            )
        return bean  # type: ignore[return-value]

    @classmethod
    def find(cls, type_: type[T]) -> Optional[T]:
        return cls._beans.get(type_)  # type: ignore[return-value]

    @classmethod
    def getAll(cls, type_: type[T]) -> list[T]:
        return [b for t, b in cls._beans.items() if isinstance(b, type_)]  # type: ignore[misc]

    @classmethod
    def clear(cls) -> None:
        cls._beans.clear()


class IllegalStateError(RuntimeError):
    """Parity stand-in for IllegalStateException from BeanLocator.requireContext."""
