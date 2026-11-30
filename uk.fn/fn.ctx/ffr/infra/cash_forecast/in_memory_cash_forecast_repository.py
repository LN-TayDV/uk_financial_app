"""ffr.infra.cash_forecast — In-memory repository impl for CAS-002."""

from __future__ import annotations

from dataclasses import dataclass
from datetime import date, datetime, timedelta
from typing import Optional
import uuid

from ffr.dom.cash_forecast.cash_forecast import (
    CompareQuery,
    CompareResult,
    ForecastRunQuery,
    ForecastRunResult,
    ForecastWeekRow,
    HomeAlertQuery,
    HomeAlertPayload,
    LockCommand,
    Money,
    SaveVersionCommand,
    ScenarioVersionDTO,
    UnlockCommand,
)
from ffr.dom.cash_forecast.repository import CashForecastRepository


@dataclass
class _VersionRow:
    version_id: str
    scenario_id: str
    scenario_name: str
    lock_status: str
    run_at: str
    runs: int
    has_breach: bool
    first_breach_date: str | None
    max_shortfall: float
    safety_threshold: float
    week_rows: list[dict]


class InMemoryCashForecastRepository(CashForecastRepository):
    """Triển khai in-memory (dev/prototype) của CashForecastRepository."""

    def __init__(self) -> None:
        self._versions: dict[str, _VersionRow] = {}
        self._locked_version_id: str | None = None
        self._seed_defaults()

    def _seed_defaults(self) -> None:
        # Create a default forecast version
        now = datetime(2026, 7, 1, 9, 0, 0)
        week_rows = self._generate_week_rows(
            opening_balance=154.23,
            scenario_name="Cơ sở",
            safety_threshold=50.0,
        )
        has_breach = any(w["is_breach_week"] for w in week_rows)
        first_breach = next((w["week_start"] for w in week_rows if w["is_breach_week"]), None)
        max_shortfall = max((w["shortfall"] or 0) for w in week_rows)

        row = _VersionRow(
            version_id="VER-001",
            scenario_id="SCN-001",
            scenario_name="Cơ sở",
            lock_status="LOCKED",
            run_at=now.isoformat(),
            runs=1,
            has_breach=has_breach,
            first_breach_date=first_breach,
            max_shortfall=max_shortfall,
            safety_threshold=50.0,
            week_rows=week_rows,
        )
        self._versions[row.version_id] = row
        self._locked_version_id = row.version_id

    def _generate_week_rows(
        self, opening_balance: float, scenario_name: str, safety_threshold: float
    ) -> list[dict]:
        """Generate 13-week forecast rows based on scenario."""
        import random

        rows = []
        balance = opening_balance
        base_date = date(2026, 7, 1)

        # Scenario parameters
        if scenario_name == "Thận trọng":
            revenue_mult = 0.8
            expense_mult = 1.2
        elif scenario_name == "Lạc quan":
            revenue_mult = 1.1
            expense_mult = 0.9
        else:  # Cơ sở
            revenue_mult = 1.0
            expense_mult = 1.0

        for w in range(1, 14):
            week_start = base_date + timedelta(weeks=w - 1)
            week_str = f"2026-W{w:02d}"

            # Simulate inflows/outflows
            base_inflow = 45.5 * revenue_mult
            base_outflow = 12.3 * expense_mult

            # Add some variance
            inflow = round(base_inflow * random.uniform(0.9, 1.1), 1)
            outflow = round(base_outflow * random.uniform(0.9, 1.1), 1)

            closing = round(balance + inflow - outflow, 1)
            is_breach = closing < safety_threshold
            shortfall = round(safety_threshold - closing, 1) if is_breach else None

            rows.append({
                "week": week_str,
                "week_start": week_start.isoformat(),
                "opening_balance": round(balance, 1),
                "inflow": inflow,
                "outflow": outflow,
                "closing_balance": closing,
                "is_breach_week": is_breach,
                "shortfall": shortfall,
            })
            balance = closing

        return rows

    def _to_forecast_week_row(self, data: dict) -> ForecastWeekRow:
        return ForecastWeekRow(
            week=data["week"],
            week_start=data["week_start"],
            opening_balance=Money(data["opening_balance"]),
            inflow=Money(data["inflow"]),
            outflow=Money(data["outflow"]),
            closing_balance=Money(data["closing_balance"]),
            is_breach_week=data["is_breach_week"],
            shortfall=Money(data["shortfall"]) if data["shortfall"] else None,
        )

    def _to_version_dto(self, row: _VersionRow) -> ScenarioVersionDTO:
        return ScenarioVersionDTO(
            version_id=row.version_id,
            scenario_id=row.scenario_id,
            scenario_name=row.scenario_name,
            lock_status=row.lock_status,
            run_at=row.run_at,
            runs=row.runs,
            has_breach=row.has_breach,
            first_breach_date=row.first_breach_date,
            max_shortfall=Money(row.max_shortfall),
            safety_threshold=Money(row.safety_threshold),
        )

    def run_forecast(self, query: ForecastRunQuery) -> ForecastRunResult:
        # Get scenario name (mock: from scenario_id)
        scenario_names = {
            "SCN-001": "Cơ sở",
            "SCN-002": "Thận trọng",
            "SCN-003": "Lạc quan",
        }
        scenario_name = scenario_names.get(query.scenario_id, "Cơ sở")

        # Get safety threshold from scenario (mock)
        safety_thresholds = {
            "SCN-001": 50.0,
            "SCN-002": 150.0,
            "SCN-003": 80.0,
        }
        safety_threshold = safety_thresholds.get(query.scenario_id, 50.0)

        # Opening balance from CAS-001 (mock)
        opening_balance = query.opening_balance.value if query.opening_balance else 154.23

        week_rows_data = self._generate_week_rows(opening_balance, scenario_name, safety_threshold)
        week_rows = [self._to_forecast_week_row(w) for w in week_rows_data]

        has_breach = any(w.is_breach_week for w in week_rows)
        first_breach = next((w.week_start for w in week_rows if w.is_breach_week), None)
        max_shortfall = max((w.shortfall.value if w.shortfall else 0) for w in week_rows)

        return ForecastRunResult(
            scenario_id=query.scenario_id,
            version_id=f"RUN-{uuid.uuid4().hex[:8].upper()}",
            opening_balance=Money(opening_balance),
            has_breach=has_breach,
            first_breach_date=first_breach,
            max_shortfall=Money(max_shortfall),
            week_rows=week_rows,
        )

    def save_version(self, cmd: SaveVersionCommand) -> ScenarioVersionDTO:
        version_id = f"VER-{uuid.uuid4().hex[:8].upper()}"
        week_rows_data = []
        for w in cmd.forecast_result.week_rows:
            week_rows_data.append({
                "week": w.week,
                "week_start": w.week_start,
                "opening_balance": w.opening_balance.value,
                "inflow": w.inflow.value,
                "outflow": w.outflow.value,
                "closing_balance": w.closing_balance.value,
                "is_breach_week": w.is_breach_week,
                "shortfall": w.shortfall.value if w.shortfall else None,
            })

        row = _VersionRow(
            version_id=version_id,
            scenario_id=cmd.scenario_id,
            scenario_name=cmd.forecast_result.scenario_id,  # mock
            lock_status="DRAFT",
            run_at=datetime.now().isoformat(),
            runs=1,
            has_breach=cmd.forecast_result.has_breach,
            first_breach_date=cmd.forecast_result.first_breach_date,
            max_shortfall=cmd.forecast_result.max_shortfall.value,
            safety_threshold=50.0,  # mock
            week_rows=week_rows_data,
        )
        self._versions[version_id] = row
        return self._to_version_dto(row)

    def list_versions(self, scenario_id: str) -> list[ScenarioVersionDTO]:
        return [
            self._to_version_dto(v)
            for v in self._versions.values()
            if v.scenario_id == scenario_id
        ]

    def get_version(self, version_id: str) -> ScenarioVersionDTO | None:
        row = self._versions.get(version_id)
        return self._to_version_dto(row) if row else None

    def lock_version(self, cmd: LockCommand) -> ScenarioVersionDTO:
        row = self._versions.get(cmd.version_id)
        if not row:
            raise ValueError(f"Version {cmd.version_id} not found")

        # Unlock previous
        if self._locked_version_id and self._locked_version_id in self._versions:
            prev = self._versions[self._locked_version_id]
            prev.lock_status = "DRAFT"

        row.lock_status = "LOCKED"
        self._locked_version_id = cmd.version_id
        return self._to_version_dto(row)

    def unlock_version(self, cmd: UnlockCommand) -> ScenarioVersionDTO:
        row = self._versions.get(cmd.version_id)
        if not row:
            raise ValueError(f"Version {cmd.version_id} not found")

        row.lock_status = "DRAFT"
        if self._locked_version_id == cmd.version_id:
            self._locked_version_id = None
        return self._to_version_dto(row)

    def delete_version(self, version_id: str) -> None:
        if self._locked_version_id == version_id:
            self._locked_version_id = None
        self._versions.pop(version_id, None)

    def get_home_alert(self, query: HomeAlertQuery) -> HomeAlertPayload | None:
        if not self._locked_version_id:
            return None

        row = self._versions.get(self._locked_version_id)
        if not row or not row.has_breach:
            return None

        return HomeAlertPayload(
            period_id=query.period_id,
            scenario_version_id=row.version_id,
            scenario_name=row.scenario_name,
            version=row.runs,
            lock_status=row.lock_status,
            first_breach_date=row.first_breach_date,
            max_shortfall=Money(row.max_shortfall),
            safety_threshold=Money(row.safety_threshold),
            feed_from_ap_ar=False,
            href=f"/screens/CAS-002?scenarioVersionId={row.version_id}",
        )

    def compare_versions(self, query: CompareQuery) -> CompareResult:
        row_a = self._versions.get(query.a)
        row_b = self._versions.get(query.b)
        if not row_a or not row_b:
            raise ValueError("Version not found")

        version_a = self._to_version_dto(row_a)
        version_b = self._to_version_dto(row_b)

        week_rows_a = [self._to_forecast_week_row(w) for w in row_a.week_rows]
        week_rows_b = [self._to_forecast_week_row(w) for w in row_b.week_rows]

        divergence = []
        for w_a, w_b in zip(row_a.week_rows, row_b.week_rows):
            divergence.append({
                "week": w_a["week"],
                "deltaInflow": Money(round(w_b["inflow"] - w_a["inflow"], 1)),
                "deltaOutflow": Money(round(w_b["outflow"] - w_a["outflow"], 1)),
                "deltaClosing": Money(round(w_b["closing_balance"] - w_a["closing_balance"], 1)),
            })

        return CompareResult(
            version_a=version_a,
            version_b=version_b,
            week_rows_a=week_rows_a,
            week_rows_b=week_rows_b,
            divergence=divergence,
        )