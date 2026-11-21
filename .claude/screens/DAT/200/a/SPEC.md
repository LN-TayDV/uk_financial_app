# DAT-200 — Chi tiết tập dữ liệu (Dataset Detail)

|                   |                                                          |
|-------------------|----------------------------------------------------------|
| **Loại**          | Detail                                                   |
| **Phân hệ**       | DAT                                                      |
| **Parent**        | DAT-001 (Data Import)                                    |
| **Menu**          | Dữ liệu → Tập dữ liệu                                    |
| **Persona chính** | QTV, KTT                                                 |
| **Priority MVP**  | P1                                                       |
| **Độ chín**       | B                                                        |

> **Placeholder SPEC** — tạo mới để đáp ứng T12 P1-1 (5 SPEC thiếu). Nội dung domain cần domain team xác nhận/chốt trước khi triển khai UI thực tế.
>
> **P4 re-arch (2026-11-07) — D-02 / M-04:** màn này **KHÔNG phải screen độc lập** mà là **tab/sub-view
> bên trong DAT-001 (Data Import)** — quyết định tại `audit/DECISIONS.md` (D-02) + `audit/DUPLICATE_OVERLAP_REGISTER.md` D-02.
> Giữ **nguyên file SPEC** (không xoá — registry đã đăng ký 2026-11-07), nhưng:
> - **Entry point chuẩn**: click vào 1 dataset trong DAT-001 → mở **tab "Chi tiết tập dữ liệu"** ngay trong DAT-001
>   (route `/view/dat/001/a` + `?tab=dataset&datasetId=…`). Deep-link trực tiếp `/view/dat/200/a` giữ làm **deep-link dự phòng**.
> - **Điều kiện mở tab**: DAT-001 đang ở state LOADED và có `selectedDatasetId` → tab mới mở, focus vào Z-WORK.
> - **Không** thêm entry point top-level mới trong navigation; breadcrumb giữ `Dữ liệu → Tập dữ liệu`.
> - **Trace**: `SCREEN_MASTER/audit/MISMATCH_REGISTER.md` M-04 (owner P4).

---

## §1 Mục đích

Xem chi tiết một tập dữ liệu (dataset): schema, dòng dữ liệu, độ chính xác và liên quan đến các quy trình xử lý dữ liệu.

> **D-02 (P4):** mục đích này được **thực hiện như một tab của DAT-001** (Data Import), không phải một màn riêng.
> Screen-level SoT cho "Data Import" vẫn là **DAT/001**; DAT/200 chỉ giữ **nội dung chi tiết dataset** của tab này.

---

## §2 User story

> Là **quản trị viên dữ liệu (QTV)**, tôi muốn **xem chi tiết tập dữ liệu và schema**, để **kiểm tra tính toàn vẹn dữ liệu trước khi dùng trong báo cáo**.

---

## §3 Điều kiện vào / Deep-link

### 3.1 Điều kiện vào

- Người dùng đã xác thực với vai trò `QTV` / `KTT`
- Tập dữ liệu đã tồn tại trong hệ thống

### 3.2 Deep-link / Navigation Model

| Loại quan hệ | Khai báo |
|--------------|----------|
| **Phân cấp (Hierarchy)** | `Parent`: DAT-001 — **tab/sub-view**, không phải screen độc lập (D-02, P4 2026-11-07) |
| **Điều hướng (Navigation)** | Entry point chuẩn: DAT-001 click vào tập dữ liệu → **mở tab "Chi tiết tập dữ liệu" ngay trong DAT-001** (`/view/dat/001/a?tab=dataset&datasetId=…`). Deep-link dự phòng: `/view/dat/200/a` (mở DAT-001 với tab tương ứng) |
| **Ngữ cảnh (Context Contract)** | `inherits`: companyId, periodId<br>`requiredParams`: `datasetId`<br>`restoreOnBack`: true |

**Navigation detail (D-02 — tab trong DAT-001):**

| Từ | Điều kiện | Đến tiếp |
|----|-----------|----------|
| DAT-001 | Click vào tập dữ liệu | **DAT-001, tab "Chi tiết tập dữ liệu"** (nội dung = DAT-200) |
| DAT-200 (tab) | Click Quay lại | DAT-001 (tab "Danh sách") |

---

## §4 Layout (wireframe)

> **SDL:** Xem `SCREEN_DESIGN_LANGUAGE.md` (SoT duy nhất cho UI design).

### 4.1 Pattern Decision

**Pattern:** SDL-A / T2 — Detail + Tabs. Phù hợp vì task = xem chi tiết tập dữ liệu với nhiều tab thông tin (schema, mẫu dữ liệu, chất lượng).

### 4.2 Zone Allocation

| Zone | ASCII Region | Content | SDL Rule |
|------|--------------|---------|----------|
| Z-CMD | Top | [NAV Quay lại] [PRI Xuất] [SEC Làm mới] | R06 |
| Z-WORK | Center | Tabs {Tổng quan|Schema|Mẫu dữ liệu|Chất lượng} | R09 |

### 4.3 Wireframe

```
FULL SCREEN (SDL-A / T2 — Dataset detail)
┌─ Z-CMD ───────────────────────────────────────────────────┐
│ [Quay lại]  "Chi tiết tập dữ liệu"    [PRI Xuất] [SEC Làm mới] │
├─ Z-WORK Tabs ──────────────────────────────────────────────┤
│ [Tổng quan ●] | [Schema ○] | [Mẫu dữ liệu ○] | [Chất lượng ○] │
│                                                                 │
│ ┌─ TAB: TỔNG QUAN ─────────────────────────────────────┐   │
│ │ Mã tập: [DS-200]                                       │   │
│ │ Tên tập: [____________________]                        │   │
│ │ Số dòng: [10,000]                                      │   │
│ │ Ngày tạo: [25/10/2026]                                 │   │
│ └─────────────────────────────────────────────────────────┘   │
└───────────────────────────────────────────────────────────────┘
```

**Behavior annotations:**
- Click Xuất → tải tập dữ liệu ra file
- Click Làm mới → tải lại thông tin tập

### 4.4 Slot Sheet

| Slot | Zone | Glyph | Required | Width (semantic) | Enable Rule |
|------|------|-------|----------|------------------|-------------|
| backBtn | Z-CMD | [NAV] | ✓ | S | always |
| exportBtn | Z-CMD | [PRI] | ✓ | S | LOADED |
| refreshBtn | Z-CMD | [SEC] | ✓ | S | always |
| tabs | Z-WORK | tab strip | ✓ | L | always |
| datasetForm | Z-WORK | form/detail | ✓ | XL | always |

### 4.5 Binding Sheet

| Slot | Event | App Operation | Domain Operation | Next UI State | Message |
|------|-------|---------------|------------------|---------------|---------|
| backBtn | click | navigate | — | → DAT-001 | DAT200_4 |
| exportBtn | click | export dataset | DAT-EXPORT-DATASET | EXPORTING → LOADED | DAT200_5 |
| refreshBtn | click | reload | DAT-REFRESH-DATASET | LOADING → LOADED | DAT200_6 |
| tabs | change | switch tab | — | LOADED | — |

### 4.6 Exceptions

Không có exception — pattern SDL-A/T2 chuẩn.

### 4.7 ALGO Mapping in Wireframe

| Wireframe Element | ALGO Source | DTO Output Field |
|---|---|---|
| Tập dữ liệu chi tiết | ALGO-DAT-002 | DatasetDTO |

---

## §5 Trường & control

| Mã | Nhãn VN | Kiểu | BB | Nguồn / Ghi chú |
|----|---------|------|----|-----------------|
| `MaTap` | Mã tập dữ liệu | Text | ✓ | DatasetDTO.code |
| `TenTap` | Tên tập dữ liệu | Text | ✓ | DatasetDTO.name |
| `SoDong` | Số dòng | Số | — | DatasetDTO.rowCount |
| `NgayTao` | Ngày tạo | Date | — | DatasetDTO.createdAt |

---

## §6 Hành động

| Nút | Kết quả | Quyền |
|-----|---------|-------|
| Xuất | Tải tập dữ liệu | QTV, KTT |
| Làm mới | Tải lại thông tin | QTV, KTT |
| Quay lại | → DAT-001 | QTV, KTT |

---

## §7 API / Dữ liệu (DTO definitions)

### 7.1 Request DTO

```typescript
interface DatasetRequest {
    datasetId: string;
}
```

### 7.2 Result DTO

```typescript
interface DatasetDTO {
    code: string;
    name: string;
    rowCount: number;
    createdAt: string;
    schema?: any;
}
```

---

## §8 Empty / Error states

| State | UX |
|-------|-----|
| LOADING | Skeleton form |
| LOADED | Form đầy đủ dữ liệu |
| ERROR | Banner lỗi + [Thử lại] |
| EMPTY | "Tập dữ liệu không tồn tại." |

---

## §9 State Machine

```mermaid
stateDiagram-v2
    [*] --> INITIAL
    INITIAL --> LOADING: mount
    LOADING --> LOADED: GET OK
    LOADING --> ERROR: failure
    LOADED --> EXPORTING: click Xuất
    EXPORTING --> LOADED: export OK
    ERROR --> LOADING: retry
```

**States (≥3 required: INITIAL, LOADING, LOADED, ERROR):** INITIAL, LOADING, LOADED, ERROR, EXPORTING.

---

## §10 §36A Domain Traceability

> **Canonical traceability** sourced from `domain/design.md` §6.1 (chưa có entry DAT-200 — cần domain team bổ sung).

| # | Screen Item | Type | Domain Meaning | DTO Field | ALGO | Use Case | State(s) |
|---|---|---|---|---|---|---|---|
| 1 | datasetForm | form/detail | Chi tiết tập dữ liệu | — | ALGO-DAT-002 | DAT-MANAGE-DATASET | LOADED |
| 2 | maTap | text input | Mã tập | `DatasetDTO.code` | — | DAT-MANAGE-DATASET | LOADED |
| 3 | tenTap | text input | Tên tập | `DatasetDTO.name` | — | DAT-MANAGE-DATASET | LOADED |
| 4 | soDong | số | Số dòng | `DatasetDTO.rowCount` | — | DAT-MANAGE-DATASET | LOADED |
| 5 | ngayTao | date | Ngày tạo | `DatasetDTO.createdAt` | — | DAT-MANAGE-DATASET | LOADED |
| 6 | exportBtn | button [PRI] | Xuất tập dữ liệu | — | DAT-EXPORT-DATASET | DAT-MANAGE-DATASET | EXPORTING |
| 7 | refreshBtn | button [SEC] | Làm mới | — | DAT-REFRESH-DATASET | DAT-MANAGE-DATASET | LOADING |

**Total: 7 items. Status: NEEDS_DOMAIN_REVIEW (<10, placeholder).**

---

## §11 §36B Canonical Checklist

| # | Criterion | Status | Evidence |
|---|-----------|--------|----------|
| 1 | §36A Domain Traceability present (≥10 rows) | PLACEHOLDER | §10: 7 rows |
| 2 | §36A DTO Field column filled | PASS | All rows map to DTO or — |
| 3 | §36A Use Case column filled | PASS | DAT-MANAGE-DATASET |
| 4 | §4 SDL Pattern Decision (SDL-A / T2) | PASS | §4.1 |
| 5 | §4 Zone Allocation (Z-CMD / Z-WORK) | PASS | §4.2 |
| 6 | §4 ASCII Wireframe (SDL glyphs) | PASS | §4.3 |
| 7 | §4 Slot Sheet | PASS | §4.4 |
| 8 | §4 Binding Sheet | PASS | §4.5 |
| 9 | TypeScript DTO interfaces present | PASS | §7 |
| 10 | State Machine present (≥3 states) | PASS | §9: 5 states |
| 11 | §12 Damodaran / Regulatory BC Mapping | PLACEHOLDER | §12: N/A |
| 12 | I18N keys ≥15 with screen prefix | PASS | §13: keys `DAT200_N` |
| 13 | §14 Liên kết (back links) | PASS | §14 |
| 14 | §11 checklist itself present | PASS | This section |

---

## §12 Damodaran BC Mapping

Không có mapping Damodaran BC phù hợp (màn hình quản lý tập dữ liệu, không phải phân tích tài chính).

---

## §13 I18N keys

```json
{
  "DAT200_1": "Chi tiết tập dữ liệu",
  "DAT200_2": "Mã tập dữ liệu",
  "DAT200_3": "Tên tập dữ liệu",
  "DAT200_4": "Số dòng",
  "DAT200_5": "Ngày tạo",
  "DAT200_6": "Quay lại",
  "DAT200_7": "Xuất",
  "DAT200_8": "Làm mới",
  "DAT200_9": "Tổng quan",
  "DAT200_10": "Schema",
  "DAT200_11": "Mẫu dữ liệu",
  "DAT200_12": "Chất lượng",
  "DAT200_13": "Đang tải...",
  "DAT200_14": "Xuất thành công",
  "DAT200_15": "Xuất thất bại",
  "DAT200_16": "Làm mới thành công",
  "DAT200_17": "Tập dữ liệu không tồn tại.",
  "DAT200_18": "Thử lại"
}
```

**§13 total: 18 keys. Format: `DAT200_{N}`. vi/en parity: OK. Status: PASS.**

---

## §14 Liên kết

- **Parent**: [DAT/001/a/SPEC.md](../DAT/001/a/SPEC.md)
- **Domain**: [domain/design.md](./domain/design.md) (chưa có entry DAT-200)
