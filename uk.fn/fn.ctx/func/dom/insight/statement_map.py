"""
func.dom.insight.statement_map — bản đồ nguồn dữ liệu ngoài → mã dòng số liệu nội bộ (SSOT).

Bối cảnh
--------
Finora định nghĩa dòng số liệu bằng **internal code** theo từ điển TT99 (`data-field-maps.json`):
`DT` (doanh thu) · `LNST` (lợi nhuận sau thuế) · `TS` (tổng tài sản) · `VCSH` (vốn chủ sở hữu) …
Mỗi nguồn ngoài có hệ nhãn riêng; bản đồ này là chỗ **duy nhất** ghi nhận cách ánh xạ.

Vì sao cần bản đồ tường minh
---------------------------
1. Không có backend nào tự sinh ra "doanh thu" — mỗi nhà cung cấp dùng nhãn khác nhau
   (SEC XBRL: `RevenueFromContractWithCustomerExcludingAssessedTax`; TT99: `B02-01`).
2. Mỗi ánh xạ phải **có thể truy vết**: nguồn, nhãn gốc, tỷ lệ quy đổi đơn vị, và pack nào cần nó.
3. Ánh xạ **suy diễn** (ví dụ vốn công tác = TSNH − NONH) phải được đánh dấu `derived` để
   không bị nhầm với số liệu báo cáo trực tiếp.

Phạm vi hiện tại
----------------
- `SEC_EDGAR_XBRL`: US GAAP · đơn vị **USD** · kỳ tài chính theo năm (FY).
  Nguồn: SEC EDGAR *XBRL frames/companyfacts API* — `https://data.sec.gov/api/xbrl/companyfacts/`.
  Tài liệu: SEC "Application Programming Interfaces" (data.sec.gov).
"""
from __future__ import annotations

from dataclasses import dataclass, field

from func.dom.insight.calculators import Code


@dataclass(frozen=True)
class FieldMapping:
    """Một quy tắc ánh xạ: nhãn nguồn → internal code."""

    internal_code: str
    #: Danh sách nhãn nguồn, **theo thứ tự ưu tiên** — thử lần lượt cho tới khi có dữ liệu.
    source_tags: tuple[str, ...]
    #: True nếu giá trị được **suy diễn** từ các dòng khác (không phải số báo cáo trực tiếp).
    derived: bool = False
    #: Công thức suy diễn (mô tả, không thực thi).
    derived_rule: str | None = None
    #: Hệ số quy đổi từ **đơn vị gốc của nguồn** sang đơn vị chuẩn của Finora.
    #: `1.0` = nguồn báo đúng đơn vị chuẩn (SEC báo USD ⇒ `1.0`; nguồn báo nghìn USD ⇒ `1000`).
    unit_scale: float = 1.0
    #: Các pack chỉ tiêu cần dòng này.
    packs: tuple[str, ...] = ()
    note: str | None = None


@dataclass(frozen=True)
class SourceSchema:
    """Một nguồn dữ liệu ngoài + bộ ánh xạ của nó."""

    source_id: str
    label: str
    taxonomy: str
    accounting_standard: str
    currency: str
    period_grain: str
    endpoint_template: str
    license_note: str
    source_reference: str
    mappings: tuple[FieldMapping, ...] = field(default_factory=tuple)
    limitations: str | None = None

    def mapping_for(self, internal_code: str) -> FieldMapping | None:
        for m in self.mappings:
            if m.internal_code == internal_code:
                return m
        return None


# ══════════════════════════════════════════════════════════════════════
# SEC EDGAR — XBRL company facts (US GAAP)
# ══════════════════════════════════════════════════════════════════════

SEC_EDGAR_XBRL = "SEC_EDGAR_XBRL"

#: Mẫu link tới **bản filing** (index) của SEC theo CIK + accession.
#: Dùng cho tab "Dữ liệu nguồn" để người đọc mở đúng bản 10-K đã công bố.
SEC_FILING_INDEX_TEMPLATE = (
    "https://www.sec.gov/Archives/edgar/data/{cik}/{accn_nodashes}/{accn}-index.htm"
)


def sec_filing_url(cik: str | None, accession: str | None) -> str | None:
    """Link tới bản filing của SEC (accession) — `None` nếu thiếu CIK/accession.

    Không dựng link khi thiếu dữ liệu: UI phải hiện "không có link" chứ không trỏ
    tới một URL có vẻ đúng nhưng sai.
    """
    if not cik or not accession:
        return None
    cik10 = str(cik).strip().zfill(10)
    accn = str(accession).strip()
    if not cik10.isdigit() or len(cik10) != 10 or "-" not in accn:
        return None
    return SEC_FILING_INDEX_TEMPLATE.format(
        cik=cik10,
        accn=accn,
        accn_nodashes=accn.replace("-", ""),
    )

SEC_MAPPINGS: tuple[FieldMapping, ...] = (
    FieldMapping(
        internal_code=Code.DT,
        source_tags=(
            "RevenueFromContractWithCustomerExcludingAssessedTax",
            "Revenues",
            "RevenueFromContractWithCustomerIncludingAssessedTax",
            "SalesRevenueNet",
        ),
        packs=("Dupont", "Z-Score", "TS_RANGE"),
        note=(
            "Doanh thu thuần hợp đồng khách hàng (ASC 606). Với doanh nghiệp không có hợp đồng khách hàng "
            "thì dùng `Revenues`."
        ),
    ),
    FieldMapping(
        internal_code=Code.LNST,
        source_tags=("NetIncomeLoss",),
        packs=("Dupont", "Z-Score", "TS_RANGE"),
        note="Lợi nhuận ròng thuộc về cổ đông phần lợi (sau lợi ích cổ đông không kiểm soát).",
    ),
    FieldMapping(
        internal_code=Code.TS,
        source_tags=("Assets",),
        packs=("Dupont", "Z-Score"),
        note="Tổng tài sản tại ngày kết thúc kỳ.",
    ),
    FieldMapping(
        internal_code=Code.VCSH,
        source_tags=("StockholdersEquity",),
        packs=("Dupont", "Z-Score"),
        note=(
            "Vốn chủ sở hữu **thuộc về cổ đông phần lợi** của công ty mẹ (không gồm lợi ích cổ đông "
            "không kiểm soát) — phù hợp với ROE trên vốn chủ của cổ đông."
        ),
    ),
    FieldMapping(
        internal_code=Code.LN_GIU_LAI,
        source_tags=("RetainedEarningsAccumulatedDeficit",),
        packs=("Z-Score",),
        note="Lợi nhuận giữ lại (cộng dồn).",
    ),
    FieldMapping(
        internal_code=Code.EBIT,
        source_tags=("OperatingIncomeLoss",),
        packs=("Z-Score", "ROIC"),
        note=(
            "Lợi nhuận thuần trước lãi vay và thuế. Đây là **EBIT theo báo cáo**, không phải "
            "EBIT điều chỉnh (Damodaran khuyến nghị cộng lại phần khấu hao đã phân bổ trong chi phí "
            "hoạt động khi báo cáo tách khỏi D&A)."
        ),
    ),
    FieldMapping(
        internal_code=Code.PBT,
        source_tags=(
            "IncomeLossFromContinuingOperationsBeforeIncomeTaxesExtraordinaryItemsNoncontrollingInterest",
            "IncomeLossFromContinuingOperationsBeforeIncomeTaxesMinorityInterestAndIncomeLossFromEquityMethodInvestments",
        ),
        packs=("ROIC",),
        note="Lợi nhuận trước thuế — mẫu số để suy ra tỷ lệ thuế hiệu dụng.",
    ),
    FieldMapping(
        internal_code=Code.THUE,
        source_tags=("IncomeTaxExpenseBenefit",),
        packs=("ROIC",),
        note="Chi phí thuế — tử số để suy ra tỷ lệ thuế hiệu dụng.",
    ),
    FieldMapping(
        internal_code=Code.NO,
        source_tags=("Liabilities",),
        packs=("Z-Score",),
        note="Tổng nợ phải trả — mẫu số của X4.",
    ),
    FieldMapping(
        internal_code=Code.TS_NHANH,
        source_tags=("AssetsCurrent",),
        packs=("Liquidity", "Z-Score"),
        note="Tổng tài sản ngắn hạn.",
    ),
    FieldMapping(
        internal_code=Code.NO_NHANH,
        source_tags=("LiabilitiesCurrent",),
        packs=("Liquidity", "Z-Score"),
        note="Nợ ngắn hạn.",
    ),
    FieldMapping(
        internal_code=Code.TIEN,
        source_tags=("CashAndCashEquivalentsAtCarryingValue",),
        packs=("Liquidity", "ROIC"),
        note="Tiền và tương đương tiền — dùng trừ khỏi vốn đầu tư theo Damodaran.",
    ),
    FieldMapping(
        internal_code=Code.AR,
        source_tags=("AccountsReceivableNetCurrent",),
        packs=("Liquidity",),
        note="Phải thu thuần (ngắn hạn).",
    ),
    FieldMapping(
        internal_code=Code.HANG_TON,
        source_tags=("InventoryNet",),
        packs=("Liquidity",),
        note="Hàng tồn kho — cần cho quick ratio chuẩn.",
    ),
    FieldMapping(
        internal_code=Code.NO_DAI_HAN,
        source_tags=("LongTermDebtNoncurrent", "LongTermDebtAndCapitalLeaseObligations"),
        packs=("ROIC",),
        note="Nợ vay & nợ dài hạn không tính lãi — thành phần của vốn đầu tư theo Damodaran.",
    ),
    FieldMapping(
        internal_code=Code.NO_DAI_HAN_NH,
        source_tags=("LongTermDebtCurrent", "ShortTermBorrowings"),
        packs=("ROIC",),
        note="Nợ vay ngắn hạn — thành phần của vốn đầu tư theo Damodaran.",
    ),
    FieldMapping(
        internal_code=Code.WC,
        source_tags=(),
        derived=True,
        derived_rule="WC = TS_NHANH − NO_NHANH (theo `data-field-maps.json` → derivedRule)",
        packs=("Z-Score", "CF-02", "APAR"),
        note=(
            "**Suy diễn**, không phải số báo cáo trực tiếp. Nếu nguồn có `WorkingCapital` thì ưu tiên "
            "số báo cáo; nếu không thì dùng TSNH − NONH."
        ),
    ),
)

SEC_EDGAR_SCHEMA = SourceSchema(
    source_id=SEC_EDGAR_XBRL,
    label="SEC EDGAR — XBRL company facts (US GAAP)",
    taxonomy="us-gaap",
    accounting_standard="US GAAP",
    currency="USD",
    period_grain="FY (năm tài chính kết thúc 31/12 cho doanh nghiệp theo lịch năm)",
    endpoint_template="https://data.sec.gov/api/xbrl/companyfacts/CIK{cik10}.json",
    license_note=(
        "Dữ liệu công khai của U.S. Securities and Exchange Commission. SEC yêu cầu client "
        "gửi kèm `User-Agent` mô tả người dùng và giới hạn tần suất truy cập (≤10 req/giây). "
        "Không nhúng secret; không đưa raw response ra frontend."
    ),
    source_reference=(
        "SEC EDGAR Application Programming Interfaces — https://www.sec.gov/search-filings/edgar-application-programming-interfaces ; "
        "dữ liệu: https://data.sec.gov/api/xbrl/companyfacts/ ; taxonomy: https://xbrl.fasb.org/"
    ),
    mappings=SEC_MAPPINGS,
    limitations=(
        "Chỉ phủ doanh nghiệp **nộp báo cáo 10-K/10-Q/8-K** với XBRL đầy đủ (chủ yếu Mỹ). "
        "Kỳ lấy theo **năm tài chính** — doanh nghiệp có năm tài chính không theo lịch năm sẽ có "
        "`periodId` dạng `FY<endYear>` và `asOf` là ngày kết thúc năm tài chính thực tế. "
        "Không có dữ liệu thị trường ⇒ không tính được các biến thể Altman cần **giá trị thị trường** "
        "của vốn chủ."
    ),
)

SOURCE_SCHEMAS: dict[str, SourceSchema] = {
    SEC_EDGAR_SCHEMA.source_id: SEC_EDGAR_SCHEMA,
}


def get_schema(source_id: str) -> SourceSchema | None:
    return SOURCE_SCHEMAS.get(source_id)


def mapping_rules(
    source_id: str | None = None,
    codes: tuple[str, ...] | list[str] | None = None,
) -> list[dict]:
    """Danh sách quy tắc ánh xạ (dạng JSON) — nguồn cho tab "Dữ liệu nguồn" của
    màn *Chi tiết chỉ tiêu*.

    `codes` lọc theo internal code (ví dụ chỉ các dòng đầu vào của chỉ tiêu đang xem).
    """
    schema = get_schema(source_id or "") or SEC_EDGAR_SCHEMA
    out: list[dict] = []
    for m in schema.mappings:
        if codes is not None and m.internal_code not in codes:
            continue
        out.append(
            {
                "internalCode": m.internal_code,
                "sourceTags": list(m.source_tags),
                "derived": m.derived,
                "derivedRule": m.derived_rule,
                "unitScale": m.unit_scale,
                "packs": list(m.packs),
                "note": m.note,
            }
        )
    return out


def source_tags_for(source_id: str | None, internal_code: str) -> list[str]:
    """Danh sách nhãn nguồn (theo thứ tự ưu tiên) của một internal code."""
    schema = get_schema(source_id or "") or SEC_EDGAR_SCHEMA
    mapping = schema.mapping_for(internal_code)
    return list(mapping.source_tags) if mapping else []


__all__ = [
    "FieldMapping",
    "SourceSchema",
    "SEC_EDGAR_XBRL",
    "SEC_MAPPINGS",
    "SEC_EDGAR_SCHEMA",
    "SEC_FILING_INDEX_TEMPLATE",
    "SOURCE_SCHEMAS",
    "get_schema",
    "mapping_rules",
    "sec_filing_url",
    "source_tags_for",
]
