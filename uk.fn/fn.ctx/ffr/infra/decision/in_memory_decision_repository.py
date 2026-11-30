"""ffr.infra.decision — In-memory repository impl cho HOM-001 (dev/prototype)."""

from __future__ import annotations

from datetime import date

from ffr.dom.decision.decision import (
    CashPositionVM,
    CashShortfallVM,
    CashTrendVM,
    CertificationVM,
    CompanyVM,
    DecisionAlertVM,
    FinancialKPIStripVM,
    HomeDecisionCenterVM,
    NavigationShortcutVM,
    QuarterlyMetricVM,
    ReportingPeriodVM,
)
from ffr.dom.decision.repository import DecisionRepository


class InMemoryDecisionRepository(DecisionRepository):
    """Triển khai in-memory (chỉ dùng dev / prototype) của DecisionRepository."""

    def load_decision_center(self, period_id: str, company_id: str | None = None) -> HomeDecisionCenterVM:
        company = CompanyVM(
            name="Công ty TNHH Thương mại Dữ liệu Tài chính",
            display_name="Finora Data",
            industry="Dịch vụ tài chính",
        )
        current_period = ReportingPeriodVM(
            label="Q3/2026",
            fiscal_quarter=3,
            fiscal_year=2026,
            start_date=date(2026, 7, 1),
            end_date=date(2026, 9, 30),
            is_forecast=False,
        )
        certification = CertificationVM(
            status="certified",
            cert_date=date(2026, 10, 5),
            label="Đã chứng thực Q3/2026",
        )
        cash_position = CashPositionVM(
            liquidity_amount=150.0,
            safety_threshold=120.0,
            is_safe=True,
        )
        cash_shortfall = CashShortfallVM(
            shortfall_amount=0.0,
            breach_date=date(2026, 11, 15),
            scenario="Đã khóa v2",
            cf_locked=True,
        )
        kpis = [
            FinancialKPIStripVM(
                id="kpi-liquidity",
                label="Tiền mặt khả dụng",
                value="150 tỷ",
                detail="VND",
                trend=[120, 135, 142, 150],
                status="ok",
                tooltip="Vị thế thanh khoản hiện tại",
                domain_field="cashPosition.liquidityAmount",
            ),
            FinancialKPIStripVM(
                id="kpi-dso",
                label="DSO",
                value="18 ngày",
                detail="Target ≤ 20",
                trend=[22, 20, 19, 18],
                status="ok",
                tooltip="Chỉ số vòng quay công nợ",
                domain_field="receivables.dso",
            ),
            FinancialKPIStripVM(
                id="kpi-current-ratio",
                label="Tỷ lệ streaming",
                value="1.6",
                detail="Target ≥ 1.5",
                trend=[1.4, 1.5, 1.55, 1.6],
                status="ok",
                tooltip="Current ratio",
                domain_field="ratios.currentRatio",
            ),
            FinancialKPIStripVM(
                id="kpi-ccc",
                label="CCC",
                value="58 ngày",
                detail="Target ≤ 60",
                trend=[62, 60, 59, 58],
                status="warn",
                tooltip="Chu kỳ vòng quay tiền",
                domain_field="cashConversionCycle",
            ),
        ]
        quarterly_metrics = [
            QuarterlyMetricVM(period="2025-Q4", revenue=1200.0, profit=180.0, operating_cf=200.0),
            QuarterlyMetricVM(period="2026-Q1", revenue=1350.0, profit=210.0, operating_cf=220.0),
            QuarterlyMetricVM(period="2026-Q2", revenue=1480.0, profit=240.0, operating_cf=250.0),
            QuarterlyMetricVM(period="2026-Q3", revenue=1620.0, profit=270.0, operating_cf=300.0),
        ]
        cash_trend = CashTrendVM(
            periods=["07/26", "08/26", "09/26"],
            balances=[130.0, 140.0, 150.0],
        )
        alerts = [
            DecisionAlertVM(
                alert_id="alert-001",
                alert_type="COVENANT_WARNING",
                severity="WARNING",
                title="ICR headroom dưới 25%",
                detail="Khoảng trống covenant ICR chỉ còn 22%, dưới ngưỡng an toàn 25%.",
                target_screen_id="cfo-02",
            ),
            DecisionAlertVM(
                alert_id="alert-002",
                alert_type="DATA_STALE",
                severity="INFO",
                title="Dữ liệu cũ hơn 3 ngày",
                detail="Cập nhật dòng tiền gần nhất là 5 ngày trước.",
                target_screen_id="cf-01",
            ),
        ]
        shortcuts = [
            NavigationShortcutVM(
                shortcut_id="scn-cf-forecast",
                label="Dự báo dòng tiền",
                target_screen_id="cf-02",
                icon="chart",
            ),
            NavigationShortcutVM(
                shortcut_id="scn-cfo-covenant",
                label="Covenant / headroom",
                target_screen_id="cfo-02",
                icon="shield",
            ),
            NavigationShortcutVM(
                shortcut_id="scn-cash-flow",
                label="Bảng dòng tiền",
                target_screen_id="cf-01",
                icon="table",
            ),
        ]
        return HomeDecisionCenterVM(
            company=company,
            current_period=current_period,
            certification=certification,
            cash_position=cash_position,
            cash_shortfall=cash_shortfall,
            kpis=kpis,
            quarterly_metrics=quarterly_metrics,
            cash_trend=cash_trend,
            alerts=alerts,
            shortcuts=shortcuts,
        )
