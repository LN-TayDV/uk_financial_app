"""nts.arc.validate.PrimitiveValueConstraintDto."""
from __future__ import annotations

from dataclasses import dataclass


@dataclass
class PrimitiveValueConstraintDto:
    itemCode: str | None = None
    simpleName: str | None = None
    valueType: str | None = None
    maxLength: int | None = None
    min: str | None = None
    max: str | None = None
    charType: str | None = None
    mantissaMaxLength: int | None = None
    messageId: str | None = None
    required: bool | None = None

    # Java-style accessors
    def getItemCode(self) -> str | None:
        return self.itemCode

    def setItemCode(self, value: str | None) -> None:
        self.itemCode = value

    def getSimpleName(self) -> str | None:
        return self.simpleName

    def setSimpleName(self, value: str | None) -> None:
        self.simpleName = value

    def setValueType(self, value: str | None) -> None:
        self.valueType = value

    def setRequired(self, value: bool | None) -> None:
        self.required = value

    def setMessageId(self, value: str | None) -> None:
        self.messageId = value

    def setMin(self, value: str | None) -> None:
        self.min = value

    def setMax(self, value: str | None) -> None:
        self.max = value

    def setMaxLength(self, value: int | None) -> None:
        self.maxLength = value
