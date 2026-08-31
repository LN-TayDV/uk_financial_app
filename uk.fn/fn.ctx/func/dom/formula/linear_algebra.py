"""LinearAlgebra — Decimal façade over ``native.linalg`` (compat export)."""
from __future__ import annotations

from decimal import Decimal
from typing import Sequence

from func.dom.formula.finance_math import FinanceMath
from func.dom.formula.formula_errors import FormulaErrors
from func.dom.formula.native import linalg as K


class LinearAlgebra:
    """Small-dimension matrix algebra for portfolio optimization (BKM Ch.7)."""

    def __init__(self) -> None:
        raise TypeError("LinearAlgebra is a static utility class")

    @staticmethod
    def toDoubleMatrix(matrix: Sequence[Sequence[Decimal]]) -> list[list[Decimal]]:
        n = len(matrix)
        copy: list[list[Decimal]] = []
        for i in range(n):
            if len(matrix[i]) != n:
                raise FormulaErrors.matrixMustBeSquare()
            copy.append(list(matrix[i]))
        return copy

    @staticmethod
    def multiply(matrix: Sequence[Sequence[Decimal]], vector: Sequence[Decimal]) -> list[Decimal]:
        try:
            raw = K.multiply(
                [[float(c) for c in row] for row in matrix],
                [float(x) for x in vector],
            )
        except ValueError as ex:
            msg = str(ex).lower()
            if "square" in msg:
                raise FormulaErrors.matrixMustBeSquare() from ex
            raise FormulaErrors.vectorLengthMismatch() from ex
        return [FinanceMath.bd(x) for x in raw]

    @staticmethod
    def dot(a: Sequence[Decimal], b: Sequence[Decimal]) -> Decimal:
        try:
            return FinanceMath.bd(K.dot([float(x) for x in a], [float(x) for x in b]))
        except ValueError as ex:
            raise FormulaErrors.vectorLengthMismatch() from ex

    @staticmethod
    def ones(n: int) -> list[Decimal]:
        return [FinanceMath.bd(1) for _ in K.ones(n)]

    @staticmethod
    def invert(matrix: Sequence[Sequence[Decimal]]) -> list[list[Decimal]]:
        try:
            raw = K.invert([[float(c) for c in row] for row in matrix])
        except ValueError as ex:
            msg = str(ex).lower()
            if "singular" in msg:
                raise FormulaErrors.covarianceSingular() from ex
            raise FormulaErrors.matrixMustBeSquare() from ex
        return [[FinanceMath.bd(v) for v in row] for row in raw]
