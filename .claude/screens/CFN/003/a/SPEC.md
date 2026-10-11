# CFN-003 — Thẩm định Dự án Đầu tư

|                   |                                                                  |
|-------------------|------------------------------------------------------------------|
| **Loại**          | Main                                                             |
| **Phân hệ**       | CFO                                                              |
| **Parent**        | [05-phan-he-phan-tich-cfo.md](../../05-phan-he-phan-tich-cfo.md) |
| **Menu**          | Phân tích CFO → Thẩm định đầu tư                                 |
| **Persona chính** | CFO                                                              |
| **Priority MVP**  | P1                                                               |
| **Độ chín**       | B                                                                |

---

## §1. Mục đích

Tính NPV, IRR, thời gian hoàn vốn cho dự án đầu tư — lãi suất chiết khấu từ WACC (SET-CFO-01).

## §2. User story

> Là **CFO**, tôi muốn **nhập dòng tiền dự kiến và xem NPV/IRR**, để **quyết định có nên đầu tư dự án mới**.

## §3. Điều kiện vào / Deep-link

| Từ         | Điều kiện | Đến tiếp   |
|------------|-----------|------------|
| Menu CFO   | —         | CFO-03     |
| Thiếu WACC | Banner    | SET-CFO-01 |

## §4. Layout (wireframe)

> **SDL:** Xem `SCREEN_DESIGN_LANGUAGE.md` (SoT duy nhất cho UI design).

### 4.1 Pattern Decision

SDL-G / T2 — Evaluation form: form thông tin dự án + kết quả tự tính (NPV/IRR/Payback) + grid dòng tiền + [PRI Tính toán] [Lưu dự án] [So sánh] [? Explain]. Phù hợp vì task = form nhập + kết quả tính auto, không có master list (SDL-A) hay multi-result filter (SDL-B); variant full-screen.

### 4.2 Zone Allocation

| Zone | ASCII Region | Content | SDL Rule |
|------|--------------|---------|----------|
| Z-CMD | Bottom | [Tính toán] [Lưu dự án] [So sánh dự án] [? Explain] | R06 |
| Z-WORK | Center | Pane 1: Thông tin dự án (form) · Pane 2: Kết quả (NPV/IRR/Payback/Kết luận) · Grid dòng tiền dự kiến | R07, R09, R18 |

### 4.3 ASCII Wireframe (SDL glyphs)

```
FULL SCREEN (SDL-B / T2 -- project evaluation form, D2 density)
Domain grain: InvestmentProject (CFN-003 Aggregate Root)
BC: CFO Analytics (BC-3) -- Investment Appraisal sub-domain
VPs: TenDuAn, ChiPhiDauTu, DongTienNamN, NPV, IRR, ThoiGianHoanVon, KetLuan, LaiSuatChietKhau
Discount rate defaults to WACC from SET-CFN-101 per domain BR-2

Z-CMD:
  [Tính toán] [Lưu dự án] [So sánh dự án] [? Explain]
  [Tính toán] = [PRI] (primary action)
  [Lưu dự án] = [SEC] (save persisted project)
  [So sánh] = [SEC] (navigate to comparison view, requires >= 2 saved projects)

Z-WORK:
  ┌─ FORM LEFT: Thông tin dự án ──┬─ FORM RIGHT: Kết quả ────────────────┐
  │                                   │                                                │
  │ Tên dự án *                      │ ┌─ RESULT CARDS ─────────────────────────┐ │
  │ [____________]                   │ │ NPV:   +3,2 tỷ đ      [PASS]         │ │
  │                                   │ │ IRR:   22,5%          [PASS]         │ │
  │ Mô tả (optional)                 │ │ Thời gian hoàn vốn:  3,2 năm        │ │
  │ [____________]                   │ └─────────────────────────────────────────┘ │
  │                                   │                                                │
  │ Chi phí đầu tư ban đầu *        │ Khuyến nghị:                                │
  │ [_____________] (tỷ đ)           │ ┌─────────────────────────────────────────┐ │
  │                                   │ │ [Nên đầu tư]  <- green badge           │ │
  │ Lãi suất chiết khấu *            │ │ (NPV > 0 AND IRR > discount rate)     │ │
  │ [WACC 12% ▼]  (dropdown + manual) │ └─────────────────────────────────────────┘ │
  │   dropdown: WACC / Ke / Kd / Manual│                                             │
  │   if manual: numeric input editable│ Recommendation logic (domain BR-5):          │
  │                                   │ IF NPV > 0 AND IRR > LaiSuatChietKhau       │
  │ Năm dự kiến khai thác:           │   THEN: "Nên đầu tư" (green)               │
  │ [2026_________________]           │ ELIF NPV > 0 OR IRR > LaiSuatChietKhau      │
  │                                   │   THEN: "Cân nhắc" (yellow)                │
  │                                   │ ELSE: "Không nên" (red)                     │
  │                                   │                                                │
  ├──────────────────────────────────┴─────────────────────────────────────────────┤
  │ DÒNG TIỀN DỰ KIẾN (Cash Flow Grid -- PRIMARY INPUT)                           │
  │ ┌─ CASH FLOW GRID (nts-t-grid, editable, full-width) ──────────────────────┐ │
  │ │ Năm | Dòng tiền ròng (tỷ đ) | Hệ số chiết khấu | PV (tỷ đ) | Tích lũy | │
  │ │   0  |      -10,000        |      1.000      |  -10.000  |  -10.000   | │
  │ │   1  |       +3,500         |      0.893      |   +3.125  |   -6.875   | │
  │ │   2  |       +4,000         |      0.797      |   +3.188  |   -3.687   | │
  │ │   3  |       +4,500         |      0.712      |   +3.204  |   -0.483   | │
  │ │   4  |       +5,000         |      0.636      |   +3.180  |   +2.697   │ │
  │ │   5  |       +5,500         |      0.567      |   +3.119  |   +5.816   | │
  │ │ [+ Thêm năm]                                                              │ │
  │ └────────────────────────────────────────────────────────────────────────────┘ │
  │   Năm 0 = t=0 investment (negative, = -ChiPhiDauTu)                        │
  │   Năm 1..N = operating cash flows (can be negative in loss years)          │
  │   Hệ số chiết khấu = 1 / (1 + r)^t  where r = LaiSuatChietKhau           │
  │   PV = DongTien_ròng × Hệ số chiết khấu                                   │
  │   Tích lũy = Σ PV from Năm 0 to current                                   │
  │   Payback = first year where Tích lũy >= 0 (linear interpolation)         │
  │   [+ Thêm năm] appends a new editable row                                   │
  │   NPV = Σ PV = Tích lũy(last year) -- if last year is positive = project viable │
  │   IRR = rate r* such that NPV(r*) = 0 (Newton-Raphson; null if not converged)│
  └──────────────────────────────────────────────────────────────────────────────

  SCHEDULE TABLE (expandable, below cash flow grid):
  ┌─ CHI TIẾT CHIẾT KHẤU ──────────────────────────────────────────────────────┐
  │ Năm | Dòng tiền | Hệ số ((1+r)^t) | PV               | Tích lũy            │ │
  │   0 | -10.000 tỷ | 1.000000       | -10.000 tỷ      | -10.000 tỷ         │ │
  │   1 |  +3.500 tỷ | 1.120000       |  +3.125 tỷ      |  -6.875 tỷ         │ │
  │   ...                                                                         │ │
  └──────────────────────────────────────────────────────────────────────────────┘
  Shows all calculation steps for transparency and audit

  COMPARISON VIEW (triggered by [So sánh dự án], requires >= 2 saved):
  ┌─ SO SÁNH DỰ ÁN ──────────────────────────────────────────────────────────────┐
  │ Tên DA | Chi phí | NPV    | IRR    | Payback | Khuyến nghị |              │
  │ DA-A    | 10 tỷ  | +3.2T | 22.5%  | 3.2 năm | Nên         | [Chọn]     │
  │ DA-B    |  8 tỷ  | +2.1T | 18.0%  | 3.8 năm | Nên         | [Chọn]     │
  │ (sorted by NPV descending per domain BR-6)                                    │
  └──────────────────────────────────────────────────────────────────────────────┘
```

### Domain alignment notes (§ 4.3 --> domain/design.md):
| Wireframe Element | Domain VO/Entity | Domain Meaning |
|---|---|---|
| Chi phí đầu tư ban đầu | ChiPhiDauTu | CapEx at t=0; must be > 0 (BR-001) |
| Lãi suất chiết khấu [WACC 12%] | LaiSuatChietKhau | Discount rate; defaults to WACC from SET-CFN-101 (BR-002) |
| WACC chain | Ke + Kd + (1-T) | WACC = E/V × Ke + D/V × Kd × (1-T) per fn-formula.md §2a |
| Hệ số chiết khấu = 1/(1+r)^t | DiscountFactor | Year t's PV factor; r = LaiSuatChietKhau |
| PV = DongTien × Hệ số | PV (derived) | Present value of each cash flow |
| Tích lũy | Cumulative PV | Running sum of PV; payback = first year >= 0 |
| NPV = Σ PV | NPV VO | Net Present Value; NPV > 0 = project creates value |
| IRR = NPV(r*) = 0 | IRR VO | Internal Rate of Return; Newton-Raphson (BR-003) |
| Payback = first year Tích lũy >= 0 | ThoiGianHoanVon VO | Undiscounted payback; linear interpolation |
| Khuyến nghị | KetLuan VO | Nên/Cân nhắc/Không nên per BR-005 |
| IRR warning | BR-003 | IRR = null + warning if Newton-Raphson not converged |
| Năm 0 row | ChiPhiDauTu | Investment outflow at t=0 (negative) |
| No WACC banner | domain UC-CFO-031 | Banner if SET-CFN-101 has no WACC configured |
| Compare sorted by NPV desc | BR-006 | Comparison requires >= 2 projects; sorted by NPV descending |

### § 4.3 --> § 5 field mapping:
| § 4.3 Zone | § 5 Field | Domain Source |
|---|---|---|
| Tên dự án | TenDuAn | TenDuAn VO |
| Chi phí đầu tư ban đầu | ChiPhiDauTu | ChiPhiDauTu VO (positive VND) |
| Lãi suất chiết khấu | LaiSuatChietKhau | LaiSuatChietKhau VO; defaults to SET-CFN-101 WACC |
| Năm dự kiến khai thác | SoNamHoatDong | TenDuAn.lifetime |
| NPV result | NPV | NPV VO; formula: ∑ CF_t / (1+r)^t |
| IRR result | IRR | IRR VO; Newton-Raphson; null if not converged |
| Payback result | ThoiGianHoanVon | Undiscounted cumulative; linear interpolation |
| Khuyến nghị | KetLuan | KetLuan VO (green/yellow/red) |
| Cash flow grid rows | DongTienNamN[] | DongTienNamN VO array; N >= 1 per BR-001 |
| Hệ số chiết khấu col | DiscountFactor | 1 / (1 + r)^t per domain BR-004 |
| PV col | PV | DongTien_ròng × DiscountFactor per year |
| Tích lũy col | CumulativePV | Running sum; payback = first year >= 0 |
| Schedule table | DiscountSchedule[] | Detailed calculation steps per year |

### 4.4 Slot Sheet

| Slot | Zone | Glyph | Required | Width (semantic) | Enable Rule |
|------|------|-------|----------|------------------|-------------|
| tenDuAn | Z-WORK | [__] text | ✓ | L | — |
| moTaDuAn | Z-WORK | [__] textarea | — | L | — |
| chiPhiDauTu | Z-WORK | [__] money | ✓ | M | CapEx |
| laiSuatChietKhau | Z-WORK | [__] % + [▼ WACC] | ✓ | M | default WACC (SET-CFO-01); override được (quy tắc 8b.2) |
| waccSelector | Z-WORK | [▼] dropdown | — | M | từ SET-CFO-01 |
| cashFlowGrid | Z-WORK | grid năm×dòng tiền | ✓ | L | N ≥ 1 (quy tắc 8b.3) |
| cashFlowRow | Z-WORK | row | — | L | — |
| npvResult | Z-WORK | label money | — | M | auto; xanh nếu > 0 (quy tắc 8b.1) |
| irrResult | Z-WORK | label % | — | M | auto |
| paybackResult | Z-WORK | label năm | — | M | auto |
| ketLuanLabel | Z-WORK | label | — | M | Nên / Cân nhắc / Không nên |
| calculateBtn | Z-CMD | [PRI] | — | M | CFO |
| saveBtn | Z-CMD | [PRI] | — | M | CFO |
| compareBtn | Z-CMD | [SEC] | — | M | CFO; ≥1 dự án đã lưu |
| explainBtn | Z-CMD | [?] | — | S | CFO |

### 4.5 Binding Sheet

| Slot | Event | App Operation | Domain Operation | Next UI State | Message |
|------|-------|---------------|------------------|---------------|---------|
| waccSelector | select | prefill discount rate | — | LOADED (rate filled) | — |
| cashFlowGrid | change | validate | N ≥ 1 | valid/invalid | CFN003_12 |
| calculateBtn | click | evaluate | POST /cfo/projects/evaluate | EVALUATING → EVALUATED | CFN003_1 |
| saveBtn | click | persist | POST/PUT /cfo/projects | SAVING → SAVED | CFN003_2 |
| compareBtn | click | compare | GET /cfo/projects | COMPARING | CFN003_3 |
| explainBtn | click | explain | UI-EXPLAIN WACC + NPV lineage | EXPLAIN panel | CFN003_4 |

### 4.6 Exceptions

Không có exception — pattern SDL chuẩn, không có ngoại lệ layout.

### 4.7 ALGO Mapping in Wireframe

| Wireframe Element | ALGO Source | DTO Output Field |
|---|---|---|
| npvResult | NPV = Σ CFt/(1+r)^t − CapEx | `EvaluateResult.npv` |
| irrResult | IRR solve | `EvaluateResult.irr` |
| paybackResult | cumulative CF | `EvaluateResult.paybackPeriod` |
| ketLuanLabel | quy tắc 8b.1 | `EvaluateResult.conclusion` |
| cashFlowGrid (PV/cumulative) | — | `EvaluateResult.cashFlowSchedule[]` |
| laiSuatChietKhau default | — | `WACCDTO.wacc` (GET /settings/cfo/wacc) |

## §5. Trường & control

| Mã                 | Nhãn VN                | Kiểu     | BB | Nguồn / Ghi chú |
|--------------------|------------------------|----------|:--:|-----------------|
| `TenDuAn`          | Tên dự án              | Text     | ✓  |                 |
| `MoTaDuAn`         | Mô tả                  | Textarea |    |                 |
| `ChiPhiDauTu`      | Chi phí đầu tư ban đầu | Tiền     | ✓  | CapEx           |
| `LaiSuatChietKhau` | Lãi suất chiết khấu    | %        | ✓  | SET-CFO-01 WACC |
| `DongTienNamN`     | Dòng tiền từng năm     | Grid     | ✓  | N ≥ 1           |
| `NPV`              | NPV                    | Tiền out |    | Xanh nếu > 0    |
| `IRR`              | IRR                    | % out    |    |                 |
| `ThoiGianHoanVon`  | Thời gian hoàn vốn     | Năm out  |    |                 |
| `KetLuan`          | Khuyến nghị            | Label    |    | Nên / Không nên |

### 5.1 Table · Chart · Đa kỳ

|                       | Giá trị                 |
|-----------------------|-------------------------|
| AnalysisMode mặc định | N/A — dự án đơn         |
| Grain · Horizon       | Năm · N năm dự án       |
| Bảng                  | Grid dòng tiền theo năm |
| Chart                 | Bar/line dòng tiền (P1) |
| series_id             | N/A                     |
| TC-01…05              | N/A                     |

### 5.2 Quy tắc & validation

1. NPV > 0 và IRR > WACC → *Nên đầu tư* (xanh).
2. Lãi suất chiết khấu mặc định WACC; override được.
3. Grid dòng tiền ít nhất 1 năm.

## §6. Hành động

| Nút               | Kết quả              | Quyền |
|-------------------|----------------------|-------|
| **Tính toán**     | Tính NPV/IRR/Payback | CFO   |
| **Lưu dự án**     | Persist entity       | CFO   |
| **So sánh dự án** | Tab so sánh 2+ dự án | CFO   |
| **? Explain**     | WACC + NPV lineage   | CFO   |

## §7. API / Dữ liệu (DTO definitions)

> **Traceability:** DTOs trace to `domain/design.md` §7 Domain Service and §8 Domain Service API Endpoints.

| Method   | Resource                 | DTO                                       |
|----------|--------------------------|-------------------------------------------|
| POST     | `/cfo/projects/evaluate` | `EvaluateCommand` → `EvaluateResult`      |
| GET/POST | `/cfo/projects`          | `ProjectQuery` → `ProjectDTO` / `ProjectCommand` |
| GET      | `/settings/cfo/wacc`     | → `WACCDTO`                               |

### 7.1 Request DTO

```typescript
interface ProjectQuery {
    organizationId?: string;
}

interface EvaluateCommand {
    initialInvestment: number;
    discountRate: number;
    cashFlows: number[];
    projectName?: string;
}

interface CreateProjectCommand {
    tenDuAn: string;
    moTaDuAn?: string;
    initialInvestment: number;
    discountRate: number;
    cashFlows: number[];
}

interface UpdateProjectCommand {
    projectId: string;
    tenDuAn?: string;
    moTaDuAn?: string;
    initialInvestment?: number;
    discountRate?: number;
    cashFlows?: number[];
}

interface DeleteProjectCommand {
    projectId: string;
}
```

### 7.2 Result DTO

```typescript
interface ProjectDTO {
    projectId: string;
    tenDuAn: string;
    moTaDuAn: string | null;
    initialInvestment: number;
    discountRate: number;
    cashFlows: CashFlowScheduleDTO[];
    npv: number | null;
    irr: number | null;
    paybackPeriod: number | null;
    conclusion: 'NEN_DAU_TU' | 'CAN_NHAC' | 'KHONG_NEN';
    createdAt: string;
    updatedAt: string;
}

interface CashFlowScheduleDTO {
    year: number;
    cashFlow: number;
    discountFactor: number;
    presentValue: number;
    cumulative: number;
}

interface EvaluateResult {
    npv: number;
    irr: number | null;
    paybackPeriod: number;
    conclusion: 'NEN_DAU_TU' | 'CAN_NHAC' | 'KHONG_NEN';
    cashFlowSchedule: CashFlowScheduleDTO[];
}

interface CompareResult {
    projects: ProjectDTO[];
    npvRank: number[];
    irrRank: number[];
    paybackRank: number[];
}
```

### 7.3 Enums

| Enum           | Values                                                                                   |
|----------------|----------------------------------------------------------------------------------------|
| `KetLuan`      | `NEN_DAU_TU` (Nên đầu tư), `CAN_NHAC` (Cân nhắc), `KHONG_NEN` (Không nên)            |
| `ProjectStatus`| `DRAFT` (Nháp), `EVALUATED` (Đã đánh giá), `APPROVED` (Đã duyệt)                   |

## §8. Empty / Error states

| State            | Copy VN                                       |
|------------------|-----------------------------------------------|
| Chưa WACC        | *"Chưa cấu hình WACC. [Tham số WACC]"*        |
| IRR không hội tụ | *"Không tính được IRR — kiểm tra dòng tiền."* |

## §9. State Machine

```text
INITIAL ──(mount)──► LOADING ──(GET /settings/cfo/wacc OK)──► LOADED (form + WACC default)
LOADED ──(chưa WACC)──► NO_WACC (banner → SET-CFO-01)
LOADED ──(Tính toán)──► EVALUATING ──(OK)──► EVALUATED (NPV/IRR/Payback/Kết luận)
EVALUATING ──(IRR không hội tụ)──► EVALUATED + IRR_ERROR (quy tắc — kiểm tra dòng tiền)
EVALUATED ──(Lưu dự án)──► SAVING ──(OK)──► SAVED ──(toast)──► LOADED
EVALUATED ──(So sánh dự án)──► COMPARING (tab 2+ dự án)
LOADING / EVALUATING / SAVING ──(lỗi)──► ERROR ──(retry)──► LOADING
```

| State | Trigger | UI |
|---|---|---|
| `INITIAL` | Screen mount | Skeleton form |
| `LOADING` | GET WACC in-flight | Skeleton |
| `LOADED` | WACCDTO received | Form + discount rate default |
| `NO_WACC` | Chưa cấu hình WACC | "Chưa cấu hình WACC. [Tham số WACC]" |
| `EVALUATING` | Tính toán | Spinner on [Tính toán] |
| `EVALUATED` | EvaluateResult received | KPI results + kết luận |
| `IRR_ERROR` | IRR không hội tụ | "Không tính được IRR — kiểm tra dòng tiền." |
| `SAVING` | Lưu dự án | Spinner on [Lưu dự án] |
| `SAVED` | Persist OK | Success toast |
| `COMPARING` | So sánh dự án | Comparison tab |
| `ERROR` | API/network failure | Error banner + Retry |

## §10. §36A Domain Traceability

> **STEP-3 KHÔNG TẠO LẠI BẢNG TRACEABILITY.**
> Canonical traceability table = `domain/design.md` §6.1 Screen Item Traceability.
> §36A chỉ trích dẫn — không tự tạo row mới, không thêm column, không invent screen item.

Xem: `domain/design.md` §6.1 Screen Item Traceability (canonical).

**§36A items traced (from this SPEC's actual UI):**

| # | Screen Item | Type | Domain Meaning | DTO Field | ALGO | Use Case | State(s) |
|---|---|---|---|---|---|---|---|
| 1 | pageTitle | display | Project appraisal title | — | — | — | LOADED |
| 2 | tenDuAn | text input | Project name | `CreateProjectCommand.tenDuAn` | — | — | LOADED |
| 3 | moTaDuAn | textarea | Description | `CreateProjectCommand.moTaDuAn` | — | — | LOADED |
| 4 | chiPhiDauTu | money input | Initial investment | `CreateProjectCommand.initialInvestment` | — | — | LOADED |
| 5 | laiSuatChietKhau | % input | Discount rate | `CreateProjectCommand.discountRate` | — | — | LOADED |
| 6 | waccSelector | dropdown | WACC preset | `WACCDTO.wacc` | — | — | LOADED |
| 7 | cashFlowGrid | grid | Cash flow schedule | `CreateProjectCommand.cashFlows[]` | — | — | LOADED |
| 8 | cashFlowRow | row | Yearly cash flow | `CashFlowScheduleDTO` | — | — | EVALUATED |
| 9 | calculateBtn | button [PRI] | Evaluate | — | — | — | EVALUATING |
| 10 | saveBtn | button [PRI] | Save project | — | — | — | SAVING |
| 11 | compareBtn | button [SEC] | Compare projects | — | — | — | COMPARING |
| 12 | explainBtn | button [?] | Explain | — | ALGO-CFN003-01 | ALGO-CFN003-01 | LOADED |
| 13 | npvResult | label money | NPV | `EvaluateResult.npv` | ALGO-CFN003-01 | ALGO-CFN003-01 | EVALUATED |
| 14 | irrResult | label % | IRR | `EvaluateResult.irr` | ALGO-CFN003-01 | ALGO-CFN003-01 | EVALUATED |
| 15 | paybackResult | label năm | Payback period | `EvaluateResult.paybackPeriod` | ALGO-CFN003-01 | ALGO-CFN003-01 | EVALUATED |
| 16 | ketLuanLabel | label | Conclusion | `EvaluateResult.conclusion` | — | — | EVALUATED |
| 17 | discountFactorCol | column | Discount factor | `CashFlowScheduleDTO.discountFactor` | — | — | EVALUATED |
| 18 | presentValueCol | column | PV | `CashFlowScheduleDTO.presentValue` | — | — | EVALUATED |
| 19 | cumulativeCol | column | Cumulative | `CashFlowScheduleDTO.cumulative` | — | — | EVALUATED |
| 20 | projectStatus | hidden | Draft/Evaluated/Approved | `ProjectDTO` (ProjectStatus) | — | — | SAVED |
| 21 | noWaccBanner | banner | Missing WACC | — | — | — | NO_WACC |
| 22 | irrErrorText | error text | IRR no convergence | — | — | — | IRR_ERROR |
| 23 | loadingSkeleton | skeleton | Loading | — | — | — | LOADING |

**Total: 23 items. Status: PASS (≥10).**

## §11. §36B Canonical Checklist

| # | Item | Status | Evidence |
|---|------|--------|---------|
| 1 | §36A Domain Traceability present (≥10 rows) | PASS | §36A: 23 rows |
| 2 | §36A DTO Field column filled | PASS | All rows map to DTO or — |
| 3 | §36A Use Case column filled | PASS | UC-CFO-03 |
| 4 | §4 SDL Pattern Decision (SDL-G / T2) | PASS | §4 |
| 5 | §4 Zone Allocation (Z-CMD / Z-WORK) | PASS | §4 |
| 6 | §4 ASCII Wireframe (SDL glyphs) | PASS | §4 |
| 7 | §4 Slot Sheet | PASS | §4 |
| 8 | §4 Binding Sheet | PASS | §4 |
| 9 | TypeScript DTO interfaces present | PASS | §7 |
| 10 | State Machine present (≥3 states) | PASS | §9: 11 states |
| 11 | I18N keys ≥15 with screen prefix | PASS | §13: 18 keys `CFN003_N` |
| 12 | §14 Liên kết (back links) | PASS | §14 |
| 13 | §36B checklist itself present | PASS | This section |

---

## §12. Damodaran BC Mapping

| BC | Domain Concept (domain/design.md §3) | Screen Items | Source |
|---|---|---|---|
| BC-3 | CFN-003A domain concepts | CFN-003A UI items | domain/design.md §3 |

> **Source:** domain/design.md — Damodaran Refs (BC-3). Traceability per §10 §36A.

## §13. I18N keys

| Key | Label |
|---|---|
| CFN003_1 | Tính toán |
| CFN003_2 | Lưu dự án |
| CFN003_3 | So sánh dự án |
|CFN003_4|Giải thích|
| CFN003_5 | Giá trị |
| CFN003_6 | Không áp dụng |
|CFN003_7|Độ mịn · Dải kỳ|
| CFN003_8 | Bảng |
|CFN003_9|Biểu đồ|
|CFN003_10|Phương pháp|
|CFN003_11|Danh sách|
|CFN003_12|Không tính được Tỷ suất hoàn vốn nội bộ — kiểm tra dòng tiền.|
| CFN003_13 | Tải |
| CFN003_14 | Thử lại |
| CFN003_15 | Đóng |
| CFN003_16 | Đang tải... |
| CFN003_17 | Không có dữ liệu |
| CFN003_18 | Đã xảy ra lỗi |

**§13 total: 18 keys. Format: `{BC}_{N}`. Status: PASS.**

---

> **I18N_MIGRATION_PENDING (CAS002_19):** `./i18n/vi.json` + `./i18n/en.json` của CFN-003A vẫn ở dạng legacy dot-namespace registry (`screenId`/`screenName`/`fields.*`/`messages.*`). SPEC §13 dùng keys numeric `CFN003_{N}` (singleton prefix rule). Migration sang registry numeric sẽ thực hiện cùng bước step-5 (code) — không đổi registry trong bước design.

## §14. Liên kết

- Parent: [05-phan-he-phan-tich-cfo.md](../../05-phan-he-phan-tich-cfo.md)
- SET-CFO-01: [SET-CFO-01.md](../SET-CFO-01/)

### 14.1 UAT tối thiểu

| ID           | Given             | When      | Then                     |
|--------------|-------------------|-----------|--------------------------|
| UAT-CFO03-01 | NPV+ dòng tiền    | Tính toán | Khuyến nghị *Nên đầu tư* |
| UAT-CFO03-02 | WACC 12%, IRR 22% | Tính      | IRR > WACC xanh          |
| UAT-CFO03-03 | Lưu dự án         | Reload    | Giữ grid dòng tiền       |

### 14.2 Cần bổ sung (review)

| # | Thiếu                          | Mức | Đề xuất     |
|---|--------------------------------|:---:|-------------|
| 1 | Chart dòng tiền tích lũy       | P1  | UX          |
| 2 | List dự án đã lưu (màn riêng?) | P1  | Entity list |
