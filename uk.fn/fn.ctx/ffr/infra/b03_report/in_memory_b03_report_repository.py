"""ffr.infra.b03_report — In-memory repository impl for CAS-003."""

from __future__ import annotations

from dataclasses import dataclass
from typing import Optional

from ffr.dom.b03_report.b03_report import (
    B03ExportQuery,
    B03FilingDTO,
    B03GenerateCommand,
    B03GenerateResult,
    B03ImportCommand,
    B03Query,
    B03RangeDTO,
    B03RangeQuery,
    B03RowDTO,
    CrossCheckResult,
    Money,
)
from ffr.dom.b03_report.repository import B03ReportRepository


@dataclass
class _FilingRow:
    period_id: str
    method: str
    rows: list[dict]


class InMemoryB03ReportRepository(B03ReportRepository):
    """Triển khai in-memory (dev/prototype) của B03ReportRepository."""

    def __init__(self) -> None:
        self._filings: dict[str, _FilingRow] = {}
        self._seed_defaults()

    def _seed_defaults(self) -> None:
        # Seed B03 data for 2021-2025
        years = [2021, 2022, 2023, 2024, 2025]
        base_cash = 120.0

        for year in years:
            period_id = f"{year}-Y"
            rows = self._generate_b03_rows(year, base_cash)
            self._filings[period_id] = _FilingRow(
                period_id=period_id,
                method="DIRECT",
                rows=rows,
            )
            base_cash += 10  # increase each year

    def _generate_b03_rows(self, year: int, cash_beginning: float) -> list[dict]:
        """Generate B03 row data for a year."""
        # Operating
        revenue = 580 + (year - 2021) * 35
        operating_inflow = revenue * 0.95
        operating_outflow = revenue * 0.85

        # Investing
        investing_inflow = 20
        investing_outflow = 50 + (year - 2021) * 10

        # Financing
        financing_inflow = 100
        financing_outflow = 80 + (year - 2021) * 5

        total_inflow = operating_inflow + investing_inflow + financing_inflow
        total_outflow = operating_outflow + investing_outflow + financing_outflow
        cash_ending = cash_beginning + total_inflow - total_outflow

        return [
            {"group": "OPERATING", "code": "01", "label": "Tiền thu từ bán hàng, cung cấp dịch vụ", "value": operating_inflow, "is_total": False},
            {"group": "OPERATING", "code": "02", "label": "Tiền thu khác", "value": 15, "is_total": False},
            {"group": "OPERATING", "code": "", "label": "Tổng thu tiền hoạt động KD", "value": operating_inflow + 15, "is_total": True},
            {"group": "OPERATING", "code": "03", "label": "Tiền chi cho người cung cấp", "value": -operating_outflow * 0.6, "is_total": False},
            {"group": "OPERATING", "code": "04", "label": "Tiền chi cho người lao động", "value": -operating_outflow * 0.3, "is_total": False},
            {"group": "OPERATING", "code": "05", "label": "Tiền chi khác", "value": -operating_outflow * 0.1, "is_total": False},
            {"group": "OPERATING", "code": "", "label": "Tổng chi tiền hoạt động KD", "value": -operating_outflow, "is_total": True},
            {"group": "OPERATING", "code": "", "label": "Dòng tiền thuần KD", "value": (operating_inflow + 15) - operating_outflow, "is_total": True},
            {"group": "INVESTING", "code": "21", "label": "Tiền thu từ đầu tư tài chính", "value": investing_inflow, "is_total": False},
            {"group": "INVESTING", "code": "22", "label": "Tiền chi mua TSCĐ", "value": -investing_outflow, "is_total": False},
            {"group": "INVESTING", "code": "", "label": "Dòng tiền thuần DT", "value": investing_inflow - investing_outflow, "is_total": True},
            {"group": "FINANCING", "code": "31", "label": "Tiền thu từ phát hành cổ phần", "value": financing_inflow, "is_total": False},
            {"group": "FINANCING", "code": "32", "label": "Tiền chi trả nợ vay", "value": -financing_outflow, "is_total": False},
            {"group": "FINANCING", "code": "", "label": "Dòng tiền thuần TC", "value": financing_inflow - financing_outflow, "is_total": True},
            {"group": "", "code": "", "label": "Dòng tiền thuần trong kỳ", "value": total_inflow - total_outflow, "is_total": True},
            {"group": "", "code": "", "label": "Tiền và tương đương tiền đầu kỳ", "value": cash_beginning, "is_total": True},
            {"group": "", "code": "", "label": "Tiền và tương đương tiền cuối kỳ", "value": cash_ending, "is_total": True},
        ]

    def _to_row_dto(self, data: dict, current_year: float | None, prior_year: float | None) -> B03RowDTO:
        return B03RowDTO(
            group=data["group"],
            code=data["code"],
            label=data["label"],
            current_year=Money(current_year) if current_year is not None else None,
            prior_year=Money(prior_year) if prior_year is not None else None,
            is_total=data["is_total"],
        )

    def get_filing(self, query: B03Query) -> B03FilingDTO | None:
        filing = self._filings.get(query.period_id)
        if not filing:
            return None

        # Get prior year
        prior_year = str(int(query.period_id.split("-")[0]) - 1) + "-Y"
        prior_filing = self._filings.get(prior_year)

        rows = []
        for i, row_data in enumerate(filing.rows):
            current_val = row_data["value"] if not row_data["is_total"] else row_data["value"]
            prior_val = None
            if prior_filing and i < len(prior_filing.rows):
                prior_val = prior_filing.rows[i]["value"] if not prior_filing.rows[i]["is_total"] else prior_filing.rows[i]["value"]

            rows.append(self._to_row_dto(row_data, current_val, prior_val))

        # Find cash beginning and ending
        cash_beginning = 0.0
        cash_ending = 0.0
        for r in rows:
            if r.label == "Tiền và tương đương tiền đầu kỳ":
                cash_beginning = r.current_year.value if r.current_year else 0.0
            elif r.label == "Tiền và tương đương tiền cuối kỳ":
                cash_ending = r.current_year.value if r.current_year else 0.0

        prior_year_ending = 0.0
        if prior_filing:
            for row_data in prior_filing.rows:
                if row_data["label"] == "Tiền và tương đương tiền cuối kỳ":
                    prior_year_ending = row_data["value"]
                    break

        return B03FilingDTO(
            period_id=query.period_id,
            method=query.method,
            accounting_standard="VAS",
            header={
                "companyName": "Công ty TNHH Thương mại Dữ liệu Tài chính",
                "taxId": "0123456789",
                "periodLabel": f"Năm {query.period_id.split('-')[0]}",
            },
            rows=rows,
            cash_beginning=Money(cash_beginning),
            cash_ending=Money(cash_ending),
            prior_year=Money(prior_year_ending),
        )

    def get_range(self, query: B03RangeQuery) -> B03RangeDTO | None:
        years = list(range(query.to_year - query.years + 1, query.to_year + 1))
        rows_dict: dict[str, dict[int, float]] = {}  # label -> {year: value}
        cash_beginning_dict: dict[int, float] = {}
        cash_ending_dict: dict[int, float] = {}

        for year in years:
            period_id = f"{year}-Y"
            filing = self._filings.get(period_id)
            if not filing:
                continue

            for row_data in filing.rows:
                label = row_data["label"]
                if label not in rows_dict:
                    rows_dict[label] = {}
                rows_dict[label][year] = row_data["value"]

                if label == "Tiền và tương đương tiền đầu kỳ":
                    cash_beginning_dict[year] = row_data["value"]
                elif label == "Tiền và tương đồng tiền cuối kỳ" or label == "Tiền và tương đương tiền cuối kỳ":
                    cash_ending_dict[year] = row_data["value"]

        # Build rows for range view
        rows = []
        group_order = ["OPERATING", "INVESTING", "FINANCING", ""]

        for group in group_order:
            group_rows = [(label, data) for label, data in rows_dict.items()
                          if any(r["group"] == group for r in filing.rows if r["label"] == label)]
            # Simple approach: iterate all labels and group by first char
            for label, year_data in rows_dict.items():
                # Find group for this label
                row_group = ""
                for r in filing.rows:
                    if r["label"] == label:
                        row_group = r["group"]
                        break

                if row_group != group:
                    continue

                is_total = any(r["is_total"] for r in filing.rows if r["label"] == label)

                # Build current_year and prior_year for the anchor year
                anchor_year = query.to_year
                prior_anchor = anchor_year - 1

                current_val = year_data.get(anchor_year)
                prior_val = year_data.get(prior_anchor)

                rows.append(B03RowDTO(
                    group=row_group,
                    code="",
                    label=label,
                    current_year=Money(current_val) if current_val is not None else None,
                    prior_year=Money(prior_val) if prior_val is not None else None,
                    is_total=is_total,
                ))

        return B03RangeDTO(
            anchor_year=query.to_year,
            years=years,
            rows=rows,
        )

    def generate(self, cmd: B03GenerateCommand) -> B03GenerateResult:
        # Mock: generate from existing data or create indirect method
        filing = self.get_filing(B03Query(period_id=cmd.period_id, method=cmd.method))
        if not filing:
            # Create empty result
            return B03GenerateResult(
                rows=[],
                cash_beginning=Money(0),
                cash_ending=Money(0),
            )

        return B03GenerateResult(
            rows=filing.rows,
            cash_beginning=filing.cash_beginning,
            cash_ending=filing.cash_ending,
        )

    def import_b03(self, cmd: B03ImportCommand) -> None:
        # Convert rows to dict and store
        rows_dict = []
        for row in cmd.rows:
            rows_dict.append({
                "group": row.group,
                "code": row.code,
                "label": row.label,
                "value": row.current_year.value if row.current_year else 0,
                "is_total": row.is_total,
            })
        self._filings[cmd.period_id] = _FilingRow(
            period_id=cmd.period_id,
            method="DIRECT",
            rows=rows_dict,
        )

    def export_pdf(self, query: B03ExportQuery) -> bytes:
        # Mock: return dummy PDF bytes
        return b"%PDF-1.4 mock B03 PDF content"

    def cross_check(self, period_id: str) -> CrossCheckResult:
        filing = self.get_filing(B03Query(period_id=period_id, method="DIRECT"))
        if not filing:
            return CrossCheckResult(
                b03_ending=Money(0),
                cf01_ending=Money(0),
                delta=Money(0),
                status="MISMATCH",
            )

        # Mock CF-01 ending balance
        cf01_ending = filing.cash_ending.value + 0.5  # small difference
        delta = cf01_ending - filing.cash_ending.value

        return CrossCheckResult(
            b03_ending=filing.cash_ending,
            cf01_ending=Money(cf01_ending),
            delta=Money(delta),
            status="MATCH" if abs(delta) < 1 else "MISMATCH",
        )