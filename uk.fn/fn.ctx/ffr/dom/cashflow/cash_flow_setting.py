"""CashFlowSetting — Java path parity."""
from __future__ import annotations

from nts.arc.layer.dom import AggregateRoot
from ffr.dom.cashflow.cash_flow_amount import CashFlowAmount
from ffr.dom.cashflow.cash_flow_variance_value import CashFlowVarianceValue
from ffr.dom.cashflow.opportunity_cost_rate import OpportunityCostRate


class CashFlowSetting(AggregateRoot[str]):
    SINGLETON_ID = "default"

    def __init__(
        self,
        transaction_cost: CashFlowAmount | None,
        cash_flow_variance: CashFlowVarianceValue | None,
        opportunity_cost: OpportunityCostRate | None,
        lower_limit: CashFlowAmount | None,
    ) -> None:
        AggregateRoot.__init__(self)
        self.id = self.SINGLETON_ID
        self._transaction_cost = transaction_cost
        self._cash_flow_variance = cash_flow_variance
        self._opportunity_cost = opportunity_cost
        self._lower_limit = lower_limit

    @property
    def transactionCost(self) -> CashFlowAmount | None:
        return self._transaction_cost

    @property
    def cashFlowVariance(self) -> CashFlowVarianceValue | None:
        return self._cash_flow_variance

    @property
    def opportunityCost(self) -> OpportunityCostRate | None:
        return self._opportunity_cost

    @property
    def lowerLimit(self) -> CashFlowAmount | None:
        return self._lower_limit

    def update(
        self,
        transaction_cost: CashFlowAmount | None,
        cash_flow_variance: CashFlowVarianceValue | None,
        opportunity_cost: OpportunityCostRate | None,
        lower_limit: CashFlowAmount | None,
    ) -> None:
        self._transaction_cost = transaction_cost
        self._cash_flow_variance = cash_flow_variance
        self._opportunity_cost = opportunity_cost
        self._lower_limit = lower_limit

    def isConfigured(self) -> bool:
        return (
            self._transaction_cost is not None
            and self._cash_flow_variance is not None
            and self._opportunity_cost is not None
            and self._lower_limit is not None
        )
