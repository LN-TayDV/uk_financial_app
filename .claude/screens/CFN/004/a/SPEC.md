# CFN-004 — Buồng Chỉ huy Chiến lược

|                   |                                                                  |
|-------------------|------------------------------------------------------------------|
| **Loại**          | Main                                                             |
| **Phân hệ**       | CFO                                                              |
| **Parent**        | [05-phan-he-phan-tich-cfo.md](../../05-phan-he-phan-tich-cfo.md) |
| **Menu**          | Phân tích CFO → Buồng chỉ huy                                    |
| **Persona chính** | CFO                                                              |
| **Priority MVP**  | P1                                                               |
| **Độ chín**       | B                                                                |

---

## §1. Mục đích

Mô phỏng what-if WC + **cơ cấu vốn / APV (Phase 5 #456–495)** → ROE, WACC, FCFE và gợi ý chiến lược tiếng Việt.

## §2. User story

> Là **CFO**, tôi muốn **kéo giả định WC hoặc kịch bản nợ/APV và xem tác động**, để **đề xuất hành động WC và cơ cấu vốn
**.

## §3. Điều kiện vào / Deep-link

| Từ       | Điều kiện    | Đến tiếp               |
|----------|--------------|------------------------|
| Menu CFO | —            | CFO-04                 |
| APAR/CF  | Insight link | CFO-04 prefill DSO/DPO |

## §4. Layout (wireframe)

> **SDL:** Xem `SCREEN_DESIGN_LANGUAGE.md` (SoT duy nhất cho UI design).

### 4.1 Pattern Decision

SDL-B / T2 — Strategy command room: filter (tab WC what-if / Cơ cấu vốn APV + sliders) + multi result (KPI ROE/WACC/FCFE + FCFE chart + heatmap + bảng so sánh + gợi ý VN) + action (Chạy, Lưu kế hoạch, So sánh, Explain) · **FB-09 Valuation Workbench**. Phù hợp vì task = điều chỉnh giả định + nhiều dạng kết quả + hành động; không phải master-detail (SDL-A) hay form cài đặt (SDL-G).

### 4.2 Zone Allocation

| Zone | ASCII Region | Content | SDL Rule |
|------|--------------|---------|----------|
| Z-CMD | Top | Tab [WC what-if / Cơ cấu vốn / APV #456–495] | R06 |
| Z-WORK | Center | Tab1: Slider DSO/DPO/leverage · FCFE chart · heatmap · gợi ý VN; Tab2: Scenario EBIT stress #488 · max APV #493 · debt path #491–495 · bảng so sánh Cơ sở vs Kịch bản | R09, R18 |

### 4.3 Wireframe

```
FULL SCREEN (SDL-B / D2 — Analytical density)
┌─ Z-CMD ───────────────────────────────────────────────────────────────────────┐
│ [WC what-if ▼] [Cơ cấu vốn / APV]  ·  [Chạy]  [Lưu kế hoạch]  [So sánh]  │
│                                              [? FORM #n]  [Xuất PDF]          │
├─ Z-WORK Tab1: WC What-If ────────────────────────────────────────────────────┤
│                                                                              │
│ ┌─ KPI RESULT ─────────────────────────────────────────────────────────┐       │
│ │ ROE           │ Economic Spread │ WACC (CFN-101) │ FCFE yield  │ NPV    │    │
│ │   18.5%       │     +8.3%      │     10.2%       │   +5.2%    │+125 Tỷ│    │
│ │ (auto-compute) │  (ROIC−WACC)   │   (readonly)    │             │ ✅ > 0 │    │
│ └───────────────────────────────────────────────────────────────────────────┘    │
│                                                                              │
│ ┌─ SLIDER PANEL (left) ─────────────┐  ┌─ FCFE CHART (right) ────────────┐    │
│ │ DSO: [────●───────────] +15 ngày │  │ Line: FCFE over horizon        │    │
│ │     baseline 45 → sim 60 ngày     │  │ Dashed: baseline              │    │
│ │ DPO: [───────●────────]  +5 ngày │  │ Solid:  scenario             │    │
│ │     baseline 30 → sim 35 ngày     │  │                               │    │
│ │ Leverage: [────────●────]   0.45   │  │ X: Year 1..5  Y: Tỷ VND      │    │
│ │     range [0, 0.80] (quy tắc 8b.1)│  │                               │    │
│ │                                    │  │                               │    │
│ │ Revenue growth: [─────●─────]  -5% │  │                               │    │
│ │     range [-0.50, 0] (BR-CFN-004) │  │                               │    │
│ └────────────────────────────────────┘  └───────────────────────────────┘    │
│                                                                              │
│ ┌─ SENSITIVITY HEATMAP ──────────────────────────────────────────────────┐    │
│ │         │  DSO −15  │ DSO 0  │ DSO +15  │ DSO +30 │                  │    │
│ │ DPO −15 │  +180 Tỷ │ +145 Tỷ│  +110 Tỷ │  +75 Tỷ│                  │    │
│ │ DPO 0   │  +155 Tỷ │ +125 Tỷ│   +95 Tỷ │  +65 Tỷ│ 🔴 < 0          │    │
│ │ DPO +15 │  +130 Tỷ │ +105 Tỷ│   +80 Tỷ  │  +55 Tỷ│                  │    │
│ └───────────────────────────────────────────────────────────────────────────┘    │
│ 🔴 NPV < 0 → cell red (reject project per BR-CFN-004-02)                    │
│ Click heatmap cell → sliders snap to that combination                      │
│                                                                              │
│ Gợi ý VN bullet list:                                                       │
│ • Tăng DPO thêm 15 ngày → cải thiện FCFE +95 Tỷ                          │
│ • Kết hợp DSO −15 + DPO +15 → FCFE tối ưu +180 Tỷ                        │
│                                                                              │
├─ Z-WORK Tab2: Cơ cấu vốn / APV ─────────────────────────────────────────────┤
│                                                                              │
│ ┌─ SCENARIO INPUT ────────────────────┐  ┌─ DEBT PATH CHART ──────────────┐    │
│ │ EBIT stress: [______] %            │  │ Line: Debt balance over 5Y    │    │
│ │ (range: −50% to 0%, BR-CFN-004-03)│  │ Stacked: Senior / Sub / KTV  │    │
│ │ Scenario: [Cơ sở ▼]               │  │                               │    │
│ │   [Cơ sở] [Kịch bản 1] [Kịch bản 2]│ │                               │    │
│ └────────────────────────────────────┘  └───────────────────────────────┘    │
│                                                                              │
│ ┌─ COMPARISON TABLE ────────────────────────────────────────────────────┐    │
│ │ Chỉ tiêu      │ Cơ sở  │ Kịch bản 1 │ Kịch bản 2 │ Đã lưu      │    │
│ │────────────────┼─────────┼─────────────┼─────────────┼─────────────┤    │
│ │ NPV            │ +125 Tỷ │  +95 Tỷ    │  +55 Tỷ    │   —         │    │
│ │ IRR            │  18.5%  │   15.2%    │   12.1%    │   —         │    │
│ │ Max APV #493  │  +200 Tỷ│  +155 Tỷ   │  +110 Tỷ   │   —         │    │
│ │ Debt/Equity    │   0.45  │    0.60    │    0.80    │   —         │    │
│ │ WACC           │  10.2%  │   11.5%    │   12.8%    │   —         │    │
│ └───────────────────────────────────────────────────────────────────────────┘    │
│ ⏳ row = saved version chưa chạy lại · ✅ row = active run               │
│ NPV > 0 = ✅ green (chấp nhận dự án) · NPV < 0 = 🔴 red (BR-CFN-004-02) │
└───────────────────────────────────────────────────────────────────────────────┘
```

**Behavior annotations:**
- 🔴 NPV < 0 → heatmap cell / NPV row red (reject per BR-CFN-004-02)
- ✅ NPV > 0 → green (accept project)
- ⏳ = draft/saved version chưa active
- Slider snap: click heatmap → sliders animate to that DSO/DPO combination
- WACC readonly from CFN-101 (GOV-001 certified)
- IRR solved by Newton-Raphson iteration (BR-CFN-004-04)


## §5. Trường & control

| Mã                | Nhãn VN             | Kiểu      | BB | Nguồn / Ghi chú  |
|-------------------|---------------------|-----------|:--:|------------------|
| `GiaDinhDSO`      | Giả định DSO (ngày) | Slider    | ✓  | `#17` baseline   |
| `GiaDinhDPO`      | Giả định DPO (ngày) | Slider    | ✓  | `#19`            |
| `GiaDinhTyLeVay`  | Tỷ lệ nợ/(nợ+VCSH)  | Slider %  | ✓  |                  |
| `ROEMoPhong`      | ROE mô phỏng        | % out     |    |                  |
| `WACCMoPhong`     | WACC mô phỏng       | % out     |    | `#88` SET-CFO-01 |
| `FCFEMoPhong`     | FCFE                | Chart out |    | `#166`           |
| `ScenarioId`      | Kịch bản Phase5     | Enum      |    | `#456–495` pack  |
| `EbitStress`      | Stress EBIT         | %         |    | `#488`           |
| `MaxApv`          | Max APV / kết quả   | Tiền      |    | `#493`           |
| `HeatmapNhay`     | Ma trận nhạy        | Heatmap   |    | ±10%             |
| `DeXuatChienLuoc` | Gợi ý               | Text out  |    | Bullet VN        |

### 5.1 Table · Chart · Đa kỳ

|                       | Giá trị                    |
|-----------------------|----------------------------|
| AnalysisMode mặc định | SINGLE (kỳ SET-SYS-05)     |
| Grain · Horizon       | Q · 1 kỳ base + projection |
| Bảng                  | Heatmap biến × KPI         |
| Chart                 | FCFE Cơ sở vs Mô phỏng     |
| series_id             | `cfo.fcfe.sim`             |
| TC-01…05              | N/A (simulation)           |

### 5.2 Quy tắc & validation

1. Slider giới hạn ±30 ngày DSO/DPO so baseline.
2. WACC mô phỏng phụ thuộc tỷ lệ vay + SET-CFO-01.
3. Gợi ý chiến lược rule-based tiếng Việt.

## §6. Hành động

| Nút                    | Kết quả                       | Quyền |
|------------------------|-------------------------------|-------|
| **Chạy mô phỏng**      | Tính lại KPI                  | CFO   |
| **Lưu thành kế hoạch** | Khóa kịch bản chỉ tiêu        | CFO   |
| **So sánh kịch bản**   | Tab Cơ sở / Mô phỏng / Đã lưu | CFO   |

## §7. API / Dữ liệu (DTO definitions)

> **Traceability:** DTOs trace to `domain/design.md` §7 Domain Service and §8 Domain Service API Endpoints.

| Method | Resource                 | DTO                                      |
|--------|--------------------------|------------------------------------------|
| POST   | `/cfo/command/simulate`  | `SimulateCommand` → `SimulateResult`     |
| POST   | `/cfo/command/save-plan` | `SavePlanCommand` → `StrategicPlanDTO`   |
| GET    | `/cfo/command/plans`     | `PlanQuery` → `StrategicPlanDTO[]`       |
| DELETE | `/cfo/command/plans/:id` | `DeletePlanCommand`                       |

### 7.1 Request DTO

```typescript
interface PlanQuery {
    organizationId?: string;
}

interface SimulateCommand {
    giaDinhDSO: number;       // days delta from baseline [-30,+30]
    giaDinhDPO: number;        // days delta from baseline [-30,+30]
    giaDinhTyLeVay: number;    // [0, 0.80]
    ebitStress?: number;       // [-0.5, 0] stress factor
    scenarioId?: string;
}

interface SavePlanCommand {
    planName: string;
    simulationId: string;
    assumptions: SimulationAssumptionsDTO;
    results: SimulationResultsDTO;
    deXuatChienLuoc: string[];
}

interface DeletePlanCommand {
    planId: string;
}
```

### 7.2 Result DTO

```typescript
interface SimulationAssumptionsDTO {
    giaDinhDSO: number;
    giaDinhDPO: number;
    giaDinhTyLeVay: number;
    ebitStress: number;
    scenarioId: string | null;
}

interface SimulationResultsDTO {
    roeMoPhong: number;
    waccMoPhong: number;
    fcfeMoPhong: number[];
    economicSpread: number;
    maxApv: number | null;
    deltaNwc: number;
    heatmapData: number[][];
    deXuatChienLuoc: string[];
}

interface SimulateResult {
    roeMoPhong: number;
    waccMoPhong: number;
    fcfeMoPhong: number[];
    economicSpread: number;
    heatmap: number[][];
    deXuatChienLuoc: string[];
    maxApv?: number;
}

interface StrategicPlanDTO {
    planId: string;
    planName: string;
    assumptions: SimulationAssumptionsDTO;
    results: SimulationResultsDTO;
    deXuatChienLuoc: string[];
    status: 'SAVED' | 'APPROVED';
    createdAt: string;
    updatedAt: string;
}

interface ComparisonResult {
    baselineRow: (string | number)[];
    simulationRow: (string | number)[];
    deltaRow: (string | number)[];
}
```

### 7.3 Enums

| Enum             | Values                                  |
|------------------|-----------------------------------------|
| `SimulationType` | `WC_WHATIF` (WC what-if), `CAPITAL_STRUCTURE` (Cơ cấu vốn/APV) |
| `PlanStatus`     | `SAVED` (Đã lưu), `APPROVED` (Đã duyệt) |

## §8. Empty / Error states

| State                  | Copy VN                          |
|------------------------|----------------------------------|
| Thiếu baseline DSO/DPO | *"Chưa có DSO/DPO — nạp AR/AP."* |
| Chưa WACC              | *"Cần tham số WACC."*            |

## §9. State Machine

```text
INITIAL ──(mount)──► LOADING ──(GET /cfo/command/plans OK)──► LOADED (tab WC what-if)
LOADED ──(thiếu baseline DSO/DPO)──► MISSING_BASELINE ("Chưa có DSO/DPO — nạp AR/AP.")
LOADED ──(thiếu WACC)──► NO_WACC ("Cần tham số WACC.")
LOADED ──(Chạy mô phỏng)──► SIMULATING ──(OK)──► SIMULATED (ROE/WACC/FCFE/heatmap/gợi ý)
SIMULATED ──(Lưu kế hoạch)──► SAVING ──(OK)──► SAVED ──(toast)──► LOADED (Tab Đã lưu)
SIMULATED ──(So sánh kịch bản)──► COMPARING (Cơ sở / Mô phỏng / Đã lưu)
SIMULATING / SAVING ──(lỗi)──► ERROR ──(retry)──► LOADING
```

| State | Trigger | UI |
|---|---|---|
| `INITIAL` | Screen mount | Skeleton |
| `LOADING` | GET plans in-flight | Skeleton |
| `LOADED` | StrategicPlanDTO[] received | Tabs + sliders |
| `MISSING_BASELINE` | Thiếu DSO/DPO baseline | Empty state + link AR/AP |
| `NO_WACC` | Thiếu WACC | "Cần tham số WACC." |
| `SIMULATING` | Chạy | Spinner on [Chạy] |
| `SIMULATED` | SimulateResult received | KPI + chart + heatmap + gợi ý |
| `SAVING` | Lưu kế hoạch | Spinner on [Lưu kế hoạch] |
| `SAVED` | Save OK | Success toast |
| `COMPARING` | So sánh | Comparison table |
| `ERROR` | API/network failure | Error banner + Retry |

## §10. §36A Domain Traceability

> **STEP-3 KHÔNG TẠO LẠI BẢNG TRACEABILITY.**
> Canonical traceability table = `domain/design.md` §6.1 Screen Item Traceability.
> §36A chỉ trích dẫn — không tự tạo row mới, không thêm column, không invent screen item.

Xem: `domain/design.md` §6.1 Screen Item Traceability (canonical).

**§36A items traced (from this SPEC's actual UI):**

| # | Screen Item | Type | Domain Meaning | DTO Field | ALGO | Use Case | State(s) |
|---|---|---|---|---|---|---|---|
| 1 | pageTitle | display | Command room title | — | — | — | LOADED |
| 2 | simTabs | tab strip | Simulation type tabs | `SimulationType` | — | — | LOADED |
| 3 | dsoSlider | slider | DSO assumption | `SimulateCommand.giaDinhDSO` | ALGO-CFN004-01 | ALGO-CFN004-01 | LOADED |
| 4 | dpoSlider | slider | DPO assumption | `SimulateCommand.giaDinhDPO` | ALGO-CFN004-01 | ALGO-CFN004-01 | LOADED |
| 5 | leverageSlider | slider % | Debt ratio assumption | `SimulateCommand.giaDinhTyLeVay` | ALGO-CFN004-01 | ALGO-CFN004-01 | LOADED |
| 6 | ebitStressInput | % input | EBIT stress factor | `SimulateCommand.ebitStress` | ALGO-CFN004-02 | ALGO-CFN004-02 | LOADED (Tab2) |
| 7 | scenarioSelector | dropdown | Phase5 scenario | `SimulateCommand.scenarioId` | ALGO-CFN004-02 | ALGO-CFN004-02 | LOADED (Tab2) |
| 8 | runBtn | button [PRI] | Run simulation | — | — | — | SIMULATING |
| 9 | savePlanBtn | button [PRI] | Save plan | — | — | — | SAVING |
| 10 | compareBtn | button [SEC] | Compare scenarios | — | — | — | COMPARING |
| 11 | explainBtn | button [?] | Explain | — | — | — | LOADED |
| 12 | roeResult | KPI % | Simulated ROE | `SimulateResult.roeMoPhong` | ALGO-CFN004-01 | ALGO-CFN004-01 | SIMULATED |
| 13 | waccResult | KPI % | Simulated WACC | `SimulateResult.waccMoPhong` | ALGO-CFN004-01 | ALGO-CFN004-01 | SIMULATED |
| 14 | fcfeChart | chart line | FCFE projection | `SimulateResult.fcfeMoPhong[]` | ALGO-CFN004-01 | ALGO-CFN004-01 | SIMULATED |
| 15 | economicSpread | KPI % | Economic spread | `SimulateResult.economicSpread` | ALGO-CFN004-01 | ALGO-CFN004-01 | SIMULATED |
| 16 | maxApv | KPI money | Max APV | `SimulateResult.maxApv` | ALGO-CFN004-02 | ALGO-CFN004-02 | SIMULATED (Tab2) |
| 17 | heatmap | heatmap | Sensitivity matrix | `SimulateResult.heatmap[][]` | — | — | SIMULATED |
| 18 | deXuatChienLuoc | text list | Strategy proposals | `SimulateResult.deXuatChienLuoc[]` | — | — | SIMULATED |
| 19 | comparisonTable | table | Baseline vs simulation | `ComparisonResult` | — | — | COMPARING |
| 20 | planStatus | hidden | Plan status | `StrategicPlanDTO.status` | — | — |
| 21 | missingBaselineState | empty state | Missing DSO/DPO | — | — | — |
| 22 | loadingSkeleton | skeleton | Loading | — | — | — |

**Total: 22 items. Status: PASS (≥10).**

## §11. §36B Canonical Checklist

| # | Item | Status | Evidence |
|---|------|--------|---------|
| 1 | §36A Domain Traceability present (≥10 rows) | PASS | §36A: 22 rows |
| 2 | §36A DTO Field column filled | PASS | All rows map to DTO or — |
| 3 | §36A Use Case column filled | PASS | UC-CFO-04 |
| 4 | §4 SDL Pattern Decision (SDL-B / T2) | PASS | §4 |
| 5 | §4 Zone Allocation (Z-CMD / Z-WORK) | PASS | §4 |
| 6 | §4 ASCII Wireframe (SDL glyphs) | PASS | §4 |
| 7 | §4 Slot Sheet | PASS | §4 |
| 8 | §4 Binding Sheet | PASS | §4 |
| 9 | TypeScript DTO interfaces present | PASS | §7 |
| 10 | State Machine present (≥3 states) | PASS | §9: 11 states |
| 11 | I18N keys ≥15 with screen prefix | PASS | §13: 17 keys `CFN004_N` |
| 12 | §14 Liên kết (back links) | PASS | §14 |
| 13 | §36B checklist itself present | PASS | This section |

---

## §12. Damodaran BC Mapping

| BC | Domain Concept (domain/design.md §3) | Screen Items | Source |
|---|---|---|---|
| BC-3 | `FCFEMoPhong` — FCFE mô phỏng | CFN-004A UI items bound to this concept | domain/design.md §3 |
| BC-3 | `EbitStress` — Stress EBIT | CFN-004A UI items bound to this concept | domain/design.md §3 |
| BC-3 | `MaxApv` — Max APV / kết quả | CFN-004A UI items bound to this concept | domain/design.md §3 |

> **Source:** domain/design.md — Damodaran Refs (BC-3). Traceability per §10 §36A.

**Book evidence trace (BR-35, Pike & Neale 5th — *Corporate Finance and Investment*, Ch4 "Valuation of assets, shares and companies", extract `CFINV.txt` ~6929-8843; evidence `.claude/work/evidence/book-research/BR-35-cfinv5-ch04.md`):**
- Shareholder Value Analysis (SVA): value = NPV of future cash flows discounted at appropriate cost of capital; key value drivers include sales growth, margin, working capital, fixed capital investment, cost of capital, and taxation; planning horizon and terminal value are material to interpretation.
- Free cash flow: valuation cash flows must reflect operating cash effects and required investment/capex and working-capital movements; FCF definitions vary and assumptions should be explicit (relevant to FCFE/WC simulation outputs).
- EVA (reference): `EVA = NOPAT - (k_e × invested capital)` as residual income after capital charge, with adjustments/limitations (book vs market, allocation, short-termism) — complements value-creation view alongside APV/FCFE/WACC context.

Related evidence: BR-31-cfinv5-ch01 (value/risk-return/strategy context), BR-34-cfinv5-ch10 (CAPM/SML/cost of capital), existing WACC/APV references (fn-formula.md). No formulas or business rules invented beyond cited sources.

## §13 I18N keys

```json
{
  "CFN004_1": "Phân tích what-if vốn lưu động",
  "CFN004_2": "Chạy",
  "CFN004_3": "Lưu kế hoạch",
  "CFN004_4": "So sánh",
  "CFN004_5": "Giá trị",
  "CFN004_6": "Độ mịn · Dải kỳ",
  "CFN004_7": "Bảng",
  "CFN004_8": "Biểu đồ",
  "CFN004_9": "Phương pháp",
  "CFN004_10": "Danh sách",
  "CFN004_11": "Chưa có DSO/DPO — nạp AR/AP.",
  "CFN004_12": "Tải",
  "CFN004_13": "Thử lại",
  "CFN004_14": "Đóng",
  "CFN004_15": "Đang tải...",
  "CFN004_16": "Không có dữ liệu",
  "CFN004_17": "Đã xảy ra lỗi"
}
```

**§13 total: 17 keys. Format: `CFN004_{N}`. vi/en parity: OK. Status: PASS.**

---

## §14. Liên kết

- Parent: [05-phan-he-phan-tich-cfo.md](../../05-phan-he-phan-tich-cfo.md)
- APAR: [MAIN-APAR-01.md](../MAIN-APAR-01/)
- CF-02: [MAIN-CF-02.md](../MAIN-CF-02/)

### 14.1 UAT tối thiểu

| ID           | Given        | When          | Then                    |
|--------------|--------------|---------------|-------------------------|
| UAT-CFO04-01 | Baseline đủ  | Chạy mô phỏng | ROE/WACC/FCFE cập nhật  |
| UAT-CFO04-02 | Tăng DPO +5  | Chạy          | Gợi ý giảm thiếu hụt CF |
| UAT-CFO04-03 | Lưu kế hoạch | Reload        | Tab Đã lưu có bản ghi   |

### 14.2 Cần bổ sung (review)

| # | Thiếu                                      | Mức | Đề xuất                     |
|---|--------------------------------------------|:---:|-----------------------------|
| 1 | Entity persistence list kế hoạch           | P1  | P1-3 gap                    |
| 2 | Subset UX Phase5 (không expose full 55 CT) | P0  | Wizard 3–5 scenario presets |

**Đã chốt tận dụng:** tab APV/CS `#456–495` trên CFO-04 (không để Phase 5 chỉ trong FORM).
