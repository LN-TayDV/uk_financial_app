# SYS-102 — Tham số thuế mô hình (Model Tax Parameters)

|                 |                                          |
|-----------------|------------------------------------------|
| **Loại**        | Setting Form                             |
| **Phân hệ**     | SYS (System Configuration)                |
| **Parent**      | SYS-101 (entry point của nhóm SYS)       |
| **Menu**        | Hệ thống → Cấu hình doanh nghiệp → Tham số thuế mô hình (cross-link từ status strip) |
| **Persona chính** | Kế toán trưởng (KTT) — CFO (đọc)      |
| **Priority**    | P0 (MVP)                                 |
| **Độ chín**     | A                                        |
| **Screen Type** | S3 Setting Form                          |
| **Pattern**     | R-fin-L-10 Param/Settings + ladder grid + preview (1−T) |
| **Bounded Context** | SYS — System Configuration (shared platform) |
| **Damodaran BC** | BC-1 (Data Sources) — tham số WACC        |
| **Route**       | `/view/sys/102/a`                        |
| **API**         | `GET/PUT /api/v1/sys/tax`                |
| **Nguồn SoT**   | `.claude/screens/SYS/SYS_DOMAIN_RESET.md` §3 (C2) · `.claude/screens/SYS/SCREEN_SYSTEM_DESIGN.md` §4.2 |

---

## §1 Mục đích

Khai báo **thuế suất TNDN theo năm** dùng làm tham số đầu vào cho mô hình tài chính: hệ số
`(1−T)` trong công thức WACC (CFN-101).

> ⚠ **Không phải** nghiệp vụ khai thuế (TAX-001/002) — đây là **tham số mô hình**, khác actor và vòng đời.
> ⚠ Contract có **ladder theo năm**, không phải 1 ô `taxRate` → layout là **bảng ladder**.
> ⚠ Tham số VAT chỉ là **tham chiếu**, không tham gia công thức (BR-SYS102-04).

## §2 User story

> Là **KTT**, tôi muốn **khai báo thuế suất TNDN 20% cho năm 2026**, để **CFN-101 tính WACC với
> hệ số (1−T) = 0,80**.

## §3 Điều kiện vào / Deep-link

### 3.1 Điều kiện vào

- Người dùng đã xác thực.
- Truy cập từ status strip ở SYS-101 (tile "Tham số thuế mô hình") hoặc deep-link `/view/sys/102/a`.

### 3.2 Deep-link / Navigation Model

| Loại quan hệ | Khai báo |
|--------------|----------|
| **Deep-link** | `/view/sys/102/a` → SYS-102 (không cần param) |
| **Phân cấp** | Parent = **SYS-101** (`parentScreen: 'SYS101A'`) — không hiện trên sidebar chính (R-NAV-01) |
| **Ngữ cảnh** | Singleton toàn cục → `inherits = []`, `requiredParams = []` (R-NAV-05) |
| **restoreOnBack** | `enterpriseFormDirty` (R-NAV-04) |

**Navigation detail:**

| Từ | Điều kiện | Đến tiếp | Cơ chế |
|----|-----------|----------|--------|
| SYS-101 | Click tile "Tham số thuế mô hình" | SYS-102 | `router.push('/view/sys/102/a')` |
| SYS-102 | Click [Lưu] | — | `PUT /api/v1/sys/tax` (UC-SYS102-002) |
| SYS-102 | Click [Hủy] | — | khôi phục `originalLadder` |

---

## §4 Layout (wireframe)

> **SDL:** `.claude/skills/uk-design/SCREEN_DESIGN_LANGUAGE.md`.
> **Business Pattern:** R-fin-L-10 Param/Settings — Z-CMD (title + [Lưu]/[Hủy]),
> Z-WORK (bảng ladder + section VAT tham chiếu), Z-ACTION (hint + [Lưu]/[Hủy]). **Không tab.**

### 4.1 Pattern Decision

**Pattern:** R-fin-L-10 Param/Settings + ladder grid + Z-AUX preview `(1−T)`.
**Phù hợp vì:** Dữ liệu là **bảng năm → thuế suất** (nhiều dòng, cột cố định) → dùng bảng có thể
thêm/xoá dòng thay vì nhập 1 ô. Preview `(1−T)` cho thấy ngay hệ quả đối với WACC.

### 4.2 Zone Allocation

| Zone | ASCII Region | Content | Primitive | SDL Rule |
|------|--------------|---------|-----------|----------|
| Z-CMD | Top | Title + subtitle + [Lưu] [Hủy] | FP-06, FP-07 | R06, R19-R24 |
| Z-WORK | Center | Section 1 bảng ladder CIT · Section 2 tham chiếu VAT (read-only) | FP-01, FP-02 | R07 |
| Z-ACTION | Bottom | Hint + [Lưu] [Hủy] | FP-06 | R19-R24 |
| Z-AUX | Right/inline | Preview hệ số (1−T) + cảnh báo lỗ hổng ladder | FP-08 | R07 |

### 4.3 Wireframe

```
FULL SCREEN (R-fin-L-10 Param/Settings)
┌─ Z-CMD ───────────────────────────────────────────────────────────────────────┐
│ "Tham số thuế mô hình"                                                      │
│ "Thuế suất TNDN dùng cho hệ số (1−T) trong tính WACC"             [Lưu] [Hủy]│
├─ Z-WORK ───────────────────────────────────────────────────────────────────────┤
│  Thang thuế suất TNDN theo năm                                    [+ Thêm năm] │
│  ┌────────┬────────────────┬──────────────────────┬──────────────────────────┐ │
│  │ Năm    │ Thuế suất (%)  │ Năm hiện hành        │                          │ │
│  ├────────┼────────────────┼──────────────────────┼──────────────────────────┤ │
│  │ 2024   │ 20             │ —                    │                          │ │
│  │ 2025   │ 20             │ —                    │                          │ │
│  │ 2026   │ 20             │ ● Năm hiện hành       │              [Xoá năm]   │ │
│  │ 2027   │ 20             │ —                    │              [Xoá năm]   │ │
│  │ 2028   │ 20             │ —                    │              [Xoá năm]   │ │
│  └────────┴────────────────┴──────────────────────┴──────────────────────────┘ │
│  ⚠ Thang thuế suất không được thiếu năm.                    (khi lỗ hổng)    │
│                                                                               │
│  Tham chiếu GTGT (read-only)                                                │
│  Phương pháp GTGT: deduction     Kỳ kê khai GTGT: Q                          │
│  Chỉ là tham chiếu — không tham gia công thức WACC.                          │
│                                                                               │
│  ┌─ Z-AUX preview ──────────────────────────────────────────────────────────┐ │
│  │ Hệ số (1−T) của năm hiện hành              0.8000  (hệ số sau thuế)    │ │
│  └─────────────────────────────────────────────────────────────────────────────┘ │
└─ Z-ACTION ─────────────────────────────────────────────────────────────────────┘
│ Thay đổi thuế suất sẽ làm CFN-101 tính lại WACC.                  [Hủy][Lưu]│
│                          ✓ Đã lưu tham số thuế mô hình (SAVED)                 │
│                          ⚠ Đã xảy ra lỗi — [Thử lại] (ERROR)                   │
└─────────────────────────────────────────────────────────────────────────────────┘
```

**Behavior annotations:**
- Bảng ladder đọc từ `citLadder[]` của contract, sắp xếp theo năm.
- "+ Thêm năm" dùng `policyBaseline.defaultCitPct` (20) làm giá trị mặc định (BR-SYS102-02).
- Sửa ô thuế suất → `DIRTY` + validate ngay (0–50 %, BR-SYS102-01).
- Preview `(1−T)` cập nhật **live** theo ô đang sửa.
- Lỗ hổng năm (BR-SYS102-05) → hiện cảnh báo và **chặn lưu**.

### 4.4 Slot Sheet

| Slot | Zone | Glyph | Required | Width (semantic) | Enable Rule |
|------|------|-------|----------|------------------|-------------|
| pageTitle | Z-CMD | title | ✓ | S | always |
| pageSubtitle | Z-CMD | subtitle | ✓ | M | always |
| saveBtn | Z-CMD / Z-ACTION | [PRI] | ✓ | S | LOADED + DIRTY + hợp lệ |
| cancelBtn | Z-CMD / Z-ACTION | [DES] | — | S | LOADED + DIRTY |
| ladderSection | Z-WORK | section | ✓ | L | LOADED |
| ladderTable | Z-WORK | table | ✓ | L | LOADED |
| ladderColYear | Z-WORK | column | ✓ | S | always |
| ladderColCitPct | Z-WORK | column | ✓ | S | always |
| ladderColCurrent | Z-WORK | column | ✓ | S | always |
| ladderRowYear | Z-WORK | input[number] | ✓ | S | per row |
| ladderRowCitPct | Z-WORK | input[number] | ✓ | S | per row |
| addYearBtn | Z-WORK | [ADD] | ✓ | S | LOADED |
| removeYearBtn | Z-WORK | [DEL] | — | S | per row, khi còn ≥ 2 dòng |
| ladderGapError | Z-WORK | error | — | M | khi lỗ hổng năm |
| vatSection | Z-WORK | section | ✓ | M | LOADED (read-only) |
| afterTaxFactorPreview | Z-AUX | display | ✓ | M | LOADED |
| actionHint | Z-ACTION | hint | — | S | always |
| loadingState | Z-WORK | skeleton | — | XL | LOADING |
| savedToast | Z-AUX | feedback | — | S | SAVED |
| errorState | Z-AUX | feedback | — | S | ERROR |

### 4.5 Binding Sheet

| Slot | Event | App Operation | Domain Operation | Next UI State | Message |
|------|-------|---------------|------------------|---------------|---------|
| saveBtn | click | `updateTaxParams` | ALGO-SYS102-002 (UC-SYS102-002) | SAVING → SAVED/ERROR | SYS102_SAVED / SYS102_ERROR_RETRY |
| cancelBtn | click | discard changes | — | LOADED | SYS102_CHANGES_DISCARDED |
| ladderRowCitPct | input | mark dirty + validate | ALGO-SYS102-002 | DIRTY | SYS102_ERROR_RANGE |
| ladderRowYear | input | mark dirty + validate | ALGO-SYS102-002 | DIRTY | SYS102_ERROR_GAP / SYS102_ERROR_YEAR |
| addYearBtn | click | append year | ALGO-SYS102-002 | DIRTY | — |
| removeYearBtn | click | remove year | ALGO-SYS102-002 | DIRTY | — |
| afterTaxFactorPreview | derived | `1 − citPct/100` | ALGO-SYS102-003 (UC-SYS102-003) | — | — |
| loadData | mount | `getTaxParams` | ALGO-SYS102-001 (UC-SYS102-001) | INITIAL → LOADING → LOADED | SYS102_LOADING |
| retry | click | reload | ALGO-SYS102-001 | LOADING → LOADED | SYS102_RETRY |

### 4.6 Exceptions

| Exception | Reason | Impact | Alternative |
|-----------|--------|--------|-------------|
| Ladder lỗ hổng năm | Người dùng xoá/sửa năm giữa | Chặn lưu, hiện cảnh báo | Bổ sung năm còn thiếu |
| CIT ngoài 0–50 % | Nhập sai | Chặn lưu | Sửa ô |
| Năm ngoài 2000–2100 | Nhập sai | Chặn lưu | Sửa ô |
| `vatReference` rỗng | Contract không có | Hiện `—`, không chặn lưu | — |

### 4.7 ALGO Mapping

| Screen Element | ALGO ID | Description |
|----------------|---------|-------------|
| ladderTable | ALGO-SYS102-001 | Nạp thang CIT theo năm |
| saveBtn / addYearBtn / removeYearBtn | ALGO-SYS102-002 | Lưu thang (validate BR-SYS102-01/05) |
| afterTaxFactorPreview | ALGO-SYS102-003 | Tính `(1−T)` của năm hiện hành |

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
| F1 | Năm | input[number] | ✓ | `citLadder[].year` (BR-SYS102-05) |
| F2 | Thuế suất (%) | input[number] | ✓ | `citLadder[].citPct` (BR-SYS102-01) |
| F3 | Năm hiện hành | display | — | `citLadder[].current` |
| F4 | Phân loại nguồn | ẩn (giữ nguyên) | — | `citLadder[].sourceClass` — không cho sửa |
| F5 | Phương pháp GTGT | display (read-only) | — | `vatReference.method` (BR-SYS102-04) |
| F6 | Kỳ kê khai GTGT | display (read-only) | — | `vatReference.filingPeriod` |
| F7 | Hệ số (1−T) | display | — | derived — `1 − citPct/100` |

## §6 Hành động

| Mã | Hành động | Loại | Command/Query | Điều kiện | Tác động |
|----|-----------|------|---------------|-----------|----------|
| A1 | Lưu | submit | `PUT /api/v1/sys/tax` | DIRTY + hợp lệ | Ghi `citLadder[]`; SAVED |
| A2 | Hủy | cancel | — | DIRTY (xác nhận) | Khôi phục `originalLadder` |
| A3 | Thêm năm | command | — | LOADED | Thêm dòng với `defaultCitPct` |
| A4 | Xoá năm | command | — | LOADED, còn ≥ 2 dòng | Xoá dòng |
| A5 | Sửa ô | change | — | LOADED | DIRTY + validate |
| A6 | Thử lại | retry | `GET /api/v1/sys/tax` | ERROR | LOADING → LOADED |

## §7 API / dữ liệu (DTO definitions)

**Endpoint:** `GET/PUT /api/v1/sys/tax`.
**Nguồn:** `uk.core/fixtures/api_registry/sys-tax-params.json`.

### 7.1 Request DTO

```typescript
interface TaxParamsUpdateRequest {
  citLadder: CitLadderEntry[];
  vatReference: VatReference;
}

interface CitLadderEntry {
  year: number;
  citPct: number;
  sourceClass: string;   // giữ nguyên 'A' (luật) / 'D' (desk) khi lưu
  current?: boolean;
}

interface VatReference {
  method: string;
  filingPeriod: string;
  note: string;
}
```

### 7.2 Result DTO

```typescript
interface TaxParamsResponse {
  sourceClass: string;
  source: string;
  how: string;
  policyBaseline: {sourceClass: string; source: string; defaultCitPct: number};
  citLadder: CitLadderEntry[];
  vatReference: VatReference;
  links: {feedsDecision: string[]; setting: string[]};
}
```

> ⚠ **DOMAIN_GAP-01**: `PUT` là fixture passthrough — overlay in-memory, không persist, không validate.

### 7.3 Enums

```typescript
// Không có enum riêng trong resource.
// `sourceClass`: 'A' (luật) | 'D' (desk) — giữ nguyên, không cho sửa trong UI.
```

## §8 Empty / Error States

| State | Điều kiện | Copy (vi) | Hành vi |
|-------|-----------|-----------|---------|
| `LOADING` | đang gọi GET | "Đang tải…" | skeleton |
| `ERROR` (load) | GET lỗi | "Đã xảy ra lỗi" + [Thử lại] | giữ màn |
| `ERROR` (save) | PUT lỗi | "Không lưu được tham số thuế." | giữ form |
| validation dải | CIT ngoài 0–50 | "Thuế suất phải nằm trong khoảng 0–50%." | chặn lưu |
| validation lỗ hổng | thiếu năm | "Thang thuế suất không được thiếu năm." | chặn lưu |
| validation năm | năm ngoài 2000–2100 | "Năm không hợp lệ." | chặn lưu |

## §9 State Machine

```
INITIAL ──load──▶ LOADING ──ok──▶ LOADED ──edit──▶ DIRTY ──save──▶ SAVING
   │                  │                                │                 │
   │                  └──error──▶ ERROR ◀──error───────┘                 │
   │                                    │                              │
   │                                    └──retry──▶ LOADING            ├─ok──▶ SAVED ──3s──▶ LOADED
   └──────────────────────────────────────────────────────────────────────┘
```

| State | Mô tả |
|-------|-------|
| INITIAL | Màn vừa mở |
| LOADING | `GET /sys/tax` đang chạy |
| LOADED | Bảng ladder hiển thị |
| DIRTY | Đã sửa ladder |
| SAVING | `PUT` đang chạy |
| SAVED | Lưu thành công |
| ERROR | Lỗi nạp/lưu/validation |

## §10 §36A Domain Traceability

| UI element | DTO field | Domain concept | ALGO | Use Case |
|------------|-----------|----------------|------|----------|
| ladderRowYear | `citLadder[].year` | CitLadder | ALGO-SYS102-002 | UC-SYS102-002 |
| ladderRowCitPct | `citLadder[].citPct` | CitLadder | ALGO-SYS102-002 | UC-SYS102-002 |
| ladderColCurrent | `citLadder[].current` | CitLadder | ALGO-SYS102-001 | UC-SYS102-001 |
| vatSection | `vatReference` | VatReference | ALGO-SYS102-001 | UC-SYS102-001 |
| afterTaxFactorPreview | `citLadder[current].citPct` | AfterTaxFactor | ALGO-SYS102-003 | UC-SYS102-003 |
| addYearBtn | `policyBaseline.defaultCitPct` | PolicyBaseline | ALGO-SYS102-002 | UC-SYS102-002 |

> Chi tiết: `domain/design.md` §6.1 (15 screen items).

## §11 §36B Canonical Checklist

| # | Checklist Item | Status | Evidence |
|---|----------------|--------|----------|
| 1 | §1 Mục đích | PASS | §1 |
| 2 | §2 User story | PASS | §2 |
| 3 | §3 Điều kiện vào / Deep-link (3 loại quan hệ) | PASS | §3.2 |
| 4 | §4 Layout đủ 7 subsection | PASS | §4.1–§4.7 |
| 5 | §5 Trường & control có nguồn | PASS | §5 (F1–F7) |
| 6 | §6 Hành động có command thật | PASS | §6 (A1–A6) |
| 7 | §7 API/DTO đúng contract | PASS | §7 (`sys-tax-params.json`) |
| 8 | §8 Empty/Error states | PASS | §8 |
| 9 | §9 State machine | PASS | §9 (7 states) |
| 10 | §10 §36A Domain Traceability | PASS | §10 |
| 11 | §11 Checklist | PASS | This section |
| 12 | §12 Damodaran BC Mapping | PASS | §12 |
| 13 | §13 I18N keys (JSON) | PASS | §13 |
| 14 | §14 Liên kết (parent/cross-link/context) | PASS | §14 |
| 15 | Không có nút giả / tab giả | PASS | §6 |
| 16 | TNCN / portfolio metrics | N/A | SYS — TAX-001 / CFN xử lý |

**Checklist Result: 15 PASS / 1 N/A / 0 FAIL**

## §12 §36D — Damodaran BC Mapping

| BC | Vai trò với màn | Bằng chứng |
|----|------------------|------------|
| BC-1 (Data Sources) | CIT là tham số đầu vào `Tc` cho WACC (BC-12) | `sys-tax-params.json` (`sourceClass: "A"`, `policyBaseline.source = "Tax desk · WACC Tc input"`) |

## §13 I18N keys

> Nguồn chuẩn: `.claude/screens/SYS/102/a/i18n/vi.json` + `en.json` (khớp 1–1 với
> `src/views/sys/102/a/sys102.vm.ts`).

```json
{
  "SYS102_TITLE": "Tham số thuế mô hình",
  "SYS102_SUBTITLE": "Thuế suất TNDN dùng cho hệ số (1−T) trong tính WACC",
  "SYS102_LOADING": "Đang tải…",
  "SYS102_ERROR": "Đã xảy ra lỗi",
  "SYS102_SAVE": "Lưu",
  "SYS102_CANCEL": "Hủy",
  "SYS102_SECTION_LADDER": "Thang thuế suất TNDN theo năm",
  "SYS102_COL_YEAR": "Năm",
  "SYS102_COL_CIT": "Thuế suất (%)",
  "SYS102_CURRENT": "Năm hiện hành",
  "SYS102_ADD_YEAR": "Thêm năm",
  "SYS102_REMOVE_YEAR": "Xoá năm",
  "SYS102_SECTION_VAT": "Tham chiếu GTGT",
  "SYS102_VAT_METHOD": "Phương pháp GTGT",
  "SYS102_VAT_PERIOD": "Kỳ kê khai GTGT",
  "SYS102_VAT_NOTE": "Chỉ là tham chiếu — không tham gia công thức WACC.",
  "SYS102_PREVIEW_LABEL": "Hệ số (1−T) của năm hiện hành",
  "SYS102_PREVIEW_FACTOR": "Hệ số sau thuế",
  "SYS102_SAVED": "Đã lưu tham số thuế mô hình",
  "SYS102_ERROR_RETRY": "Không lưu được tham số thuế.",
  "SYS102_CHANGES_DISCARDED": "Bạn có thay đổi chưa lưu. Hủy bỏ?",
  "SYS102_RETRY": "Thử lại",
  "SYS102_HINT": "Thay đổi thuế suất sẽ làm CFN-101 tính lại WACC.",
  "SYS102_ERROR_RANGE": "Thuế suất phải nằm trong khoảng 0–50%.",
  "SYS102_ERROR_GAP": "Thang thuế suất không được thiếu năm.",
  "SYS102_ERROR_YEAR": "Năm không hợp lệ.",
  "SYS102_MOCK_NOTICE": "Dữ liệu mô phỏng theo contract backend (fixture)."
}
```

## §14 Liên kết

### 14.1 Liên kết

| Màn | Loại quan hệ | Nội dung | Cơ chế |
|-----|--------------|-----------|--------|
| SYS-101 | **parent (hierarchy)** | Entry point của nhóm SYS; status strip có tile dẫn tới màn này | `parentScreen: 'SYS101A'` |
| CFN-101 | **consumer** | Đọc CIT để tính WACC; đổi CIT → tính lại (BR-SYS102-03) | `links.feedsDecision` |
| TAX-001 / TAX-002 | **không liên kết** | Nghiệp vụ khai thuế — capability khác, actor khác | — |

### 14.2 Context Contracts

| Screen | inherits | requiredParams | restoreOnBack | Bằng chứng |
|--------|----------|----------------|---------------|-----------|
| SYS102A | `[]` | `[]` | `['enterpriseFormDirty']` | R-NAV-04/05 |

### 14.3 Acceptance Criteria

#### AC-1: Nạp ladder

- **Given** người dùng mở `/view/sys/102/a`
- **When** `GET /api/v1/sys/tax` trả về
- **Then** bảng hiển thị đúng `citLadder[]` (2024–2028), năm `current` được gắn nhãn, preview = 0.8000.

#### AC-2: Sửa thuế suất

- **Given** người dùng đổi CIT năm 2026 từ 20 → 25
- **When** nhập
- **Then** preview đổi sang 0.7500 và [Lưu] được enable.

#### AC-3: Lỗ hổng năm

- **Given** ladder bị thiếu năm 2026
- **When** bấm [Lưu]
- **Then** hiện "Thang thuế suất không được thiếu năm." và **không** gọi PUT.

#### AC-4: CIT ngoài khoảng

- **Given** CIT = 80
- **Then** hiện "Thuế suất phải nằm trong khoảng 0–50%." và chặn lưu.
