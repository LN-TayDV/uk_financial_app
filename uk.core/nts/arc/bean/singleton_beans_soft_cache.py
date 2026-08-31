"""nts.arc.bean.SingletonBeansSoftCache — soft-ref cache over BeanLocator."""
from __future__ import annotations

import weakref
from typing import Any, TypeVar

from nts.arc.spring.bean_locator import BeanLocator

T = TypeVar("T")


class SingletonBeansSoftCache:
    _cache: dict[type, weakref.ref[Any]] = {}

    @classmethod
    def get(cls, type_: type[T]) -> T:
        ref = cls._cache.get(type_)
        if ref is not None:
            bean = ref()
            if bean is not None:
                return bean  # type: ignore[return-value]
        bean = BeanLocator.get(type_)
        cls._cache[type_] = weakref.ref(bean)
        return bean

    @classmethod
    def clear(cls) -> None:
        cls._cache.clear()
