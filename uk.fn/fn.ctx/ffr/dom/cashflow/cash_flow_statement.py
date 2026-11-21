"""CashFlowStatement — Báo cáo dòng tiền tổng hợp (ACC-001).

Aggregate root cho cash flow statement theo kỳ báo cáo (Q3-2026, etc.).
Gồm KPI (totalInflow, totalOutflow, netFlow), safety threshold, breach detection,
và danh sách movements (giao dịch dòng tiền).
"""
from __future__ import annotations

from dataclasses import dataclass
from decimal import Decimal
from typing import Any

from ffr.dom.cashflow.cash_flow_amount import CashFlowAmount
from nts.arc.layer.dom import AggregateRoot


@dataclass(frozen=True, slots=True)
class CashMovement:
    """Một dòng giao dịch (movement) trong statement."""

    id: str
    date: str  # ISO date YYYY-MM-DD
    type: str  # INFLOW / OUTFLOW
    category: str  # OPERATING / INVESTING / FINANCING
    amount: CashFlowAmount
    status: str  # COMPLETED / PENDING / BREACH / FAILED
    description: str
    reference: str  # voucher/document reference


class CashFlowStatement(AggregateRoot[str]):
    """Cash flow statement cho một kỳ báo cáo (periodId).

    Business rules (SPEC ACC-001 §5.2):
      - totalInflow = Σ(inflow movements)
      - totalOutflow = Σ(outflow movements)
      - netFlow = totalInflow - totalOutflow
      - safetyThreshold từ ffr.dom.cashflow.setting
      - breachDate: ngày đầu tiên cumulative < safetyThreshold
    """

    def __init__(
        self,
        period_id: str,
        account_id: str,
        movements: list[CashMovement] | None = None,
    ) -> None:
        AggregateRoot.__init__(self)
        self.id = period_id
        self._period_id = period_id
        self._account_id = account_id
        self._movements = list(movements or [])

    @property
    def periodId(self) -> str:
        return self._period_id

    @property
    def accountId(self) -> str:
        return self._account_id

    @property
    def movements(self) -> list[CashMovement]:
        return list(self._movements)

    # --- computed (BR-ACC001-003/004/005) ---
    def totalInflow(self) -> CashFlowAmount:
        """BR-ACC001-003: tổng dòng vào."""
        total = CashFlowAmount.ZERO
        for m in self._movements:
            if m.type == "INFLOW":
                total = total.add(m.amount)
        return total

    def totalOutflow(self) -> CashFlowAmount:
        """BR-ACC001-003: tổng dòng ra."""
        total = CashFlowAmount.ZERO
        for m in self._movements:
            if m.type == "OUTFLOW":
                total = total.add(m.amount)
        return total

    def netFlow(self) -> CashFlowAmount:
        """BR-ACC001-003: cân đối = inflow - outflow."""
        return self.totalInflow().subtract(self.totalOutflow())

    def cumulativeBalance(self) -> list[tuple[str, Decimal]]:
        """BR-ACC001-004: số dư luỹ kế theo ngày (đã sort tăng dần)."""
        sorted_movements = sorted(self._movements, key=lambda m: m.date)
        cumulative = Decimal("0")
        result: list[tuple[str, Decimal]] = []

        for m in sorted_movements:
            if m.type == "INFLOW":
                cumulative += m.amount.v()
            else:  # OUTFLOW
                cumulative -= m.amount.v()
            result.append((m.date, cumulative))

        return result

    def findBreachDate(self, safety_threshold: Decimal) -> str | None:
        """BR-ACC001-005: ngày đầu tiên cumulative < safetyThreshold."""
        cumulative = self.cumulativeBalance()
        for date, balance in cumulative:
            if balance < safety_threshold:
                return date
        return None

    # --- mutation ---
    def addMovement(self, movement: CashMovement) -> None:
        """Thêm một giao dịch vào statement."""
        self._movements.append(movement)

    def removeMovement(self, movement_id: str) -> bool:
        """Xoá một giao dịch theo ID. Trả True nếu tìm thấy."""
        for i, m in enumerate(self._movements):
            if m.id == movement_id:
                self._movements.pop(i)
                return True
        return False

    def toDict(self) -> dict[str, Any]:
        """Serialize to wire format (JSON-compatible)."""
        return {
            "periodId": self._period_id,
            "accountId": self._account_id,
            "totalInflow": float(self.totalInflow().v()),
            "totalOutflow": float(self.totalOutflow().v()),
            "netFlow": float(self.netFlow().v()),
            "movements": [
                {
                    "id": m.id,
                    "date": m.date,
                    "type": m.type,
                    "category": m.category,
                    "amount": float(m.amount.v()),
                    "status": m.status,
                    "description": m.description,
                    "reference": m.reference,
                }
                for m in self._movements
            ],
        }