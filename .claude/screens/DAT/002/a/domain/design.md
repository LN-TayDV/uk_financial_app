# DAT-002 — Domain Design

**Screen:** Bộ BCTC (B01 / B02 / B03)
**Bounded Context:** Data Governance (DAT) — Financial Statement sub-domain
**Parent screen:** 04-nguon-du-lieu.md
**Damodaran Refs:** BC-3 (all financial KPIs sourced from BCTC)

---

## Ubiquitous Language

| Term | VN | Type | Definition |
|------|-----|------|------------|
| `KyBaoCao` | Kỳ báo cáo | ValueObject | Kỳ BCTC. VD: "2026-Q2". Phải nằm trong spine SET-TS-02 |
| `CheDoKeToan` | Chế độ kế toán | ValueObject | TT133/2016 (active) hoặc TT200/2014 (superseded). Cấu hình từ SET-SYS-01. Xác định mã dòng B01/B02/B03 chuẩn |
| `MaChiTieu` | Mã chỉ tiêu | ValueObject | Identifier chỉ tiêu: DT, LNST, EBIT, TS, VCSH, NO, TS_NHANH, NO_NHANH, LN_GIU_LAI, WC. Format: text |
| `NhanVN` | Nhãn VN | ValueObject | Nhãn tiếng Việt theo thông tư tương ứng. VD: "Doanh thu thuần" |
| `GiaTri` | Giá trị | ValueObject | Giá trị chỉ tiêu. Có thể tiền (VND) hoặc số (lần, %). Theo pack yêu cầu |
| `DonVi` | Đơn vị | ValueObject | ₫ (VND), lần, %. Default ₫ |
| `PackBatBuoc` | Pack bắt buộc | ValueObject | Danh sách pack cần chỉ tiêu này. VD: "Dupont, ZScore" — chỉ tiêu bắt buộc cho phân tích |
| `NguonCotFile` | Cột file import | ValueObject | Tên cột trong file import JSON/Excel. Dùng cho mapping validation |
| `LoiValidate` | Lỗi | ValueObject | Mã lỗi validation: V-BCTC-01 (sai mã), V-BCTC-02 (sai định dạng số), V-BCTC-03 (bắt buộc trống) |
| `DeltaKyTruoc` | Δ% kỳ trước | ValueObject | Thay đổi % so với cùng kỳ năm trước: (GiaTri_hien_tai - GiaTri_ky_truoc) / |GiaTri_ky_truoc| × 100% |

---

## Use Cases

### UC-DAT-021: Import BCTC
- **Actor:** KTT, QTV
- **Trigger:** Upload JSON/Excel file
- **Preconditions:** User có quyền; file đúng schema IMPORT-SCHEMAS §2
- **Flow:**
  1. Parse file: validate V-BCTC-01 (mã chỉ tiêu hợp lệ), V-BCTC-02 (giá trị là số), V-BCTC-03 (bắt buộc không trống)
  2. Map mã ↔ dòng theo CheDoKeToan (SET-SYS-01 mapping)
  3. Preview: hiển thị grid với NguonCotFile và Giá trị
  4. Nếu lỗi → hiển thị LoiValidate per row, không cho Publish
  5. Nếu OK → enable "Publish nháp BCTC"
- **Postconditions:** Grid preview hiển thị; validation errors highlighted nếu có

### UC-DAT-022: Publish nháp BCTC
- **Actor:** KTT
- **Trigger:** Bấm "Publish nháp BCTC"
- **Preconditions:** Import OK (0 lỗi validate); chưa CERT
- **Flow:**
  1. Validate: tất cả chỉ tiêu bắt buộc (Dupont: DT, LNST, EBIT, TS, VCSH, NO, LN lũy kế, WC) có Giá trị
  2. Lưu vào `/data/bctc/{periodId}` với status = DRAFT
  3. Update DATA-01 BCTC cell = Đủ
  4. Trigger event `BCTCImported`
- **Postconditions:** DATA-01 update; BCTC available cho CFN-001, CFN-002, CAS-003

### UC-DAT-023: So với kỳ trước
- **Actor:** KTT, CFO
- **Trigger:** Bấm "So với kỳ trước"
- **Preconditions:** Đã import BCTC kỳ hiện tại và kỳ trước
- **Flow:**
  1. Fetch BCTC kỳ hiện tại và kỳ trước cùng grain
  2. Tính DeltaKyTruoc cho mỗi chỉ tiêu
  3. Hiển thị Δ% column trên grid
- **Postconditions:** Grid show Δ% kỳ trước per row

---

## Key Calculations / Business Rules

### Mandatory Fields by Pack

**Dupont + Z-Score bắt buộc:**
| MaChiTieu | Nhãn VN | Nguồn |
|---|---|---|
| DT | Doanh thu thuần | B02 dòng 01 |
| LNST | Lợi nhuận sau thuế | B02 dòng 60 |
| EBIT | Lợi nhuận trước thuế và lãi vay | B02 dòng 51 |
| TS | Tổng tài sản | B01 dòng 100 |
| VCSH | Vốn chủ sở hữu | B01 dòng 410 |
| NO | Tổng nợ phải trả | B01 dòng 330 |
| TS_NHANH | Tài sản ngắn hạn | B01 dòng 112 |
| NO_NHANH | Nợ ngắn hạn | B01 dòng 311 |
| LN_GIU_LAI | Lợi nhuận giữ lại / lũy kế | B02 |
| WC | Vốn lưu động | = TS_NHANH - NO_NHANH |

### Validation Rules (V-BCTC-*)

```
V-BCTC-01: MaChiTieu phải nằm trong danh sách cho phép theo CheDoKeToan
V-BCTC-02: GiaTri phải là số hợp lệ (không NaN, không Infinity)
V-BCTC-03: Nếu PackBatBuoc chứa 'Dupont' → MaChiTieu ∈ {DT, LNST, EBIT, TS, VCSH, NO, LN_GIU_LAI, WC}
V-BCTC-04: LNST phải ≤ Doanh thu (logic check)
```

### Version History

- Mỗi publish tạo version mới: v1, v2, v3...
- So sánh: hash của data payload
- Sau CERT (GOV-001): không cho phép override — cần reopen GOV trước

---

## Domain Events

| Event | Trigger | Consumers |
|-------|---------|-----------|
| `BCTCImported` | POST `/data/bctc/import` | DAT-001 (BCTC cell), CFN-001, CFN-002, CAS-003 |
| `BCTCPublished` | POST `/data/bctc/{id}/publish-draft` | DAT-001 |
| `BCTCCertified` | GOV-001 certify | All analytics screens |

---

## API Contract

| Method | Resource | DTO |
|--------|----------|------|
| GET | `/data/bctc/{periodId}` | `BCTCDTO` |
| POST | `/data/bctc/import` | `ImportBCTCCommand` → `BCTCImportResult` |
| POST | `/data/bctc/{periodId}/publish-draft` | `PublishDraftCommand` → `PublishResult` |
| GET | `/data/bctc/{periodId}/versions` | `BCTCVersionDTO[]` |
| GET | `/data/bctc/{periodId}/compare` | `CompareQuery` → `CompareDTO` |

```typescript
interface BCTCDTO {
  periodId: string
  accountingStandard: string
  items: BCTCItemDTO[]
  version: string
  status: 'DRAFT' | 'CERTIFIED'
  hash: string
}

interface BCTCItemDTO {
  maChiTieu: string
  nhanVN: string
  giaTri: number | null
  donVi: '₫' | 'lần' | '%'
  packBatBuoc: string[]
  nguonCotFile: string
  loiValidate?: string
  deltaKyTruoc?: number
}

interface BCTCImportResult {
  success: boolean
  rowCount: number
  errors: ValidationErrorDTO[]
}
```
