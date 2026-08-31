"""nts.arc.collection.KeyObjectHashMap — typed get helpers over a dict."""
from __future__ import annotations

from typing import Any


class KeyObjectHashMap(dict[str, Any]):
    def put(self, key: str, value: Any) -> None:
        self[key] = value

    def getInt(self, key: str) -> int:
        obj = self[key]
        try:
            if isinstance(obj, int) and not isinstance(obj, bool):
                return obj
            return int(obj)
        except Exception as ex:
            raise TypeError(f"Identified object is not an Integer: {obj}") from ex

    def getLong(self, key: str) -> int:
        obj = self[key]
        try:
            if isinstance(obj, int) and not isinstance(obj, bool):
                return obj
            return int(obj)
        except Exception as ex:
            raise TypeError(f"Identified object is not a Long: {obj}") from ex

    def getFloat(self, key: str) -> float:
        obj = self[key]
        try:
            return float(obj)
        except Exception as ex:
            raise TypeError(f"Identified object is not a Float: {obj}") from ex

    def getDouble(self, key: str) -> float:
        obj = self[key]
        try:
            return float(obj)
        except Exception as ex:
            raise TypeError(f"Identified object is not a Double: {obj}") from ex

    def getBoolean(self, key: str) -> bool:
        obj = self[key]
        try:
            if isinstance(obj, bool):
                return obj
            if isinstance(obj, str):
                return obj.lower() == "true"
            return bool(obj)
        except Exception as ex:
            raise TypeError(f"Identified object is not a Boolean: {obj}") from ex

    def getChar(self, key: str) -> str:
        obj = self[key]
        try:
            if isinstance(obj, str) and obj:
                return obj[0]
            raise TypeError
        except Exception as ex:
            raise TypeError(f"Identified object is not a Character: {obj}") from ex

    def getString(self, key: str) -> str:
        obj = self[key]
        if not isinstance(obj, str):
            raise TypeError("Identified object is not a String.")
        return obj

