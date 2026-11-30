"""ffr.dom.decision — Domain entities / DTOs for HOM-001 Decision Center."""

from __future__ import annotations

from dataclasses import dataclass, field
from datetime import date, datetime
from typing import Any


@dataclass(frozen=True)
class CompanyVM:
    name: str
    display_name: str
    industry: str

    def to_dict(self) -> dict[str, Any]:
        return {
            "name": self.name,
            "displayName": self.display_name,
            "industry": self.industry,
        }


@dataclass(frozen=True)
class ReportingPeriodVM:
    label: str
    fiscal_quarter: int
    fiscal_year: int
    start_date: date
    end_date: date
    is_forecast: bool

    def to_dict(self) -> dict[str, Any]:
        return {
            "label": self.label,
            "fiscalQuarter": self.fiscal_quarter,
            "fiscalYear": self.fiscal_year,
            "startDate": self.start_date.isoformat(),
            "endDate": self.end_date.isoformat(),
            "isForecast": self.is_forecast,
        }


@dataclass(frozen=True)
class CertificationVM:
    status: str  # 'certified' | 'stamped' | 'not_certified'
    cert_date: date | None = None
    label: str = ""

    def to_dict(self) -> dict[str, Any]:
        return {
            "status": self.status,
            "certDate": self.cert_date.isoformat() if self.cert_date else None,
            "label": self.label,
        }


@dataclass(frozen=True)
class CashPositionVM:
    liquidity_amount: float  # Billion VND
    safety_threshold: float  # Billion VND
    is_safe: bool

    def to_dict(self) -> dict[str, Any]:
        return {
            "liquidityAmount": self.liquidity_amount,
            "safetyThreshold": self.safety_threshold,
            "isSafe": self.is_safe,
        }


@dataclass(frozen=True)
class CashShortfallVM:
    shortfall_amount: float  # Billion VND
    breach_date: date
    scenario: str
    cf_locked: bool

    def to_dict(self) -> dict[str, Any]:
        return {
            "shortfallAmount": self.shortfall_amount,
            "breachDate": self.breach_date.isoformat(),
            "scenario": self.scenario,
            "cfLocked": self.cf_locked,
        }


@dataclass(frozen=True)
class FinancialKPIStripVM:
    id: str
    label: str
    value: str
    detail: str
    trend: list[float]
    status: str  # 'ok' | 'warn' | 'danger' | 'neutral'
    tooltip: str
    domain_field: str

    def to_dict(self) -> dict[str, Any]:
        return {
            "id": self.id,
            "label": self.label,
            "value": self.value,
            "detail": self.detail,
            "trend": self.trend,
            "status": self.status,
            "tooltip": self.tooltip,
            "domainField": self.domain_field,
        }


@dataclass(frozen=True)
class QuarterlyMetricVM:
    period: str
    revenue: float
    profit: float
    operating_cf: float

    def to_dict(self) -> dict[str, Any]:
        return {
            "period": self.period,
            "revenue": self.revenue,
            "profit": self.profit,
            "operatingCf": self.operating_cf,
        }


@dataclass(frozen=True)
class CashTrendVM:
    periods: list[str]
    balances: list[float]

    def to_dict(self) -> dict[str, Any]:
        return {"periods": self.periods, "balances": self.balances}


@dataclass(frozen=True)
class DecisionAlertVM:
    alert_id: str
    alert_type: str  # LOAN_SHORTFALL / COVENANT_WARNING / DATA_STALE
    severity: str  # CRITICAL | WARNING | INFO
    title: str
    detail: str
    target_screen_id: str

    def to_dict(self) -> dict[str, Any]:
        return {
            "alertId": self.alert_id,
            "alertType": self.alert_type,
            "severity": self.severity,
            "title": self.title,
            "detail": self.detail,
            "targetScreenId": self.target_screen_id,
        }


@dataclass(frozen=True)
class NavigationShortcutVM:
    shortcut_id: str
    label: str
    target_screen_id: str
    icon: str

    def to_dict(self) -> dict[str, Any]:
        return {
            "shortcutId": self.shortcut_id,
            "label": self.label,
            "targetScreenId": self.target_screen_id,
            "icon": self.icon,
        }


@dataclass(frozen=True)
class HomeDecisionCenterVM:
    company: CompanyVM
    current_period: ReportingPeriodVM
    certification: CertificationVM
    cash_position: CashPositionVM
    cash_shortfall: CashShortfallVM | None
    kpis: list[FinancialKPIStripVM]
    quarterly_metrics: list[QuarterlyMetricVM]
    cash_trend: CashTrendVM
    alerts: list[DecisionAlertVM]
    shortcuts: list[NavigationShortcutVM]

    def to_dict(self) -> dict[str, Any]:
        return {
            "company": self.company.to_dict(),
            "currentPeriod": self.current_period.to_dict(),
            "certification": self.certification.to_dict(),
            "cashPosition": self.cash_position.to_dict(),
            "cashShortfall": self.cash_shortfall.to_dict() if self.cash_shortfall else None,
            "kpis": [k.to_dict() for k in self.kpis],
            "quarterlyMetrics": [q.to_dict() for q in self.quarterly_metrics],
            "cashTrend": self.cash_trend.to_dict(),
            "alerts": [a.to_dict() for a in self.alerts],
            "shortcuts": [s.to_dict() for s in self.shortcuts],
        }
