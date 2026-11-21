"""nts.arc.diagnose.rewrite.DynamicRewrite — rewrite table shell."""
from __future__ import annotations


class DynamicRewrite:
    def __init__(self) -> None:
        self._rules: dict[str, str] = {}

    def put(self, from_path: str, to_path: str) -> None:
        self._rules[from_path] = to_path

    def resolve(self, path: str) -> str:
        return self._rules.get(path, path)

    def clear(self) -> None:
        self._rules.clear()
