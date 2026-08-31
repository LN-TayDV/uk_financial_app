"""nts.arc.web.communicate.typedapi.TypedCommunication."""
from __future__ import annotations

from abc import ABC, abstractmethod
from typing import Callable, Generic, TypeVar

from nts.arc.web.communicate.typedapi.failure_cause import FailureCause
from nts.arc.web.communicate.typedapi.typed_web_api import TypedWebAPI

Q = TypeVar("Q")
S = TypeVar("S")


class TypedCommunication(ABC, Generic[Q, S]):
    @abstractmethod
    def header(self, name: str, value: str) -> TypedCommunication[Q, S]: ...

    @abstractmethod
    def entity(self, requestEntity: Q) -> TypedCommunication[Q, S]: ...

    @abstractmethod
    def succeeded(self, succeeded: Callable[[S], None]) -> TypedCommunication[Q, S]: ...

    @abstractmethod
    def failed(self, failed: Callable[[FailureCause], None]) -> TypedCommunication[Q, S]: ...

    @abstractmethod
    def execute(self, api: TypedWebAPI[Q, S], client) -> None: ...
