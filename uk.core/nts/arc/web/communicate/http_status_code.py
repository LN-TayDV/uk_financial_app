"""nts.arc.web.communicate.HttpStatusCode."""
from __future__ import annotations

from typing import Collection


class HttpStatusCode:
    @staticmethod
    def acceptAny() -> str:
        return "***"

    @staticmethod
    def acceptMultiple(codes: Collection[str]) -> str:
        return ",".join(codes)

    @staticmethod
    def matchesCodes(expected: str, actual: str) -> bool:
        expected_codes = expected.split(",")
        if len(expected_codes) >= 2:
            return any(HttpStatusCode.matchesCodes(e, actual) for e in expected_codes)
        expected_code = expected_codes[0]
        for i in range(3):
            expected_char = expected_code[i]
            if expected_char == "*":
                continue
            if expected_char != actual[i]:
                return False
        return True
