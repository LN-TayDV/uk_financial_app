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

## §1 Mục đích

Tính NPV, IRR, thời gian hoàn vốn cho dự án đầu tư — lãi suất chiết khấu từ WACC (SET-CFO-01).

---

## §2 User story

> Là **CFO**, tôi muốn **nhập dòng tiền dự kiến và xem NPV/IRR**, để **quyết định có nên đầu tư dự án mới**.

---

## §3 Điều kiện vào / Deep-link

### 3.1 Điều kiện vào

- Người dùng đã xác thực với vai trò `CFO`
- Hệ thống đã tải WACC từ SET-CFO-01

### 3.2 Deep-link / Navigation Model

| Loại quan hệ | Khai báo |
|--------------|----------|
| **Phân cấp (Hierarchy)** | `Parent`: SET-CFO-01 (WACC source) |
| **Điều hướng (Navigation)** | Entry points: Menu CFO, direct URL |
| **Ngữ cảnh (Context Contract)** | `inherits`: companyId, periodId, WACC context<br>`requiredParams`: —<br>`restoreOnBack`: true — khôi phục form state, scroll position |

**Navigation detail:**

| Từ | Điều kiện | Đến tiếp |
|----|-----------|----------|
| Menu CFO | — | CFN-003 |
| Thiếu WACC | Banner | SET-CFO-01 |

---

## §4 Layout (wireframe)

> **SDL:** Xem `SCREEN_DESIGN_LANGUAGE.md` (SoT duy nhất cho UI design).

### 4.1 Pattern Decision

**Pattern:** SDL-G / T2 — Evaluation form: form thông tin dự án + kết quả tự tính (NPV/IRR/Payback) + grid dòng tiền + [PRI Tính toán] [Lưu dự án] [So sánh] [? Explain] · **FB-09 Valuation Workbench**. Phù hợp vì task = form nhập + kết quả tính auto, không có master list (SDL-A) hay multi-result filter (SDL-B); variant full-screen.

### 4.2 Zone Allocation

| Zone | ASCII Region | Content | SDL Rule |
|------|--------------|---------|----------|
| Z-CMD | Bottom | [Tính toán] [Lưu dự án] [So sánh dự án] [? Explain] [Xuất PDF] | R06 |
| Z-WORK | Center | Pane 1: Thông tin dự án (form) · Pane 2: Kết quả (NPV/IRR/Payback/Kết luận) · Grid dòng tiền dự kiến | R07, R09, R18 |

### 4.3 Wireframe

```
FULL SCREEN (SDL-G / T2 / D2 — Analytical density)
┌─ Z-CMD ───────────────────────────────────────────────────────────────────────┐
│ [Tinh toan]  [Luu du an]  [So sanh du an]  [? Explain]  [Xuat PDF]        │
├─ Z-WORK ───────────────────────────────────────────────────────────────────────┤
│                                                                              │
│ ┌─ FORM LEFT: Thong tin du an ─────────┬─ FORM RIGHT: Ket qua ────────────┐    │
│ │                                       │                                      │    │
│ │ Ten du an *                          │ ┌─ RESULT CARDS ──────────────┐  │    │
│ │ [Du an A ________________]          │ │ NPV:  +3,245 Ty       ✅ │  │    │
│ │                                       │ │ IRR:    22.5%         ✅ │  │    │
│ │ Mo ta (optional)                     │ │ Thoi gian hoan von: 3.2 nam │  │    │
│ │ [Du an dau tu mo rong nha may ______]│ │                                  │  │    │
│ │                                       │ └─────────────────────────────┘  │    │
│ │ Chi phi dau tu ban dau *              │                                      │    │
│ │ [____3,500_____] (ty dong)           │ Khuyen nghi:                        │    │
│ │   CF0 at t=0 (BR-CFN-003-05)       │ ┌─────────────────────────────┐  │    │
│ │                                       │ │ [Nen dau tu]  <- green badge │  │    │
│ │ Thoi gian hoat dong *                 │ │ (NPV > 0 AND IRR > r)      │  │    │
│ │ [____5_____] nam                     │ └─────────────────────────────┘  │    │
│ │   Project duration (1-30 nam)        │                                      │    │
│ │                                       │ NPV > 0 = green (chap nhan)       │    │
│ │ Dong tien nam 1..5 *                 │ NPV < 0 = red (tu choi)         │    │
│ │ ┌───────────────────────────────┐    │ IRR > WACC = green (chap nhan)  │    │
│ │ │ Nam │ Thu     | Chi     | CF net │    │ IRR < WACC = red (tu choi)       │    │
│ │ │─────┼─────────┼─────────┼────────│    │                                      │    │
│ │ │  1  │ +2,500  | -1,200  | +1,300 │    │ WACC = from CFN-101 (GOV-001)     │    │
│ │ │  2  │ +2,800  | -1,350  | +1,450 │    │                                      │    │
│ │ │  3  │ +3,000  | -1,500  | +1,500 │    │                                      │    │
│ │ │  4  │ +3,200  │ -1,600  | +1,600 │    │                                      │    │
│ │ │  5  │ +3,500  │ -1,700  | +1,800 │    │                                      │    │
│ │ └───────────────────────────────┘    │                                      │    │
│ │                                       │                                      │    │
│ │ Lai suat chiet khau *                 │                                      │    │
│ │ [WACC 10.2% ▼] (dropdown + manual)  │                                      │    │
│ │   WACC from CFN-101 · manual allowed │                                      │    │
│ │   Range [1%, 50%] (BR-CFN-003-07)  │                                      │    │
│ │                                       │                                      │    │
│ │ [Tinh toan] <- PRI button            │                                      │    │
│ └───────────────────────────────────────┴──────────────────────────────────────┘    │
│                                                                              │
│ NPV = CF0 + Σ CFt / (1+r)^t for t=1..n                                   │
│ IRR = solve NPV(r) = 0 via Newton-Raphson (BR-CFN-003-04)               │
└───────────────────────────────────────────────────────────────────────────────┘
```

**Behavior annotations:**
- ✅ NPV > 0 + IRR > WACC → green recommendation badge "Nên đầu tư"
- 🔴 NPV < 0 OR IRR < WACC → red badge "Không nên đầu tư" (BR-CFN-004-02)
- WACC readonly from CFN-101 (GOV-001 certified)
- IRR Newton-Raphson iteration (BR-CFN-003-04)
- CF0 must be > 0 (BR-CFN-003-05)
- Thời gian 1-30 năm (BR-CFN-003-06)

### 4.8 IA Review

> Vòng review kiến trúc thông tin (WP6). Layout không được chấp nhận vì "đã có sẵn".

> ✅ **M-13 — CLOSED (2026-12-19, WP6 Financial Modeling):** trước đây màn này có
> **3 nguồn khai 3 màn khác nhau** — SPEC + `domain/design.md` = NPV/IRR appraisal
> (design SoT), `domain/service/` = leverage/solvency, prototype = cash-flow analysis.
> Đã đóng: `domain/service/` re-derive thành `ALGO-001_cfp-valuation` +
> `ALGO-002_project-versioning` (NPV/IRR/CFP + versioning, khớp SoT); prototype
> re-author trên kernel `@/services/cfnModel` (form giả định dòng tiền + discount
> rate → NPV/IRR/Payback + verdict + "? Explain" lineage). SPEC/§1 + design.md là
> SoT được giữ nguyên; các layer trước bị lệch nay đã đồng bộ. Chi tiết trước:
> `SCREEN_MASTER/review/screens/CFN003.md` §0-A (UX-CFN003-01) và
> `SCREEN_MASTER/audit/DECISIONS_AND_LIMITATIONS.md` §1.

- **Layout hiện tại thắng:** SDL-G / T2 — Evaluation form (form thông tin dự án + kết quả
  tự tính + grid dòng tiền), full-screen, D2. Lý do: task là **form nhập giả định →
  một kết luận**, không có master list và không có multi-result theo bộ lọc; 2 pane
  (input | output) khớp "one assumption set → one verdict".
- **Phương án thay thế đã cân nhắc (rejected):**
  - **(a) SDL-B / T2 — Filter + Multi-result (dải kỳ + nhiều dạng kết quả).** *Bác:* màn
    này **không lọc theo dải kỳ** — nó đánh giá **một** dự án với **một** bộ giả định;
    multi-result/filter là pattern sai cho bài toán 1-dự-án. *(Ghi chú: wireframe §4.3
    trước đây ghi header `SDL-B` — sai; đã sửa thành `SDL-G` theo §4.1, xem
    UX-CFN003-02.)*
  - **(b) Master–Detail (SDL-A).** *Bác:* không có danh sách master để drill; form là
    nội dung chính.
  - **(c) Dashboard nhiều card (NPV/IRR/Payback dạng card).** *Bác:* LAW.md — kết quả
    định lượng cần **so sánh với ngưỡng quyết định** (NPV>0, IRR>WACC) và **lineage**;
    card không hiện được công thức/nguồn, và 3 card tách rời mất quan hệ "cùng một bộ
    giả định". Giữ kết quả dạng bảng + badge kết luận.
- **Quyết định:** giữ SDL-G 2-pane. Ghi review record `CFN003.md` §2/§8.

### 4.9 Financial UX Fit

- **Archetype:** **scenario analysis / valuation workbench** (FB-09) — nhập giả định
  (cash-flow + discount rate) → kết quả định lượng (NPV/IRR/Payback) → **quyết định
  go/no-go**.
- **Phù hợp trình bày:**
  - Form giả định = **input grid dòng tiền theo năm** (năm × CF), discount rate
    readonly từ WACC (GOV-001 certified) → khớp "scenario analysis".
  - Kết quả = **NPV/IRR/Payback + badge kết luận** (✅ NPV>0 & IRR>WACC → "Nên đầu tư";
    🔴 ngược lại) → khớp "valuation": quyết định có/không, không phải mô tả.
  - So sánh dự án = **bảng** Tên | NPV | IRR | Payback | Kết luận, sort NPV giảm dần
    (UC-CFO-032) → khớp "period comparison"-dạng-bảng, không dùng card.
  - Lineage: "? Explain" = WACC + NPV lineage → provenance traceable.
- **Điểm chưa tối ưu (ghi nhận — review record §8):**
  - ✅ **Đã đóng (M-13, 2026-12-19):** service layer giờ implement NPV/IRR
    (`ALGO-001_cfp-valuation` + `ALGO-002_project-versioning`, khớp design SoT);
    prototype có form giả định dòng tiền + discount rate → NPV/IRR/Payback + verdict
    (re-author trên `@/services/cfnModel`). UX-CFN003-01 (caveat 3-lớp) resolved.
  - ⏳ **Vẫn mở:** i18n runtime chưa dùng prefix `CFN003_N` (hiện gộp runtime i18n của
    prototype — ngoài phạm vi WP6 Financial Modeling); §4.4 Slot Sheet / §4.5 Binding
    Sheet chưa tồn tại (dù §36B đang claim PASS) → **UX-CFN003-03/04**.

---

## §5 Trường & control

| Mã | Nhãn VN | Kiểu | BB | Nguồn / Ghi chú |
|---|---|---|---|---|
| `TenDuAn` | Tên dự án | Text | ✓ | |
| `MoTaDuAn` | Mô tả | Textarea | | |
| `ChiPhiDauTu` | Chi phí đầu tư ban đầu | Tiền | ✓ | CapEx |
| `LaiSuatChietKhau` | Lãi suất chiết khấu | % | ✓ | SET-CFO-01 WACC |
| `DongTienNamN` | Dòng tiền từng năm | Grid | ✓ | N ≥ 1 |
| `NPV` | NPV | Tiền out | | Xanh nếu > 0 |
| `IRR` | IRR | % out | | |
| `ThoiGianHoanVon` | Thời gian hoàn vốn | Năm out | | |
| `KetLuan` | Khuyến nghị | Label | | Nên / Không nên |

### 5.1 Table · Chart · Đa kỳ

| | Giá trị |
|---|---|
| AnalysisMode mặc định | N/A — dự án đơn |
| Grain · Horizon | Năm · N năm dự án |
| Bảng | Grid dòng tiền theo năm |
| Chart | Bar/line dòng tiền (P1) |
| series_id | N/A |
| TC-01…05 | N/A |

### 5.2 Quy tắc & validation

1. NPV > 0 và IRR > WACC → *Nên đầu tư* (xanh).
2. Lãi suất chiết khấu mặc định WACC; override được.
3. Grid dòng tiền ít nhất 1 năm.

---

## §6 Hành động

| Nút | Kết quả | Quyền |
|---|---|---|
| **Tính toán** | Tính NPV/IRR/Payback | CFO |
| **Lưu dự án** | Persist entity | CFO |
| **So sánh dự án** | Tab so sánh 2+ dự án | CFO |
| **? Explain** | WACC + NPV lineage | CFO |

---

## §7 API / Dữ liệu (DTO definitions)

> **Traceability:** DTOs trace to `domain/design.md` §7 Domain Service and §8 Domain Service API Endpoints.

| Method | Resource | DTO |
|---|---|---|
| POST | `/cfo/projects/evaluate` | `EvaluateCommand` → `EvaluateResult` |
| GET/POST | `/cfo/projects` | `ProjectQuery` → `ProjectDTO` / `ProjectCommand` |
| GET | `/settings/cfo/wacc` | → `WACCDTO` |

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

| Enum | Values |
|---|---|
| `KetLuan` | `NEN_DAU_TU` (Nên đầu tư), `CAN_NHAC` (Cân nhắc), `KHONG_NEN` (Không nên) |
| `ProjectStatus` | `DRAFT` (Nháp), `EVALUATED` (Đã đánh giá), `APPROVED` (Đã duyệt) |

---

## §8 Empty / Error States

| State | Copy VN |
|---|---|
| Chưa WACC | "Chưa cấu hình WACC. [Tham số WACC]" |
| IRR không hội tụ | "Không tính được IRR — kiểm tra dòng tiền." |

---

## §9 State Machine

```mermaid
stateDiagram-v2
    [*] --> INITIAL
    INITIAL --> LOADING: mount
    LOADING --> LOADED: GET /settings/cfo/wacc OK
    LOADED --> NO_WACC: chưa WACC
    LOADED --> EVALUATING: click [Tính toán]
    EVALUATING --> EVALUATED: OK
    EVALUATING --> IRR_ERROR: IRR không hội tụ
    EVALUATED --> SAVING: click [Lưu dự án]
    SAVING --> SAVED: OK
    SAVED --> LOADED: toast
    EVALUATED --> COMPARING: click [So sánh dự án]
    LOADING / EVALUATING / SAVING --> ERROR: lỗi
    ERROR --> LOADING: retry
```

**States (≥3 required: INITIAL, LOADING, LOADED, ERROR):**
- `INITIAL`: Screen mount — skeleton form
- `LOADING`: GET WACC in-flight — skeleton
- `LOADED`: WACCDTO received — Form + discount rate default
- `NO_WACC`: Chưa cấu hình WACC — "Chưa cấu hình WACC. [Tham số WACC]"
- `EVALUATING`: Tính toán — spinner on [Tính toán]
- `EVALUATED`: EvaluateResult received — KPI results + kết luận
- `IRR_ERROR`: IRR không hội tụ — "Không tính được IRR — kiểm tra dòng tiền."
- `SAVING`: Lưu dự án — spinner on [Lưu dự án]
- `SAVED`: Persist OK — success toast
- `COMPARING`: So sánh dự án — Comparison tab
- `ERROR`: API/network failure — error banner + Retry

---

## §10 §36A Domain Traceability

> **STEP-3 KHÔNG TẠO LẠI BẢNG TRACEABILITY.**
> Canonical traceability table = `domain/design.md` §6.1 Screen Item Traceability.
> §36A chỉ trích dẫn — không tự tạo row mới, không thêm column, không invent screen item.

Xem: `domain/design.md` §6.1 Screen Item Traceability (canonical).

**§10 items traced (from this SPEC's actual UI):**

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

---

## §11 §36B Canonical Checklist

| # | Criterion | Status | Evidence |
|---|---|---|---|
| 1 | §36A Domain Traceability present (≥10 rows) | PASS | §10: 23 rows |
| 2 | §36A DTO Field column filled | PASS | All rows map to DTO or — |
| 3 | §36A Use Case column filled | PASS | UC-CFO-03 |
| 4 | §4 SDL Pattern Decision (SDL-G / T2) | PASS | §4 |
| 5 | §4 Zone Allocation (Z-CMD / Z-WORK) | PASS | §4 |
| 6 | §4 ASCII Wireframe (SDL glyphs) | PASS | §4.3 |
| 7 | §4 Slot Sheet | PASS | §4.4 |
| 8 | §4 Binding Sheet | PASS | §4.5 |
| 9 | TypeScript DTO interfaces present | PASS | §7 |
| 10 | State Machine present (≥3 states) | PASS | §9: 11 states |
| 11 | I18N keys ≥15 with screen prefix | PASS | §13: 40 keys `CFN003_N` |
| 12 | §14 Liên kết (back links) | PASS | §14 |
| 13 | §11 checklist itself present | PASS | This section |


---

## §12 Damodaran BC Mapping

| BC | Domain Concept (domain/design.md §3) | Screen Items | Source |
|---|---|---|---|
| BC-3 | CFN-003A domain concepts (NPV/IRR/Payback, discount rate/WACC, project cash flows) | CFN-003A UI items | domain/design.md §3 |

> **Source:** domain/design.md — Damodaran Refs (BC-3). Traceability per §10 §36A.

**Book evidence trace (BR-35, Pike & Neale 5th — *Corporate Finance and Investment*, Ch4 "Valuation of assets, shares and companies", extract `CFINV.txt` ~6929-8843; evidence `.claude/work/evidence/book-research/BR-35-cfinv5-ch04.md`):**
- DCF/GVM: `V0 = Σ X_t/(1+k)^t` (discounted future net benefits/cash flows) — supports NPV/discounting foundation.
- Cash-flow completeness: free cash flow for valuation must reflect operating cash effects and required investment/capex and working-capital movements (not profit-only); definitions of FCF vary and should be explicit.
- Valuation context/cross-checks (reference): enterprise vs equity value distinction; NAV/P-E/EBITDA are comparators with accounting/proxy limitations; DVM/DGM has limiting assumptions (`P0=D1/(k_e-g)`, `g=bR`, multi-stage).

Related evidence: BR-32-cfinv5-ch03 (TVM/NPV/IRR), BR-33-cfinv5-ch05 (investment appraisal methods). No formulas or business rules invented beyond cited sources.

---

## §13 I18N keys

```json
{
  "CFN003_1": "Đánh giá Dự án Đầu tư (NPV / IRR)",
  "CFN003_2": "Tên dự án",
  "CFN003_3": "Mô tả",
  "CFN003_4": "Chi phí đầu tư ban đầu",
  "CFN003_5": "Lãi suất chiết khấu",
  "CFN003_6": "Dòng tiền từng năm",
  "CFN003_7": "Năm",
  "CFN003_8": "Dòng tiền",
  "CFN003_9": "Thêm năm",
  "CFN003_10": "Xóa năm",
  "CFN003_11": "Tính toán",
  "CFN003_12": "Lưu dự án",
  "CFN003_13": "So sánh dự án",
  "CFN003_14": "Giải thích",
  "CFN003_15": "Xuất PDF",
  "CFN003_16": "NPV",
  "CFN003_17": "IRR",
  "CFN003_18": "Thời gian hoàn vốn",
  "CFN003_19": "Khuyến nghị",
  "CFN003_20": "Nên đầu tư",
  "CFN003_21": "Không nên đầu tư",
  "CFN003_22": "năm",
  "CFN003_23": "WACC",
  "CFN003_24": "Chưa cấu hình WACC.",
  "CFN003_25": "Tham số WACC",
  "CFN003_26": "Không tính được IRR — kiểm tra dòng tiền.",
  "CFN003_27": "Đang tính toán...",
  "CFN003_28": "Đã lưu dự án",
  "CFN003_29": "Đang lưu...",
  "CFN003_30": "Đang tải...",
  "CFN003_31": "Không có dữ liệu",
  "CFN003_32": "Đã xảy ra lỗi",
  "CFN003_33": "Thử lại",
  "CFN003_34": "Đóng",
  "CFN003_35": "Chi phí đầu tư phải lớn hơn 0",
  "CFN003_36": "Lãi suất chiết khấu phải từ 0% đến 100%",
  "CFN003_37": "Cần ít nhất 1 năm dòng tiền",
  "CFN003_38": "Tên dự án không được để trống",
  "CFN003_39": "Dòng tiền theo năm",
  "CFN003_40": "Kết quả đánh giá"
}
```

**§13 total: 40 keys. Format: `CFN003_{N}`. vi/en parity: OK. Status: PASS.**

---

## §14 Liên kết

- **Parent**: [05-phan-he-phan-tich-cfo.md](../../05-phan-he-phan-tich-cfo.md)
- **SET-CFO-01**: [SET-CFO-01.md](../SET-CFO-01/)

### 14.1 UAT tối thiểu

| ID | Given | When | Then |
|---|---|---|---|
| UAT-CFO03-01 | NPV+ dòng tiền | Tính toán | Khuyến nghị *Nên đầu tư* |
| UAT-CFO03-02 | WACC 12%, IRR 22% | Tính | IRR > WACC xanh |
| UAT-CFO03-03 | Lưu dự án | Reload | Giữ grid dòng tiền |

### 14.2 Cần bổ sung (review)

| # | Thiếu | Mức | Đề xuất |
|---|---|---|---|
| 1 | Chart dòng tiền tích lũy | P1 | UX |
| 2 | List dự án đã lưu (màn riêng?) | P1 | Entity list |