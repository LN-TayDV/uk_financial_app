# DAT-201 — Chi tiết kiểm tra dữ liệu (Validation Detail)

|                   |                                                          |
|-------------------|----------------------------------------------------------|
| **Loại**          | Detail                                                   |
| **Phân hệ**       | DAT                                                      |
| **Parent**        | DAT-002 (Data Quality)                                   |
| **Menu**          | Dữ liệu → Chất lượng → Kiểm tra                          |
| **Persona chính** | QTV, KTT                                                 |
| **Priority MVP**  | P1                                                       |
| **Độ chín**       | B                                                        |

> **Placeholder SPEC** — tạo mới để đáp ứng T12 P1-1 (5 SPEC thiếu). Nội dung domain cần domain team xác nhận/chốt trước khi triển khai UI thực tế.
>
> **P4 re-arch (2026-11-07) — D-02 / M-04:** màn này **KHÔNG phải screen độc lập** mà là **tab/sub-view
> bên trong DAT-002 (Data Quality)** — quyết định tại `audit/DECISIONS.md` (D-02) + `audit/DUPLICATE_OVERLAP_REGISTER.md` D-02.
> Giữ **nguyên file SPEC** (không xoá — registry đã đăng ký 2026-11-07), nhưng:
> - **Entry point chuẩn**: click vào 1 kết quả kiểm tra trong DAT-002 → mở **tab "Chi tiết kiểm tra"** ngay trong DAT-002
>   (route `/view/dat/002/a` + `?tab=validation&validationId=…`). Deep-link trực tiếp `/view/dat/201/a` giữ làm **deep-link dự phòng**.
> - **Điều kiện mở tab**: DAT-002 đang ở state LOADED và có `selectedValidationId` → tab mới mở, focus vào Z-WORK.
> - **Không** thêm entry point top-level mới trong navigation; breadcrumb giữ `Dữ liệu → Chất lượng → Kiểm tra`.
> - **Trace**: `SCREEN_MASTER/audit/MISMATCH_REGISTER.md` M-04 (owner P4).

---

## §1 Mục đích

Xem chi tiết kết quả kiểm tra dữ liệu (data validation): danh sách lỗi, mức độ nghiêm trọng, và thao tác sửa lỗi.

> **D-02 (P4):** mục đích này được **thực hiện như một tab của DAT-002** (Data Quality), không phải một màn riêng.
> Screen-level SoT cho "Data Quality" vẫn là **DAT/002**; DAT/201 chỉ giữ **nội dung chi tiết validation** của tab này.

---

## §2 User story

> Là **quản trị viên dữ liệu (QTV)**, tôi muốn **xem chi tiết kết quả kiểm tra dữ liệu**, để **sửa các lỗi dữ liệu trước khi đồng bộ sang hệ thống kế toán**.

---

## §3 Điều kiện vào / Deep-link

### 3.1 Điều kiện vào

- Người dùng đã xác thực với vai trò `QTV` / `KTT`
- Bản ghi kiểm tra dữ liệu đã tồn tại

### 3.2 Deep-link / Navigation Model

| Loại quan hệ | Khai báo |
|--------------|----------|
| **Phân cấp (Hierarchy)** | `Parent`: DAT-002 — **tab/sub-view**, không phải screen độc lập (D-02, P4 2026-11-07) |
| **Điều hướng (Navigation)** | Entry point chuẩn: DAT-002 click vào kết quả kiểm tra → **mở tab "Chi tiết kiểm tra" ngay trong DAT-002** (`/view/dat/002/a?tab=validation&validationId=…`). Deep-link dự phòng: `/view/dat/201/a` (mở DAT-002 với tab tương ứng) |
| **Ngữ cảnh (Context Contract)** | `inherits`: companyId, periodId<br>`requiredParams`: `validationId`<br>`restoreOnBack`: true |

**Navigation detail (D-02 — tab trong DAT-002):**

| Từ | Điều kiện | Đến tiếp |
|----|-----------|----------|
| DAT-002 | Click vào kết quả kiểm tra | **DAT-002, tab "Chi tiết kiểm tra"** (nội dung = DAT-201) |
| DAT-201 (tab) | Click Quay lại | DAT-002 (tab "Danh sách") |

---

## §4 Layout (wireframe)

> **SDL:** Xem `SCREEN_DESIGN_LANGUAGE.md` (SoT duy nhất cho UI design).

### 4.1 Pattern Decision

**Pattern:** SDL-A / T2 — Detail + Tabs. Phù hợp vì task = xem chi tiết kết quả kiểm tra với các tab lỗi và thao tác sửa.

### 4.2 Zone Allocation

| Zone | ASCII Region | Content | SDL Rule |
|------|--------------|---------|----------|
| Z-CMD | Top | [NAV Quay lại] [PRI Sửa lỗi] [SEC Bỏ qua] | R06 |
| Z-WORK | Center | Tabs {Tóm tắt|Danh sách lỗi|Sửa lỗi} | R09 |

### 4.3 Wireframe

```
FULL SCREEN (SDL-A / T2 — Validation detail)
┌─ Z-CMD ───────────────────────────────────────────────────┐
│ [Quay lại]  "Chi tiết kiểm tra dữ liệu" [PRI Sửa lỗi] [SEC Bỏ qua] │
├─ Z-WORK Tabs ──────────────────────────────────────────────┤
│ [Tóm tắt ●] | [Danh sách lỗi ○] | [Sửa lỗi ○]               │
│                                                                 │
│ ┌─ TAB: TÓM TẮT ────────────────────────────────────────┐   │
│ │ Mã kiểm tra: [VAL-201]                                 │   │
│ │ Tổng lỗi: [12]                                         │   │
│ │ Lỗi nghiêm trọng: [3]                                   │   │
│ │ Lỗi cảnh báo: [9]                                      │   │
│ └─────────────────────────────────────────────────────────┘   │
└───────────────────────────────────────────────────────────────┘
```

**Behavior annotations:**
- Click Sửa lỗi → mở form sửa lỗi dữ liệu
- Click Bỏ qua → đánh dấu bỏ qua các lỗi cảnh báo

### 4.4 Slot Sheet

| Slot | Zone | Glyph | Required | Width (semantic) | Enable Rule |
|------|------|-------|----------|------------------|-------------|
| backBtn | Z-CMD | [NAV] | ✓ | S | always |
| fixBtn | Z-CMD | [PRI] | ✓ | S | has errors |
| skipBtn | Z-CMD | [SEC] | ✓ | S | has warnings |
| tabs | Z-WORK | tab strip | ✓ | L | always |
| validationForm | Z-WORK | form/detail | ✓ | XL | always |

### 4.5 Binding Sheet

| Slot | Event | App Operation | Domain Operation | Next UI State | Message |
|------|-------|---------------|------------------|---------------|---------|
| backBtn | click | navigate | — | → DAT-002 | DAT201_4 |
| fixBtn | click | sửa lỗi | DAT-FIX-VALIDATION | LOADING → LOADED | DAT201_5 |
| skipBtn | click | bỏ qua lỗi | DAT-SKIP-VALIDATION | LOADING → LOADED | DAT201_6 |
| tabs | change | switch tab | — | LOADED | — |

### 4.6 Exceptions

Không có exception — pattern SDL-A/T2 chuẩn.

### 4.7 ALGO Mapping in Wireframe

| Wireframe Element | ALGO Source | DTO Output Field |
|---|---|---|
| Kết quả kiểm tra chi tiết | ALGO-DAT-003 | ValidationDTO |

---

## §5 Trường & control

| Mã | Nhãn VN | Kiểu | BB | Nguồn / Ghi chú |
|----|---------|------|----|-----------------|
| `MaKiemTra` | Mã kiểm tra | Text | ✓ | ValidationDTO.code |
| `TongLoi` | Tổng lỗi | Số | — | ValidationDTO.totalErrors |
| `LoiNghiTrong` | Lỗi nghiêm trọng | Số | — | ValidationDTO.criticalErrors |
| `LoiCanhBao` | Lỗi cảnh báo | Số | — | ValidationDTO.warningErrors |

---

## §6 Hành động

| Nút | Kết quả | Quyền |
|-----|---------|-------|
| Sửa lỗi | Sửa dữ liệu lỗi | QTV, KTT |
| Bỏ qua | Đánh dấu bỏ qua cảnh báo | QTV |
| Quay lại | → DAT-002 | QTV, KTT |

---

## §7 API / Dữ liệu (DTO definitions)

### 7.1 Request DTO

```typescript
interface ValidationRequest {
    validationId: string;
}
```

### 7.2 Result DTO

```typescript
interface ValidationDTO {
    code: string;
    totalErrors: number;
    criticalErrors: number;
    warningErrors: number;
    status: 'PENDING' | 'FIXED' | 'SKIPPED';
}
```

---

## §8 Empty / Error states

| State | UX |
|-------|-----|
| LOADING | Skeleton form |
| LOADED | Form đầy đủ dữ liệu |
| ERROR | Banner lỗi + [Thử lại] |
| EMPTY | "Kết quả kiểm tra không tồn tại." |

---

## §9 State Machine

```mermaid
stateDiagram-v2
    [*] --> INITIAL
    INITIAL --> LOADING: mount
    LOADING --> LOADED: GET OK
    LOADING --> ERROR: failure
    LOADED --> FIXING: click Sửa lỗi
    FIXING --> LOADED: fix OK
    LOADED --> SKIPPED: click Bỏ qua
    ERROR --> LOADING: retry
```

**States (≥3 required: INITIAL, LOADING, LOADED, ERROR):** INITIAL, LOADING, LOADED, ERROR, FIXING, SKIPPED.

---

## §10 §36A Domain Traceability

> **Canonical traceability** sourced from `domain/design.md` §6.1 (chưa có entry DAT-201 — cần domain team bổ sung).

| # | Screen Item | Type | Domain Meaning | DTO Field | ALGO | Use Case | State(s) |
|---|---|---|---|---|---|---|---|
| 1 | validationForm | form/detail | Chi tiết kiểm tra dữ liệu | — | ALGO-DAT-003 | DAT-VALIDATE | LOADED |
| 2 | maKiemTra | text input | Mã kiểm tra | `ValidationDTO.code` | — | DAT-VALIDATE | LOADED |
| 3 | tongLoi | số | Tổng lỗi | `ValidationDTO.totalErrors` | — | DAT-VALIDATE | LOADED |
| 4 | loiNghiTrong | số | Lỗi nghiêm trọng | `ValidationDTO.criticalErrors` | — | DAT-VALIDATE | LOADED |
| 5 | loiCanhBao | số | Lỗi cảnh báo | `ValidationDTO.warningErrors` | — | DAT-VALIDATE | LOADED |
| 6 | fixBtn | button [PRI] | Sửa lỗi | — | DAT-FIX-VALIDATION | DAT-VALIDATE | FIXING |
| 7 | skipBtn | button [SEC] | Bỏ qua | — | DAT-SKIP-VALIDATION | DAT-VALIDATE | LOADED |

**Total: 7 items. Status: NEEDS_DOMAIN_REVIEW (<10, placeholder).**

---

## §11 §36B Canonical Checklist

| # | Criterion | Status | Evidence |
|---|-----------|--------|----------|
| 1 | §36A Domain Traceability present (≥10 rows) | PLACEHOLDER | §10: 7 rows |
| 2 | §36A DTO Field column filled | PASS | All rows map to DTO or — |
| 3 | §36A Use Case column filled | PASS | DAT-VALIDATE |
| 4 | §4 SDL Pattern Decision (SDL-A / T2) | PASS | §4.1 |
| 5 | §4 Zone Allocation (Z-CMD / Z-WORK) | PASS | §4.2 |
| 6 | §4 ASCII Wireframe (SDL glyphs) | PASS | §4.3 |
| 7 | §4 Slot Sheet | PASS | §4.4 |
| 8 | §4 Binding Sheet | PASS | §4.5 |
| 9 | TypeScript DTO interfaces present | PASS | §7 |
| 10 | State Machine present (≥3 states) | PASS | §9: 6 states |
| 11 | §12 Damodaran / Regulatory BC Mapping | PLACEHOLDER | §12: N/A |
| 12 | I18N keys ≥15 with screen prefix | PASS | §13: keys `DAT201_N` |
| 13 | §14 Liên kết (back links) | PASS | §14 |
| 14 | §11 checklist itself present | PASS | This section |

---

## §12 Damodaran BC Mapping

Không có mapping Damodaran BC phù hợp (màn hình kiểm tra dữ liệu, không phải phân tích tài chính).

---

## §13 I18N keys

```json
{
  "DAT201_1": "Chi tiết kiểm tra dữ liệu",
  "DAT201_2": "Mã kiểm tra",
  "DAT201_3": "Tổng lỗi",
  "DAT201_4": "Lỗi nghiêm trọng",
  "DAT201_5": "Lỗi cảnh báo",
  "DAT201_6": "Quay lại",
  "DAT201_7": "Sửa lỗi",
  "DAT201_8": "Bỏ qua",
  "DAT201_9": "Tóm tắt",
  "DAT201_10": "Danh sách lỗi",
  "DAT201_11": "Sửa lỗi",
  "DAT201_12": "Đang tải...",
  "DAT201_13": "Sửa thành công",
  "DAT201_14": "Sửa thất bại",
  "DAT201_15": "Bỏ qua thành công",
  "DAT201_16": "Kết quả kiểm tra không tồn tại.",
  "DAT201_17": "Thử lại"
}
```

**§13 total: 17 keys. Format: `DAT201_{N}`. vi/en parity: OK. Status: PASS.**

---

## §14 Liên kết

- **Parent**: [DAT/002/a/SPEC.md](../DAT/002/a/SPEC.md)
- **Domain**: [domain/design.md](./domain/design.md) (chưa có entry DAT-201)
