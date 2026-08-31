"""nts.arc.layer.ws.HttpRequestHolder."""
from __future__ import annotations

import threading
from typing import Any


class HttpRequestHolder:
    _local = threading.local()

    @classmethod
    def set(cls, request) -> None:
        cls._local.request = request

    @classmethod
    def get(cls) -> Any:
        return getattr(cls._local, "request", None)

    @classmethod
    def clear(cls) -> None:
        cls._local.request = None
