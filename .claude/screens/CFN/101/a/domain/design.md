# CFN-101 — Domain Design

**Screen:** Tham số WACC & CAPM
**Bounded Context:** CFO Analytics — Settings (BC-3 sub-domain)
**Parent screen:** 05-phan-he-phan-tich-cfo.md
**Damodaran Refs:** BC-3 (#88 WACC, CAPM model)

---

## Ubiquitous Language

| Term | VN | Type | Definition |
|------|-----|------|------------|
| `LaiSuatPhiiRuiRo` (Rf) | Lãi suất phi rủi ro | ValueObject | Risk-free rate. Default: lợi suất trái phiếu chính phủ VN 10Y. Đơn vị: %. Input cho CAPM |
| `PhanBuRuiRoTM` (Rm-Rf) | Phần bù rủi ro thị trường | ValueObject | Market risk premium. Chênh lệch lợi suất kỳ vọng thị trường và phi rủi ro. Đơn vị: % |
| `Beta` | Beta | ValueObject | Systematic risk của cổ phiếu DN. ≥ 0. Beta > 1: nhạy hơn thị trường. Input cho CAPM |
| `TyLeNoVCSH` | Nợ/(nợ+VCSH) | ValueObject | D/V ratio. Tỷ lệ nợ trong tổng vốn. Dùng cho WACC. Đơn vị: % |
| `ChiPhiVayTruocThue` (Rd) | Chi phí vay trước thuế | ValueObject | Pre-tax cost of debt. Lãi suất vay thực tế hoặc lãi suất thị trường. Đơn vị: % |
| `ThueSuatTNDN` (T) | Thuế suất TNDN | ValueObject | Corporate income tax rate. Từ SET-SYS-02 (readonly). Đơn vị: % |
| `ChiPhiVonCoPhan` (Re) | Chi phí vốn cổ phần | ValueObject | Cost of equity = Rf + β×(Rm-Rf). Tính auto từ CAPM. Đơn vị: % |
| `ChiPhiVaySauThue` | Chi phí vay sau thuế | ValueObject | Rd × (1 - T). Tính auto. Đơn vị: % |
| `WACC` | Chi phí vốn bình quân | ValueObject | Weighted Average Cost of Capital = E/V×Re + D/V×Rd×(1-T). Kết quả auto. Đơn vị: % |
| `paramHash` | Hash tham số | ValueObject | SHA-256 của sorted(WACC inputs) tại thời điểm CERT. Dùng cho tamper-evident audit |

---

## Use Cases

### UC-CFO-111: Cấu hình WACC
- **Actor:** CFO, QTV
- **Trigger:** Bấm "Lưu" sau khi nhập/chỉnh sửa tham số
- **Preconditions:** User có quyền QTV hoặc CFO
- **Flow:**
  1. Validate: Rf ∈ [0, 30], Rm-Rf ∈ [0, 20], Beta ∈ [0, 5], D/V ∈ [0, 80], Rd ∈ [0, 30]
  2. Tính Re = Rf + Beta × (Rm - Rf)
  3. Tính Rd_sau_thue = Rd × (1 - T)
  4. Tính WACC = (1-D/V) × Re + D/V × Rd × (1-T)
  5. Tính paramHash = SHA-256(sorted(Rf, Rm-Rf, Beta, D/V, Rd, T))
  6. Nếu đã CERT → banner cảnh báo: cần reopen GOV để chốt lại paramHash
  7. Persist vào `/settings/cfo/wacc`
- **Postconditions:** WACC computed và hiển thị; feed vào CFN-003, CFN-004, GOV-001

### UC-CFO-112: Preview WACC trước khi lưu
- **Actor:** CFO, QTV
- **Trigger:** Thay đổi bất kỳ input nào → preview auto-update
- **Preconditions:** Form đã load
- **Flow:**
  1. Gọi GET `/settings/cfo/wacc/preview` với form field values
  2. Backend tính Re, Rd_sau_thue, WACC với inputs mới
  3. Trả về computed values
  4. FE hiển thị kết quả real-time trước khi Lưu
- **Postconditions:** WACC preview hiển thị; Re, Rd_sau_thue auto-update

---

## Key Calculations / Business Rules

### CAPM — Cost of Equity

```
Re = Rf + β × (Rm - Rf)

Trong đó:
  Rf  = LaiSuatPhiiRuiRo (Risk-free rate)
  β   = Beta (systematic risk)
  Rm−Rf = PhanBuRuiRoTM (Market risk premium)

VD:
  Rf = 4.5% (trái phiếu CP VN 10Y)
  β  = 1.2
  Rm−Rf = 7.5% (VN market premium)
  → Re = 4.5% + 1.2 × 7.5% = 13.5%
```

### WACC — Weighted Average Cost of Capital

```
WACC = (E/V) × Re + (D/V) × Rd × (1 - T)

Trong đó:
  E/V = TyLeVCSH = 1 - TyLeNoVCSH = 1 - D/V
  D/V = TyLeNoVCSH
  Re  = Rf + β × (Rm - Rf)
  Rd  = ChiPhiVayTruocThue
  T   = ThueSuatTNDN

VD:
  D/V = 40%, Re = 13.5%, Rd = 10%, T = 20%
  WACC = 0.6 × 13.5% + 0.4 × 10% × 0.8
       = 8.1% + 3.2%
       = 11.3%
```

### Validation Rules

| Field | Range | Warning/Error |
|-------|-------|-------------|
| Rf | [0, 30]% | Error nếu ngoài range |
| Rm-Rf | [0, 20]% | Error nếu ngoài range |
| Beta | [0, 5] | Warning nếu > 3 |
| D/V | [0, 80]% | Error nếu ngoài range |
| Rd | [0, 30]% | Error nếu ngoài range |

---

## Domain Events

| Event | Trigger | Consumers |
|-------|---------|-----------|
| `WACCParamsUpdated` | PUT `/settings/cfo/wacc` | CFN-003, CFN-004, CFN-101 (preview), GOV-001 |
| `WACCParamHashComputed` | On CERT | GOV-001 (tamper-evident) |

---

## API Contract

| Method | Resource | DTO |
|--------|----------|------|
| GET | `/settings/cfo/wacc` | `WACCDTO` |
| PUT | `/settings/cfo/wacc` | `UpdateWACCCommand` → `WACCDTO` |
| GET | `/settings/cfo/wacc/preview` | `PreviewWACCCommand` → `WACCPreviewDTO` |

```typescript
interface WACCDTO {
  laiSuatPhiRuiRo: number     // Rf (%)
  phanBuRuiRo: number         // Rm-Rf (%)
  beta: number
  tyLeNoVCSH: number         // D/V (%)
  chiPhiVayTruocThue: number // Rd (%)
  thueSuatTNDN: number       // T (%) — readonly from SYS-02
  chiPhiVonCoPhan: number    // Re (%) — computed
  chiPhiVaySauThue: number   // Rd×(1-T) (%) — computed
  wacc: number               // % — computed
  paramHash: string          // SHA-256 at cert time
  updatedAt: string
  updatedBy: string
}

interface PreviewWACCCommand {
  laiSuatPhiRuiRo?: number
  phanBuRuiRo?: number
  beta?: number
  tyLeNoVCSH?: number
  chiPhiVayTruocThue?: number
}
```
