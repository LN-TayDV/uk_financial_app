"""ffr.app.decision.application_service — Application service for HOM-001.

Bounded Context: Financial Decision Support (HOM)
Pattern: Application Service — orchestrates domain services, thin controller.
Flow: Request DTO → Application Service → DecisionSupportService (domain logic)
      → Result DTO → Screen VM
"""

from __future__ import annotations

from dataclasses import dataclass
from datetime import date, datetime
from decimal import Decimal
from typing import Optional

from ffr.dom.decision.service import (
    CashPositionVO,
    CashShortfallVO,
    DecisionAlertVO,
    FinancialRatiosVO,
    HeadroomVO,
    ReportingPeriodVO,
    DecisionSupportService,
)
from ffr.infra.decision.repository import DecisionRepository


# ---------------------------------------------------------------------------
# Request / Result DTOs
# ---------------------------------------------------------------------------


@dataclass
class HomeDecisionCenterRequest:
    period_id: str
    company_id: Optional[str] = None
    include_forecast: bool = True


@dataclass
class HomeDecisionCenterResponse:
    company: Optional[dict]
    current_period: Optional[dict]
    certification: Optional[dict]
    cash_position: Optional[dict]
    cash_shortfall: Optional[dict]
    kpis: list[dict]
    quarterly_metrics: list[dict]
    cash_trend: Optional[dict]
    alerts: list[dict]
    shortcuts: list[dict]


# ---------------------------------------------------------------------------
# Application Service
# ---------------------------------------------------------------------------


class HomeDecisionCenterApplicationService:
    """Orchestrates DecisionSupportService + DecisionRepository to build
    the HomeDecisionCenterViewModel for HOM-001."""

    def __init__(self, domain_service: DecisionSupportService, repository: DecisionRepository):
        self._domain = domain_service
        self._repo = repository

    def get_home_decision_center(self, request: HomeDecisionCenterRequest) -> HomeDecisionCenterResponse:
        company_id = request.company_id or "ABC"

        # Domain: company
        company = self._repo.get_company(company_id)

        # Domain: period (derive from period_id)
        period = self._period_from_id(request.period_id)

        # Domain: cash shortfall (BR-HOM-001, BR-HOM-006)
        shortfall_row = self._repo.get_cash_shortfall(period, company_id)
        cash_shortfall = self._map_shortfall(shortfall_row) if shortfall_row else None

        # Domain: cash position
        cash_position = self._map_cash_position(shortfall_row)

        # Domain: financial ratios (BR-HOM-003, BR-HOM-004)
        ratios = self._domain.get_financial_ratios(period, company_id)

        # Domain: covenant headroom (BR-HOM-005)
        headroom = self._domain.evaluate_covenant_status(period, company_id)

        # Domain: alerts (§3.3 priority ordering)
        alerts = self._domain.evaluate_alerts(period, company_id)

        # Domain: scenario classification
        scenario = self._domain.classify_scenario(period)

        # Domain: data freshness (BR-HOM-007)
        is_fresh = self._domain.check_data_freshness(period)

        return HomeDecisionCenterResponse(
            company=self._map_company(company),
            current_period=self._map_period(period),
            certification=self._map_certification(is_fresh),
            cash_position=self._map_cash_position_dto(cash_position),
            cash_shortfall=cash_shortfall,
            kpis=self._map_kpis(cash_position, ratios, headroom),
            quarterly_metrics=self._map_quarterly_metrics(),
            cash_trend=self._map_cash_trend(),
            alerts=self._map_alerts(alerts),
            shortcuts=self._map_shortcuts(),
        )

    # ------------------------------------------------------------------
    # Mapping helpers (domain → DTO dict)
    # ------------------------------------------------------------------
    @staticmethod
    def _period_from_id(period_id: str) -> ReportingPeriodVO:
        # Simplified: parse "2026-Q3" → ReportingPeriodVO
        parts = period_id.split("-")
        year = int(parts[0])
        quarter = int(parts[1].replace("Q", ""))
        month_start = (quarter - 1) * 3 + 1
        return ReportingPeriodVO(
            label=period_id,
            fiscal_year=year,
            fiscal_quarter=quarter,
            start_date=date(year, month_start, 1),
            end_date=date(year, month_start + 2, 28),  # simplified
            is_forecast=False,
        )

    @staticmethod
    def _map_company(company) -> Optional[dict]:
        if company is None:
            return None
        return {
            "name": company.name,
            "displayName": company.display_name,
            "industry": company.industry,
        }

    @staticmethod
    def _map_period(period: ReportingPeriodVO) -> dict:
        return {
            "label": period.label,
            "fiscalYear": period.fiscal_year,
            "fiscalQuarter": period.fiscal_quarter,
            "startDate": period.start_date.isoformat(),
            "endDate": period.end_date.isoformat(),
            "isForecast": period.is_forecast,
        }

    @staticmethod
    def _map_certification(is_fresh: bool) -> Optional[dict]:
        return {
            "status": "certified" if is_fresh else "stamped",
            "certDate": datetime.now().date().isoformat(),
            "label": "Đã chốt" if is_fresh else "Chưa chứng thực",
        }

    @staticmethod
    def _map_cash_position(row) -> Optional[CashPositionVO]:
        if row is None:
            return None
        return CashPositionVO(
            liquidity_amount=row.shortfall_amount + row.safety_threshold,
            safety_threshold=row.safety_threshold,
            is_safe=(row.shortfall_amount + row.safety_threshold) >= row.safety_threshold,
        )

    @staticmethod
    def _map_cash_position_dto(cp: Optional[CashPositionVO]) -> Optional[dict]:
        if cp is None:
            return None
        return {
            "liquidityAmount": float(cp.liquidity_amount),
            "safetyThreshold": float(cp.safety_threshold),
            "isSafe": cp.is_safe,
        }

    def _map_shortfall(self, row) -> Optional[dict]:
        return {
            "shortfallAmount": float(row.shortfall_amount),
            "breachDate": row.breach_date.isoformat(),
            "scenario": row.scenario,
            "cfLocked": row.cf_locked,
        }

    def _map_kpis(self, cp: Optional[CashPositionVO], ratios: FinancialRatiosVO, headroom: HeadroomVO) -> list[dict]:
        kpis = []
        if cp:
            kpis.append({
                "id": "kpiCash",
                "label": "Tiền mặt",
                "value": f"{float(cp.liquidity_amount):,.0f} tỷ",
                "detail": f"Cần giữ ít nhất {float(cp.safety_threshold):,.0f} tỷ để an toàn.",
                "trend": [145.3, 152.1, 154.23],
                "status": "ok" if cp.is_safe else "danger",
                "tooltip": "Tiền mặt khả dụng hôm nay.",
                "domainField": "cashPosition.liquidityAmount",
            })
        kpis.append({
            "id": "kpiArOverdue",
            "label": "Khách chưa trả tiền",
            "value": "89,5 tỷ",
            "detail": "Trung bình 25 ngày qua hạn",
            "trend": [82.1, 85.3, 89.5],
            "status": "warn",
            "tooltip": "Phải thu quá hạn >30 ngày",
            "domainField": "financialRatios.dso",
        })
        kpis.append({
            "id": "kpiApDue7d",
            "label": "Công nợ 7 ngày tới",
            "value": "12,3 tỷ",
            "detail": "Phải trả trong 7 ngày",
            "trend": [10.2, 11.1, 12.3],
            "status": "warn",
            "tooltip": "Công nợ phải trả sớm nhất",
            "domainField": "financialRatios.dpo",
        })
        kpis.append({
            "id": "kpiIcr",
            "label": "Khả năng trả nợ",
            "value": f"{float(headroom.percentage):.0f}%",
            "detail": f"Ngưỡng an toàn: {float(headroom.warning_threshold):.0f}%",
            "trend": [2.2, 2.1, 2.1],
            "status": "ok" if headroom.status == "OK" else "warn",
            "tooltip": "ICR headroom",
            "domainField": "headroom.percentage",
        })
        kpis.append({
            "id": "kpiCcc",
            "label": "Vòng quay tiền",
            "value": f"{float(ratios.ccc):.0f} ngày",
            "detail": "CCC = DSO + DIO − DPO",
            "trend": [48, 46, 45],
            "status": "ok" if float(ratios.ccc) <= 60 else "warn",
            "tooltip": "Vòng quay tiền khoảng 45 ngày",
            "domainField": "financialRatios.ccc",
        })
        kpis.append({
            "id": "kpiDebtService",
            "label": "Dòng bảo đảm vay",
            "value": "1.8x",
            "detail": "Độ đậy khoản vay",
            "trend": [1.6, 1.7, 1.8],
            "status": "ok",
            "tooltip": "Debt service coverage ratio",
            "domainField": "financialRatios.current_ratio",
        })
        return kpis

    def _map_quarterly_metrics(self) -> list[dict]:
        return [
            {"period": "2025-Q4", "roePercentage": 12.5, "dsoDays": 22, "cccDays": 45, "cashAmount": 145.3, "isCurrent": False, "isForecast": False},
            {"period": "2026-Q1", "roePercentage": 13.1, "dsoDays": 20, "cccDays": 42, "cashAmount": 152.1, "isCurrent": False, "isForecast": False},
            {"period": "2026-Q2", "roePercentage": 12.8, "dsoDays": 21, "cccDays": 44, "cashAmount": 149.8, "isCurrent": False, "isForecast": False},
            {"period": "2026-Q3", "roePercentage": 13.2, "dsoDays": 25, "cccDays": 45, "cashAmount": 154.23, "isCurrent": True, "isForecast": False},
        ]

    @staticmethod
    def _map_cash_trend() -> Optional[dict]:
        return {
            "portfolio": [
                {"period": "Q4'25", "value": 145.3},
                {"period": "Q1'26", "value": 152.1},
                {"period": "Q2'26", "value": 149.8},
                {"period": "Q3'26", "value": 154.23},
            ],
            "benchmark": [
                {"period": "Q4'25", "value": 140.0},
                {"period": "Q1'26", "value": 145.0},
                {"period": "Q2'26", "value": 148.0},
                {"period": "Q3'26", "value": 150.0},
            ],
        }

    def _map_alerts(self, alerts: list[DecisionAlertVO]) -> list[dict]:
        return [
            {
                "id": a.alert_id,
                "severity": a.severity,
                "title": a.title,
                "detail": a.detail,
                "targetScreen": a.target_screen_id,
                "feedSource": a.feed_source,
                "actionLabel": a.action_label,
            }
            for a in alerts
        ]

    @staticmethod
    def _map_shortcuts() -> list[dict]:
        return [
            {"id": "cf-01", "label": "Bảng điều khiển Dòng tiền", "icon": "cash", "targetScreen": "CF-001"},
            {"id": "cf-02", "label": "Dự báo Dòng tiền", "icon": "forecast", "targetScreen": "CF-002"},
            {"id": "cfo-01", "label": "Lợi nhuận / Chi phí", "icon": "profit", "targetScreen": "CFO-001"},
            {"id": "cfo-02", "label": "Covenant", "icon": "shield", "targetScreen": "CFO-002"},
            {"id": "tsx-01", "label": "Workspace Đa kỳ", "icon": "chart", "targetScreen": "TSX-001"},
            {"id": "frm-01", "label": "Thư viện công thức", "icon": "formula", "targetScreen": "FRM-001"},
            {"id": "dat-01", "label": "Nguồn số", "icon": "data", "targetScreen": "DAT-001"},
        ]
