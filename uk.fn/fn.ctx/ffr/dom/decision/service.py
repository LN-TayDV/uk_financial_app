"""ffr.dom.decision.service — Domain service for Financial Decision Support (HOM).

Bounded Context: Financial Decision Support (HOM)
Screen: HOM-001 — Trung tâm Ra quyết định Tài chính
Pattern: Domain Service (ABC) — pure business logic, no side effects, injectable.
BR references: BR-HOM-001..009 (domain/design.md §3.1)
"""

from __future__ import annotations

from abc import ABC, abstractmethod
from dataclasses import dataclass
from datetime import date, datetime
from decimal import Decimal
from typing import Optional


# ---------------------------------------------------------------------------
# Value Objects (immutable, no identity)
# ---------------------------------------------------------------------------

@dataclass(frozen=True)
class ReportingPeriodVO:
    label: str
    fiscal_year: int
    fiscal_quarter: int
    start_date: date
    end_date: date
    is_forecast: bool


@dataclass(frozen=True)
class CompanyVO:
    company_id: str
    name: str
    display_name: str
    industry: str
    currency: str


@dataclass(frozen=True)
class CashPositionVO:
    liquidity_amount: Decimal  # Billion VND
    safety_threshold: Decimal  # Billion VND
    is_safe: bool

    @property
    def headroom(self) -> Decimal:
        return self.liquidity_amount - self.safety_threshold


@dataclass(frozen=True)
class CashShortfallVO:
    shortfall_id: str
    company_id: str
    period: ReportingPeriodVO
    breach_date: date
    shortfall_amount: Decimal  # Billion VND
    safety_threshold: Decimal  # Billion VND
    scenario: str  # "LOCKED_V1" | "LOCKED_V2" | "OPTIMIZED"
    cf_locked: bool
    max_shortfall: Decimal
    created_at: datetime


@dataclass(frozen=True)
class HeadroomVO:
    percentage: Decimal
    covenant_type: str
    warning_threshold: Decimal
    critical_threshold: Decimal
    status: str  # "OK" | "WARNING" | "BREACH"


@dataclass(frozen=True)
class DecisionAlertVO:
    alert_id: str
    company_id: str
    period: ReportingPeriodVO
    alert_type: str  # "CASH_SHORTFALL" | "COVENANT_WARNING" | "DATA_STALE"
    severity: str  # "CRITICAL" | "WARNING" | "INFO"
    title: str
    detail: str
    target_screen_id: str
    feed_source: Optional[str]
    action_label: str
    is_resolved: bool
    created_at: datetime


@dataclass(frozen=True)
class FinancialRatiosVO:
    current_ratio: Decimal
    dso: Decimal  # days
    dio: Decimal  # days
    dpo: Decimal  # days
    ccc: Decimal  # days = DSO + DIO − DPO
    roe: Decimal  # percentage


# ---------------------------------------------------------------------------
# Domain Service (ABC)
# ---------------------------------------------------------------------------

class DecisionSupportService(ABC):
    """Đánh giá tình trạng tài chính công ty và sinh ra các tín hiệu ra quyết định.

    Implementations are injected via Dependency Injection at the Application
    Service layer. This ABC defines the contract only — no infrastructure,
    no ORM, no HTTP.
    """

    @abstractmethod
    def evaluate_cash_shortfall(self, period: ReportingPeriodVO, company_id: str) -> Optional[CashShortfallVO]:
        """BR-HOM-001, BR-HOM-006 — Phát hiện thiếu hụt dòng tiền."""
        raise NotImplementedError

    @abstractmethod
    def evaluate_covenant_status(self, period: ReportingPeriodVO, company_id: str) -> HeadroomVO:
        """BR-HOM-005 — Headroom covenant (ICR, Debt/EBITDA, ...)."""
        raise NotImplementedError

    @abstractmethod
    def evaluate_dso_status(self, period: ReportingPeriodVO, company_id: str) -> Decimal:
        """BR-HOM-002 — DSO (Days Sales Outstanding)."""
        raise NotImplementedError

    @abstractmethod
    def evaluate_alerts(self, period: ReportingPeriodVO, company_id: str) -> list[DecisionAlertVO]:
        """§3.3 — Alert priority ordering: CRITICAL → WARN → INFO."""
        raise NotImplementedError

    @abstractmethod
    def classify_scenario(self, period: ReportingPeriodVO) -> str:
        """Trạng thái kịch bản: LOCKED_V1 / LOCKED_V2 / OPTIMIZED."""
        raise NotImplementedError

    @abstractmethod
    def check_data_freshness(self, period: ReportingPeriodVO) -> bool:
        """BR-HOM-007 — Dữ liệu tươi ≤ 3 ngày."""
        raise NotImplementedError

    @abstractmethod
    def get_financial_ratios(self, period: ReportingPeriodVO, company_id: str) -> FinancialRatiosVO:
        """BR-HOM-003, BR-HOM-004 — Current ratio, CCC, ROE."""
        raise NotImplementedError
