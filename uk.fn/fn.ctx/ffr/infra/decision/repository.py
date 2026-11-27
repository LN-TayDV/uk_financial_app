"""ffr.infra.decision.repository — Repository implementation for HOM-001 decision domain.

Bounded Context: Financial Decision Support (HOM)
Pattern: Repository implementation (concrete) — Django ORM / in-memory impl.
Placement rule: Entity implementations + Repository impls live in infra/{domain}/.
"""

from __future__ import annotations

from dataclasses import dataclass
from datetime import date, datetime
from decimal import Decimal
from typing import Optional

from ffr.dom.decision.service import (
    CashShortfallVO,
    CompanyVO,
    FinancialRatiosVO,
    HeadroomVO,
    ReportingPeriodVO,
)


@dataclass
class _CashShortfallRow:
    shortfall_id: str
    company_id: str
    period_label: str
    fiscal_year: int
    fiscal_quarter: int
    start_date: date
    end_date: date
    is_forecast: bool
    breach_date: date
    shortfall_amount: Decimal
    safety_threshold: Decimal
    scenario: str
    cf_locked: bool
    max_shortfall: Decimal
    created_at: datetime


class DecisionRepository:
    """Repository implementation for decision domain.

    Currently backed by in-memory fixtures (LOCKED_V2 scenario data from
    prototype acc/001/a). Production implementations should swap this for
    Django ORM queries against the cashflow/covenant tables.
    """

    def __init__(self) -> None:
        self._shortfalls: dict[str, _CashShortfallRow] = {}
        self._seed_locked_v2()

    # ------------------------------------------------------------------
    # Seed data (LOCKED_V2 scenario — matches prototype fixture)
    # ------------------------------------------------------------------
    def _seed_locked_v2(self) -> None:
        from ffr.dom.decision.service import ReportingPeriodVO

        period = ReportingPeriodVO(
            label="2026-Q3",
            fiscal_year=2026,
            fiscal_quarter=3,
            start_date=date(2026, 7, 1),
            end_date=date(2026, 9, 30),
            is_forecast=False,
        )
        row = _CashShortfallRow(
            shortfall_id="CS-2026Q3-001",
            company_id="ABC",
            period_label="2026-Q3",
            fiscal_year=2026,
            fiscal_quarter=3,
            start_date=date(2026, 7, 1),
            end_date=date(2026, 9, 30),
            is_forecast=False,
            breach_date=date(2026, 8, 25),
            shortfall_amount=Decimal("2300000000"),  # 2.3 tỷ VND
            safety_threshold=Decimal("1200000000"),   # 120 tỷ VND
            scenario="LOCKED_V2",
            cf_locked=True,
            max_shortfall=Decimal("2300000000"),
            created_at=datetime(2026, 8, 24, 9, 0, 0),
        )
        self._shortfalls["ABC"] = row

    # ------------------------------------------------------------------
    # Read operations
    # ------------------------------------------------------------------
    def get_cash_shortfall(
        self, period: ReportingPeriodVO, company_id: str
    ) -> Optional[_CashShortfallRow]:
        """Trả về cash shortfall cho công ty + kỳ, hoặc None nếu không có."""
        row = self._shortfalls.get(company_id)
        if row is None:
            return None
        # Verify period match
        if (
            row.fiscal_year != period.fiscal_year
            or row.fiscal_quarter != period.fiscal_quarter
        ):
            return None
        return row

    def get_company(self, company_id: str) -> Optional[CompanyVO]:
        """Trả về thông tin công ty (hiện chỉ có ABC làm demo)."""
        if company_id != "ABC":
            return None
        return CompanyVO(
            company_id="ABC",
            name="Công ty TNHH Đầu tư và Thương mại ABC",
            display_name="ABC",
            industry="Dầu khí / Tài chính",
            currency="VND",
        )
