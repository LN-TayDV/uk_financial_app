"""nts.arc.web.communicate.HttpMethod."""
from __future__ import annotations

from enum import Enum


class HttpMethod(Enum):
    DELETE = "DELETE"
    GET = "GET"
    HEAD = "HEAD"
    OPTIONS = "OPTIONS"
    POST = "POST"
    PUT = "PUT"
