"""nts.arc.web.communicate.typedapi.TypedWebAPI."""
from __future__ import annotations

from dataclasses import dataclass
from typing import Generic, TypeVar
from urllib.request import Request

from nts.arc.web.communicate.typedapi.request_define import RequestDefine
from nts.arc.web.communicate.typedapi.response_define import ResponseDefine

Q = TypeVar("Q")
S = TypeVar("S")


@dataclass
class TypedWebAPI(Generic[Q, S]):
    uri: str
    requestDefine: RequestDefine[Q]
    responseDefine: ResponseDefine[S]

    def matchesStatusCode(self, actualCode: int) -> bool:
        return self.responseDefine.matchesStatusCode(actualCode)

    def httpRequest(self, requestEntity: Q | None = None) -> Request:
        if requestEntity is None:
            return self.requestDefine.buildRequest(self.uri)
        return self.requestDefine.buildRequest(self.uri, requestEntity)
