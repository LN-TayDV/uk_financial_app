"""ffr.dom.cash_forecast — Domain entities for CAS-002 Cash Flow Forecast."""

from __future__ import annotations

from dataclasses import dataclass
from typing import Any


@dataclass(frozen=True)
class Money:
    """Money value with currency and unit."""

    value: float
    currency: str = "VND"
    unit: str = "ty"  # tỷ

    def to_dict(self) -> dict[str, Any]:
        return {
            "value": self.value,
            "currency": self.currency,
            "unit": self.unit,
        }


@dataclass(frozen=True)
class ForecastWeekRow:
    """Weekly forecast line."""

    week: str  # YYYY-Www
    week_start: str  # ISO date
    opening_balance: Money
    inflow: Money
    outflow: Money
    closing_balance: Money
    is_breach_week: bool
    shortfall: Money | None

    def to_dict(self) -> dict[str, Any]:
        return {
            "week": self.week,
            "weekStart": self.week_start,
            "openingBalance": self.opening_balance.to_dict(),
            "inflow": self.inflow.to_dict(),
            "outflow": self.outflow.to_dict(),
            "closingBalance": self.closing_balance.to_dict(),
            "isBreachWeek": self.is_breach_week,
            "shortfall": self.shortfall.to_dict() if self.shortfall else None,
        }


@dataclass(frozen=True)
class ForecastRunResult:
    """Result of a forecast run."""

    scenario_id: str
    version_id: str
    opening_balance: Money
    has_breach: bool
    first_breach_date: str | None
    max_shortfall: Money
    week_rows: list[ForecastWeekRow]

    def to_dict(self) -> dict[str, Any]:
        return {
            "scenarioId": self.scenario_id,
            "versionId": self.version_id,
            "openingBalance": self.opening_balance.to_dict(),
            "hasBreach": self.has_breach,
            "firstBreachDate": self.first_breach_date,
            "maxShortfall": self.max_shortfall.to_dict(),
            "weekRows": [w.to_dict() for w in self.week_rows],
        }


@dataclass(frozen=True)
class ScenarioVersionDTO:
    """Saved version metadata."""

    version_id: str
    scenario_id: str
    scenario_name: str
    lock_status: str  # 'DRAFT' | 'LOCKED'
    run_at: str  # ISO datetime
    runs: int
    has_breach: bool
    first_breach_date: str | None
    max_shortfall: Money
    safety_threshold: Money

    def to_dict(self) -> dict[str, Any]:
        return {
            "versionId": self.version_id,
            "scenarioId": self.scenario_id,
            "scenarioName": self.scenario_name,
            "lockStatus": self.lock_status,
            "runAt": self.run_at,
            "runs": self.runs,
            "hasBreach": self.has_breach,
            "firstBreachDate": self.first_breach_date,
            "maxShortfall": self.max_shortfall.to_dict(),
            "safetyThreshold": self.safety_threshold.to_dict(),
        }


@dataclass(frozen=True)
class HomeAlertPayload:
    """Contract E2 for HOME alert."""

    period_id: str
    scenario_version_id: str
    scenario_name: str
    version: int
    lock_status: str
    first_breach_date: str | None
    max_shortfall: Money
    safety_threshold: Money
    feed_from_ap_ar: bool
    href: str

    def to_dict(self) -> dict[str, Any]:
        return {
            "periodId": self.period_id,
            "scenarioVersionId": self.scenario_version_id,
            "scenarioName": self.scenario_name,
            "version": self.version,
            "lockStatus": self.lock_status,
            "firstBreachDate": self.first_breach_date,
            "maxShortfall": self.max_shortfall.to_dict(),
            "safetyThreshold": self.safety_threshold.to_dict(),
            "feedFromApAr": self.feed_from_ap_ar,
            "href": self.href,
        }


@dataclass(frozen=True)
class CompareResult:
    """Diff between two versions."""

    version_a: ScenarioVersionDTO
    version_b: ScenarioVersionDTO
    week_rows_a: list[ForecastWeekRow]
    week_rows_b: list[ForecastWeekRow]
    divergence: list[dict[str, Any]]

    def to_dict(self) -> dict[str, Any]:
        return {
            "versionA": self.version_a.to_dict(),
            "versionB": self.version_b.to_dict(),
            "weekRowsA": [w.to_dict() for w in self.week_rows_a],
            "weekRowsB": [w.to_dict() for w in self.week_rows_b],
            "divergence": self.divergence,
        }


@dataclass(frozen=True)
class ForecastRunCommand:
    scenario_id: str
    horizon_days: int = 91
    opening_balance: Money | None = None
    feed_from_ap_ar: bool = False
    period_id: str | None = None


@dataclass(frozen=True)
class SaveVersionCommand:
    scenario_id: str
    forecast_result: ForecastRunResult


@dataclass(frozen=True)
class LockCommand:
    version_id: str


@dataclass(frozen=True)
class UnlockCommand:
    version_id: str


@dataclass(frozen=True)
class ForecastRunQuery:
    scenario_id: str
    horizon_days: int = 91
    period_id: str | None = None


@dataclass(frozen=True)
class HomeAlertQuery:
    period_id: str


@dataclass(frozen=True)
class CompareQuery:
    a: str  # versionId A
    b: str  # versionId B