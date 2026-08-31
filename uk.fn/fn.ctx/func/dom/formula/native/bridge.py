"""Decimal ↔ float bridge for *Formulas façades over native kernels."""
from __future__ import annotations

from decimal import Decimal
from typing import Any, Callable, Sequence, TypeVar

from func.dom.formula.finance_math import FinanceMath

T = TypeVar("T")


def f(value: Decimal | float | int) -> float:
    return float(value)


def d(value: float | int | str | Decimal) -> Decimal:
    return FinanceMath.bd(value)


def fSeq(values: Sequence[Decimal | float | int]) -> list[float]:
    return [f(v) for v in values]


def convert(value: Any) -> Any:
    """Scalar → float; vector / matrix → nested float lists."""
    if isinstance(value, (list, tuple)):
        if value and isinstance(value[0], (list, tuple)):
            return [fSeq(row) for row in value]
        return fSeq(value)
    return f(value)


def dCall(fn: Callable[..., float], *args: Any) -> Decimal:
    return d(fn(*(convert(a) for a in args)))


def dCallList(fn: Callable[..., Sequence[float]], *args: Any) -> list[Decimal]:
    return [d(x) for x in fn(*(convert(a) for a in args))]
