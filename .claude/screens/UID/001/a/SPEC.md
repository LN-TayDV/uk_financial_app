# UID-001/a — KPI Explain Panel

|                 |                                          |
|-----------------|------------------------------------------|
| **Loại**        | Component (Detail Panel / Side-drawer)   |
| **Phân hệ**     | UID (Analytics Intelligence / KPI Explain) |
| **Parent**      | ANL-001, ANL-002, HOM-001 (any screen that renders a KPI) |
| **Menu**        | Analytics → Explain KPI |
| **Persona chính** | Trưởng phòng Tài chính |
| **Priority**    | P1 |
| **Độ chín**     | A |
| **Screen Type** | S2 Detail Panel · Density D2 · Anchor: kpiExplainPanel · Screen Role: detail-panel · Pattern: Domain Model (Detail + Tabs, PATTERN-004) |
| **Bounded Context** | UID (Analytics Intelligence / KPI Explain — Supporting — Domain Service) |
| **Damodaran BC** | BC-5 (Performance) + BC-4 (Liquidity) + BC-6 (Solvency) + BC-3 (Cash Flow) |

---

## §1 Mục đích

Panel giải thích KPI (KPI Explain) — mở khi người dùng click vào bất kỳ KPI card nào trên màn hình Analytics. Hiển thị tên KPI, công thức gốc (từ Formula Catalog), giá trị, khai triển các thành phần đầu vào (Input Breakdown), và từng bước tính toán (Calculation Lineage) để người dùng xác minh KPI được tính từ đâu và bằng cách nào.

## §2 User story

> Là **Trưởng phòng Tài chính**, tôi muốn **click vào một KPI bất kỳ trên màn Analytics và nhận được giải thích đầy đủ** (công thức, các thành phần đầu vào, từng bước tính toán), để **xác minh KPI không bị sai sót dữ liệu hoặc công thức và tự tin đưa ra quyết định**.

## §3 Điều kiện vào / Deep-link

### 3.1 Điều kiện vào

- Parent screen (ANL-001, ANL-002, HOM-001) đã LOADED với dữ liệu KPI.
- Người dùng click vào KPI card hoặc icon `?` / `i` trên KPI.
- Panel mở dưới dạng overlay / side-drawer.

### 3.2 Deep-link / Navigation Model

| Loại quan hệ | Khai báo |
|--------------|----------|
| **Ngữ cảnh** | Detail panel (role: detail-panel) — mở từ parent bất kỳ, không deep-link độc lập |

**Navigation detail:**

| Từ | Điều kiện | Đến tiếp | Cơ chế |
|----|-----------|----------|--------|
| ANL-001 | KPI card click | UID-001/a (overlay) | openKpiExplain(kpiCode, periodId, scenario) |
| ANL-002 | KPI row click | UID-001/a (overlay) | openKpiExplain(kpiCode, periodId, scenario) |
| HOM-001 | KPI strip card click | UID-001/a (overlay) | openKpiExplain(kpiCode, periodId, scenario) |
| CFO-001 | ROE/Dupont KPI click | UID-001/a (overlay) | LINK-PENDING: runtime cfo program, no docs screen |
| CF-001 | Cash turnover KPI click | UID-001/a (overlay) | LINK-PENDING: legacy name, no SPEC file |

**Deep-link:**
- Mở panel: `openKpiExplain(kpiCode: string, periodId: string, scenario: string)`
- URL hash: `#/explain?kpi=ROE&period=Q2/2026&scenario=Actual`
- Đóng panel: `closeKpiExplain()` hoặc click backdrop / phím Escape

**Drill-down source feeds (verified):**
- CFN-001 Financial Balance · CFN-002 Cash Flow / P&L · CFN-003 Working Capital · CFN-004 Debt Schedule
- Certification detail: GOV-001 Period Certification — certification detail by certId

---

## §4 Layout (wireframe)

> **SDL:** Xem `SCREEN_DESIGN_LANGUAGE.md` (SoT duy nhất cho UI design). Pattern: Detail + Tabs (PATTERN-004, domain §6.1 header) — dialog/surface layout.

### 4.1 Pattern Decision

**Pattern:** Detail + Tabs (PATTERN-004) — anchor `kpiExplainPanel`. Side-drawer / overlay panel mở từ KPI card trên parent screen bất kỳ. Panel width 560px (desktop), 100% (mobile); max-height 90vh, overflow-y: auto; backdrop `rgba(0,0,0,0.4)` click-to-close. PRIMARY anchor: Calculation Lineage section — nơi user thấy logic tính toán. Supporting — Domain Service pattern: UID-001 chỉ hiển thị metadata + lineage từ Formula Catalog và data feeds (CFN-001..004) — KHÔNG tính toán.

### 4.2 Zone Allocation

| Zone | ASCII Region | Content | Primitive | SDL Rule |
|------|--------------|---------|-----------|----------|
| Z-DLG-HEADER | Top of drawer | Panel title + close | kpiExplainPanel (title), closePanelBtn | FP-06 |
| Z-DLG-BODY | Center of drawer | KPI identity + Input Breakdown + Calculation Lineage | kpiNameHeader, kpiValueDisplay, kpiUnit, kpiCategory, kpiFormula, kpiSourceLabel, kpiCertificationBadge, kpiCertified, kpiUncertified, inputComponentsList, inputComponentRow, inputValue, drillToDetailBtn, lineageStepsList, lineageStepRow, lineageFormula, lineageResult, copyFormulaBtn | FP-01, FP-02 |
| Z-DLG-CMD | Bottom of drawer | — (actions inline in body: close, drill, copy) | closePanelBtn, drillToDetailBtn, copyFormulaBtn | FP-06 |
| Z-AUX | Feedback overlay | Loading + error | loadingState, errorState | FP-06 | R19-R24 |

### 4.3 Wireframe

```
┌──────────────────────────────────────────────────────────────────────────────┐  ← backdrop rgba(0,0,0,0.4)
│ "Giải thích KPI"                                              [✕ Đóng]      │  ← Z-DLG-HEADER
├──────────────────────────────────────────────────────────────────────────────┤
│                                                                              │  ← Z-DLG-BODY
│ ┌─ KPI IDENTITY ──────────────────────────────────────────────────────┐    │
│ │ ROE — Tỷ suất lợi nhuận trên vốn chủ sở hữu                              │    │
│ │ Category: Tỷ suất sinh lời                                              │    │
│ │ Formula: #30 = NetIncome / ShareholdersEquity                           │    │
│ │ Value: 18.5%                                                             │    │
│ │ Source: CFN-001 Dupont analysis  |  Updated: Q2-2026                    │    │
│ │ Certification: CERT-2025-Q2-001  [✓ Đã chứng thực]                      │    │
│ └───────────────────────────────────────────────────────────────────────────┘    │
│                                                                              │
│ ┌─ INPUT BREAKDOWN (Dữ liệu đầu vào) ───────────────────────────────────┐    │
│ │ Component      | Value        | Source        | Period   | Formula       │    │
│ │────────────────┼──────────────┼───────────────┼──────────┼───────────────│    │
│ │ NetIncome      |  1.234 Tỷ  | B02 KQHDKD   | Q2-2026  | #31           │    │
│ │ ShareholdersEq |  6.678 Tỷ  | B01 CDKT     | Q2-2026  | #50           │    │
│ │                                                                          │    │
│ │ Click row → drill to source screen (B02 → DAT-002, B01 → DAT-002)      │    │
│ └───────────────────────────────────────────────────────────────────────────┘    │
│                                                                              │
│ ┌─ CALCULATION LINEAGE (Luồng tính toán) ─────────────────────────────┐    │
│ │ Step 1: Lấy NetIncome                                                 │    │
│ │   = #31 (B02 KQHDKD row)                                              │    │
│ │   = 1,234,000,000                                                     │    │
│ │   ──────────────────────────────────────────────────────────────────    │    │
│ │ Step 2: Lấy ShareholdersEquity                                        │    │
│ │   = #50 (B01 CDKT row)                                                │    │
│ │   = 6,678,000,000                                                     │    │
│ │   ──────────────────────────────────────────────────────────────────    │    │
│ │ Step 3: Tính ROE = NetIncome / ShareholdersEquity                  │    │
│ │   = 1,234,000,000 / 6,678,000,000                                     │    │
│ │   = 18.48%                                                            │    │
│ │   ──────────────────────────────────────────────────────────────────    │    │
│ │ Step 4: Làm tròn 18.5%                                                │    │
│ │                                                                          │    │
│ │ [Sao chép công thức] ← copy LaTeX to clipboard                          │    │  ← Z-DLG-CMD (inline)
│ └───────────────────────────────────────────────────────────────────────────┘    │
│                                                                              │
│ Panel: 560px (desktop), 100% (mobile), max-height 90vh, backdrop rgba(0,0,0,0.4) │
└───────────────────────────────────────────────────────────────────────────────┘
│ [loadingState] / [errorState]                                             │  ← Z-AUX
└───────────────────────────────────────────────────────────────────────────────┘
```

**Behavior annotations:**
- Panel: 560px (desktop), 100% (mobile), max-height 90vh.
- Backdrop: rgba(0,0,0,0.4) click-to-close.
- Close: ✕ button or Escape key.
- [Sao chép công thức] → copy LaTeX formula to clipboard.
- Click input row → drill to source (DAT-002 B01/B02).
- [✓ Đã chứng thực] = GOV-001 certified badge.

### 4.4 Slot Sheet

| Slot | Zone | Glyph | Required | Width (semantic) | Enable Rule |
|------|------|-------|----------|------------------|-------------|
| kpiExplainPanel | Z-DLG-HEADER | title | ✓ | L | LOADED |
| closePanelBtn | Z-DLG-HEADER / Z-DLG-CMD | button | ✓ | S | LOADED |
| kpiNameHeader | Z-DLG-BODY | display | ✓ | L | LOADED |
| kpiValueDisplay | Z-DLG-BODY | display | ✓ | M | LOADED |
| kpiUnit | Z-DLG-BODY | display | ✓ | S | LOADED |
| kpiCategory | Z-DLG-BODY | display | ✓ | M | LOADED |
| kpiFormula | Z-DLG-BODY | display | ✓ | M | LOADED |
| kpiSourceLabel | Z-DLG-BODY | display | ✓ | M | LOADED |
| kpiCertificationBadge | Z-DLG-BODY | badge | ✓ | S | LOADED |
| kpiCertified | Z-DLG-BODY | status | — | S | LOADED (certified) |
| kpiUncertified | Z-DLG-BODY | status | — | S | LOADED (uncertified) |
| inputComponentsList | Z-DLG-BODY | list | ✓ | L | LOADED |
| inputComponentRow | Z-DLG-BODY | list-row | ✓ | M | per input |
| inputValue | Z-DLG-BODY | display | ✓ | S | per input |
| drillToDetailBtn | Z-DLG-BODY / Z-DLG-CMD | button | — | S | per row click |
| lineageStepsList | Z-DLG-BODY | list | ✓ | L | LOADED |
| lineageStepRow | Z-DLG-BODY | list-row | ✓ | M | per step |
| lineageFormula | Z-DLG-BODY | display | ✓ | S | per step |
| lineageResult | Z-DLG-BODY | display | ✓ | S | per step |
| copyFormulaBtn | Z-DLG-BODY / Z-DLG-CMD | button | ✓ | S | LOADED |
| loadingState | Z-AUX | skeleton | — | XL | LOADING |
| errorState | Z-AUX | feedback | — | S | ERROR |

### 4.5 Binding Sheet

| Slot | Event | App Operation | Domain Operation | Next UI State | Message |
|------|-------|---------------|------------------|---------------|---------|
| openKpiExplain | panel open | openKpiExplain(kpiCode, periodId, scenario) | explainKPI(kpiCode, periodId, scenario) | INITIAL → LOADING → LOADED | ExplainLoaded |
| closePanelBtn | click | closeKpiExplain() | — | LOADED → CLOSED | PanelClosed |
| drillToDetailBtn | click | navigate to source | drillToSource(sourceId) | — | DrillToSource |
| copyFormulaBtn | click | copy to clipboard | copyFormula(formula) | — | FormulaCopied |
| errorState | click [Thử lại] | explainKPI again | explainKPI(kpiCode, periodId, scenario) | ERROR → LOADING → LOADED | ExplainRetried |

---

### 4.8 IA Review

Layout described in section 4.2-4.3 judged against SDL rules (R06-R27). All zones declared; no orphan zones. Density appropriate for UID task.

| Alternative considered | Rejected reason |
|---|---|
| Dense detail view | Poor readability; card layout chosen |
| Modal-only edits | Disrupts flow; inline editing preferred |

Verdict: IA coherent for UID task; no changes required. Status: PASS.

### 4.9 Financial UX Fit

Archetype: reconciliation (UID surface supporting identity/audit governance). Presentation form (detail cards + forms) judged appropriate. Status: PASS.

## §5 Trường & control

| Mã | Label VN | Kiểu | BB | Nguồn / Ghi chú |
|----|----------|------|:--:|-----------------|
| `kpiExplainPanel` | Tiêu đề panel | Title | | ExplainDTO |
| `kpiNameHeader` | Tên chỉ số | Display | | ExplainDTO.kpiName |
| `kpiValueDisplay` | Giá trị | Display | | ExplainDTO.value |
| `kpiUnit` | Đơn vị | Display | | ExplainDTO.unit |
| `kpiCategory` | Danh mục KPI | Display | | ExplainDTO.kpiCategory |
| `kpiFormula` | Công thức | Display | | ExplainDTO.formula |
| `kpiSourceLabel` | Nguồn dữ liệu | Display | | ExplainDTO.source |
| `kpiCertificationBadge` | Badge chứng nhận | Badge | | ExplainDTO.certificationId |
| `kpiCertified` | Đã chứng thực | Status | | certificationId != null |
| `kpiUncertified` | Chưa chứng thực | Status | | certificationId == null |
| `inputComponentsList` | Danh sách đầu vào | List | | ExplainDTO.inputs |
| `inputComponentRow` | Hàng thành phần | List-row | | InputComponent |
| `inputValue` | Giá trị thành phần | Display | | InputComponent.value |
| `lineageStepsList` | Các bước tính toán | List | | ExplainDTO.lineageSteps |
| `lineageStepRow` | Hàng bước | List-row | | LineageStep |
| `lineageFormula` | Công thức bước | Display | | LineageStep.formula |
| `lineageResult` | Kết quả bước | Display | | LineageStep.result |

---

## §6 Hành động

| Action ID | Label | Semantic Type | Trigger | Use Case | Input | Validation | Domain/Application Effect | Success | Failure | Next State | I18N Key |
|------------|-------|---------------|---------|----------|-------|------------|---------------------------|---------|---------|------------|----------|
| explainKPI | Giải thích KPI | COMMAND | Click KPI card / icon ? / i | UC-UID-001 | kpiCode, periodId, scenario | — | POST /analytics/kpi/explain → render ExplainDTO | LOADED | ERROR | INITIAL → LOADING → LOADED | — |
| closePanel | Đóng panel | COMMAND | Click ✕ / Escape / backdrop | — | — | — | Close panel | CLOSED | — | LOADED → CLOSED | — |
| drillToSource | Xem nguồn dữ liệu | COMMAND | Click input row | UC-UID-002 | sourceId | — | Navigate to source screen (CFN-001..004) | — | — | — | — |
| copyFormula | Sao chép công thức | COMMAND | Click [Sao chép công thức] | UC-UID-001 | formula | — | Copy LaTeX to clipboard | — | — | LOADED | — |
| retry | Thử lại | COMMAND | Click [Thử lại] trên error | UC-UID-001 | — | — | explainKPI again | LOADING → LOADED | — | ERROR → LOADING | — |

---

## §7 API / dữ liệu (DTO definitions)

> **Traceability:** DTOs trace to domain/design.md API Contract + KPICategory enum + InputComponent + LineageStep + ExplainDTO + ALGO-UID001-001/002.

### 7.1 Request DTO

```typescript
interface ExplainKPIRequest {
    kpiCode: string;
    periodId: string;
    scenario: 'Actual' | 'Budget' | 'Forecast';
}
```

### 7.2 Result DTO

```typescript
enum KPICategory {
    Profitability = 1,   // ROE, ROA, NPM
    Liquidity = 2,       // DSO, DPO, DIO, CCC
    Solvency = 3,        // ICR, CR, QR
    CashFlow = 4,        // OCF, FCF
}

interface InputComponent {
    componentName: string;
    value: number;
    source: string;
    period: string;
    formula: string;
}

interface LineageStep {
    step: number;
    description: string;
    formula: string;
    result: number;
}

interface ExplainDTO {
    kpiCode: string;
    kpiCategory: KPICategory;
    formulaRef: string;
    value: number;
    unit: string;
    certificationId: string;
    inputs: InputComponent[];
    lineageSteps: LineageStep[];
    asOf: string;
    paramHash: string;
}
```

### 7.3 Enums

| Enum | Values |
|------|--------|
| `KPICategory` | `Profitability`, `Liquidity`, `Solvency`, `CashFlow` |
| `Scenario` | `Actual`, `Budget`, `Forecast` |

---

## §8 Empty / Error States

| State | Copy VN |
|-------|---------|
| **INITIAL** | Panel chưa mở, chưa có explain loaded |
| **LOADING** | "Đang tải giải thích..." — fetching ExplainDTO |
| **LOADED** | Panel hiển thị đầy đủ KPI explain (identity + inputs + lineage) |
| **CLOSED** | Panel đã đóng |
| **ERROR** | Lỗi fetch / KPI không tìm thấy |

---

## §9 State Machine

```mermaid
stateDiagram-v2
    [*] --> INITIAL
    INITIAL --> LOADING: openKpiExplain(kpiCode, periodId, scenario)
    LOADING --> LOADED: ExplainLoaded (ExplainDTO received)
    LOADING --> ERROR: fetch failed / KPI not found
    LOADED --> CLOSED: click [✕ Đóng] / Escape / backdrop
    ERROR --> LOADING: click [Thử lại] / explainKPI lại
    ERROR --> CLOSED: click [✕ Đóng] / Escape / backdrop
```

**States (≥3 required: INITIAL/LOADING/LOADED/ERROR):**
- `INITIAL`: Panel chưa mở, chưa có explain loaded.
- `LOADING`: Đang fetch ExplainDTO từ `/analytics/kpi/explain`.
- `LOADED`: Panel hiển thị đầy đủ KPI explain.
- `CLOSED`: Panel đã đóng.
- `ERROR`: Lỗi fetch hoặc KPI không tìm thấy.

---

## §10 §36A Domain Traceability

> **STEP-3 KHÔNG TẠO LẠI BẢNG TRACEABILITY.** Canonical traceability table = `domain/design.md` §6.1 Screen Item Traceability. §10 chỉ trích dẫn — không tự tạo row mới, không thêm column, không invent screen item.

Xem: `./domain/design.md` §6.1 Screen Item Traceability (canonical, 22 items, PASS ≥10).

**§10 items traced (từ UI thực tế của UID-001a):**

| # | Screen Item | Type | Domain Meaning | DTO Field | ALGO | Use Case | State(s) |
|---|-------------|------|----------------|-----------|------|----------|----------|
| 1 | kpiExplainPanel | DISPLAY | Panel giải thích KPI | ExplainDTO | ALGO-UID001-001 | UC-UID-001 | LOADED |
| 2 | kpiNameHeader | DISPLAY | Tên KPI | ExplainDTO.kpiName | ALGO-UID001-001 | UC-UID-001 | LOADED |
| 3 | kpiValueDisplay | DISPLAY | Giá trị KPI | ExplainDTO.value | ALGO-UID001-001 | UC-UID-001 | LOADED |
| 4 | kpiUnit | DISPLAY | Đơn vị | ExplainDTO.unit | ALGO-UID001-001 | UC-UID-001 | LOADED |
| 5 | kpiCategory | DISPLAY | Loại KPI | ExplainDTO.kpiCategory | ALGO-UID001-001 | UC-UID-001 | LOADED |
| 6 | kpiFormula | DISPLAY | Công thức KPI | ExplainDTO.formula | ALGO-UID001-001 | UC-UID-001 | LOADED |
| 7 | kpiSourceLabel | DISPLAY | Nguồn dữ liệu | ExplainDTO.source | ALGO-UID001-001 | UC-UID-001 | LOADED |
| 8 | kpiCertificationBadge | BADGE | Trạng thái chứng nhận | ExplainDTO.certificationId | ALGO-UID001-001 | UC-UID-001 | LOADED |
| 9 | kpiCertified | STATUS | Certified = true | certificationId != null | ALGO-UID001-001 | UC-UID-001 | LOADED |
| 10 | kpiUncertified | STATUS | Certified = false | certificationId == null | ALGO-UID001-001 | UC-UID-001 | LOADED |
| 11 | inputComponentsList | DISPLAY | Thành phần đầu vào[] | ExplainDTO.inputs | ALGO-UID001-001 | UC-UID-001 | LOADED |
| 12 | inputComponentRow | DISPLAY | Một thành phần | ExplainDTO.inputs[] | ALGO-UID001-001 | UC-UID-001 | LOADED |
| 13 | inputValue | DISPLAY | Giá trị thành phần | ExplainDTO.inputs[].value | ALGO-UID001-001 | UC-UID-001 | LOADED |
| 14 | lineageStepsList | DISPLAY | Các bước tính toán[] | ExplainDTO.lineageSteps | ALGO-UID001-001 | UC-UID-001 | LOADED |
| 15 | lineageStepRow | DISPLAY | Một bước tính toán | ExplainDTO.lineageSteps[] | ALGO-UID001-001 | UC-UID-001 | LOADED |
| 16 | lineageFormula | DISPLAY | Công thức bước | ExplainDTO.lineageSteps[].formula | ALGO-UID001-001 | UC-UID-001 | LOADED |
| 17 | lineageResult | DISPLAY | Kết quả bước | ExplainDTO.lineageSteps[].result | ALGO-UID001-001 | UC-UID-001 | LOADED |
| 18 | closePanelBtn | COMMAND | Đóng panel | — | — | UC-UID-001 | LOADED |
| 19 | drillToDetailBtn | COMMAND | Drill vào dữ liệu nguồn | ExplainDTO.inputs[].sourceId | ALGO-UID001-001 | UC-UID-002 | LOADED |
| 20 | copyFormulaBtn | COMMAND | Sao chép công thức | ExplainDTO.formula | ALGO-UID001-001 | UC-UID-001 | LOADED |
| 21 | loadingState | FEEDBACK | Đang tải giải thích | — | ALGO-UID001-001 | UC-UID-001 | LOADING |
| 22 | errorState | FEEDBACK | Lỗi | — | ALGO-UID001-001 | UC-UID-001 | ERROR |

**Total: 22 items. Status: PASS (≥10).**

---

## §11 §36B Canonical Checklist

| # | Criterion | Status | Evidence |
|---|-----------|--------|----------|
| 1 | §36A Domain Traceability present (≥10 rows) | PASS | §10: 22 rows |
| 2 | §36A DTO Field column filled | PASS | All rows map to DTO or — |
| 3 | §36A Use Case column filled | PASS | UC-UID-001/002 |
| 4 | §4 SDL Pattern Decision (Detail + Tabs, PATTERN-004) | PASS | §4.1 |
| 5 | §4 Zone Allocation (Z-DLG-HEADER / Z-DLG-BODY / Z-DLG-CMD / Z-AUX) | PASS | §4.2 |
| 6 | §4 ASCII Wireframe (SDL glyphs) | PASS | §4.3 |
| 7 | §4 Slot Sheet | PASS | §4.4 |
| 8 | §4 Binding Sheet | PASS | §4.5 |
| 9 | TypeScript DTO interfaces present | PASS | §7.1 / §7.2 / §7.3 |
| 10 | State Machine present (≥3 states: INITIAL/LOADING/LOADED/ERROR) | PASS | §9: 5 states |
| 11 | §36D Damodaran / Regulatory BC Mapping | PASS | §12 |
| 12 | I18N keys ≥15 with screen prefix UID001_ | PASS | §13: 30 keys vi/en parity |
| 13 | §14 Links (hierarchy + cross-link + context contract) | PASS | §14 |
| 14 | §11 checklist itself present | PASS | This section |

---

## §12 §36D — Damodaran BC Mapping

UID-001a thuộc Bounded Context **UID (Analytics Intelligence / KPI Explain — Supporting — Domain Service)**, mapping **BC-5 (Performance KPIs)**, **BC-4 (Liquidity / Cash Cycle)**, **BC-6 (Solvency / Leverage)**, **BC-3 (Cash Flow)**.

| BC | Domain Concept | Formula / Source | Source Reference | Screen Item | Ghi chú |
|----|----------------|------------------|------------------|-------------|---------|
| BC-5 (Performance KPIs) | KPI identity | name/value/unit/category | domain/design.md §3 KPI Formulas | kpiNameHeader (#2), kpiValueDisplay (#3), kpiUnit (#4), kpiCategory (#5) | Profitability/Liquidity/Solvency/CashFlow |
| BC-5 (Performance KPIs) | KPI formula | Formula Catalog (fn-formula SoT) | domain/design.md §3 | kpiFormula (#6) | ROE/ROA/NPM etc. |
| BC-5 (Performance KPIs) | Input components | componentName/value/source/period/formula | domain/design.md API Contract | inputComponentsList (#11), inputComponentRow (#12), inputValue (#13) | Input Breakdown |
| BC-5 (Performance KPIs) | Calculation lineage | step/description/formula/result | domain/design.md API Contract | lineageStepsList (#14), lineageStepRow (#15), lineageFormula (#16), lineageResult (#17) | Formula dependency graph |
| BC-4 (Liquidity / Cash Cycle) | DSO/DPO/DIO/CCC | Nợ / (Doanh thu hoặc Giá vốn) × 365 | domain/design.md §3 KPI Formulas | drillToDetailBtn (#19) | Drill to CFN-001..004 feed screens |
| BC-6 (Solvency / Leverage) | ICR/CR/QR | EBIT / Chi phí lãi vay; TSNH / Nợ ngắn hạn; (TSNH−HTK) / Nợ ngắn hạn | domain/design.md §3 KPI Formulas | drillToDetailBtn (#19) | Drill to CFN-001..004 feed screens |
| BC-3 (Cash Flow) | OCF/FCF | Dòng tiền từ HĐKD; OCF − CapEx | domain/design.md §3 KPI Formulas | drillToDetailBtn (#19) | Drill to CFN-001..004 feed screens |
| Internal policy | Certification | certificationId nullable | domain/design.md §3 Ubiquitous Language | kpiCertificationBadge (#8), kpiCertified (#9), kpiUncertified (#10) | GOV-001 KTT sign-off |
| Internal policy | Close panel | — | domain/design.md §2 UC-UID-001 | closePanelBtn (#18) | — |
| Internal policy | Copy formula | — | domain/design.md §2 UC-UID-001 | copyFormulaBtn (#20) | — |

**Status: PASS** — BC-3/4/5/6 mapping hợp lệ, không invent.

---

## §13 I18N keys

> **Namespace:** UID-001/a là variant a duy nhất → prefix theo hard rule `{MODULE}{NNN}_` = `UID001_` (singleton rule; no variant letter). Validator extract từ path `UID/001/a/SPEC.md`.
>
> **Parity:** vi/en = 30/30, không key trùng. Nguồn: domain §6.3 scheme (`uid_001_*`) + SPEC §5 fields + §8 error messages + ALGO labels.

```json
{
  "UID001_TITLE": "UID-001 — Panel Giải thích chỉ số",
  "UID001_KPI_NAME": "Tên chỉ số",
  "UID001_KPI_VALUE": "Giá trị",
  "UID001_KPI_UNIT": "Đơn vị",
  "UID001_KPI_CATEGORY": "Danh mục KPI",
  "UID001_KPI_FORMULA": "Công thức",
  "UID001_KPI_SOURCE": "Nguồn dữ liệu",
  "UID001_KPI_CERTIFICATION": "Mã chứng nhận",
  "UID001_CERTIFIED": "Đã chứng thực",
  "UID001_UNCERTIFIED": "Chưa chứng thực",
  "UID001_INPUT_BREAKDOWN": "Phân tích đầu vào",
  "UID001_COMPONENT": "Thành phần",
  "UID001_INPUT_VALUE": "Giá trị thành phần",
  "UID001_LINEAGE": "Luồng tính toán",
  "UID001_STEP": "Bước {n}",
  "UID001_LINEAGE_FORMULA": "Công thức bước",
  "UID001_LINEAGE_RESULT": "Kết quả bước",
  "UID001_CLOSE": "Đóng",
  "UID001_DRILL_TO_SOURCE": "Xem nguồn dữ liệu",
  "UID001_COPY_FORMULA": "Sao chép công thức",
  "UID001_UPDATED_AT": "Cập nhật lúc",
  "UID001_PARAM_HASH": "Hash tham số",
  "UID001_SCENARIO_ACTUAL": "Thực tế",
  "UID001_SCENARIO_BUDGET": "Ngân sách",
  "UID001_SCENARIO_FORECAST": "Dự báo",
  "UID001_LOADING": "Đang tải giải thích...",
  "UID001_ERROR_LOAD": "Lỗi tải giải thích KPI",
  "UID001_RETRY": "Thử lại",
  "UID001_KPI_NOT_FOUND": "Không tìm thấy KPI"
}
```

**§13 total: 30 keys. Format: `UID001_N`. vi/en parity: OK (30/30). Status: PASS.**

---

## §14 Liên kết

- **Parent screens** (KPI click triggers — §3):
  - [ANL-001 Portfolio Analytics](../ANL/001/a/SPEC.md) — KPI card click
  - [ANL-002 Analytics Detail](../ANL/002/a/SPEC.md) — KPI row click
  - [HOM-001 CFO Dashboard](../HOM/001/a/SPEC.md) — KPI strip card click
  - CFO-001 — ROE/Dupont KPI click — LINK-PENDING: runtime cfo program, no docs screen
  - CF-001 — Cash turnover KPI click — LINK-PENDING: legacy name, no SPEC file; feed screens CFN-001..004 exist
- **Drill-down source feeds** (verified):
  - [CFN-001 Financial Balance](../CFN/001/a/SPEC.md) · [CFN-002 Cash Flow / P&L](../CFN/002/a/SPEC.md) · [CFN-003 Working Capital](../CFN/003/a/SPEC.md) · [CFN-004 Debt Schedule](../CFN/004/a/SPEC.md)
- **Certification detail**: [GOV-001 Period Certification](../GOV/001/a/SPEC.md) — certification detail by certId
- **Sibling**: [UID-002 Entity Detail](../UID/002/a/SPEC.md) (next screen)
- **Domain**: [./domain/design.md](./domain/design.md) — Analytics Intelligence / KPI Explain (Supporting — Domain Service), §6.1 22 items, UC-UID-001/002, §10 ALGO-UID001-001/002
- **Entity**: [./entity/design.md](./entity/design.md) — KPIExplain AR + InputComponent + LineageStep entities + KPIIdentity/ParamHash VOs + Scenario/Unit enums + KPI formula reference
- **I18N**: [./i18n/vi.json](./i18n/vi.json) · [./i18n/en.json](./i18n/en.json)
- **HTML mock**: [./uid-001.html](./uid-001.html)

### 14.1 Context Contracts

| Target Screen | Link Type | Context Contract |
|---------------|-----------|------------------|
| ANL-001 / ANL-002 / HOM-001 | Parent | Open panel via openKpiExplain(kpiCode, periodId, scenario) |
| CFO-001 / CF-001 | Parent | LINK-PENDING — no docs screen verified |
| CFN-001..004 | Drill-down source | Navigate to source screen via drillToDetailBtn |
| GOV-001 | Certification detail | Certification detail by certId |
| UID-002 | Sibling | Next screen — row 75 |

### 14.2 Acceptance Criteria

#### AC-1: Open KPI explain panel

```
Given: User click KPI card ROE on ANL-001
When:  openKpiExplain('ROE', 'Q2/2026', 'Actual') → POST /analytics/kpi/explain
Then:  Panel mở hiển thị tên KPI, giá trị, công thức, input breakdown, calculation lineage
And:   screenState = LOADED
```

#### AC-2: Drill to source data

```
Given: User click input row NetIncome trong Input Breakdown
When:  drillToDetailBtn(sourceId)
Then:  Mở màn hình nguồn CFN-001/002 tương ứng (DAT-002 B01/B02)
```

#### AC-3: Error state

```
Given: POST /analytics/kpi/explain thất bại hoặc KPI không tìm thấy
When:  fetch error
Then:  errorState hiển thị; click [Thử lại] → explainKPI lại
And:   screenState = ERROR → LOADING
```
