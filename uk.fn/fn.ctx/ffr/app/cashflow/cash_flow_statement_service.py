"""CashFlowStatementService — Application service cho cash flow statement (ACC-001).

Port từ prototype fixture (acc001.a.vm.ts LOCKED_V2) sang production domain + repository.
"""
from __future__ import annotations

from decimal import Decimal

from ffr.dom.cashflow.cash_flow_statement import CashFlowStatement, CashMovement
from ffr.dom.cashflow.cash_flow_statement_repository import CashFlowStatementRepository


class CashFlowStatementService:
    """Application service cho cash flow statement."""

    def __init__(self, repository: CashFlowStatementRepository) -> None:
        self._repository = repository

    def findByPeriod(self, period_id: str, account_id: str) -> CashFlowStatement:
        """Tìm statement theo period + account. Tạo mới nếu chưa có (seed từ fixture)."""
        statement = self._repository.findByPeriodAndAccount(period_id, account_id)
        if statement is None:
            # Seed from LOCKED_V2 fixture (prototype)
            statement = self._seedFromFixture(period_id, account_id)
            self._repository.save(statement)
        return statement

    def save(self, statement: CashFlowStatement) -> None:
        """Lưu statement."""
        self._repository.save(statement)

    def _seedFromFixture(self, period_id: str, account_id: str) -> CashFlowStatement:
        """Seed statement từ prototype fixture (LOCKED_V2 — 9 dòng Q3-2026).

        Fixture giữ nguyên cho đến khi có data flow thực từ bank/ERP.
        """
        fixture_movements = [
            CashMovement(
                id="CF001",
                date="2026-07-01",
                type="INFLOW",
                category="OPERATING",
                amount=_amount(45.0),
                status="PENDING",
                description="Thu tiền bán hàng",
                reference="NAP-001",
            ),
            CashMovement(
                id="CF002",
                date="2026-07-15",
                type="OUTFLOW",
                category="OPERATING",
                amount=_amount(38.0),
                status="COMPLETED",
                description="Chi trả nhà cung cấp",
                reference="WIT-001",
            ),
            CashMovement(
                id="CF003",
                date="2026-08-05",
                type="OUTFLOW",
                category="INVESTING",
                amount=_amount(12.5),
                status="PENDING",
                description="Mua thiết bị mới",
                reference="WIT-002",
            ),
            CashMovement(
                id="CF004",
                date="2026-08-20",
                type="INFLOW",
                category="FINANCING",
                amount=_amount(22.0),
                status="PENDING",
                description="Vốn vay ngân hàng",
                reference="NAP-002",
            ),
            CashMovement(
                id="CF005",
                date="2026-08-25",
                type="OUTFLOW",
                category="OPERATING",
                amount=_amount(8.3),
                status="BREACH",
                description="Thanh toán kỳ phí",
                reference="WIT-003",
            ),
            CashMovement(
                id="CF006",
                date="2026-09-01",
                type="OUTFLOW",
                category="OPERATING",
                amount=_amount(15.0),
                status="PENDING",
                description="Lương tháng 9",
                reference="WIT-004",
            ),
            CashMovement(
                id="CF007",
                date="2026-09-15",
                type="INFLOW",
                category="OPERATING",
                amount=_amount(35.0),
                status="PENDING",
                description="Thu tiền khách hàng lớn",
                reference="NAP-003",
            ),
            CashMovement(
                id="CF008",
                date="2026-09-25",
                type="OUTFLOW",
                category="INVESTING",
                amount=_amount(10.0),
                status="PENDING",
                description="Đầu tư cổ phiếu",
                reference="WIT-005",
            ),
            CashMovement(
                id="CF009",
                date="2026-09-30",
                type="OUTFLOW",
                category="OPERATING",
                amount=_amount(2.3),
                status="PENDING",
                description="Chi phí cuối kỳ",
                reference="WIT-006",
            ),
        ]

        return CashFlowStatement(period_id, account_id, fixture_movements)


def _amount(value: float) -> "CashFlowAmount":
    """Helper: float → CashFlowAmount."""
    from ffr.dom.cashflow.cash_flow_amount import CashFlowAmount

    return CashFlowAmount(Decimal(str(value)))