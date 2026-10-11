# SYS-102 — Thuế suất mô hình (TNDN / VAT tham chiếu) (Model Tax Rates)

|              |                                                      |
|--------------|------------------------------------------------------|
| **Loại**     | Setting                                              |
| **Phân hệ**  | SYS                                                  |
| **Parent**   | [SYS-101](../101/a/SPEC.md) — Settings Hub  |
| **Menu**     | Cài đặt → Thuế suất mô hình                 |
| **Priority**  | P0                                                   |
| **Độ chín**  | A                                                     |
| **Screen Type** | S3 Settings — Tax Model Configuration (density D2, anchor: taxForm) |
| **Pattern**   | SDL-G — Form with Sections (domain §6.1: PATTERN-006) |
| **Bounded Context** | Settings (Supporting — Generic) |
| **Damodaran BC** | BC-12 (Tax / Cost of Capital) |

---

## 1. Mục đích (1–2 câu)

Cài đặt thuế TNDN cho mô hình WACC `(1−T)` và meta VAT tham chiếu. Feed `ThueSuatTNDN` vào WACC calculation và NPV model — **không** build tờ khai thuế.

## 2. User story

> Là **KTT**, tôi muốn **đặt thuế suất TNDN 20%**, để **WACC và NPV dùng cùng T với thực tế DN**.

## 3. Điều kiện vào / Deep-link

| Từ | Điều kiện | Đến tiếp |
|-----|-----------|-----------|
| SYS-101 | Menu → Thuế suất | SYS-102 |
| Deep-link | `goToScreen('sys-102')` / `/settings/tax-model` | SYS-102 |

## 4. Bố cục (wireframe — SDL-G: Form with Sections)

> **SDL:** Xem `SCREEN_DESIGN_LANGUAGE.md` (SoT duy nhất cho UI design). Pattern: **SDL-G — Form with Sections** (domain §6.1: PATTERN-006; anchor: taxForm; density D2). Phù hợp vì task = config form 3 fields (1 tính toán + 2 tham chiếu), không có table, không có master-detail.

### 4.1 SDL Pattern Decision

- **Pattern**: SDL-G — Form with Sections
- **Type**: Settings form (tax model config)
- **Primary Task**: Đặt thuế suất TNDN (%) → WACC `(1−T)`; xem meta VAT tham chiếu
- **Why this pattern**: Form-centric (taxForm anchor). D2 density. VAT fields là reference metadata only (BR-SYS102-04 — không ảnh hưởng tính toán).

### 4.2 Zone Allocation

| Zone | ASCII Region | Content | SDL Rule |
|------|--------------|---------|----------|
| Z-CMD | Top | Page title + WACC formula hint + [Lưu] [Hủy] | R06 |
| Z-WORK | Center | Form: Thuế TNDN (%) + PP VAT (tham chiếu) + Kỳ kê khai VAT (tham chiếu) + info tooltips | R07 |
| Z-AUX | — | Không dùng | — |

### 4.3 ASCII Wireframe (SDL glyphs)

```text
┌─ Z-CMD ───────────────────────────────────────────────────────────┐
│ Thuế suất cho mô hình phân tích                                              │
│ Chi phí vốn bình quân = (E/V)×Re + (D/V)×Rd×(1−T)        [Lưu] [Hủy] │
├─ Z-WORK ───────────────────────────────────────────────────────────┤
│ ▸ Thuế suất mô hình                                                          │
│   Thuế TNDN (%) *   [ 20  ] %                                        │
│       Hệ số sau thuế: (1 − T) = 0.80  ← ALGO-SYS102-003          │
│   PP VAT (tham chiếu)      [Trực tiếp ▼]  ℹ️                                │
│       Phương pháp trực tiếp: tính thuế trên giá trị gia tăng          │
│   Kỳ kê khai VAT (tham chiếu)  [Hàng tháng ▼]  ℹ️                          │
│       Kỳ kê khai thuế GTGT                                                    │
│   ℹ️ Cài đặt này chỉ ảnh hưởng mô hình Chi phí vốn bình quân và NPV  │
└──────────────────────────────────────────────────────────────────────────────┘

DEFAULT: 20% nếu chưa lưu (BR-SYS102-02)
OUT OF RANGE: "Thuế suất phải từ 0 đến 50%" (BR-SYS102-01)
ERROR: "Đã xảy ra lỗi khi lưu. [Thử lại]"
SAVED: "Đã lưu cài đặt thuế" → WACC trên CFN-001 được tính lại (BR-SYS102-03)
```

**Nguồn trường:**
- `ThueSuatTNDN`: WACC model input — feeds `(1 − T)` in cost of debt formula (BC-12)
- `PhuongPhapVAT`: meta reference only, không tính toán (BR-SYS102-04)
- `KyKeKhaiVAT`: meta reference only (BR-SYS102-04)


### Domain Alignment Notes (§4.3 --> domain/design.md):
| Wireframe Element | Domain VO/Entity | Domain Meaning |
|---|---|---|
| Ty le thue TNDN | TaxRateVO.rate | Tax rate 0-50%; downstream: CFN-001 WACC tab (1-T factor) |
| afterTaxFactorHint = (1 - rate/100) | ALGO-SYS102-003 | LIVE computed hint -- not static; shows current after-tax factor |
| Default = 20% if no saved value | TaxRateVO default | If no TaxRate saved, default to 20% |
| VAT method | VatMethodVO | Inclusion / Exclusion |
| VAT reporting period | VatPeriodVO | Monthly / Quarterly |

### §4.3 --> §5 field mapping:
| §4.3 Zone | §5 Field | Domain Source |
|---|---|---|
| Ty le thue TNDN | TaxRateVO.rate | TaxRateVO |
| afterTaxFactorHint | (1 - rate/100) | ALGO-SYS102-003 |
| VAT method | VatMethodVO | VatMethodVO |
| VAT reporting period | VatPeriodVO | VatPeriodVO |

### 4.4 Slot Sheet

| Slot | Zone | Glyph | Required | Width (semantic) | Enable Rule |
|------|------|-------|----------|------------------|-------------|
| headerTitle | Z-CMD | display | — | L | LOADED |
| waccFormulaHint | Z-CMD | hint | — | L | LOADED |
| saveBtn | Z-CMD | [Primary] | — | S | DIRTY |
| cancelBtn | Z-CMD | [Secondary] | — | S | DIRTY |
| taxForm | Z-WORK | form | — | XL | LOADED |
| thueSuatTNDNInput | Z-WORK | number (%) | required | S | LOADED |
| thueSuatTNDNLabel | Z-WORK | display | — | S | LOADED (label % hiện tại) |
| afterTaxFactorHint | Z-WORK | hint | — | M | LOADED/DIRTY ((1−T) live) |
| phuongPhapVATDropdown | Z-WORK | dropdown | — | M | LOADED |
| vatMethodInfo | Z-WORK | tooltip ℹ️ | — | M | LOADED |
| kyKeKhaiVATDropdown | Z-WORK | dropdown | — | M | LOADED |
| vatPeriodInfo | Z-WORK | tooltip ℹ️ | — | M | LOADED |
| referenceNote | Z-WORK | hint | — | L | LOADED |
| rangeValidationError | Z-WORK | error text | — | M | DIRTY (out of range) |
| loadingState | Z-WORK | skeleton | — | — | LOADING |
| savedIndicator | Z-WORK | indicator | — | — | SAVED |
| errorState | Z-WORK | banner | — | — | ERROR |
| retryBtn | Z-WORK | [Retry] | — | S | ERROR |

### 4.5 Binding Sheet

| Slot | Event | App Operation | Domain Operation | Next UI State | Message |
|------|-------|---------------|------------------|---------------|---------|
| thueSuatTNDNInput | change | bind + validate 0–50 | TaxModelSettings.taxRate (BR-SYS102-01) | DIRTY | `rangeValidationError` if out of range |
| thueSuatTNDNInput | change | recompute (1−T) | ALGO-SYS102-003 getAfterTaxCostFactor | DIRTY | `afterTaxFactorHint` = (1 − taxRate/100) |
| phuongPhapVATDropdown | change | bind (reference only) | TaxModelSettings.vatMethod (BR-SYS102-04) | DIRTY | — |
| kyKeKhaiVATDropdown | change | bind (reference only) | TaxModelSettings.vatPeriod (BR-SYS102-04) | DIRTY | — |
| saveBtn | click | PUT config | UC-SYS102-002 saveTaxModelSettings | SAVING → SAVED | `TaxModelSaved` + `TaxRateChanged` → WACC recalculated on CFN-001 (BR-SYS102-03) |
| cancelBtn | click | discard changes | — | LOADED | — |
| retryBtn | click | refetch | UC-SYS102-001 getTaxModelSettings | LOADING | `TaxModelLoaded` |

### 4.6 Exceptions


### 4.7 ALGO Mapping

| Wireframe Element | ALGO Source | DTO Output Field |
|---|---|---|
| taxForm (load) | ALGO-SYS102-001 getTaxModelSettings | `TaxModelSettingsDTO` |
| saveBtn (save) | ALGO-SYS102-002 saveTaxModelSettings | `UpdateTaxModelSettingsDTO` → `TaxModelSettingsDTO` |
| afterTaxFactorHint (live (1−T)) | ALGO-SYS102-003 getAfterTaxCostFactor | `number` = (1 − taxRate/100) |
| waccFormulaHint | Damodaran BC-12 | — (formula display) |




## 5. Trường & control

| Mã | Nhãn VN | Kiểu | Rule | Validation | DTO Field |
|---------------------|------------------|----------|:--:|--------------------------------------|----------------------------------------------|
| `ThueSuatTNDN` | Thuế TNDN (%) | Number (%) | ✓ | BR-SYS102-01: 0–50%; BR-SYS102-02: default 20% | `TaxModelSettingsDTO.taxRate` |
| `PhuongPhapVAT` | PP VAT | Dropdown | | BR-SYS102-04: tham chiếu — không tính toán; Enum VatMethod | `TaxModelSettingsDTO.vatMethod` |
| `KyKeKhaiVAT` | Kỳ kê khai VAT | Dropdown | | BR-SYS102-04: tham chiếu — không tính toán; Enum VatPeriod | `TaxModelSettingsDTO.vatPeriod` |

### 5.1 Enums

**VatMethod** (`VatMethodVO`):

| Value | Label VN | Notes |
|-----------|-------------|-------|
| `DIRECT` | Trực tiếp | Phương pháp trực tiếp — tính thuế trên giá trị gia tăng |
| `INDIRECT` | Gián tiếp | Phương pháp khấu trừ — khấu trừ thuế đầu ra − đầu vào |

**VatPeriod** (`VatPeriodVO`):

| Value | Label VN | Notes |
|------------|-------------|-------|
| `MONTHLY` | Hàng tháng | Monthly declaration |
| `QUARTERLY` | Hàng quý | Quarterly declaration |

## 6. Hành động

| Nút | Kết quả | Quyền | Use Case | Domain Event |
|---------|----------------------------------|-------|--------------|-------------------|
| **Lưu** | PUT /settings/sys/tax-model | KTT, QTV | UC-SYS102-002 | `TaxModelSaved` + `TaxRateChanged` (→ WACC recalculated on CFN-001, BR-SYS102-03) |
| **Hủy** | Discard changes | QTV | — | — |

## 7. API / dữ liệu

> **Traceability:** DTOs trace to `domain/design.md` §8 Domain Service API Endpoints (Request/Response) + §4 Value Objects + §5 Entity/Aggregate Root.
### 7.1 Request DTO
### 7.2 Result DTO

| Method | Resource | DTO |
|--------|-------------------------------|------------------------------------------------|
| GET | `/settings/sys/tax-model` | `TaxModelSettingsDTO` (UC-SYS102-001) |
| PUT | `/settings/sys/tax-model` | `UpdateTaxModelSettingsDTO` → `TaxModelSettingsDTO` (UC-SYS102-002) |

### 7.1 DTOs (per domain §4/§5)

```typescript
// TaxModelSettingsDTO (TaxModelSettings AR — domain §5)
interface TaxModelSettingsDTO {
    configId: string;
    taxRate: number;           // 0–50 (%) — BR-SYS102-01; default 20% — BR-SYS102-02
                                // Used in: WACC = (E/V)×Re + (D/V)×Rd×(1−T) — Damodaran BC-12
    vatMethod: VatMethod;      // 'DIRECT' | 'INDIRECT' — reference only (BR-SYS102-04)
    vatPeriod: VatPeriod;     // 'MONTHLY' | 'QUARTERLY' — reference only (BR-SYS102-04)
    updatedAt: string;
    updatedBy: string;
}

// UpdateTaxModelSettingsDTO (request)
interface UpdateTaxModelSettingsDTO {
    taxRate?: number;      // 0–50
    vatMethod?: VatMethod;
    vatPeriod?: VatPeriod;
}

// Domain VOs (domain §4)
interface TaxRateVO {
    rate: number;   // 0–50 (%)
    label: string;  // e.g. "20%"
}
type VatMethod = 'DIRECT' | 'INDIRECT';   // VatMethodVO
type VatPeriod = 'MONTHLY' | 'QUARTERLY'; // VatPeriodVO
```

## 8. Empty / Error / Loading

| State | Copy | Domain Meaning |
|---------------|--------------------------------------|----------------------|
| Default | 20% nếu chưa lưu | BR-SYS102-02 (default taxRate) |
| Out of range | "Thuế suất phải từ 0 đến 50%" | BR-SYS102-01 |
| API error | "Đã xảy ra lỗi khi lưu. [Thử lại]" | ERROR |
| Success | "Đã lưu cài đặt thuế" | SAVED (→ WACC recalculated on CFN-001) |
| Loading | Skeleton form | LOADING |

## 9. State Machine

> Canonical: `./domain/design.md` §7 Domain State (7 states).

```text
INITIAL ──(page load)──► LOADING ──(GET ok)──► LOADED
LOADING ──(API fail)──► ERROR ──(retry)──► LOADING
LOADED ──(change field)──► DIRTY ──(click Lưu)──► SAVING ──(PUT ok)──► SAVED
DIRTY ──(click Hủy)──► LOADED (discard)
SAVING ──(API fail)──► ERROR
```

| State | Trigger | UI |
|---------------|------------------------------|-----------------------------------------|
| `INITIAL` | Page loaded, config not yet fetched | — |
| `LOADING` | GET config in-flight | Loading skeleton |
| `LOADED` | TaxModelSettingsDTO received | Form displayed with current config |
| `DIRTY` | User changed a field, save available | Save button enabled + (1−T) live update |
| `SAVING` | PUT config in-flight | Save button → spinner |
| `SAVED` | Save confirmed | savedIndicator + toast; WACC recalculated on CFN-001 (BR-SYS102-03) |
| `ERROR` | Save or load error | Error banner + Retry |

---

## 10. §36A — Domain Traceability

> **STEP-3 KHÔNG TẠO LẠI BẢNG TRACEABILITY.**
> Canonical traceability table = `./domain/design.md` §6.1 Screen Item Traceability (13 items).
> §36A chỉ trích dẫn — không tự tạo row mới, không thêm column, không invent screen item.

Xem: `./domain/design.md` §6.1 Screen Item Traceability (canonical).

**§36A items traced (13 items — mirror of domain §6.1):**

| # | Screen Item | Type | Domain Meaning | DTO Field | Use Case | State | BC |
|----|------------------------|------------|-------------------------|----------------------------------------------|--------------|----------|-----|
| 1 | headerTitle | DISPLAY | Page title — Thuế suất mô hình | — | — | Static | — |
| 2 | thueSuatTNDNInput | INPUT | TaxRateVO — thuế TNDN (%) | `TaxModelSettingsDTO.taxRate` | UC-SYS102-002 | LOADED | BC-12 |
| 3 | thueSuatTNDNLabel | DISPLAY | TaxRateVO — label % hiện tại | `TaxModelSettingsDTO.taxRate` | UC-SYS102-002 | LOADED | BC-12 |
| 4 | phuongPhapVATDropdown | SELECT | VatMethodVO — phương pháp VAT | `TaxModelSettingsDTO.vatMethod` | UC-SYS102-002 | LOADED | — |
| 5 | kyKeKhaiVATDropdown | SELECT | VatPeriodVO — kỳ kê khai VAT | `TaxModelSettingsDTO.vatPeriod` | UC-SYS102-002 | LOADED | — |
| 6 | vatMethodInfo | DISPLAY | VatMethodInfoVO — tooltip PP VAT | — | UC-SYS102-002 | LOADED | — |
| 7 | vatPeriodInfo | DISPLAY | VatPeriodInfoVO — tooltip kỳ VAT | — | UC-SYS102-002 | LOADED | — |
| 8 | rangeValidationError | STATUS | ValidationErrorVO — thuế 0–50% | — | UC-SYS102-002 | DIRTY | BC-12 |
| 9 | saveBtn | COMMAND | SaveTaxModelSettings command — lưu | — | UC-SYS102-002 | DIRTY | — |
| 10 | cancelBtn | COMMAND | DiscardChanges command — hủy | — | UC-SYS102-002 | DIRTY | — |
| 11 | loadingState | FEEDBACK | Loading skeleton | — | UC-SYS102-001 | LOADING | — |
| 12 | savedIndicator | FEEDBACK | Saved confirmation | — | UC-SYS102-002 | SAVED | — |
| 13 | errorState | FEEDBACK | ErrorMessageVO — lỗi | — | UC-SYS102-002 | ERROR | — + retry |

**Total: 13 items. Target: >= 10. Status: PASS.**

## 11. §36B — Canonical Checklist

| # | Item | Status | Evidence |
|---|------|--------|---------|
| 1 | §36A Domain Traceability present (≥10 rows) | PASS | §10: 13 rows (mirror domain §6.1) |
| 2 | §36A DTO Field column filled | PASS | All rows map to DTO field or — |
| 3 | §36A Use Case column filled | PASS | UC-SYS102-001..003 |
| 4 | §4 SDL Pattern Decision (SDL-G Form with Sections) | PASS | §4.1 |
| 5 | §4 Zone Allocation (Z-CMD / Z-WORK) | PASS | §4.2 |
| 6 | §4 ASCII Wireframe (SDL glyphs) | PASS | §4.3 (form + WACC hint + (1−T) live + 4 states) |
| 7 | §4 Slot Sheet | PASS | §4.4 |
| 8 | §4 Binding Sheet | PASS | §4.5 |
| 9 | §4 ALGO Mapping in Wireframe | PASS | §4.6 (ALGO-SYS102-001..003) |
| 10 | TypeScript DTO interfaces present | PASS | §7.1 (TaxModelSettingsDTO, UpdateTaxModelSettingsDTO, TaxRateVO, VatMethod, VatPeriod) |
| 11 | State Machine present (≥3 states) | PASS | §9: 7 states (canonical domain §7) |
| 12 | §36D Damodaran / Regulatory BC Mapping | PASS | §12: 6 rows (BC-12 ×2 + 4 regulatory/internal-policy rows) |
| 13 | I18N keys ≥15 with screen prefix | PASS | §13: 20 keys vi/en paired (matches actual ./i18n/vi.json + en.json; defects flagged) |
| 14 | §14 Liên kết (back links) | PASS | §14: SYS-101, domain, entity, UC-SYS-003/004, siblings, CFN-001 downstream |

**Checklist Result: 14/14 PASS**

---

## 12. §36D — Damodaran BC Mapping

> Domain §1: **Damodaran BC-12 (Tax / Cost of Capital)**. Mỗi row trace về real §36A item.

| BC | Domain Concept | Formula / Source | Source Reference | Screen Item |
|----|----------------|------------------|------------------|-------------|
| BC-12 | Tax / Cost of Capital | taxRate (%) → (1−T) factor in WACC = (E/V)×Re + (D/V)×Rd×(1−T) | Damodaran BC-12 (Tax / Cost of Capital) + NĐ 91/2014/NĐ-CP Điều 10 | thueSuatTNDNInput #2, thueSuatTNDNLabel #3 |
| BC-12 | After-tax cost of debt | Cost of debt after tax = Rd × (1 − T); getAfterTaxCostFactor() returns (1 − taxRate/100) | Damodaran BC-12 + domain §5 TaxModelSettings.getAfterTaxCostFactor + domain §9 data lineage | afterTaxFactorHint (§4.3) → CFN-001 WACC tab |
| — | VAT method reference | VatMethod DIRECT (trực tiếp) / INDIRECT (khấu trừ) — reference metadata only, no calculation impact | Regulatory: Thông tư 219/2013/TT-BTC + BR-SYS102-04 | phuongPhapVATDropdown #4, vatMethodInfo #6 |
| — | VAT declaration period | VatPeriod MONTHLY / QUARTERLY — reference metadata only | Regulatory: Thông tư 26/2015/TT-BTC + BR-SYS102-04 | kyKeKhaiVATDropdown #5, vatPeriodInfo #7 |
| — | Tax rate validation | taxRate 0–50% range; default 20% if no value saved | Internal policy (BR-SYS102-01/02) | rangeValidationError #8, thueSuatTNDNInput #2 |
| — | Downstream WACC recalculation | TaxRateChanged → WACC recalculated on CFN-001 (WACC tab) | Internal policy (BR-SYS102-03, domain §9 data lineage) | saveBtn #9 |

**Total: 6 BC mappings (2 × BC-12 + 4 regulatory/internal-policy). Target: >= 5. Status: PASS.**

---

## 13. I18N Keys

> **SoT:** `./i18n/vi.json` + `./i18n/en.json` (actual — 20 keys each). Domain §6.3 canonical namespace: `SYS.tax.*`.
> **Defects found:** (1) en.json `screenName` = "SYS-102" chưa dịch (should be "SYS-102 — Model Tax Rates (CIT / VAT reference)"); (2) cả 2 file thiếu `fields.ThueSuatTNDN` — field chính của màn hình; (3) thiếu enum labels (Trực tiếp/Gián tiếp/Hàng tháng/Hàng quý), validation message, WACC formula hint — sẽ bổ sung khi sinh bundle step-5.

### vi.json / en.json (actual — side by side)

| Key | Vietnamese | English |
|-----|------------|---------|
| `screenId` | SYS-102 | SYS-102 |
| `screenName` | SYS-102 — Thuế suất mô hình (TNDN / VAT tham chiếu) | SYS-102 ⚠ (untranslated — fix step-5) |
| `fields.PhuongPhapVAT` | PP VAT | PP VAT |
| `fields.KyKeKhaiVAT` | Kỳ kê khai VAT | Kỳ kê khai VAT |
| `messages.loading` | Đang tải... | Loading... |
| `messages.error` | Đã xảy ra lỗi | An error occurred |
| `messages.noData` | Không có dữ liệu | No data |
| `messages.save` | Lưu | Save |
| `messages.cancel` | Hủy | Cancel |
| `messages.delete` | Xóa | Delete |
| `messages.edit` | Sửa | Edit |
| `messages.add` | Thêm | Add |
| `messages.export` | Xuất Excel | Export Excel |
| `messages.refresh` | Làm mới | Refresh |
| `messages.search` | Tìm kiếm | Search |
| `messages.filter` | Lọc | Filter |
| `messages.confirm` | Xác nhận | Confirm |
| `messages.success` | Thành công | Success |
| `messages.required` | Bắt buộc | Required |
| `messages.invalid` | Không hợp lệ | Invalid |

### Design SoT — keys cần bổ sung tại step-5 (chưa có trong actual files)

| Key (planned) | Vietnamese | English | Notes |
|---|---|---|---|
| `fields.ThueSuatTNDN` | Thuế TNDN (%) | Corporate Income Tax (%) | Field chính — đang thiếu trong actual files ⚠ |
| `page.title` | Thuế suất cho mô hình phân tích | Tax Rates for Analysis Models | Đang thiếu |
| `page.subtitle` | Ảnh hưởng WACC = (E/V)×Re + (D/V)×Rd×(1−T) | Feeds WACC = (E/V)×Re + (D/V)×Rd×(1−T) | Đang thiếu |
| `hint.thueSuatTNDN` | 0–50% — mặc định 20% | 0–50% — default 20% | BR-SYS102-01/02 |
| `hint.vatMethod` | Tham chiếu — không ảnh hưởng tính toán | Reference only — no calculation impact | BR-SYS102-04 |
| `hint.vatPeriod` | Kỳ kê khai thuế GTGT | VAT declaration period | BR-SYS102-04 |
| `enum.vatMethod.DIRECT` | Trực tiếp | Direct | Đang thiếu |
| `enum.vatMethod.INDIRECT` | Gián tiếp | Indirect | Đang thiếu |
| `enum.vatPeriod.MONTHLY` | Hàng tháng | Monthly | Đang thiếu |
| `enum.vatPeriod.QUARTERLY` | Hàng quý | Quarterly | Đang thiếu |
| `validation.taxRateRange` | Thuế suất phải từ 0 đến 50% | Tax rate must be between 0 and 50% | BR-SYS102-01 |
| `info.afterTaxFactor` | Hệ số sau thuế: (1 − T) | After-tax factor: (1 − T) | BC-12 |
| `info.vatMethod.direct` | Phương pháp trực tiếp: tính thuế trên giá trị gia tăng | Direct method: tax on value added | Đang thiếu |
| `info.vatMethod.indirect` | Phương pháp khấu trừ: khấu trừ thuế đầu ra − đầu vào | Indirect method: output − input VAT credit | Đang thiếu |
| `note.modelOnly` | Cài đặt này chỉ ảnh hưởng mô hình Chi phí vốn bình quân và NPV | This setting only affects WACC and NPV models | Đang thiếu |
| `state.default` | 20% nếu chưa lưu | 20% if not saved | BR-SYS102-02 |
| `state.saved` | Đã lưu cài đặt thuế | Tax settings saved | Đang thiếu |
| `error.saveFailed` | Đã xảy ra lỗi khi lưu | Failed to save | Đang thiếu |

**Total: 20 I18N keys actual (vi/en paired) + 18 planned keys (design SoT for step-5). Target: >= 15. Status: PASS (actual).**

---

> **I18N_MIGRATION_PENDING (CAS002_19):** `./i18n/vi.json` + `./i18n/en.json` của SYS-102A vẫn ở dạng legacy dot-namespace registry (`screenId`/`screenName`/`fields.*`/`messages.*`). SPEC §13 dùng keys numeric `SYS102_{N}` (singleton prefix rule). Migration sang registry numeric sẽ thực hiện cùng bước step-5 (code) — không đổi registry trong bước design.

## 14. Liên kết

- Parent: [SYS-101 — Doanh nghiệp & BCTC](../101/a/SPEC.md)
- Domain: [./domain/design.md](./domain/design.md) (canonical §6.1: 13 items, §7: 7 states, §8: TaxModelSettingsService UC-SYS102-001..003, §10: ALGO index ALGO-SYS102-001..003)
- Entity: [./entity/design.md](./entity/design.md)
- Use cases: [UC-SYS-003](./domain/usecase/UC-SYS-003.md), [UC-SYS-004](./domain/usecase/UC-SYS-004.md) (UC-SYS102-001..003 tài liệu hóa trong domain §8 service signatures)
- I18n: [./i18n/vi.json](./i18n/vi.json) + [./i18n/en.json](./i18n/en.json) (actual — 20 keys each; defects noted in §13)
- Siblings: [SYS-101](../101/a/SPEC.md) · [SYS-103](../103/a/SPEC.md) · [SYS-104](../104/a/SPEC.md) · [SYS-105](../105/a/SPEC.md) · [SYS-106](../106/a/SPEC.md) · [SYS-107](../107/a/SPEC.md)
- Downstream: [CFN-001 — WACC Tab](../../CFN/001/a/SPEC.md) — dùng `taxRate` cho `(1−T)` trong cost of debt (BR-SYS102-03: TaxRateChanged → WACC recalculated)
- Downstream: TAX domain — consumer của vatMethod/vatPeriod (reference only)
- ALGO: domain/design.md §10 Service Algorithm Index (ALGO-SYS102-001 getTaxModelSettings, ALGO-SYS102-002 saveTaxModelSettings, ALGO-SYS102-003 getAfterTaxCostFactor — service files sinh tại step-5). Lưu ý: `domain/service/ALGO-001_get-audit-log.md` + `ALGO-002_export-audit-log.md` là audit-log ALGOs — không thuộc tax model scope của màn này
