"""nts.arc.web.communicate.typedapi.EntityDefine."""
from __future__ import annotations

from dataclasses import dataclass
from typing import Any, Generic, Optional, TypeVar

from nts.arc.serialize.json.json_mapping import JsonMapping
from nts.arc.web.communicate.entity_format import EntityFormat
from nts.arc.web.communicate.http_method import HttpMethod
from nts.arc.web.communicate.typedapi.failure_cause import FailureCause

E = TypeVar("E")


@dataclass
class ParseResult(Generic[E]):
    parsedEntity: Optional[E]
    failureCause: Optional[FailureCause]

    def isFailure(self) -> bool:
        return self.failureCause is not None

    def printStackTraceIfException(self) -> None:
        if self.failureCause is not None and self.failureCause.exception is not None:
            import traceback

            traceback.print_exception(
                type(self.failureCause.exception),
                self.failureCause.exception,
                self.failureCause.exception.__traceback__,
            )


class EntityDefine(Generic[E]):
    def __init__(
        self,
        format_: EntityFormat | None,
        entityClass: type[E] | None,
        entityTypeReference: Any = None,
    ) -> None:
        self.format = format_
        self.entityClass = entityClass
        self.entityTypeReference = entityTypeReference
        self.charset = "utf-8"

    @staticmethod
    def none() -> EntityDefine[Any]:
        return EntityDefine(None, None, None)

    @staticmethod
    def json(entityClass: type[E] | None = None, entityTypeReference: Any = None) -> EntityDefine[E]:
        return EntityDefine(EntityFormat.JSON, entityClass, entityTypeReference)

    def isNone(self) -> bool:
        return self.format is None

    def setCharset(self, charset: str) -> None:
        self.charset = charset

    def applyMethod(self, builder: dict[str, Any], method: HttpMethod) -> None:
        builder["method"] = method.value
        builder["body"] = None

    def applyMethodWithBody(self, builder: dict[str, Any], method: HttpMethod, requestEntity: E) -> None:
        if self.format != EntityFormat.JSON:
            raise RuntimeError(f"invalid format: {self.format}")
        body = JsonMapping.toJson(requestEntity)
        builder["method"] = method.value
        builder["body"] = body.encode(self.charset)
        headers = builder.setdefault("headers", {})
        headers["Content-Type"] = "application/json"

    def parseStringEntity(self, entityString: str) -> ParseResult[E]:
        if self.format != EntityFormat.JSON:
            raise RuntimeError(f"invalid format: {self.format}")
        result = self._processJsonEntity(entityString)
        result.printStackTraceIfException()
        return result

    def _processJsonEntity(self, entityString: str) -> ParseResult[E]:
        try:
            target = self.entityClass
            entity = JsonMapping.parse(entityString, target)
            return ParseResult(entity, None)
        except JsonMapping.MappingException as e:
            return ParseResult(None, FailureCause.couldNotMap(e, entityString))
        except Exception as e:  # noqa: BLE001 — parity with Java RuntimeException catch
            return ParseResult(None, FailureCause.invalidEntityFormat(e, entityString))
