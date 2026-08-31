"""nts.arc.diagnose.PrintStackTrace."""
from __future__ import annotations

import logging
import traceback

_log = logging.getLogger(__name__)


class PrintStackTrace:
    @staticmethod
    def toLog(ex: BaseException) -> None:  # noqa: N802
        _log.error("".join(traceback.format_exception(type(ex), ex, ex.__traceback__)))

