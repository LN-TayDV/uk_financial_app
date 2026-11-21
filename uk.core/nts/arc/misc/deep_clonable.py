"""nts.arc.misc.DeepClonable — deep-clone protocol."""
from __future__ import annotations

from abc import ABC, abstractmethod
from typing import Generic, TypeVar

T = TypeVar("T")


class DeepClonable(ABC, Generic[T]):
    @abstractmethod
    def deepClone(self) -> T:
        raise NotImplementedError
