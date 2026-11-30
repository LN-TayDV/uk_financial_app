"""ffr.app.cashflow — Application service orchestrating domain services for ACC-001."""

from __future__ import annotations

from decimal import Decimal
from typing import Any, Optional

from ffr.dom.cashflow.cash_flow_statement import CashFlowStatement, CashMovement
from ffr.dom.cashflow.cash_flow_statement_repository import CashFlowStatementRepository
from ffr.dom.cashflow.cash_flow_amount import CashFlowAmount
from ffr.dom.cashflow.cash_flow_setting import CashFlowSettingRepository
from ffr.dom.cashflow.cash_flow_setting import CashFlowSetting


class CashFlowApplicationService:
    """Orchestrates CashFlowStatementRepository + CashFlowSettingRepository for ACC-001 (UC-ACC-001)."""

    SAFETY_THRESHOLD_DEFAULT = Decimal("120000000000")  # 120 tỷ VND

    def __init__(
        self,
        statement_repo: CashFlowStatementRepository,
        setting_repo: CashFlowSettingRepository,
    ) -> None:
        self._stmt_repo = statement_repo
        self._setting_repo = setting_repo

    def get_statement(self, account_id: str, period_id: str) -> Optional[dict[str, Any]]:
        """GET /api/cashflow/statement → CashFlowResponse."""
        statement = self._stmt_repo.findByPeriodAndAccount(period_id, account_id)
        if statement is None:
            return None

        # Get safety threshold from settings
        setting = self._setting_repo.findById("safety_threshold")
        safety_threshold = setting.value if setting else self.SAFETY_THRESHOLD_DEFAULT

        # Compute breach date
        breach_date = statement.findBreachDate(safety_threshold)

        # Build movements with cumulative and netAmount
        sorted_movements = sorted(statement.movements, key=lambda m: m.date)
        cumulative = Decimal("0")
        movements_with_cumulative = []

        for m in sorted_movements:
            if m.type == "INFLOW":
                cumulative += m.amount.v()
            else:
                cumulative -= m.amount.v()

            is_breach = breach_date is not None and m.date == breach_date

            net_amount = m.amount if m.type == "INFLOW" else CashFlowAmount(Decimal("0") - m.amount.v())

            movements_with_cumulative.append({
                "id": m.id,
                "date": m.date,
                "type": m.type,
                "category": m.category,
                "amount": {
                    "value": float(m.amount.v()),
                    "currency": "VND",
                    "unit": "ty",
                },
                "netAmount": {
                    "value": float(net_amount.v()),
                    "currency": "VND",
                    "unit": "ty",
                },
                "status": m.status,
                "cumulative": {
                    "value": float(cumulative),
                    "currency": "VND",
                    "unit": "ty",
                },
                "isBreachDate": is_breach,
                "reference": m.reference,
                "description": m.description,
            })

        # Category breakdown
        categories = ["OPERATING", "INVESTING", "FINANCING"]
        category_breakdown = []
        for cat in categories:
            cat_movements = [m for m in statement.movements if m.category == cat]
            inflow = sum(float(m.amount.v()) for m in cat_movements if m.type == "INFLOW")
            outflow = sum(float(m.amount.v()) for m in cat_movements if m.type == "OUTFLOW")
            category_breakdown.append({
                "category": cat,
                "totalInflow": {"value": inflow, "currency": "VND", "unit": "ty"},
                "totalOutflow": {"value": outflow, "currency": "VND", "unit": "ty"},
                "netFlow": {"value": inflow - outflow, "currency": "VND", "unit": "ty"},
            })

        # Trend points (daily)
        daily_flows: dict[str, dict[str, Decimal]] = {}
        for m in sorted_movements:
            day = m.date
            if day not in daily_flows:
                daily_flows[day] = {"inflow": Decimal("0"), "outflow": Decimal("0")}
            if m.type == "INFLOW":
                daily_flows[day]["inflow"] += m.amount.v()
            else:
                daily_flows[day]["outflow"] += m.amount.v()

        trend_points = []
        running = Decimal("0")
        breached = False
        for day in sorted(daily_flows.keys()):
            agg = daily_flows[day]
            running += agg["inflow"] - agg["outflow"]
            is_breach = not breached and running < safety_threshold
            if is_breach:
                breached = True
            trend_points.append({
                "date": day,
                "inflow": {"value": float(agg["inflow"]), "currency": "VND", "unit": "ty"},
                "outflow": {"value": float(agg["outflow"]), "currency": "VND", "unit": "ty"},
                "cumulative": {"value": float(running), "currency": "VND", "unit": "ty"},
                "threshold": {"value": float(safety_threshold), "currency": "VND", "unit": "ty"},
                "isBreachDate": is_breach,
                "breachDepth": {"value": float(safety_threshold - running), "currency": "VND", "unit": "ty"} if is_breach else None,
            })

        return {
            "accountId": account_id,
            "period": {
                "year": int(period_id.split("-")[0]),
                "quarter": int(period_id.split("-")[1].replace("Q", "")),
                "dateFrom": f"{period_id.split('-')[0]}-{((int(period_id.split('-')[1].replace('Q', ''))-1)*3+1):02d}-01",
                "dateTo": f"{period_id.split('-')[0]}-{((int(period_id.split('-')[1].replace('Q', '')))*3):02d}-30",
            },
            "totalInflow": {"value": float(statement.totalInflow().v()), "currency": "VND", "unit": "ty"},
            "totalOutflow": {"value": float(statement.totalOutflow().v()), "currency": "VND", "unit": "ty"},
            "netFlow": {"value": float(statement.netFlow().v()), "currency": "VND", "unit": "ty"},
            "safetyThreshold": {"value": float(safety_threshold), "currency": "VND", "unit": "ty"},
            "breachDate": breach_date,
            "statements": movements_with_cumulative,
            "categoryBreakdown": category_breakdown,
            "pagination": {
                "current": 1,
                "pageSize": 20,
                "total": len(movements_with_cumulative),
                "totalPages": 1,
            },
        }

    def get_movement(self, movement_id: str) -> Optional[dict[str, Any]]:
        """GET /api/cashflow/movement/{id} → CashMovement."""
        # Search across all statements
        for statement in self._stmt_repo.findAll():
            for m in statement.movements:
                if m.id == movement_id:
                    return {
                        "id": m.id,
                        "date": m.date,
                        "type": m.type,
                        "category": m.category,
                        "amount": {"value": float(m.amount.v()), "currency": "VND", "unit": "ty"},
                        "status": m.status,
                        "description": m.description,
                        "reference": m.reference,
                    }
        return None

    def export_statement(self, account_id: str, period_id: str, format: str, filters: Optional[dict] = None) -> dict[str, Any]:
        """POST /api/cashflow/export → file download info."""
        statement = self._stmt_repo.findByPeriodAndAccount(period_id, account_id)
        if statement is None:
            return {"error": "Statement not found"}

        # Mock export - in real implementation would generate file
        return {
            "exportId": f"EXP-{account_id}-{period_id}-{format}",
            "format": format,
            "fileName": f"cashflow_{account_id}_{period_id}.{format.lower()}",
            "downloadUrl": f"/api/cashflow/export/download/EXP-{account_id}-{period_id}-{format}",
            "recordCount": len(statement.movements),
            "generatedAt": "2026-09-30T10:00:00Z",
            "expiresAt": "2026-09-30T11:00:00Z",
        }

    def update_movement_category(self, movement_id: str, category: str) -> Optional[dict[str, Any]]:
        """PUT /api/cashflow/movement/{id}/category → CashMovement."""
        for statement in self._stmt_repo.findAll():
            for i, m in enumerate(statement.movements):
                if m.id == movement_id:
                    # CashMovement is frozen, need to create new
                    updated = CashMovement(
                        id=m.id,
                        date=m.date,
                        type=m.type,
                        category=category,
                        amount=m.amount,
                        status=m.status,
                        description=m.description,
                        reference=m.reference,
                    )
                    statement.movements[i] = updated
                    self._stmt_repo.save(statement)
                    return {
                        "id": updated.id,
                        "date": updated.date,
                        "type": updated.type,
                        "category": updated.category,
                        "amount": {"value": float(updated.amount.v()), "currency": "VND", "unit": "ty"},
                        "status": updated.status,
                        "description": updated.description,
                        "reference": updated.reference,
                    }
        return None


# Need to add findAll to repository
from ffr.dom.cashflow.cash_flow_statement_repository import CashFlowStatementRepository

# Monkey-patch for dev
def _findAll(self) -> list[CashFlowStatement]:
    return list(self._statements.values())

CashFlowStatementRepository.findAll = _findAll