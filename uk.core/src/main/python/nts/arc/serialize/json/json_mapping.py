"""nts.arc.serialize.json.JsonMapping — Jackson-like JSON helpers (Java port)."""
from __future__ import annotations

import json
from typing import Any, Callable, Optional, Type, TypeVar

T = TypeVar("T")


class JsonMapping:
    """Static JSON serialize/parse facade matching Java JsonMapping."""

    MAPPER = json

    @staticmethod
    def toJson(obj: Any) -> str:
        try:
            return json.dumps(obj, ensure_ascii=False, default=JsonMapping._default)
        except (TypeError, ValueError) as ex:
            raise RuntimeError(ex) from ex

    @staticmethod
    def parse(json_str: str, object_class: Type[T] | Callable[[Any], T] | None = None) -> Any:
        try:
            data = json.loads(json_str)
        except json.JSONDecodeError as ex:
            raise JsonMapping.ParseException(ex) from ex
        if object_class is None:
            return data
        return JsonMapping._mapTo(data, object_class)

    @staticmethod
    def parseAs(json_str: str, object_class: Type[T]) -> T:
        return JsonMapping.parse(json_str, object_class)

    @staticmethod
    def _mapTo(data: Any, object_class: Type[T] | Callable[[Any], T]) -> T:
        if object_class in (dict, list, str, int, float, bool, type(None)):
            return data  # type: ignore[return-value]
        if isinstance(object_class, type) and isinstance(data, dict):
            if hasattr(object_class, "__annotations__"):
                try:
                    return object_class(**data)  # type: ignore[misc]
                except TypeError as ex:
                    raise JsonMapping.MappingException(ex) from ex
            try:
                inst = object_class()  # type: ignore[call-arg]
                for k, v in data.items():
                    setattr(inst, k, v)
                return inst  # type: ignore[return-value]
            except Exception as ex:
                raise JsonMapping.MappingException(ex) from ex
        if callable(object_class):
            try:
                return object_class(data)  # type: ignore[misc]
            except Exception as ex:
                raise JsonMapping.MappingException(ex) from ex
        return data  # type: ignore[return-value]

    @staticmethod
    def _default(obj: Any) -> Any:
        if hasattr(obj, "toJson") and callable(obj.toJson):
            return obj.toJson()
        if hasattr(obj, "__dict__"):
            return {k: v for k, v in vars(obj).items() if not k.startswith("_")}
        return str(obj)

    class ParseException(RuntimeError):
        def __init__(self, cause: BaseException) -> None:
            super().__init__(str(cause))
            self.__cause__ = cause

    class MappingException(RuntimeError):
        def __init__(self, cause: BaseException) -> None:
            super().__init__(str(cause))
            self.__cause__ = cause
