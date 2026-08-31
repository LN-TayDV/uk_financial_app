"""nts.arc.time.japanese.JapaneseEraName."""
from __future__ import annotations


class JapaneseEraName:
    def __init__(self, name: str, symbol: str, start_year: int) -> None:
        self.name = name
        self.symbol = symbol
        self.start_year = start_year

    def __repr__(self) -> str:
        return f"JapaneseEraName({self.name})"
