# FRM-001 — Domain Design

**Screen:** Thư viện Công thức
**Bounded Context:** Formula Management (FRM) — Formula Library sub-domain
**Parent screen:** 03-quan-ly-cong-thuc.md
**Damodaran Refs:** BC-3 (all financial KPIs are formula-driven)

---

## Ubiquitous Language

| Term | VN | Type | Definition |
|------|-----|------|------------|
| `TenCongThuc` | Tên công thức | ValueObject | Display name: "Altman Z-Score", "WACC", "ROE 3-factor". Unique per scope. Dùng cho dropdown và hiển thị |
| `BieuThuc` | Biểu thức | ValueObject | Expression string: `0.717*X1 + 0.847*X2 + 3.107*X3 + 0.420*X4 + 0.998*X5`. Dùng cho FormulaCatalog và execution |
| `TheLoai` | Thể loại | ValueObject | Category: `RATIO`, `GROWTH`, `LEVERAGE`, `CASH_FLOW`, `CUSTOM`. Dùng cho grouping và filter |
| `MoTa` | Mô tả | ValueObject | VN description: "Hệ số thanh toán nhanh = (Tiền + Đầu tư ngắn hạn) / Nợ ngắn hạn" |
| `BienSo` | Biến số | ValueObject | Input variable: maBienSo, giaTri, donVi. Dùng cho BieuThuc substitution |
| `MaCongThuc` | Mã công thức | ValueObject | Identifier: "FRM.ZSCORE.VN", "FRM.WACC.CAPM". Dùng cho reference từ FRM-002 editor |
| `PhienBan` | Phiên bản | ValueObject | Version number: v1, v2... Incremented on edit. Dùng cho audit |
| `TrangThai` | Trạng thái | ValueObject | `ACTIVE` (dùng được), `DEPRECATED` (đã thay thế), `DRAFT` (đang soạn) |

---

## Use Cases

### UC-FRM-011: Xem thư viện
- **Actor:** CFO, KTT, QTV
- **Trigger:** Mở màn, đổi filter
- **Preconditions:** System initialized
- **Flow:**
  1. Load formulas từ `/formula/catalog` với filter (TheLoai, search text)
  2. Hiển thị card list: TenCongThuc, TheLoai, MoTa, BienSo count
  3. Click card → navigate to FRM-002 prefill
  4. Hiển thị tag: ACTIVE / DEPRECATED / DRAFT
- **Postconditions:** Library catalog hiển thị; filter works

### UC-FRM-012: Xem chi tiết công thức
- **Actor:** CFO, KTT
- **Trigger:** Click card
- **Preconditions:** Có formula đã chọn
- **Flow:**
  1. Load formula detail từ `/formula/catalog/{maCongThuc}`
  2. Hiển thị: BieuThuc parsed, BienSo inputs, MoTa, PhienBan
  3. FE render BieuThuc dạng visual (fraction display for division)
  4. FE highlight BienSo trong BieuThuc
- **Postconditions:** Formula detail view hiển thị

### UC-FRM-013: Tạo công thức mới
- **Actor:** QTV, CFO
- **Trigger:** Bấm "Tạo công thức"
- **Preconditions:** User có quyền QTV
- **Flow:**
  1. Navigate to FRM-002 with blank form
  2. User nhập TenCongThuc, TheLoai, BieuThuc, BienSo, MoTa
  3. Validate: TenCongThuc unique; BieuThuc parse OK; BienSo ∈ system variable catalog
  4. Lưu với PhienBan = v1, TrangThai = ACTIVE
  5. Trigger `FormulaCreated`
- **Postconditions:** Formula in catalog; FRM-001 list refresh

---

## Key Calculations / Business Rules

### Pre-built Formulas (BC-3 Damodaran refs)

| MaCongThuc | TenCongThuc | BieuThuc | Damodaran # |
|---|---|---|---|
| FRM.QUICK_RATIO | Hệ số thanh toán nhanh | (TIEN + DAUTU_NGAN_HAN) / NO_NGAN_HAN | BC-14 |
| FRM.ALT_MAN_Z.VN | Altman Z-Score VN | 0.717*X1 + 0.847*X2 + 3.107*X3 + 0.420*X4 + 0.998*X5 | BC-3 #236 |
| FRM.WACC | WACC | (E/V)*Re + (D/V)*Rd*(1-T) | BC-3 #88 |
| FRM.ICR | Interest Coverage Ratio | EBIT / LAI_VAY | BC-3 #128 |
| FRM.DEBT_EBITDA | Debt/EBITDA | NO_PHAI_TRA / EBITDA | BC-3 #397 |
| FRM.DSCR | DSCR | FCF / NO_GOC_TRA | BC-3 #399 |
| FRM.ROE | ROE 3-factor | BIEN_LN * VONG_QUAY_TS * DON_BAY_TO | BC-3 #30 |

### Formula Catalog Structure

```
FormulaCatalog:
  formulas: Formula[]
  variables: VariableDefinition[]

Formula:
  maCongThuc: string
  tenCongThuc: string
  theLoai: TheLoai
  bieuThuc: string
  bienSo: string[]
  moTa: string
  phienBan: string
  trangThai: TrangThai
  createdAt: string
  updatedAt: string
```

### Deprecation Rule

```
DEPRECATED formula:
  → Không hiển thị trong dropdown FRM-002
  → Vẫn execute được nếu reference cũ còn gọi
  → FRM-002 warn: "Công thức này đã bị deprecate"
```

---

## Domain Events

| Event | Trigger | Consumers |
|-------|---------|-----------|
| `FormulaCreated` | POST `/formula/catalog` | FRM-001 (list), FRM-002 (editor) |
| `FormulaUpdated` | PUT `/formula/catalog/{id}` | FRM-001, FRM-002 |
| `FormulaDeprecated` | PUT `/formula/catalog/{id}/deprecate` | FRM-001 (filter) |
| `FormulaCatalogRefreshed` | Cache invalidation | All formula consumers |

---

## API Contract

| Method | Resource | DTO |
|--------|----------|------|
| GET | `/formula/catalog` | `FormulaQuery` → `FormulaCatalogDTO` |
| GET | `/formula/catalog/{maCongThuc}` | `FormulaDTO` |
| POST | `/formula/catalog` | `CreateFormulaCommand` → `FormulaDTO` |
| PUT | `/formula/catalog/{maCongThuc}` | `UpdateFormulaCommand` → `FormulaDTO` |
| PUT | `/formula/catalog/{maCongThuc}/deprecate` | `DeprecateResult` |

```typescript
interface FormulaCatalogDTO {
  formulas: FormulaDTO[]
  theLoaiOptions: string[]
}

interface FormulaDTO {
  maCongThuc: string
  tenCongThuc: string
  theLoai: 'RATIO' | 'GROWTH' | 'LEVERAGE' | 'CASH_FLOW' | 'CUSTOM'
  bieuThuc: string
  bienSo: string[]
  moTa: string
  phienBan: string
  trangThai: 'ACTIVE' | 'DEPRECATED' | 'DRAFT'
  createdAt: string
  updatedAt: string
}
```
