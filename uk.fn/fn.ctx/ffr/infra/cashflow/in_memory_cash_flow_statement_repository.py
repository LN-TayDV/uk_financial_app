"""ffr.infra.cashflow — In-memory repository impl cho CashFlowStatement (ACC-001)."""

from __future__ import annotations

from decimal import Decimal

from ffr.dom.cashflow.cash_flow_statement import CashFlowStatement, CashMovement
from ffr.dom.cashflow.cash_flow_statement_repository import CashFlowStatementRepository
from ffr.dom.cashflow.cash_flow_amount import CashFlowAmount


class InMemoryCashFlowStatementRepository(CashFlowStatementRepository):
    """Triển khai in-memory (chỉ dùng dev / prototype) của CashFlowStatementRepository."""

    def __init__(self) -> None:
        self._statements: dict[tuple[str, str], CashFlowStatement] = {}
        self._seed()

    def _seed(self) -> None:
        """Seed demo data cho ACC-001 (LOCKED_V2)."""
        movements = [
            CashMovement(
                id="CF001",
                date="2026-07-01",
                type="INFLOW",
                category="OPERATING",
                amount=CashFlowAmount(Decimal("45000000")),
                status="PENDING",
                description="Thu tiền bán hàng",
                reference="NAP-001",
            ),
            CashMovement(
                id="CF002",
                date="2026-07-15",
                type="OUTFLOW",
                category="OPERATING",
                amount=CashFlowAmount(Decimal("38000000")),
                status="COMPLETED",
                description="Chi trả nhà cung cấp",
                reference="WIT-001",
            ),
            CashMovement(
                id="CF003",
                date="2026-08-05",
                type="OUTFLOW",
                category="INVESTING",
                amount=CashFlowAmount(Decimal("12500000")),
                status="PENDING",
                description="Mua thiết bị mới",
                reference="WIT-002",
            ),
            CashMovement(
                id="CF004",
                date="2026-08-20",
                type="INFLOW",
                category="FINANCING",
                amount=CashFlowAmount(Decimal("22000000")),
                status="PENDING",
                description="Vốn vay ngân hàng",
                reference="NAP-002",
            ),
            CashMovement(
                id="CF005",
                date="2026-08-25",
                type="OUTFLOW",
                category="OPERATING",
                amount=CashFlowAmount(Decimal("8300000")),
                status="BREACH",
                description="Thanh toán kỳ phí",
                reference="WIT-003",
            ),
            CashMovement(
                id="CF006",
                date="2026-09-01",
                type="OUTFLOW",
                category="OPERATING",
                amount=CashFlowAmount(Decimal("15000000")),
                status="PENDING",
                description="Lương tháng 9",
                reference="WIT-004",
            ),
            CashMovement(
                id="CF007",
                date="2026-09-15",
                type="INFLOW",
                category="OPERATING",
                amount=CashFlowAmount(Decimal("35000000")),
                status="PENDING",
                description="Thu tiền khách hàng lớn",
                reference="NAP-003",
            ),
            CashMovement(
                id="CF008",
                date="2026-09-25",
                type="OUTFLOW",
                category="INVESTING",
                amount=CashFlowAmount(Decimal("10000000")),
                status="PENDING",
                description="Đầu tư cổ phiếu",
                reference="WIT-005",
            ),
            CashMovement(
                id="CF009",
                date="2026-09-30",
                type="OUTFLOW",
                category="OPERATING",
                amount=CashFlowAmount(Decimal("2300000")),
                status="PENDING",
                description="Chi phí cuối kỳ",
                reference="WIT-006",
            ),
        ]

        statement = CashFlowStatement(
            period_id="2026-Q3",
            account_id="ABC-COMPANY",
            movements=movements,
        )
        self._statements[(statement.periodId, statement.accountId)] = statement

    def findByPeriodAndAccount(self, period_id: str, account_id: str) -> CashFlowStatement | None:
        return self._statements.get((period_id, account_id))

    def save(self, statement: CashFlowStatement) -> None:
        self._statements[(statement.periodId, statement.accountId)] = statement

    def delete(self, period_id: str, account_id: str) -> bool:
        key = (period_id, account_id)
        if key in self._statements:
            del self._statements[key]
            return True
        return False