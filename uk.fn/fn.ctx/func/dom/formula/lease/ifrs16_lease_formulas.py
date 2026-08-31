"""Ifrs16LeaseFormulas — #246–255 via ``native.lease``."""
from __future__ import annotations

from decimal import Decimal
from typing import Sequence

from func.dom.formula.formula_errors import FormulaErrors
from func.dom.formula.lease.ifrs16_lease_period import Ifrs16LeasePeriod
from func.dom.formula.native import bridge as B
from func.dom.formula.native import lease as K


class Ifrs16LeaseFormulas:
    def __init__(self) -> None:
        raise TypeError("Ifrs16LeaseFormulas is a static utility class")

    @staticmethod
    def leaseLiabilityPresentValue(
        incrementalBorrowingRate: Decimal, leasePayments: Sequence[Decimal]
    ) -> Decimal:
        return B.d(
            K.leaseLiabilityPresentValue(float(incrementalBorrowingRate), B.fSeq(leasePayments))
        )

    @staticmethod
    def levelPaymentLeaseLiability(
        payment: Decimal, incrementalBorrowingRate: Decimal, periods: int
    ) -> Decimal:
        return B.dCall(K.levelPaymentLeaseLiability, payment, incrementalBorrowingRate, periods)

    @staticmethod
    def rightOfUseAssetAtCommencement(
        leaseLiability: Decimal,
        initialDirectCosts: Decimal,
        prepaidLeasePayments: Decimal,
        leaseIncentives: Decimal,
    ) -> Decimal:
        return B.dCall(
            K.rightOfUseAssetAtCommencement,
            leaseLiability,
            initialDirectCosts,
            prepaidLeasePayments,
            leaseIncentives,
        )

    @staticmethod
    def isShortTermLeaseExempt(leaseTermMonths: int, shortTermThresholdMonths: int) -> bool:
        return K.isShortTermLeaseExempt(leaseTermMonths, shortTermThresholdMonths)

    @staticmethod
    def buildAmortizationSchedule(
        openingLiability: Decimal,
        rouAssetAtCommencement: Decimal,
        incrementalBorrowingRate: Decimal,
        leasePayments: Sequence[Decimal],
    ) -> list[Ifrs16LeasePeriod]:
        try:
            raw = K.buildAmortizationSchedule(
                float(openingLiability),
                float(rouAssetAtCommencement),
                float(incrementalBorrowingRate),
                B.fSeq(leasePayments),
            )
        except ValueError as ex:
            raise FormulaErrors.leasePaymentsMustNotBeEmpty() from ex
        return [
            Ifrs16LeasePeriod(
                p.period,
                B.d(p.openingLiability),
                B.d(p.interestExpense),
                B.d(p.principalRepayment),
                B.d(p.leasePayment),
                B.d(p.closingLiability),
                B.d(p.rouAssetNet),
                B.d(p.depreciationExpense),
            )
            for p in raw
        ]

    @staticmethod
    def totalInterestExpense(schedule: Sequence[Ifrs16LeasePeriod]) -> Decimal:
        return B.d(K.totalInterestExpense([float(p.interestExpense) for p in schedule]))

    @staticmethod
    def remeasureLeaseLiability(
        newIncrementalBorrowingRate: Decimal, remainingLeasePayments: Sequence[Decimal]
    ) -> Decimal:
        return B.d(
            K.remeasureLeaseLiability(
                float(newIncrementalBorrowingRate), B.fSeq(remainingLeasePayments)
            )
        )

    @staticmethod
    def remeasuredRightOfUseAsset(
        revisedLeaseLiability: Decimal,
        priorLeaseLiability: Decimal,
        priorRouAsset: Decimal,
    ) -> Decimal:
        return B.dCall(
            K.remeasuredRightOfUseAsset,
            revisedLeaseLiability,
            priorLeaseLiability,
            priorRouAsset,
        )

    @staticmethod
    def variablePaymentLiabilityAdjustment(
        currentLiability: Decimal, additionalVariablePaymentPv: Decimal
    ) -> Decimal:
        return B.dCall(
            K.variablePaymentLiabilityAdjustment,
            currentLiability,
            additionalVariablePaymentPv,
        )
