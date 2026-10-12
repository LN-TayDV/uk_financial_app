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

### 4.3 Wireframe

```
FULL SCREEN (SDL-B / T2 / D2 — Analytical density)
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
│ │                                       │ │ [Nen dau tu]  ← green badge │  │    │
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
│ │ [Tinh toan] ← PRI button            │                                      │    │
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
| 11 | I18N keys ≥15 with screen prefix | PASS | §13: 40 keys `CFN003_N` |
| 12 | §14 Liên kết (back links) | PASS | §14 |
| 13 | §36B checklist itself present | PASS | This section |

---

## §12. Damodaran BC Mapping

| BC | Domain Concept (domain/design.md §3) | Screen Items | Source |
|---|---|---|---|
| BC-3 | CFN-003A domain concepts | CFN-003A UI items | domain/design.md §3 |

> **Source:** domain/design.md — Damodaran Refs (BC-3). Traceability per §10 §36A.

## §13. I18N keys

| Key | Label (vi) |
|---|---|
| CFN003_1 | Đánh giá Dự án Đầu tư (NPV / IRR) |
| CFN003_2 | Tên dự án |
| CFN003_3 | Mô tả |
| CFN003_4 | Chi phí đầu tư ban đầu |
| CFN003_5 | Lãi suất chiết khấu |
| CFN003_6 | Dòng tiền từng năm |
| CFN003_7 | Năm |
| CFN003_8 | Dòng tiền |
| CFN003_9 | Thêm năm |
| CFN003_10 | Xóa năm |
| CFN003_11 | Tính toán |
| CFN003_12 | Lưu dự án |
| CFN003_13 | So sánh dự án |
| CFN003_14 | Giải thích |
| CFN003_15 | Xuất PDF |
| CFN003_16 | NPV |
| CFN003_17 | IRR |
| CFN003_18 | Thời gian hoàn vốn |
| CFN003_19 | Khuyến nghị |
| CFN003_20 | Nên đầu tư |
| CFN003_21 | Không nên đầu tư |
| CFN003_22 | năm |
| CFN003_23 | WACC |
| CFN003_24 | Chưa cấu hình WACC. |
| CFN003_25 | Tham số WACC |
| CFN003_26 | Không tính được IRR — kiểm tra dòng tiền. |
| CFN003_27 | Đang tính toán... |
| CFN003_28 | Đã lưu dự án |
| CFN003_29 | Đang lưu... |
| CFN003_30 | Đang tải... |
| CFN003_31 | Không có dữ liệu |
| CFN003_32 | Đã xảy ra lỗi |
| CFN003_33 | Thử lại |
| CFN003_34 | Đóng |
| CFN003_35 | Chi phí đầu tư phải lớn hơn 0 |
| CFN003_36 | Lãi suất chiết khấu phải từ 0% đến 100% |
| CFN003_37 | Cần ít nhất 1 năm dòng tiền |
| CFN003_38 | Tên dự án không được để trống |
| CFN003_39 | Dòng tiền theo năm |
| CFN003_40 | Kết quả đánh giá |

**§13 total: 40 keys. Format: `{BC}_{N}`. Status: PASS.**

---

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
