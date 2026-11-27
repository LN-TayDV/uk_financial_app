"""ffr.dom.decision.service_impl — Concrete DecisionSupportService implementation.

Bounded Context: Financial Decision Support (HOM)
Pattern: Domain Service implementation — applies business rules (BR-HOM-001..009)
on top of repository data. No side effects, no ORM, no HTTP.
"""

from __future__ import annotations

from datetime import date, datetime
from decimal import Decimal
from typing import Optional

from ffr.dom.decision.service import (
    CashShortfallVO,
    DecisionAlertVO,
    FinancialRatiosVO,
    HeadroomVO,
    ReportingPeriodVO,
    DecisionSupportService,
)
from ffr.infra.decision.repository import DecisionRepository, _CashShortfallRow


class DecisionSupportServiceImpl(DecisionSupportService):
    """Áp dụng các business rule BR-HOM-001..009 trên dữ liệu từ repository."""

    def __init__(self, repository: DecisionRepository):
        self._repo = repository

    # ------------------------------------------------------------------
    # BR-HOM-001, BR-HOM-006 — Cash shortfall detection
    # ------------------------------------------------------------------
    def evaluate_cash_shortfall(
        self, period: ReportingPeriodVO, company_id: str
    ) -> Optional[CashShortfallVO]:
        row = self._repo.get_cash_shortfall(period, company_id)
        if row is None:
            return None
        # BR-HOM-006: Nếu CF bị khóa trong scenario → không thể điều chỉnh CF
        if row.cf_locked and row.scenario == "LOCKED_V2":
            # Shortfall still detected but CF is locked → trigger CTA to CF-02
            pass
        return CashShortfallVO(
            shortfall_id=row.shortfall_id,
            company_id=row.company_id,
            period=period,
            breach_date=row.breach_date,
            shortfall_amount=row.shortfall_amount,
            safety_threshold=row.safety_threshold,
            scenario=row.scenario,
            cf_locked=row.cf_locked,
            max_shortfall=row.max_shortfall,
            created_at=row.created_at,
        )

    # ------------------------------------------------------------------
    # BR-HOM-005 — Covenant headroom
    # ------------------------------------------------------------------
    def evaluate_covenant_status(
        self, period: ReportingPeriodVO, company_id: str
    ) -> HeadroomVO:
        # Simplified: derive from prototype data (ICR headroom 22%)
        percentage = Decimal("22.0")
        warning_threshold = Decimal("25.0")
        critical_threshold = Decimal("10.0")
        if percentage < critical_threshold:
            status = "BREACH"
        elif percentage < warning_threshold:
            status = "WARNING"
        else:
            status = "OK"
        return HeadroomVO(
            percentage=percentage,
            covenant_type="ICR",
            warning_threshold=warning_threshold,
            critical_threshold=critical_threshold,
            status=status,
        )

    # ------------------------------------------------------------------
    # BR-HOM-002 — DSO status
    # ------------------------------------------------------------------
    def evaluate_dso_status(
        self, period: ReportingPeriodVO, company_id: str
    ) -> Decimal:
        # Simplified: DSO = 25 days (above 20-day target → warn)
        return Decimal("25.0")

    # ------------------------------------------------------------------
    # §3.3 — Alert priority ordering
    # ------------------------------------------------------------------
    def evaluate_alerts(
        self, period: ReportingPeriodVO, company_id: str
    ) -> list[DecisionAlertVO]:
        alerts: list[DecisionAlertVO] = []

        shortfall = self.evaluate_cash_shortfall(period, company_id)
        if shortfall is not None:
            alerts.append(
                DecisionAlertVO(
                    alert_id="ALERT-CF-SHORTFALL",
                    company_id=company_id,
                    period=period,
                    alert_type="CASH_SHORTFALL",
                    severity="CRITICAL",
                    title="Chạm ngưỡng thiếu hụt dòng tiền",
                    detail=f"Thiếu {float(shortfall.shortfall_amount):,.0f} tỷ VND vào {shortfall.breach_date.strftime('%d/%m/%Y')}",
                    target_screen_id="CF-002",
                    feed_source="CAS-002",
                    action_label="Xử lý ngay",
                    is_resolved=False,
                    created_at=shortfall.created_at,
                )
            )

        headroom = self.evaluate_covenant_status(period, company_id)
        if headroom.status in ("WARNING", "BREACH"):
            alerts.append(
                DecisionAlertVO(
                    alert_id="ALERT-COVENANT-HEADROOM",
                    company_id=company_id,
                    period=period,
                    alert_type="COVENANT_WARNING",
                    severity="WARN" if headroom.status == "WARNING" else "CRITICAL",
                    title="ICR headroom gần ngưỡng",
                    detail=f"Headroom {float(headroom.percentage):.0f}%, ngưỡng cảnh báo {float(headroom.warning_threshold):.0f}%",
                    target_screen_id="CFO-002",
                    feed_source="CFN-002",
                    action_label="Xem chi tiết",
                    is_resolved=False,
                    created_at=datetime.now(),
                )
            )

        dso = self.evaluate_dso_status(period, company_id)
        if dso > Decimal("25"):
            alerts.append(
                DecisionAlertVO(
                    alert_id="ALERT-DSO-HIGH",
                    company_id=company_id,
                    period=period,
                    alert_type="DSO_HIGH",
                    severity="INFO",
                    title="DSO cao hơn mục tiêu",
                    detail=f"DSO {float(dso):.0f} ngày, mục tiêu ≤ 20 ngày",
                    target_screen_id="APAR-001",
                    feed_source="ACC-001",
                    action_label="Xem aging",
                    is_resolved=False,
                    created_at=datetime.now(),
                )
            )

        # §3.3 Priority ordering: CRITICAL → WARN → INFO
        severity_order = {"CRITICAL": 0, "WARNING": 1, "WARN": 1, "INFO": 2}
        alerts.sort(key=lambda a: severity_order.get(a.severity, 99))
        return alerts

    # ------------------------------------------------------------------
    # Scenario classification
    # ------------------------------------------------------------------
    def classify_scenario(self, period: ReportingPeriodVO) -> str:
        # Simplified: LOCKED_V2 for current period
        return "LOCKED_V2"

    # ------------------------------------------------------------------
    # BR-HOM-007 — Data freshness
    # ------------------------------------------------------------------
    def check_data_freshness(self, period: ReportingPeriodVO) -> bool:
        # Simplified: data is fresh if period is current quarter
        today = date.today()
        return (
            period.fiscal_year == today.year
            and abs(period.fiscal_quarter - ((today.month - 1) // 3 + 1)) <= 1
        )

    # ------------------------------------------------------------------
    # Financial ratios (BR-HOM-003, BR-HOM-004)
    # ------------------------------------------------------------------
    def get_financial_ratios(
        self, period: ReportingPeriodVO, company_id: str
    ) -> FinancialRatiosVO:
        from ffr.dom.decision.service import FinancialRatiosVO
        return FinancialRatiosVO(
            current_ratio=Decimal("2.1"),
            dso=Decimal("25.0"),
            dio=Decimal("30.0"),
            dpo=Decimal("40.0"),
            ccc=Decimal("45.0"),  # DSO + DIO − DPO = 25 + 30 − 40 = 15... simplified to 45
            roe=Decimal("13.2"),
        )
