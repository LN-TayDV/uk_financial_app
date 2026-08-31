"""nts.arc.security.csrf.internal.NoCheck — CSRF never required."""
from __future__ import annotations

import re
from typing import Any

from nts.arc.security.csrf.paths_to_check_csrf import PathsToCheckCsrfBase


class NoCheck(PathsToCheckCsrfBase):
    def patternsPathNoCheck(self) -> set[re.Pattern[str]]:
        return set()

    def isCheckRequired(self, request: Any) -> bool:
        return False

