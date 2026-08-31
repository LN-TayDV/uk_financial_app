"""nts.arc.spring.boot.ArcWebFilterOrder — servlet filter order SSOT."""
from __future__ import annotations


class ArcWebFilterOrder:
    WEB_APP_ROUTING = 0
    APP_CONTEXT = 1
    SCOPED_CONTEXT = 2
    OBSERVABILITY = 3
    REQUEST_PREPROCESSOR = 4
    CSRF = 5
    SUB_SESSION = 6
    RESPONSE_TIME = 7

    def __init__(self) -> None:
        raise TypeError("ArcWebFilterOrder is a constants holder")
