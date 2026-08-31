"""nts.arc.layer.ws.preprocess.HttpContextHolder."""
from __future__ import annotations

import threading
from typing import Any, Optional


class HttpContextHolder:
    _local = threading.local()

    @classmethod
    def set(cls, request, response=None) -> None:
        cls._local.request = request
        cls._local.response = response

    @classmethod
    def getRequest(cls) -> Any:
        return getattr(cls._local, "request", None)

    @classmethod
    def getResponse(cls) -> Any:
        return getattr(cls._local, "response", None)

    @classmethod
    def clear(cls) -> None:
        cls._local.request = None
        cls._local.response = None
