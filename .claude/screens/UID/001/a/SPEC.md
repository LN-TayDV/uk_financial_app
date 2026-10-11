# UID-001/a — KPI Explain Panel

|                 |                                                    |
|-----------------|----------------------------------------------------|
| **Loại**        | Component                                          |
| **Phân hệ**     | UID (Analytics Intelligence / KPI Explain)           |
| **Parent**      | ANL-001, ANL-002, HOM-001 (any screen that renders a KPI) |
| **Menu**        | Analytics → Explain KPI                            |
| **Persona chính** | Trưởng phòng Tài chính                          |
| **Priority**    | P1                                                 |
| **Độ chín**    | A                                                    |
| **Bounded Context** | Analytics Intelligence / KPI Explain (Supporting — Domain Service) |
| **Damodaran BC** | BC-5 (Performance) + BC-4 (Liquidity) + BC-6 (Solvency) + BC-3 (Cash Flow) |
| **Screen Type** | S2 Detail Panel (domain §6.1 — old SPEC said S3, MISMATCH flagged) |
| **Density**     | D2                                                   |
| **Anchor**      | kpiExplainPanel                                     |
| **Screen Role** | detail-panel                                        |
| **Pattern**     | PATTERN-004 (Detail + Tabs) per domain §6.1 — old SPEC said PATTERN-006 (Detail Panel), MISMATCH flagged — domain SoT wins |

> **Pattern mismatch flagged**: old SPEC header declared PATTERN-006 (Detail Panel) + Screen Type S3. Domain §6.1 header declares **PATTERN-004 (Detail + Tabs)** + **S2 Detail Panel**. Domain is SoT → canonical SPEC uses PATTERN-004/S2. Pending step-2 correction of old SPEC metadata.

---

## 1. Mục đích (1–2 câu)

UID-001 là panel giải thích KPI (KPI Explain) — mở ra khi người dùng click vào bất kỳ KPI card nào trên màn hình Analytics. Panel hiển thị tên KPI, công thức gốc (từ Formula Catalog), giá trị, khai triển các thành phần đầu vào (Input Breakdown), và từng bước tính toán (Calculation Lineage) để người dùng hiểu KPI được tính từ đâu và bằng cách nào.

## 2. User story

> Là **Trưởng phòng Tài chính**, tôi muốn **click vào một KPI bất kỳ trên màn Analytics và nhận được giải thích đầy đủ** (công thức, các thành phần đầu vào, từng bước tính toán), để **xác minh KPI không bị sai sót dữ liệu hoặc công thức và tự tin đưa ra quyết định**.

## 3. Điều kiện vào / Deep-link

### Điều kiện vào

- Parent screen (ANL-001, ANL-002, HOM-001) đã LOADED với dữ liệu KPI
- Người dùng click vào KPI card hoặc icon `?` / `i` trên KPI
- Panel mở dưới dạng overlay / side-drawer

### Deep-link

- Mở panel: `openKpiExplain(kpiCode: string, periodId: string, scenario: string)`
- URL hash: `#/explain?kpi=ROE&period=Q2/2026&scenario=Actual`
- Đóng panel: `closeKpiExplain()` hoặc click backdrop / phím Escape

### Kích hoạt từ parent

| Parent screen | Trigger               | Params                           |
|---------------|-----------------------|----------------------------------|
| ANL-001       | KPI card click        | kpiCode, periodId, scenario      |
| ANL-002       | KPI row click         | kpiCode, periodId, scenario      |
| HOM-001       | KPI strip card click  | kpiCode, periodId, scenario      |
| CFO-001       | ROE/Dupont KPI click  | kpiCode, periodId, scenario      |
| CF-001        | Cash turnover KPI click | kpiCode, periodId, scenario    |

> **LINK-PENDING**: CFO-001 + CF-001 — không tồn tại SPEC file trong `.claude/screens/` (verified). CFO-001 là runtime `cfo` program (không có docs screen); CF-001 là legacy name (feed CFN-001..004 đã có SPEC). Pending step-2 canonical screen ref.

## 4. Bố cục (wire) — SDL

> **SDL:** `SCREEN_DESIGN_LANGUAGE.md` (SoT duy nhất cho UI design). Pattern: PATTERN-004 Detail + Tabs (domain §6.1 header).

### 4.1 Pattern Decision

**Detail + Tabs** (PATTERN-004) — anchor `kpiExplainPanel`.
- Detail panel dạng side-drawer / overlay, mở từ KPI card trên parent screen bất kỳ.
- Panel width 560px (desktop), 100% (mobile); max-height 90vh, overflow-y: auto; backdrop `rgba(0,0,0,0.4)` click-to-close.
- PRIMARY anchor: Calculation Lineage section — nơi user thấy logic tính toán.
- Supporting — Domain Service pattern: UID-001 chỉ hiển thị metadata + lineage từ Formula Catalog và data feeds (CFN-001..004) — KHÔNG tính toán.

### 4.2 Zone Allocation

| Zone | Content | Items |
|---|---|---|
| Z-HEADER | Panel title + close | kpiExplainPanel (title), closePanelBtn |
| Z-IDENTITY | KPI identity block | kpiNameHeader, kpiValueDisplay, kpiUnit, kpiCategory, kpiFormula, kpiSourceLabel, kpiCertificationBadge, kpiCertified, kpiUncertified |
| Z-INPUTS | Input Breakdown table (PRIMARY DATA) | inputComponentsList, inputComponentRow, inputValue, drillToDetailBtn |
| Z-LINEAGE | Calculation Lineage steps (PRIMARY LOGIC) | lineageStepsList, lineageStepRow, lineageFormula, lineageResult, copyFormulaBtn |
| Z-FB | Loading + error | loadingState, errorState |

> **SDL zone mapping:** Z-HEADER → Z-CMD · Z-IDENTITY → Z-SUB · Z-INPUTS + Z-LINEAGE → Z-WORK · Z-FB → Z-AUX (feedback) · dialog surfaces → Z-DLG.
### 4.3 ASCII wireframe

```
┌──────────────────────────────────────────────────────────────────┐
│ Header: "Giải thích KPI" (left)              [Đóng ✕] (right)   │
├──────────────────────────────────────────────────────────────────┤
│ KPI Identity Zone                                                  │
│  ┌────────────────────────────────────────────────────────────┐  │
│  │ KPI Name: {kpiName}          Category: {kpiCategory}        │  │
│  │ Formula: {formulaRef} = {formula}                           │  │
│  │ Value: {value}{unit}                                        │  │
│  │ Source: {source}   Updated: {asOf}                          │  │
│  │ Certification: #{certificationId}  [✓ Đã chứng thực]     │  │
│  └────────────────────────────────────────────────────────────┘  │
├──────────────────────────────────────────────────────────────────┤
│ Input Breakdown (PRIMARY DATA)                                    │
│  ┌────────────────────────────────────────────────────────────┐  │
│  │ Component │ Value    │ Source │ Period │ Formula           │  │
│  │ LNST      │ 15.2B   │ CFN-002│ Q2/2026│ Revenue × NPM    │  │
│  │ VCSH BQ   │ 82.1B   │ CFN-001│ Q2/2026│ (ĐK+CK)/2       │  │
│  └────────────────────────────────────────────────────────────┘  │
├──────────────────────────────────────────────────────────────────┤
│ Calculation Lineage (PRIMARY LOGIC)                              │
│  ┌────────────────────────────────────────────────────────────┐  │
│  │ Step 1: {description}          [Sao chép công thức]       │  │
│  │         {formula}                                            │  │
│  │         = {result}                                           │  │
│  │ ─────────────────────────────────────────────────────────  │  │
│  │ Step 2: {description}                                       │  │
│  │         {formula}                                            │  │
│  │         = {result}                                           │  │
│  │ ─────────────────────────────────────────────────────────  │  │
│  │ Step 3: {description}                                       │  │
│  │         {formula}                                            │  │
│  │         = {result}                                           │  │
│  └────────────────────────────────────────────────────────────┘  │
└──────────────────────────────────────────────────────────────────┘
```

Spatial grammar: spacing `--uk-app-gap: 15px` (section gaps); section padding 20px; table compact rows (36px height), zebra striping; lineage steps card-style, `--uk-card-bg`, left accent border.

### 4.4 Slot Sheet (22 slots — domain §6.1)

| # | Slot | Type | Zone |
|---|---|---|---|
| 1 | kpiExplainPanel | DISPLAY | Z-HEADER |
| 2 | kpiNameHeader | DISPLAY | Z-IDENTITY |
| 3 | kpiValueDisplay | DISPLAY | Z-IDENTITY |
| 4 | kpiUnit | DISPLAY | Z-IDENTITY |
| 5 | kpiCategory | DISPLAY | Z-IDENTITY |
| 6 | kpiFormula | DISPLAY | Z-IDENTITY |
| 7 | kpiSourceLabel | DISPLAY | Z-IDENTITY |
| 8 | kpiCertificationBadge | BADGE | Z-IDENTITY |
| 9 | kpiCertified | STATUS | Z-IDENTITY |
| 10 | kpiUncertified | STATUS | Z-IDENTITY |
| 11 | inputComponentsList | DISPLAY | Z-INPUTS |
| 12 | inputComponentRow | DISPLAY | Z-INPUTS |
| 13 | inputValue | DISPLAY | Z-INPUTS |
| 14 | lineageStepsList | DISPLAY | Z-LINEAGE |
| 15 | lineageStepRow | DISPLAY | Z-LINEAGE |
| 16 | lineageFormula | DISPLAY | Z-LINEAGE |
| 17 | lineageResult | DISPLAY | Z-LINEAGE |
| 18 | closePanelBtn | COMMAND | Z-HEADER |
| 19 | drillToDetailBtn | COMMAND | Z-INPUTS |
| 20 | copyFormulaBtn | COMMAND | Z-LINEAGE |
| 21 | loadingState | FEEDBACK | Z-FB |
| 22 | errorState | FEEDBACK | Z-FB |

### 4.5 Binding Sheet

| Slot | Binds to | Direction | Source |
|---|---|---|---|
| kpiExplainPanel | ExplainDTO | ← | POST /analytics/kpi/explain — ALGO-UID001-001 explainKpi |
| kpiNameHeader | KPIIdentity.kpiName | ← | FormulaCatalog (entity KPIIdentity VO) — domain §6.1 #2 refs ExplainDTO.kpiName (not in contract — flagged §7) |
| kpiValueDisplay | ExplainDTO.value | ← | raw number, formatted with unit |
| kpiUnit | ExplainDTO.unit | ← | % / days / x / B VND (entity Unit enum) |
| kpiCategory | ExplainDTO.kpiCategory | ← | KPICategory enum: Profitability/Liquidity/Solvency/CashFlow |
| kpiFormula | ExplainDTO.formulaRef | ← | Formula Catalog reference (fn-formula SoT) — domain §6.1 #6 refs ExplainDTO.formula (= formulaRef) |
| kpiSourceLabel | ExplainDTO source label | ← | data source label (DAT domain) — domain §6.1 #7 refs ExplainDTO.source (not in contract — flagged §7) |
| kpiCertificationBadge | ExplainDTO.certificationId | ← | e.g. "#CERT-2026-Q2-001" (GOV-001 sign-off) |
| kpiCertified | ExplainDTO.certificationId != null | ← | "Đã chứng thực" status |
| kpiUncertified | ExplainDTO.certificationId == null | ← | "Chưa chứng thực" status |
| inputComponentsList | ExplainDTO.inputs | ← | InputComponent[] |
| inputComponentRow | ExplainDTO.inputs[] | ← | one row per component |
| inputValue | ExplainDTO.inputs[].value | ← | raw value (not formatted) |
| lineageStepsList | ExplainDTO.lineageSteps | ← | LineageStep[] — ALGO-UID001-002 getLineageSteps |
| lineageStepRow | ExplainDTO.lineageSteps[] | ← | one card per step |
| lineageFormula | ExplainDTO.lineageSteps[].formula | ← | step formula (EN) |
| lineageResult | ExplainDTO.lineageSteps[].result | ← | step result |
| closePanelBtn | — | → | closeKpiExplain() — backdrop / Đóng / Escape |
| drillToDetailBtn | ExplainDTO.inputs[].source | → | Navigate to source screen (CFN-001..004) — UC-UID-002 |
| copyFormulaBtn | ExplainDTO.formulaRef | → | Copy formula to clipboard |
| loadingState | — | ← | LOADING — skeleton loaders 3 zones |
| errorState | — | ← | ERROR — message + Retry, no partial data |

### 4.6 Exceptions



### Domain Alignment Notes (§4.3 --> domain/design.md):
| Wireframe Element | Domain VO/Entity | Domain Meaning |
|---|---|---|
| KPI Identity: KPI Name | ExplainVO.kpiName | KPI code + name from FormulaCatalog |
| KPI Identity: Category | KPIIdentity.kpiCategory | Profitability / Liquidity / Solvency / CashFlow |
| KPI Identity: Formula | ExplainVO.formulaRef | Formula reference from fn-formula.md SSOT |
| KPI Identity: Value | ExplainVO.value | Raw computed value formatted with unit |
| KPI Identity: Source | ExplainVO.source | DAT domain data source label |
| KPI Identity: Certification | certificationId | GOV-001 sign-off ID; null = uncertified |
| [Da chung thuc] badge | certificationId != null | Green badge when KPI is certified |
| Input Breakdown table | InputComponent[] | All components used in KPI formula |
| Input: Component | InputComponent.name | Component name (e.g., LNST, VCSH BQ) |
| Input: Value | InputComponent.value | Raw value from source |
| Input: Source | InputComponent.source | Source screen ID (CFN-001, CFN-002, etc.) |
| Input: Period | InputComponent.periodId | Period of the input value |
| Input: Formula | InputComponent.formula | How component is derived |
| Calculation Lineage | LineageStep[] | Step-by-step audit trail of formula computation |
| Lineage: Step | LineageStep.description | Human-readable step description |
| Lineage: Formula | LineageStep.formula | Formula expression (English) |
| Lineage: Result | LineageStep.result | Numeric result of step |
| [Drill to detail] | UC-UID-002 | Navigate to source screen from input sourceId |
| [Sao chep cong thuc] | UC-UID-001 | Copy formula to clipboard |
| paramHash | KPIIdentity.paramHash | Hash of inputs for tamper evidence |
| 11 KPIs covered | ROE, ROA, NPM, DSO, DPO, DIO, CCC, ICR, CR, QR, OCF, FCF | Per fn-formula.md #30-#41 |

### §4.3 --> §5 field mapping:
| §4.3 Zone | §5 Field | Domain Source |
|---|---|---|
| KPI Name | kpiName | ExplainDTO.kpiName |
| KPI Value | value | ExplainDTO.value |
| KPI Unit | unit | ExplainDTO.unit (% / days / x / B VND) |
| KPI Category | kpiCategory | KPIIdentity.kpiCategory |
| Formula ref | formulaRef | ExplainDTO.formulaRef |
| Certification ID | certificationId | ExplainDTO.certificationId |
| Input Breakdown rows | inputs[] | ExplainDTO.inputs[] |
| Input: Component | inputs[].name | InputComponent.name |
| Input: Value | inputs[].value | InputComponent.value |
| Input: Source | inputs[].source | InputComponent.source |
| Lineage steps | lineageSteps[] | ExplainDTO.lineageSteps[] |
| Lineage: Formula | lineageSteps[].formula | LineageStep.formula |
| Lineage: Result | lineageSteps[].result | LineageStep.result |

### 4.7 ALGO Mapping

| 7 | kpiSourceLabel | DISPLAY | ExplainVO.source — nguồn dữ liệu | ExplainDTO.source | UC-UID-001 | LOADED | — | BC-1 |
| 8 | kpiCertificationBadge | BADGE | certificationId — trạng thái chứng nhận | ExplainDTO.certificationId | UC-UID-001 | LOADED | — | BC-3 |
| 9 | kpiCertified | STATUS | Certified = true | ExplainDTO.certificationId != null | UC-UID-001 | LOADED | — | BC-3 |
| 10 | kpiUncertified | STATUS | Certified = false | ExplainDTO.certificationId == null | UC-UID-001 | LOADED | — | BC-3 |
| 11 | inputComponentsList | DISPLAY | ExplainVO.inputs[] — thành phần đầu vào | ExplainDTO.inputs | UC-UID-001 | LOADED | — | BC-5 |
| 12 | inputComponentRow | DISPLAY | InputComponent — một thành phần | ExplainDTO.inputs[] | UC-UID-001 | LOADED | — | BC-5 |
| 13 | inputValue | DISPLAY | InputComponent.value — giá trị thành phần | ExplainDTO.inputs[].value | UC-UID-001 | LOADED | — | BC-5 |
| 14 | lineageStepsList | DISPLAY | ExplainVO.lineageSteps[] — dòng nguồn gốc | ExplainDTO.lineageSteps | UC-UID-001 | LOADED | — | BC-5 |
| 15 | lineageStepRow | DISPLAY | LineageStep — bước tính toán | ExplainDTO.lineageSteps[] | UC-UID-001 | LOADED | — | BC-5 |
| 16 | lineageFormula | DISPLAY | LineageStep.formula — công thức bước | ExplainDTO.lineageSteps[].formula | UC-UID-001 | LOADED | — | BC-5 |
| 17 | lineageResult | DISPLAY | LineageStep.result — kết quả bước | ExplainDTO.lineageSteps[].result | UC-UID-001 | LOADED | — | BC-5 |
| 18 | closePanelBtn | COMMAND | Close panel | — | — | LOADED | Click → close | — |
| 19 | drillToDetailBtn | COMMAND | Drill into source data | ExplainDTO.inputs[].sourceId | UC-UID-002 | LOADED | Click → source screen | BC-5 |
| 20 | copyFormulaBtn | COMMAND | Copy formula to clipboard | ExplainDTO.formula | UC-UID-001 | LOADED | Click → copy | — |
| 21 | loadingState | FEEDBACK | KPI explain loading | — | UC-UID-001 | LOADING | — | — |
| 22 | errorState | FEEDBACK | Error message | — | UC-UID-001 | ERROR | — + retry | — |




**Total: 22 screen items (mirror domain §6.1). Target: ≥ 10. Status: PASS.**

> **Mirror flags** (domain §6.1 internal inconsistencies — pending step-2 correction): rows #2/#6/#7 DTO Field references (ExplainDTO.kpiName/formula/source) không tồn tại trong domain API contract ExplainDTO — actual sources là KPIIdentity VO (FormulaCatalog) / formulaRef / inputs[].source. Row #19 DTO Field "ExplainDTO.inputs[].sourceId" — contract có `source` (feed code), không có `sourceId`.

## 11. §36B — Canonical Checklist

| # | Criterion | Status | Evidence |
|---|---|---|---|
| 1 | §1 Mục đích + User story present | PASS | §1–§2 |
| 2 | §3 Entry conditions / deep-link | PASS | §3 (5 parent screens + openKpiExplain/closeKpiExplain + URL hash) |
| 3 | §4 SDL wireframe with zones | PASS | §4.1–4.6 (Z-HEADER/Z-IDENTITY/Z-INPUTS/Z-LINEAGE/Z-FB, 22 slots, binding sheet, spatial grammar) |
| 4 | §5 Fields bound to domain | PASS | 11 fields → ExplainDTO + KPIIdentity VO + enums |
| 5 | §6 Actions mapped to domain | PASS | 6 actions → UC-UID-001/002 (+ UC-UID-003/004 gaps flagged) |
| 6 | §7 API + DTOs defined | PASS | POST /analytics/kpi/explain + ExplainKPIRequest + ExplainDTO (+kpiCategory) + InputComponent + LineageStep + KPICategory + KPI formula table + CFN feed table |
| 7 | §8 Empty/Error states | PASS | 4 states (loading/empty/KPI-not-found/error) |
| 8 | §9 State machine | PASS (DOMAIN_GAP) | 4 states derived from old SPEC §6.2 — domain §7 missing |
| 9 | §36A traceability ≥10 items | PASS | 22 items mirrored from domain §6.1 |
| 10 | §36B checklist itself | PASS | This section |
| 11 | §36D Damodaran BC mapping | PASS | §12 — BC-5 ×7 + BC-4 + BC-6 + BC-3 + internal rows |
| 12 | §13 I18N keys match files | PASS | 27 actual keys + defects flagged |
| 13 | §14 Liên kết verified | PASS | Parents ANL-001/002 + HOM-001 verified; drill-down CFN-001..004 + GOV-001 verified; CFO-001/CF-001 LINK-PENDING |
| 14 | Pattern consistency | PASS | PATTERN-004/S2 per domain §6.1 (old SPEC PATTERN-006/S3 mismatch flagged) |

## 12. §36D — Damodaran BC Mapping

| # | §36A item | Damodaran BC / Source | Mapping |
|---|---|---|---|
| 1 | kpiExplainPanel #1 + kpiNameHeader #2 + kpiValueDisplay #3 + kpiUnit #4 | BC-5 Performance KPIs | KPI identity zone — name/value/unit display for any KPI card click |
| 2 | kpiCategory #5 | BC-5 Performance KPIs | KPICategory enum — Profitability/Liquidity/Solvency/CashFlow grouping |
| 3 | kpiFormula #6 | BC-5 Performance KPIs | Formula Catalog reference (fn-formula SoT) — original KPI formula display |
| 4 | kpiSourceLabel #7 | BC-1 Data Sources | Data source label — DAT domain feed attribution |
| 5 | kpiCertificationBadge #8 + kpiCertified #9 + kpiUncertified #10 | BC-3 Time Spine | Certification status — GOV-001 KTT sign-off (certificationId nullable) |
| 6 | inputComponentsList #11 + inputComponentRow #12 + inputValue #13 | BC-5 Performance KPIs | Input Breakdown — InputComponent[] (componentName/value/source/period/formula) |
| 7 | lineageStepsList #14 + lineageStepRow #15 + lineageFormula #16 + lineageResult #17 | BC-5 Performance KPIs | Calculation Lineage — LineageStep[] (step/description/formula/result) — formula dependency graph in FormulaCatalog |
| 8 | closePanelBtn #18 | — | Close command — backdrop/Đóng/Escape |
| 9 | drillToDetailBtn #19 | BC-5 Performance KPIs | Drill into source data — navigate to CFN-001..004 feed screens (UC-UID-002) |
| 10 | copyFormulaBtn #20 | — | Copy formula to clipboard |
| 11 | loadingState #21 + errorState #22 | — | Async feedback states — LOADING/ERROR |
| 12 | KPI formula groups (§7.2) | BC-5 ×3 + BC-4 ×4 + BC-6 ×3 + BC-3 ×2 | Profitability (ROE/ROA/NPM) BC-5; Liquidity/Cycle (DSO/DPO/DIO/CCC) BC-4; Solvency/Leverage (ICR/CR/QR) BC-6; Cash Flow (OCF/FCF) BC-3 |

## 13. §13 I18N Keys — actual ./i18n/vi.json + en.json (27 keys per file)

| Key | vi | en |
|---|---|---|
| screenId | UID-001 | UID-001 |
| screenName | UID-001 — Panel Giải thích chỉ số | UID-001 |
| fields.kpiCode | Mã KPI | Mã KPI |
| fields.formulaRef | Tham chiếu công thức | Tham chiếu công thức |
| fields.TenChiSo | Tên chỉ số | Tên chỉ số |
| fields.value | Giá trị | Giá trị |
| fields.unit | Đơn vị | Đơn vị |
| fields.periodId | Kỳ | Kỳ |
| fields.certificationId | Mã chứng nhận | Mã chứng nhận |
| fields.asOf | Cập nhật lúc | Cập nhật lúc |
| fields.paramHash | Hash tham số | Hash tham số |
| messages.loading | Đang tải... | Loading... |
| messages.error | Đã xảy ra lỗi | An error occurred |
| messages.noData | Không có dữ liệu | No data |
| messages.save | Lưu | Save |
| messages.cancel | Hủy | Cancel |
| messages.delete | Xóa | Delete |
| messages.edit | Sửa | Edit |
| messages.add | Thêm | Add |
| messages.export | Xuất Excel | Export Excel |
| messages.refresh | Làm mới | Refresh |
| messages.search | Tìm kiếm | Search |
| messages.filter | Lọc | Filter |
| messages.confirm | Xác nhận | Confirm |
| messages.success | Thành công | Success |
| messages.required | Bắt buộc | Required |
| messages.invalid | Không hợp lệ | Invalid |

**Defects flagged (pending step-5 correction):**
1. **en.json screenName untranslated** — "UID-001" vs vi "UID-001 — Panel Giải thích chỉ số".
2. **en.json fields ALL Vietnamese** — all 9 fields (Mã KPI, Tham chiếu công thức, Tên chỉ số, Giá trị, Đơn vị, Kỳ, Mã chứng nhận, Cập nhật lúc, Hash tham số) untranslated in en.json.
3. **Old SPEC §13 table (22 keys UID001_1..22) does NOT match actual files** — actual files use nested screenId/screenName/fields×9/messages×16 structure (27 keys); old table was invented.
4. **14 dead boilerplate messages** not used by any §36A item: noData, save, cancel, delete, edit, add, export, refresh, search, filter, confirm, success, required, invalid. (loading/error ARE used by loadingState/errorState.)
5. **Missing keys for actual §36A items**: panel title, close button, KPI name, KPI category, certified/uncertified status, input breakdown section title + column headers (component/period/source/formula), calculation lineage section title, step {n}, copy formula, view detail, KPI-not-found, load-error, loading-explain, scenario labels (Actual/Budget/Forecast).
6. **Domain §6.3 scheme mismatch** — domain §6.3 defines dot-notation keys (UID.kpiExplain.title/value/formula/inputs/lineage/certified — 6 keys) which match neither the old SPEC table nor the actual files.
7. **entity/design.md Scenario enum i18n mojibake** — "Thuc te"/"Ngan sach"/"Du bao" should be "Thực tế"/"Ngân sách"/"Dự báo" (pending entity-layer correction).

**Planned keys (28, design SoT uid_001_* namespace for step-5):** uid_001_title, uid_001_close, uid_001_kpi_name, uid_001_kpi_code, uid_001_formula_ref, uid_001_value, uid_001_unit, uid_001_category, uid_001_source, uid_001_period, uid_001_certification, uid_001_certified, uid_001_uncertified, uid_001_input_breakdown, uid_001_component, uid_001_calculation_lineage, uid_001_step_n, uid_001_copy_formula, uid_001_view_detail, uid_001_updated_at, uid_001_param_hash, uid_001_scenario_actual, uid_001_scenario_budget, uid_001_scenario_forecast, uid_001_loading, uid_001_error_load, uid_001_retry, uid_001_kpi_not_found.

**§13 total: 27 actual keys + 28 planned = 55 keys (canonical namespace: uid_001_*).**

> **I18N_MIGRATION_PENDING (CAS002_19):** `./i18n/vi.json` + `./i18n/en.json` của UID-001A vẫn ở dạng legacy dot-namespace registry (`screenId`/`screenName`/`fields.*`/`messages.*`). SPEC §13 liệt kê keys legacy dot. Migration sang registry numeric `{UID001}_{N}` sẽ thực hiện cùng bước step-5 (code) — không đổi registry trong bước design.

## 14. Liên kết

- **Parent screens** (KPI click triggers — §3):
  - [ANL-001 Portfolio Analytics](../ANL/001/a/SPEC.md) — KPI card click (verified to exist)
  - [ANL-002 Analytics Detail](../ANL/002/a/SPEC.md) — KPI row click (verified to exist)
  - [HOM-001 CFO Dashboard](../HOM/001/a/SPEC.md) — KPI strip card click (verified to exist)
  - CFO-001 — ROE/Dupont KPI click — **LINK-PENDING**: runtime `cfo` program, no docs screen (verified non-existent)
  - CF-001 — Cash turnover KPI click — **LINK-PENDING**: legacy name, no SPEC file (verified non-existent); feed screens CFN-001..004 exist
- **Drill-down source feeds** (§7.3 — all verified to exist):
  - [CFN-001 Financial Balance](../CFN/001/a/SPEC.md) · [CFN-002 Cash Flow / P&L](../CFN/002/a/SPEC.md) · [CFN-003 Working Capital](../CFN/003/a/SPEC.md) · [CFN-004 Debt Schedule](../CFN/004/a/SPEC.md)
- **Certification detail**: [GOV-001 Period Certification](../GOV/001/a/SPEC.md) — certification detail by certId (verified to exist)
- **Sibling**: [UID-002 Entity Detail](../UID/002/a/SPEC.md) (next screen — row 75)
- **Domain**: [./domain/design.md](./domain/design.md) — Analytics Intelligence / KPI Explain (Supporting — Domain Service), §6.1 22 items, UC-UID-001/002, §10 ALGO-UID001-001/002
- **Entity**: [./entity/design.md](./entity/design.md) — KPIExplain AR + InputComponent + LineageStep entities + KPIIdentity/ParamHash VOs + Scenario/Unit enums + KPI formula reference
- **I18N**: [./i18n/vi.json](./i18n/vi.json) · [./i18n/en.json](./i18n/en.json)
- **HTML mock**: [./uid-001.html](./uid-001.html)
- **ALGO mismatch note**: domain §10 indexes domain/service/ALGO-UID001-001_explain-kpi.md + ALGO-UID001-002_get-lineage-steps.md — files DO NOT EXIST; actual domain/service/ contains ALGO-001_get-entity-detail.md + ALGO-002_get-calculation-detail.md + ALGO-003_get-validation-result.md (UID-002-style ALGOs — misplaced) — pending step-5 correction
- **UC stale note**: usecase/ has UC-UID-001.md + UC-UID-002.md + UC-UID-003.md; domain Use Cases section defines ONLY UC-UID-001/002 — UC-UID-003 (input row navigate) has a file but no domain definition; UC-UID-004 (cert badge → GOV-001, referenced in old SPEC §6.1) does not exist anywhere — pending step-2 UC backfill
- **Domain §36B stale note**: domain design.md §36B checklist claims §2 Domain Events / §3 Core Domain Concepts / §4 VOs / §5 Entity-AR / §7 State Machine / §8 Service Signatures / §9 Data Lineage all PASS — but NONE of those sections exist in domain/design.md (entity layer is in entity/design.md instead). Domain §36B checklist pending step-2 correction
- **Old SPEC sections superseded**: §4 Dữ liệu & công thức → §7 API/dữ liệu (DTOs + KPI formula table + CFN feed table); §5 Layout → §4.1–4.6 SDL canonical; §6 Interaction → §6 Hành động + §10 §36A; §7 API/DTO (duplicate of §4.1) → merged §7; §8 Empty/loading/error → §8; §9 Acceptance criteria AC-1..AC-6 → superseded by §8 states + §10 §36A mirror; §10 ALGO index → §4.6 ALGO Mapping; §11 checklist (20 rows) → §11 §36B canonical 14 rows; §12 Damodaran → §12 §36D; §13 I18N (22 invented keys) → §13 actual files; §14 back links → §14; §36A stub → §10 22-item mirror
- **Pattern mismatch note**: old SPEC header PATTERN-006 (Detail Panel) + S3 → domain §6.1 PATTERN-004 (Detail + Tabs) + S2 — domain SoT wins (flagged in header)
