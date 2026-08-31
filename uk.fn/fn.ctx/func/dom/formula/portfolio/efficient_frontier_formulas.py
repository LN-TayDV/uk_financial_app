"""EfficientFrontierFormulas — #431–438 via ``native.frontier`` (+ numeric GMVP)."""
from __future__ import annotations

from decimal import Decimal
from typing import Sequence

from func.dom.formula.finance_math import FinanceMath
from func.dom.formula.formula_errors import FormulaErrors
from func.dom.formula.native import bridge as B
from func.dom.formula.native import frontier as K


def _fMat(matrix: Sequence[Sequence[Decimal]]) -> list[list[float]]:
    return [[float(c) for c in row] for row in matrix]


def _dList(values: Sequence[float]) -> list[Decimal]:
    return [FinanceMath.bd(v) for v in values]


def _mapErr(ex: ValueError) -> ValueError:
    msg = str(ex).lower()
    if "dimension" in msg:
        return FormulaErrors.returnsCovarianceDimensionMismatch()
    if "two assets" in msg:
        return FormulaErrors.efficientFrontierRequiresTwoAssets()
    if "tangency" in msg:
        return FormulaErrors.tangencyWeightsSumToZero()
    if "degenerate" in msg:
        return FormulaErrors.degenerateEfficientFrontier()
    return ex


class EfficientFrontierFormulas:
    def __init__(self) -> None:
        raise TypeError("EfficientFrontierFormulas is a static utility class")

    @staticmethod
    def globalMinimumVarianceWeights(
        covarianceMatrix: Sequence[Sequence[Decimal]],
    ) -> list[Decimal]:
        try:
            return _dList(K.globalMinimumVarianceWeights(_fMat(covarianceMatrix)))
        except ValueError as ex:
            raise _mapErr(ex) from ex

    @staticmethod
    def globalMinimumVarianceWeightsNumeric(
        covarianceMatrix: Sequence[Sequence[Decimal]],
        *,
        longOnly: bool = False,
    ) -> list[Decimal]:
        from func.dom.formula.native.optimize_frontier import minVarianceWeights

        raw = minVarianceWeights(_fMat(covarianceMatrix), longOnly=longOnly)
        return _dList(raw)

    @staticmethod
    def tangencyPortfolioWeights(
        expectedReturns: Sequence[Decimal],
        covarianceMatrix: Sequence[Sequence[Decimal]],
        riskFreeRate: Decimal,
    ) -> list[Decimal]:
        try:
            return _dList(
                K.tangencyPortfolioWeights(
                    B.fSeq(expectedReturns), _fMat(covarianceMatrix), float(riskFreeRate)
                )
            )
        except ValueError as ex:
            raise _mapErr(ex) from ex

    @staticmethod
    def efficientFrontierWeights(
        targetReturn: Decimal,
        expectedReturns: Sequence[Decimal],
        covarianceMatrix: Sequence[Sequence[Decimal]],
    ) -> list[Decimal]:
        try:
            return _dList(
                K.efficientFrontierWeights(
                    float(targetReturn), B.fSeq(expectedReturns), _fMat(covarianceMatrix)
                )
            )
        except ValueError as ex:
            raise _mapErr(ex) from ex

    @staticmethod
    def portfolioVariance(
        weights: Sequence[Decimal],
        covarianceMatrix: Sequence[Sequence[Decimal]],
    ) -> Decimal:
        try:
            return B.d(K.portfolioVariance(B.fSeq(weights), _fMat(covarianceMatrix)))
        except ValueError as ex:
            raise _mapErr(ex) from ex

    @staticmethod
    def portfolioStdDev(
        weights: Sequence[Decimal],
        covarianceMatrix: Sequence[Sequence[Decimal]],
    ) -> Decimal:
        try:
            return B.d(K.portfolioStdDev(B.fSeq(weights), _fMat(covarianceMatrix)))
        except ValueError as ex:
            raise _mapErr(ex) from ex

    @staticmethod
    def globalMinimumVarianceReturn(
        expectedReturns: Sequence[Decimal],
        covarianceMatrix: Sequence[Sequence[Decimal]],
    ) -> Decimal:
        try:
            return B.d(
                K.globalMinimumVarianceReturn(
                    B.fSeq(expectedReturns), _fMat(covarianceMatrix)
                )
            )
        except ValueError as ex:
            raise _mapErr(ex) from ex

    @staticmethod
    def globalMinimumVarianceStdDev(
        covarianceMatrix: Sequence[Sequence[Decimal]],
    ) -> Decimal:
        try:
            return B.d(K.globalMinimumVarianceStdDev(_fMat(covarianceMatrix)))
        except ValueError as ex:
            raise _mapErr(ex) from ex

    @staticmethod
    def efficientFrontierReturnAtStdDev(
        targetStdDev: Decimal,
        expectedReturns: Sequence[Decimal],
        covarianceMatrix: Sequence[Sequence[Decimal]],
        riskFreeRate: Decimal,
    ) -> Decimal:
        try:
            return B.d(
                K.efficientFrontierReturnAtStdDev(
                    float(targetStdDev),
                    B.fSeq(expectedReturns),
                    _fMat(covarianceMatrix),
                    float(riskFreeRate),
                )
            )
        except ValueError as ex:
            raise _mapErr(ex) from ex
