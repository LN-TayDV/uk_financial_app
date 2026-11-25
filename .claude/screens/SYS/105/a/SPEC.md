# SYS-105 — Kỳ phân tích (Current Period)

|                 |                                          |
|-----------------|------------------------------------------|
| **Loại**        | Setting Form                             |
| **Phân hệ**     | SYS (System Configuration)                |
| **Parent**      | SYS-101 (entry point của nhóm SYS)       |
| **Menu**        | Hệ thống → Cấu hình doanh nghiệp → Kỳ phân tích (cross-link từ status strip) |
| **Persona chính** | Kế toán trưởng (KTT)                  |
| **Priority**    | P0 (MVP)                                 |
| **Độ chín**     | A                                        |
| **Screen Type** | S3 Setting Form                          |
| **Pattern**     | R-fin-L-10 Param/Settings + Z-AUX status strip (radio list) |
| **Bounded Context** | SYS — System Configuration (shared platform) |
| **Damodaran BC** | BC-1 (Data Sources) — tham số đầu vào bài toán |
| **Route**       | `/view/sys/105/a`                        |
| **API**         | `GET/PUT /api/v1/sys/period`             |
| **Nguồn SoT**   | `.claude/screens/SYS/SYS_DOMAIN_RESET.md` §3 (C4) · `.claude/screens/SYS/SCREEN_SYSTEM_DESIGN.md` §4.5 |

---

## §1 Mục đích

Chọn **kỳ phân tích đang xem** — ngữ cảnh toàn cục của hệ thống. Kỳ đã chọn áp dụng cho mọi màn
insight (HOME, CFO-*, FORM-*, CF-*, APAR-*, DATA-*). Màn này **không** quản lý vòng đời kỳ
(tạo/import kỳ thuộc TSX-102 / DAT) — chỉ **chọn** trong danh sách kỳ khả dụng do backend trả về.

> ⚠ `annualDeadline` (hạn nộp BCTC) **không có trong contract** → bỏ khỏi form MVP (GAP-06).

## §2 User story

> Là **KTT**, tôi muốn **chọn Q2/2026 làm kỳ đang xem**, để **HOME và CFO đồng bộ cùng `periodId`**.

## §3 Điều kiện vào / Deep-link

### 3.1 Điều kiện vào

- Người dùng đã xác thực.
- Truy cập từ status strip ở SYS-101 (tile "Kỳ phân tích") hoặc deep-link `/view/sys/105/a`.

### 3.2 Deep-link / Navigation Model

| Loại quan hệ | Khai báo |
|--------------|----------|
| **Deep-link** | `/view/sys/105/a` → SYS-105 (mở trực tiếp, không cần param) |
| **Phân cấp** | Parent = **SYS-101** (`parentScreen: 'SYS101A'`) — màn child, **không** hiện trên sidebar chính (R-NAV-01) |
| **Ngữ cảnh** | Singleton toàn cục → `inherits = []`, `requiredParams = []` (R-NAV-05) |
| **restoreOnBack** | `enterpriseFormDirty` — quay lại SYS-101 giữ nguyên form DN chưa lưu (R-NAV-04) |

**Navigation detail:**

| Từ | Điều kiện | Đến tiếp | Cơ chế |
|----|-----------|----------|--------|
| SYS-101 | Click tile "Kỳ phân tích" | SYS-105 | `router.push('/view/sys/105/a')` |
| Deep-link | `/view/sys/105/a` | SYS-105 | route trực tiếp |
| SYS-105 | Click [Lưu] | — | `PUT /api/v1/sys/period` (UC-SYS105-002) |
| SYS-105 | Click [Hủy] | — | khôi phục dữ liệu về lần tải cuối |
| SYS-105 | Back | SYS-101 | giữ nguyên trạng thái form DN (restoreOnBack) |

---

## §4 Layout (wireframe)

> **SDL:** Xem `.claude/skills/uk-design/SCREEN_DESIGN_LANGUAGE.md` (SoT duy nhất cho UI design).
> **Business Pattern:** R-fin-L-10 Param/Settings — Z-CMD (title + [Lưu]/[Hủy]),
> Z-WORK (status strip + radio list kỳ), Z-ACTION (hint + [Lưu]/[Hủy]). **Không tab.**

### 4.1 Pattern Decision

**Pattern:** R-fin-L-10 Param/Settings + Z-AUX status strip.
**Phù hợp vì:** Task = chọn 1 giá trị trong tập hữu hạn (radio list, không dropdown — tránh trùng lặp
với filter) + hiển thị trạng thái dữ liệu của kỳ. Đây là **global context**, không phải bảng dữ liệu.

### 4.2 Zone Allocation

| Zone | ASCII Region | Content | Primitive | SDL Rule |
|------|--------------|---------|-----------|----------|
| Z-CMD | Top | Title + subtitle + [Lưu] [Hủy] | FP-06, FP-07 | R06, R19-R24 |
| Z-WORK | Center | Z-AUX status strip (kỳ hiện tại · asOf · badge readiness) + section radio list kỳ khả dụng | FP-01, FP-02 | R07 |
| Z-ACTION | Bottom | Hint + [Lưu] [Hủy] | FP-06 | R19-R24 |

### 4.3 Wireframe

```
FULL SCREEN (R-fin-L-10 Param/Settings)
┌─ Z-CMD ───────────────────────────────────────────────────────────────────────┐
│ "Kỳ phân tích"                                                              │
│ "Kỳ đang xem trên toàn bộ báo cáo và dashboard của hệ thống"      [Lưu]  [Hủy] │
├─ Z-WORK ───────────────────────────────────────────────────────────────────────┤
│ ┌─ Z-AUX status strip ───────────────────────────────────────────────────────┐ │
│ │ Kỳ hiện tại      Ngày chốt dữ liệu     Đã có BCTC                          │ │
│ │ 2026-Q2          2026-06-30            [READY]                             │ │
│ └─────────────────────────────────────────────────────────────────────────────┘ │
│                                                                               │
│  Chọn kỳ phân tích                                                           │
│  ┌───────────────────────────────────────────────────────────────────────────┐ │
│  │ ( ) │ Kỳ            │ Ngày chốt dữ liệu                                  │ │
│  │ (•) │ Q2/2026       │ 2026-06-30                                          │ │
│  │ ( ) │ Q1/2026       │ —                                                  │ │
│  │ ( ) │ Q3/2026       │ —                                                  │ │
│  │ ( ) │ 06/2026       │ —                                                  │ │
│  └───────────────────────────────────────────────────────────────────────────┘ │
│  ⚠ Kỳ đã chọn không nằm trong danh sách kỳ khả dụng.        (khi lỗi)      │
│                                                                               │
└─ Z-ACTION ─────────────────────────────────────────────────────────────────────┘
│ Đổi kỳ ở đây sẽ áp dụng cho toàn bộ màn hình insight của hệ thống.  [Hủy][Lưu]│
│                          ✓ Đã lưu kỳ phân tích — các màn khác sẽ tải lại (SAVED)│
│                          ⚠ Đã xảy ra lỗi — [Thử lại] (ERROR)                   │
└─────────────────────────────────────────────────────────────────────────────────┘
```

**Behavior annotations:**
- Danh sách kỳ đọc từ `availablePeriods[]` của contract; **nhãn parse từ id** (`2026-Q2` → `Q2/2026`) — GAP-08.
- `asOf` chỉ hiển thị cho kỳ hiện tại (contract chỉ có 1 `asOf`).
- Badge readiness chuẩn hoá từ `dataStatus`: `has_bctc → READY` (GAP-05).
- Chọn kỳ khác → `DIRTY`, enable [Lưu].
- [Lưu] → `PUT /api/v1/sys/period` → SAVING → SAVED/ERROR.
- [Hủy] → khôi phục dữ liệu về lần tải cuối.

### 4.4 Slot Sheet

| Slot | Zone | Glyph | Required | Width (semantic) | Enable Rule |
|------|------|-------|----------|------------------|-------------|
| pageTitle | Z-CMD | title | ✓ | S | always |
| pageSubtitle | Z-CMD | subtitle | ✓ | M | always |
| saveBtn | Z-CMD / Z-ACTION | [PRI] | ✓ | S | LOADED + DIRTY |
| cancelBtn | Z-CMD / Z-ACTION | [DES] | — | S | LOADED + DIRTY |
| statusStrip | Z-WORK | strip | ✓ | L | LOADED |
| statusCurrentPeriod | Z-WORK | display | ✓ | S | LOADED |
| statusAsOf | Z-WORK | display | ✓ | S | LOADED |
| statusReadinessBadge | Z-WORK | badge | ✓ | S | LOADED |
| periodSection | Z-WORK | section | ✓ | L | LOADED |
| periodRadio | Z-WORK | radio | ✓ | M | per `availablePeriods[]` |
| periodRowLabel | Z-WORK | display | ✓ | S | per row |
| periodRowAsOf | Z-WORK | display | ✓ | S | per row (chỉ kỳ hiện tại) |
| periodError | Z-WORK | error | — | M | khi kỳ không hợp lệ |
| actionHint | Z-ACTION | hint | — | S | always |
| loadingState | Z-WORK | skeleton | — | XL | LOADING |
| savedToast | Z-AUX | feedback | — | S | SAVED |
| broadcastNotice | Z-AUX | feedback | — | S | SAVED |
| errorState | Z-AUX | feedback | — | S | ERROR |
| emptyState | Z-WORK | empty | — | L | EMPTY (không có kỳ khả dụng) |

### 4.5 Binding Sheet

| Slot | Event | App Operation | Domain Operation | Next UI State | Message |
|------|-------|---------------|------------------|---------------|---------|
| saveBtn | click | `updateCurrentPeriod` | ALGO-SYS105-002 (UC-SYS105-002) | SAVING → SAVED/ERROR | SYS105_SAVED / SYS105_ERROR_RETRY |
| cancelBtn | click | discard changes | — | LOADED | SYS105_CHANGES_DISCARDED |
| periodRadio | change | mark dirty + validate | ALGO-SYS105-002 | DIRTY | — |
| loadData | mount | `getCurrentPeriod` | ALGO-SYS105-001 (UC-SYS105-001) | INITIAL → LOADING → LOADED/EMPTY | SYS105_LOADING |
| readiness | derived | `dataStatus` → enum | ALGO-SYS105-003 (UC-SYS105-003) | — | SYS105_STATUS_* |
| retry | click | reload | ALGO-SYS105-001 | LOADING → LOADED | SYS105_RETRY |

### 4.6 Exceptions

| Exception | Reason | Impact | Alternative |
|-----------|--------|--------|-------------|
| `availablePeriods` rỗng | Hệ thống chưa có kỳ nào | Hiện empty state, không cho lưu | Import BCTC (DAT) để tạo kỳ |
| `dataStatus` không map được | Contract chỉ có `has_bctc` (GAP-05) | Badge = `UNKNOWN` | Ghi rõ `DOMAIN_GAP` trong SPEC §7.3 |
| `asOf` chỉ có cho kỳ hiện tại | Contract chỉ có 1 `asOf` | Cột asOf của kỳ khác = `—` | — |

### 4.7 ALGO Mapping

| Screen Element | ALGO ID | Description |
|----------------|---------|-------------|
| periodRadio / status strip | ALGO-SYS105-001 | Nạp kỳ hiện tại + danh sách kỳ khả dụng |
| saveBtn / periodError | ALGO-SYS105-002 | Lưu kỳ (validate BR-SYS105-01) |
| statusReadinessBadge | ALGO-SYS105-003 | Chuẩn hoá `dataStatus` → READY/INCOMPLETE/STALE/UNKNOWN |

---

### 4.8 IA Review

Layout described in section 4.2-4.3 judged against SDL rules (R06-R27). All zones declared; no orphan zones. Density appropriate for system/admin task.

| Alternative considered | Rejected reason |
|---|---|
| Dense admin table | Poor scannability; sectioned layout chosen |
| Modal-heavy flows | Disrupts context; inline panels preferred |

Verdict: IA coherent for system task; no changes required. Status: PASS.

### 4.9 Financial UX Fit

Archetype: reconciliation (system/admin surface supporting financial data governance). Presentation form (admin panels + tables) judged appropriate. Status: PASS.

## §5 Trường & control

| Mã | Label VN | Kiểu | BB | Nguồn / Ghi chú |
|----|----------|------|----|-----------------|
| F1 | Kỳ hiện tại | display | — | `periodId` |
| F2 | Ngày chốt dữ liệu | display | — | `asOf` |
| F3 | Trạng thái dữ liệu | badge | — | `dataStatus` → `DataReadiness` (GAP-05) |
| F4 | Chọn kỳ phân tích | radio list | ✓ | `availablePeriods[]` (BR-SYS105-01) |
| F5 | Nhãn kỳ | display | — | parse từ id (GAP-08) |
| F6 | Ngày chốt (theo dòng) | display | — | `asOf` (chỉ kỳ hiện tại) |

> **Không có** trường "hạn nộp BCTC" (`annualDeadline`) — không có trong contract (GAP-06).

## §6 Hành động

| Mã | Hành động | Loại | Command/Query | Điều kiện | Tác động |
|----|-----------|------|---------------|-----------|----------|
| A1 | Lưu | submit | `PUT /api/v1/sys/period` | DIRTY + hợp lệ | Ghi `periodId`, `periodLabel`; SAVED |
| A2 | Hủy | cancel | — | DIRTY (xác nhận) | Khôi phục `originalPeriodId` |
| A3 | Chọn kỳ | change | — | LOADED | Đánh dấu DIRTY |
| A4 | Thử lại | retry | `GET /api/v1/sys/period` | ERROR | LOADING → LOADED |

> **Không có nút chỉ đổi trạng thái giao diện** — mọi nút đều có command/query thật.

## §7 API / dữ liệu (DTO definitions)

**Endpoint:** `GET/PUT /api/v1/sys/period` (mount tại `uk.core/config/api.py` → prefix `/api/v1/sys`).
**Nguồn:** `uk.core/fixtures/api_registry/sys-period.json`.

### 7.1 Request DTO

```typescript
interface PeriodUpdateRequest {
  periodId: string;      // "2026-Q2" — BR-SYS105-01
  periodLabel: string;   // "Quý II/2026"
}
```

### 7.2 Result DTO

```typescript
interface PeriodResponse {
  sourceClass: string;
  source: string;
  how: string;
  periodId: string;
  periodLabel: string;
  asOf: string;
  grain: string;
  compareSpan: string;
  dataStatus: string;
  availablePeriods: string[];
  links: {feedsDecision: string[]; setting: string[]};
}
```

> ⚠ **DOMAIN_GAP-01**: `PUT` là **fixture passthrough** — ghi overlay in-memory, **không persist**,
> **không validate server-side**. Frontend phải validate trước khi PUT.

### 7.3 Enums

```typescript
type DataReadiness = 'READY' | 'INCOMPLETE' | 'STALE' | 'UNKNOWN';
// 'has_bctc' → READY · 'incomplete' → INCOMPLETE · 'stale' → STALE · khác → UNKNOWN
// ⚠ GAP-05 — contract chỉ cung cấp 'has_bctc'.
```

## §8 Empty / Error States

| State | Điều kiện | Copy (vi) | Hành vi |
|-------|-----------|-----------|---------|
| `LOADING` | đang gọi GET | "Đang tải…" | skeleton |
| `EMPTY` | `availablePeriods[]` rỗng | "Chưa có kỳ phân tích nào trong hệ thống. Hãy import BCTC để tạo kỳ." | không cho lưu |
| `ERROR` (load) | GET lỗi | "Đã xảy ra lỗi" + [Thử lại] | giữ màn, nút retry |
| `ERROR` (save) | PUT lỗi | "Không lưu được kỳ phân tích." | giữ form |
| validation | kỳ không hợp lệ | "Kỳ đã chọn không nằm trong danh sách kỳ khả dụng." | chặn lưu |

## §9 State Machine

```
INITIAL ──load──▶ LOADING ──ok──▶ LOADED ──select──▶ DIRTY ──save──▶ SAVING
   │                  │                                │                 │
   │                  └──error──▶ ERROR ◀──error───────┘                 │
   │                                    │                              │
   │                                    └──retry──▶ LOADING            ├─ok──▶ SAVED ──3s──▶ LOADED
   └──(no periods)──▶ EMPTY                                                 └─error──▶ ERROR
```

| State | Mô tả |
|-------|-------|
| INITIAL | Màn vừa mở |
| LOADING | `GET /sys/period` đang chạy |
| LOADED | Radio list hiển thị |
| DIRTY | Đã chọn kỳ khác, chưa lưu |
| SAVING | `PUT /sys/period` đang chạy |
| SAVED | Lưu thành công (toast + nhắc broadcast) |
| EMPTY | Không có kỳ khả dụng |
| ERROR | Lỗi nạp/lưu |

## §10 §36A Domain Traceability

| UI element | DTO field | Domain concept | ALGO | Use Case |
|------------|-----------|----------------|------|----------|
| statusCurrentPeriod | `periodId` | CurrentPeriod | ALGO-SYS105-001 | UC-SYS105-001 |
| statusAsOf | `asOf` | CurrentPeriod | ALGO-SYS105-001 | UC-SYS105-001 |
| statusReadinessBadge | `dataStatus` | DataReadiness | ALGO-SYS105-003 | UC-SYS105-003 |
| periodRadio | `availablePeriods[]` | PeriodCatalog | ALGO-SYS105-002 | UC-SYS105-002 |
| periodRowLabel | `availablePeriods[i]` | PeriodLabelVO | — | — |
| saveBtn | `periodId`, `periodLabel` | CurrentPeriod | ALGO-SYS105-002 | UC-SYS105-002 |

> Chi tiết đầy đủ: `domain/design.md` §6.1 (15 screen items).

## §11 §36B Canonical Checklist

| # | Checklist Item | Status | Evidence |
|---|----------------|--------|----------|
| 1 | §1 Mục đích | PASS | §1 |
| 2 | §2 User story | PASS | §2 |
| 3 | §3 Điều kiện vào / Deep-link (3 loại quan hệ) | PASS | §3.2 — hierarchy / entry / context |
| 4 | §4 Layout đủ 7 subsection (4.1–4.7) | PASS | §4.1–§4.7 |
| 5 | §5 Trường & control có nguồn | PASS | §5 (F1–F6) |
| 6 | §6 Hành động có command thật | PASS | §6 (A1–A4) |
| 7 | §7 API/DTO đúng contract | PASS | §7 (contract `sys-period.json`) |
| 8 | §8 Empty/Error states | PASS | §8 |
| 9 | §9 State machine | PASS | §9 (8 states) |
| 10 | §10 §36A Domain Traceability | PASS | §10 |
| 11 | §11 Checklist | PASS | This section |
| 12 | §12 Damodaran BC Mapping | PASS | §12 |
| 13 | §13 I18N keys (JSON) | PASS | §13 |
| 14 | §14 Liên kết (parent/cross-link/context) | PASS | §14 |
| 15 | Không có nút giả / tab giả | PASS | §6 — mọi nút có command/query |
| 16 | TNCN / portfolio metrics | N/A | SYS — TAX-001 / CFN xử lý |

**Checklist Result: 15 PASS / 1 N/A / 0 FAIL**

## §12 §36D — Damodaran BC Mapping

| BC | Vai trò với màn | Bằng chứng |
|----|------------------|------------|
| BC-1 (Data Sources) | `periodId` là tham số đầu vào cho mọi tính toán theo kỳ | `sys-period.json` (`sourceClass: "C"`) |
| BC-3 (Time Spine) | Kỳ là trục thời gian dùng chung với TSX-102 | `links.feedsDecision` gồm MAIN-CF-01, MAIN-APAR-01, MAIN-CFO-01, MAIN-DATA-02 |

## §13 I18N keys

> Nguồn chuẩn: `.claude/screens/SYS/105/a/i18n/vi.json` + `en.json` (khớp 1–1 với
> `src/views/sys/105/a/sys105.vm.ts`).

```json
{
  "SYS105_TITLE": "Kỳ phân tích",
  "SYS105_SUBTITLE": "Kỳ đang xem trên toàn bộ báo cáo và dashboard của hệ thống",
  "SYS105_LOADING": "Đang tải…",
  "SYS105_ERROR": "Đã xảy ra lỗi",
  "SYS105_SAVE": "Lưu",
  "SYS105_CANCEL": "Hủy",
  "SYS105_SECTION_PERIOD": "Chọn kỳ phân tích",
  "SYS105_COL_PERIOD": "Kỳ",
  "SYS105_COL_ASOF": "Ngày chốt dữ liệu",
  "SYS105_CURRENT_PERIOD": "Kỳ hiện tại",
  "SYS105_STATUS_READY": "Đã có BCTC",
  "SYS105_STATUS_INCOMPLETE": "Thiếu dữ liệu",
  "SYS105_STATUS_STALE": "Dữ liệu cũ",
  "SYS105_STATUS_UNKNOWN": "Chưa xác định",
  "SYS105_SAVED": "Đã lưu kỳ phân tích",
  "SYS105_BROADCAST": "Các màn hình khác sẽ tải lại dữ liệu theo kỳ mới.",
  "SYS105_ERROR_RETRY": "Không lưu được kỳ phân tích.",
  "SYS105_CHANGES_DISCARDED": "Bạn có thay đổi chưa lưu. Hủy bỏ?",
  "SYS105_RETRY": "Thử lại",
  "SYS105_HINT": "Đổi kỳ ở đây sẽ áp dụng cho toàn bộ màn hình insight của hệ thống.",
  "SYS105_VALIDATION_REQUIRED": "Vui lòng chọn một kỳ phân tích.",
  "SYS105_VALIDATION_UNKNOWN": "Kỳ đã chọn không nằm trong danh sách kỳ khả dụng.",
  "SYS105_EMPTY_PERIODS": "Chưa có kỳ nào được khởi tạo",
  "SYS105_EMPTY_PERIODS_HINT": "Chưa có kỳ phân tích nào trong hệ thống. Hãy import BCTC để tạo kỳ.",
  "SYS105_MOCK_NOTICE": "Dữ liệu mô phỏng theo contract backend (fixture)."
}
```

## §14 Liên kết

### 14.1 Liên kết

| Màn | Loại quan hệ | Nội dung | Cơ chế |
|-----|--------------|-----------|--------|
| SYS-101 | **parent (hierarchy)** | Entry point của nhóm SYS; status strip có tile dẫn tới màn này | `parentScreen: 'SYS101A'` |
| TSX-102 | **cross-link** | Cùng họ kỳ (period spine) — TSX-102 quản lý vòng đời kỳ, SYS-105 chỉ chọn kỳ | — |
| HOM-001, CFO-*, FORM-*, CF-*, APAR-*, DAT-* | **consumer** | Đọc `periodId` để tải dữ liệu theo kỳ | `links.feedsDecision` |

### 14.2 Context Contracts

| Screen | inherits | requiredParams | restoreOnBack | Bằng chứng |
|--------|----------|----------------|---------------|-----------|
| SYS105A | `[]` | `[]` | `['enterpriseFormDirty']` | R-NAV-04/05 — singleton toàn cục, không theo entity |

### 14.3 Acceptance Criteria

#### AC-1: Nạp kỳ hiện tại

- **Given** người dùng mở `/view/sys/105/a`
- **When** `GET /api/v1/sys/period` trả về
- **Then** radio list hiển thị đúng `availablePeriods[]`, kỳ hiện tại được chọn, badge = `READY`
  (vì `dataStatus = has_bctc`).

#### AC-2: Lưu kỳ + broadcast

- **Given** người dùng chọn `2026-Q3`
- **When** bấm [Lưu]
- **Then** `PUT /api/v1/sys/period {periodId, periodLabel}` được gọi; state → SAVED; toast hiển thị
  "Các màn hình khác sẽ tải lại dữ liệu theo kỳ mới".

#### AC-3: Kỳ không hợp lệ

- **Given** `periodId` không nằm trong `availablePeriods[]`
- **When** bấm [Lưu]
- **Then** hiện lỗi "Kỳ đã chọn không nằm trong danh sách kỳ khả dụng.", **không** gọi PUT.

#### AC-4: Empty state

- **Given** `availablePeriods[]` rỗng
- **Then** hiện empty state "Chưa có kỳ phân tích nào trong hệ thống. Hãy import BCTC để tạo kỳ." và
  ẩn [Lưu]/[Hủy].
