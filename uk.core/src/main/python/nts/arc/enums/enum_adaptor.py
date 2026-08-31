"""nts.arc.enums.EnumAdaptor — simplified enum value ↔ EnumConstant mapping."""
from __future__ import annotations

from enum import Enum
from typing import Any, Optional, TypeVar

from nts.arc.enums.enum_constant import EnumConstant

E = TypeVar("E", bound=Enum)


class EnumAdaptor:
    def __init__(self) -> None:
        raise TypeError("EnumAdaptor is a static utility")

    @staticmethod
    def valueOf(constant_value: int, enum_class: type[E]) -> E:
        for constant in enum_class:
            current = getattr(constant, "value", None)
            if current == constant_value:
                return constant
            # IntEnum-style: member.value may be the int; also support .value attr on member
            member_value = getattr(constant, "value", constant)
            if isinstance(member_value, int) and member_value == constant_value:
                return constant
        raise ValueError(f"not found: {constant_value} of {enum_class.__name__}")

    @staticmethod
    def optionalOf(
        constant_value_nullable: int | None,
        enum_class: type[E],
        empty_value: int | None = None,
    ) -> Optional[E]:
        if constant_value_nullable is None:
            return None
        if empty_value is not None and constant_value_nullable == empty_value:
            return None
        return EnumAdaptor.valueOf(constant_value_nullable, enum_class)

    @staticmethod
    def convertToValueNameList(
        enum_class: type[E], items: list[E] | None = None
    ) -> list[EnumConstant]:
        members = list(enum_class) if items is None else list(items)
        id_prefix = f"Enum_{enum_class.__name__}_"
        result: list[EnumConstant] = []
        for constant in members:
            raw_value = getattr(constant, "value", None)
            if not isinstance(raw_value, int):
                # Enum with composite value / IntEnum
                try:
                    raw_value = int(constant.value)  # type: ignore[arg-type]
                except Exception:
                    raw_value = list(enum_class).index(constant)
            name_id = getattr(constant, "nameId", None) or getattr(constant, "name_id", None)
            if name_id is None:
                name_id = id_prefix + constant.name
            result.append(EnumConstant(raw_value, constant.name, str(name_id)))
        return result

    @staticmethod
    def convertToValueName(value: Enum) -> EnumConstant:
        return EnumAdaptor.convertToValueNameList(type(value), [value])[0]

