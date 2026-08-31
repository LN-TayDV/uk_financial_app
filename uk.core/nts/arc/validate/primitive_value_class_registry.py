"""nts.arc.validate.PrimitiveValueClassRegistry."""
from __future__ import annotations

from typing import Optional

from nts.arc.primitive import PrimitiveValueBase
from nts.arc.validate.primitive_value_constraint_dto import PrimitiveValueConstraintDto
from nts.arc.validate.primitive_value_constraint_mapper import PrimitiveValueConstraintMapper
from nts.arc.validate.primitive_value_fqcn import PrimitiveValueFqcn


class PrimitiveValueClassRegistry:
    _BY_FQCN: dict[str, type] = {}
    _CONSTRAINTS: dict[str, PrimitiveValueConstraintDto] = {}

    def __init__(self) -> None:
        raise TypeError("PrimitiveValueClassRegistry is a utility holder")

    @classmethod
    def register(cls, pv_class: type | None) -> None:
        if pv_class is None:
            return
        try:
            if not issubclass(pv_class, PrimitiveValueBase):
                return
        except TypeError:
            return
        name = f"{pv_class.__module__}.{pv_class.__qualname__}"
        cls._BY_FQCN[name] = pv_class
        cls.constraintFor(pv_class)

    @classmethod
    def resolve(cls, fqcn: str) -> Optional[type]:
        if not PrimitiveValueFqcn.isFqcn(fqcn):
            return None
        normalized = PrimitiveValueFqcn.normalize(fqcn)
        return cls._BY_FQCN.get(normalized)

    @classmethod
    def constraintFor(cls, fqcn_or_class: str | type | None) -> Optional[PrimitiveValueConstraintDto]:
        if fqcn_or_class is None:
            return None
        if isinstance(fqcn_or_class, str):
            resolved = cls.resolve(fqcn_or_class)
            return cls.constraintFor(resolved) if resolved else None
        pv_class = fqcn_or_class
        try:
            if not issubclass(pv_class, PrimitiveValueBase):
                return None
        except TypeError:
            return None
        name = f"{pv_class.__module__}.{pv_class.__qualname__}"
        cached = cls._CONSTRAINTS.get(name)
        if cached is not None:
            return cached
        mapped = PrimitiveValueConstraintMapper.map(pv_class)
        if mapped is not None:
            cls._CONSTRAINTS[name] = mapped
        return mapped

    @classmethod
    def registeredFqcn(cls) -> set[str]:
        return set(cls._BY_FQCN.keys())

    @classmethod
    def clear(cls) -> None:
        cls._BY_FQCN.clear()
        cls._CONSTRAINTS.clear()
