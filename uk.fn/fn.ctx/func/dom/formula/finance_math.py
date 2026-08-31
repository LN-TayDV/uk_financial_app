"""FinanceMath — Decimal façade; float kernels in ``native/``."""
from __future__ import annotations

from decimal import Decimal, ROUND_HALF_UP, localcontext
from typing import Sequence

from func.dom.formula.formula_errors import FormulaErrors
from func.dom.formula.native import risk_return as RR
from func.dom.formula.native import transcendental as T
from func.dom.formula.native.cashflow import npv as npv_f
from func.dom.formula.native.distributions import normCdf, normPdf

# Precision policy mirrors Java MathContext(16, HALF_UP) + scale 10 on divide.
SCALE = 10
ROUND = ROUND_HALF_UP
_PREC = 16


def D(value: float | int | str | Decimal) -> Decimal:
    """BigDecimal-like constructor (Java FinanceMath.bd)."""
    if isinstance(value, Decimal):
        return value
    if isinstance(value, float):
        return Decimal(str(value))
    return Decimal(value)


class FinanceMath:
    """Numeric helpers for corporate finance formulas."""

    MC = None  # Java MathContext marker; arithmetic uses Decimal localcontext
    SCALE = SCALE
    ROUND = ROUND
    DAYS_PER_YEAR = D(365)

    def __init__(self) -> None:
        raise TypeError("FinanceMath is a static utility class")

    @staticmethod
    def bd(value: float | int | str | Decimal) -> Decimal:
        return D(value)

    @staticmethod
    def require(name: str, value: Decimal | None) -> Decimal:
        return FormulaErrors.require(name, value)

    @staticmethod
    def requireNonZero(divisor: Decimal | None, name: str) -> None:
        FormulaErrors.requireNonZero(divisor, name)

    @staticmethod
    def requireRateGreaterThanGrowth(
        rate: Decimal,
        growth: Decimal,
        rateName: str,
        growthName: str,
    ) -> None:
        FormulaErrors.requireRateGreaterThanGrowth(rate, growth, rateName, growthName)

    @staticmethod
    def add(a: Decimal, b: Decimal) -> Decimal:
        with localcontext() as ctx:
            ctx.prec = _PREC
            ctx.rounding = ROUND
            return FinanceMath.require("a", a) + FinanceMath.require("b", b)

    @staticmethod
    def sub(a: Decimal, b: Decimal) -> Decimal:
        with localcontext() as ctx:
            ctx.prec = _PREC
            ctx.rounding = ROUND
            return FinanceMath.require("a", a) - FinanceMath.require("b", b)

    @staticmethod
    def mul(a: Decimal, b: Decimal) -> Decimal:
        with localcontext() as ctx:
            ctx.prec = _PREC
            ctx.rounding = ROUND
            return FinanceMath.require("a", a) * FinanceMath.require("b", b)

    @staticmethod
    def div(a: Decimal, b: Decimal) -> Decimal:
        FinanceMath.requireNonZero(b, "mẫu số")
        numerator = FinanceMath.require("tử số", a)
        return (numerator / b).quantize(Decimal("1e-" + str(SCALE)), rounding=ROUND)

    @staticmethod
    def neg(a: Decimal) -> Decimal:
        with localcontext() as ctx:
            ctx.prec = _PREC
            ctx.rounding = ROUND
            return -FinanceMath.require("a", a)

    @staticmethod
    def pow(base: Decimal, exponent: Decimal) -> Decimal:
        if base <= 0:
            raise FormulaErrors.powRequiresPositiveBase(base)
        if FinanceMath._isWholeNumber(exponent):
            return FinanceMath.intPow(base, int(exponent))
        try:
            return D(T.pow(float(base), float(exponent)))
        except ValueError as ex:
            raise FormulaErrors.invalidPower(base, exponent) from ex

    @staticmethod
    def intPow(base: Decimal, exponent: int) -> Decimal:
        if exponent < 0:
            return FinanceMath.div(D(1), FinanceMath.intPow(base, -exponent))
        result = D(1)
        factor = FinanceMath.require("cơ số", base)
        exp = exponent
        while exp > 0:
            if exp & 1:
                result = FinanceMath.mul(result, factor)
            factor = FinanceMath.mul(factor, factor)
            exp >>= 1
        return result

    @staticmethod
    def sqrt(value: Decimal) -> Decimal:
        if value < 0:
            raise FormulaErrors.sqrtOfNegative()
        return D(T.sqrt(float(value)))

    @staticmethod
    def cbrt(value: Decimal) -> Decimal:
        return D(T.cbrt(float(value)))

    @staticmethod
    def ln(value: Decimal) -> Decimal:
        if value <= 0:
            raise FormulaErrors.lnRequiresPositive()
        return D(T.ln(float(value)))

    @staticmethod
    def exp(value: Decimal) -> Decimal:
        return D(T.exp(float(value)))

    @staticmethod
    def max(a: Decimal, b: Decimal) -> Decimal:
        return max(FinanceMath.require("a", a), FinanceMath.require("b", b))

    @staticmethod
    def min(a: Decimal, b: Decimal) -> Decimal:
        return min(FinanceMath.require("a", a), FinanceMath.require("b", b))

    @staticmethod
    def compoundFactor(rate: Decimal, periods: int) -> Decimal:
        return FinanceMath.pow(FinanceMath.add(D(1), rate), D(periods))

    @staticmethod
    def discountFactor(rate: Decimal, period: int) -> Decimal:
        return FinanceMath.div(D(1), FinanceMath.compoundFactor(rate, period))

    @staticmethod
    def normalCdf(x: Decimal) -> Decimal:
        return D(float(normCdf(float(x))))

    @staticmethod
    def round(value: Decimal) -> Decimal:
        return value.quantize(Decimal("1e-" + str(SCALE)), rounding=ROUND)

    @staticmethod
    def normalPdf(x: Decimal) -> Decimal:
        return D(float(normPdf(float(x))))

    @staticmethod
    def _asFloatList(values: Sequence[Decimal]) -> list[float]:
        return [float(FinanceMath.require("giá trị", v)) for v in values]

    @staticmethod
    def sum(values: Sequence[Decimal]) -> Decimal:
        if len(values) == 0:
            return D(0)
        return D(T.sum(FinanceMath._asFloatList(values)))

    @staticmethod
    def arithmeticMean(values: Sequence[Decimal]) -> Decimal:
        try:
            return D(RR.arithmeticMeanReturn(FinanceMath._asFloatList(values)))
        except ValueError as ex:
            raise FormulaErrors.valuesMustNotBeEmpty() from ex

    @staticmethod
    def geometricMean(values: Sequence[Decimal]) -> Decimal:
        try:
            return D(RR.geometricMeanReturn(FinanceMath._asFloatList(values)))
        except ValueError as ex:
            msg = str(ex).lower()
            if "positive" in msg:
                raise FormulaErrors.geometricMeanRequiresPositive() from ex
            raise FormulaErrors.valuesMustNotBeEmpty() from ex

    @staticmethod
    def harmonicMean(values: Sequence[Decimal]) -> Decimal:
        try:
            return D(RR.harmonicMean(FinanceMath._asFloatList(values)))
        except ValueError as ex:
            msg = str(ex).lower()
            if "nonzero" in msg:
                FormulaErrors.requireNonZero(D(0), "giá trị")
            raise FormulaErrors.valuesMustNotBeEmpty() from ex

    @staticmethod
    def sampleVariance(values: Sequence[Decimal]) -> Decimal:
        try:
            return D(RR.sampleVariance(FinanceMath._asFloatList(values)))
        except ValueError as ex:
            raise FormulaErrors.sampleVarianceRequiresTwoValues() from ex

    @staticmethod
    def sampleStandardDeviation(values: Sequence[Decimal]) -> Decimal:
        return FinanceMath.sqrt(FinanceMath.sampleVariance(values))

    @staticmethod
    def npv(rate: Decimal, cashFlows: Sequence[Decimal]) -> Decimal:
        """Decimal NPV via ``native.cashflow`` (period-0 convention)."""
        return D(npv_f(float(rate), [float(c) for c in cashFlows]))

    @staticmethod
    def _isWholeNumber(value: Decimal) -> bool:
        normalized = value.normalize()
        return normalized == normalized.to_integral_value()
