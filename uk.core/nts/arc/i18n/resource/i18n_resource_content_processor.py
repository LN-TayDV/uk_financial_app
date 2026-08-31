"""nts.arc.i18n.resource.I18NResourceContentProcessor."""
from __future__ import annotations

import re
from collections.abc import Callable

from nts.arc.i18n.format.date_time_format_provider import DateTimeFormatProvider

_NESTED_RESOURCE_PATTERN = re.compile(r"\{#(\w*)\}")
_PARAMETER_PATTERN = re.compile(r"\{([0-9]+)(:\w+)?\}")
_ID_MARK = "#"


class I18NResourceContentProcessor:
    def __init__(self, localizer: Callable[[str], str] | None = None) -> None:
        self._localizer = localizer or (lambda rid: rid)

    def process(self, language_id: str, content: str, params: list[str] | None = None) -> str:
        nest_processed = self._processNested(content)
        processed_params = [self._processParam(p) for p in (params or [])]
        return self._processParameters(language_id, nest_processed, processed_params)

    def _processParam(self, param: str) -> str:
        return self._processNested(param)

    def _processNested(self, content: str) -> str:
        def repl(match: re.Match[str]) -> str:
            nested_id = match.group(1)
            return self._processNested(self._localizer(nested_id))

        return _NESTED_RESOURCE_PATTERN.sub(repl, content)

    def _processParameters(self, language_id: str, content: str, params: list[str]) -> str:
        if not params:
            return content

        def repl(match: re.Match[str]) -> str:
            idx = int(match.group(1))
            if idx >= len(params):
                return match.group(0)
            fmt = match.group(2)
            if fmt is not None:
                transcoder = DateTimeFormatProvider.get(language_id)
                return transcoder.format(fmt[1:], params[idx])
            return self._resolveArgument(params[idx])

        return _PARAMETER_PATTERN.sub(repl, content)

    def _resolveArgument(self, param: str) -> str:
        if not param.startswith(_ID_MARK) or len(param) == 1:
            return param
        return self._localizer(param[1:])
