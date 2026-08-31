"""nts.arc.primitive.constraint.PrimitiveValueConstraintPackage — package name constant."""
from __future__ import annotations


class PrimitiveValueConstraintPackage:
    """Holds the fully-qualified package name of primitive constraints (Java port)."""

    NAME = "nts.arc.primitive.constraint"
    PACKAGE_NAME = NAME

    @classmethod
    def name(cls) -> str:
        return cls.NAME

    @classmethod
    def isConstraintType(cls, type_name: str) -> bool:
        if not type_name:
            return False
        return type_name.startswith(cls.NAME + ".") or type_name == cls.NAME

    @classmethod
    def qualify(cls, simple_name: str) -> str:
        simple = (simple_name or "").strip()
        if not simple:
            return cls.NAME
        if simple.startswith(cls.NAME):
            return simple
        return f"{cls.NAME}.{simple}"
