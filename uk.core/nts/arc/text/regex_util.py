"""nts.arc.text.RegexUtil — regex replace helpers."""
from __future__ import annotations

import re
from collections.abc import Callable, Mapping
from typing import Match, Pattern


class RegexUtil:
    def __init__(self) -> None:
        raise TypeError("RegexUtil is a static utility")

    @staticmethod
    def replaceAll(
        target: str,
        pattern: str | Pattern[str] | Mapping[str, str],
        replacer: Callable[[Match[str]], str] | None = None,
    ) -> str:
        if isinstance(pattern, Mapping):
            result = target
            for key, value in pattern.items():
                result = result.replace(key, value)
            return result

        compiled = re.compile(pattern) if isinstance(pattern, str) else pattern
        if replacer is None:
            raise ValueError("replacer is required when pattern is a regex")

        def _sub(match: Match[str]) -> str:
            return replacer(match)

        return compiled.sub(_sub, target)

