"""nts.arc.web.communicate.typedapi.DefaultTypedCommunication."""
from __future__ import annotations

from typing import Callable, Generic, TypeVar
from urllib.error import HTTPError, URLError
from urllib.request import Request, urlopen

from nts.arc.web.communicate.typedapi.failure_cause import FailureCause
from nts.arc.web.communicate.typedapi.typed_communication import TypedCommunication
from nts.arc.web.communicate.typedapi.typed_web_api import TypedWebAPI

Q = TypeVar("Q")
S = TypeVar("S")


class DefaultTypedCommunication(TypedCommunication[Q, S], Generic[Q, S]):
    def __init__(self) -> None:
        self._headers: dict[str, str] = {}
        self._requestEntity: Q | None = None
        self._succeeded: Callable[[S], None] = lambda _r: None
        self._failed: Callable[[FailureCause], None] = lambda _r: None

    def header(self, name: str, value: str) -> TypedCommunication[Q, S]:
        self._headers[name] = value
        return self

    def entity(self, requestEntity: Q) -> TypedCommunication[Q, S]:
        self._requestEntity = requestEntity
        return self

    def succeeded(self, succeeded: Callable[[S], None]) -> TypedCommunication[Q, S]:
        self._succeeded = succeeded
        return self

    def failed(self, failed: Callable[[FailureCause], None]) -> TypedCommunication[Q, S]:
        self._failed = failed
        return self

    def execute(self, api: TypedWebAPI[Q, S], client) -> None:
        base_request = (
            api.httpRequest()
            if self._requestEntity is None
            else api.httpRequest(self._requestEntity)
        )
        request = self._withExtraHeaders(base_request)
        try:
            status_code, entity_string = self._send(client, request)
            if not api.matchesStatusCode(status_code):
                self._failed(FailureCause.unexpectedStatusCode(status_code, entity_string))
                return
            if api.responseDefine.getEntity().isNone():
                self._succeeded(None)  # type: ignore[arg-type]
                return
            result = api.responseDefine.parseStringEntity(entity_string)
            if result.isFailure():
                assert result.failureCause is not None
                self._failed(result.failureCause)
            else:
                self._succeeded(result.parsedEntity)  # type: ignore[arg-type]
        except TimeoutError:
            self._failed(FailureCause.connectTimeout())
        except URLError as e:
            reason = getattr(e, "reason", e)
            if isinstance(reason, TimeoutError) or "timed out" in str(reason).lower():
                self._failed(FailureCause.connectTimeout())
            else:
                self._failed(FailureCause.lowLevelException(e))
        except Exception as e:  # noqa: BLE001
            self._failed(FailureCause.lowLevelException(e))

    def _withExtraHeaders(self, base: Request) -> Request:
        headers = dict(base.headers or {})
        headers.update(self._headers)
        return Request(
            url=base.full_url,
            data=base.data,
            headers=headers,
            method=base.get_method(),
        )

    @staticmethod
    def _send(client, request: Request) -> tuple[int, str]:
        """Use client.send if present (Java-shaped), else urllib."""
        send = getattr(client, "send", None)
        if callable(send):
            response = send(request)
            status = getattr(response, "status_code", None) or getattr(response, "status", 0)
            body = getattr(response, "body", None)
            if body is None:
                body = getattr(response, "text", "") or ""
            if isinstance(body, (bytes, bytearray)):
                body = bytes(body).decode("utf-8", errors="replace")
            return int(status), str(body)
        try:
            with urlopen(request, timeout=30) as resp:
                return int(resp.status), resp.read().decode("utf-8", errors="replace")
        except HTTPError as e:
            return int(e.code), e.read().decode("utf-8", errors="replace")
