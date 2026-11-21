# DAT-202 — Trạng thái làm mới dữ liệu (Refresh Status)

|                   |                                                          |
|-------------------|----------------------------------------------------------|
| **Loại**          | Detail                                                   |
| **Phân hệ**       | DAT                                                      |
| **Parent**        | DAT-001 (Data Import)                                    |
| **Menu**          | Dữ liệu → Làm mới dữ liệu                                |
| **Persona chính** | QTV, KTT                                                 |
| **Priority MVP**  | P1                                                       |
| **Độ chín**       | B                                                        |

> **Placeholder SPEC** — tạo mới để đáp ứng T12 P1-1 (5 SPEC thiếu). Nội dung domain cần domain team xác nhận/chốt trước khi triển khai UI thực tế.
>
> **P4 re-arch (2026-11-07) — D-02 / M-04:** màn này **KHÔNG phải screen độc lập** mà là **tab/sub-view
> bên trong DAT-001 (Data Import)** — quyết định tại `audit/DECISIONS.md` (D-02) + `audit/DUPLICATE_OVERLAP_REGISTER.md` D-02.
> Giữ **nguyên file SPEC** (không xoá — registry đã đăng ký 2026-11-07), nhưng:
> - **Entry point chuẩn**: click vào 1 tác vụ làm mới trong DAT-001 → mở **tab "Trạng thái làm mới"** ngay trong DAT-001
>   (route `/view/dat/001/a` + `?tab=refresh&refreshJobId=…`). Deep-link trực tiếp `/view/dat/202/a` giữ làm **deep-link dự phòng**.
> - **Điều kiện mở tab**: DAT-001 đang ở state LOADED và có `selectedRefreshJobId` → tab mới mở, focus vào Z-WORK.
> - **Không** thêm entry point top-level mới trong navigation; breadcrumb giữ `Dữ liệu → Làm mới dữ liệu`.
> - **Trace**: `SCREEN_MASTER/audit/MISMATCH_REGISTER.md` M-04 (owner P4).

---

## §1 Mục đích

Xem trạng thái của các tác vụ làm mới (refresh) dữ liệu: tiến độ, thành công/thất bại, thời gian thực hiện và logs.

> **D-02 (P4):** mục đích này được **thực hiện như một tab của DAT-001** (Data Import), không phải một màn riêng.
> Screen-level SoT cho "Data Import" vẫn là **DAT/001**; DAT/202 chỉ giữ **nội dung trạng thái refresh** của tab này.

---

## §2 User story

> Là **quản trị viên dữ liệu (QTV)**, tôi muốn **xem trạng thái làm mới dữ liệu**, để **biết dữ liệu đã được cập nhật mới nhất hay chưa**.

---

## §3 Điều kiện vào / Deep-link

### 3.1 Điều kiện vào

- Người dùng đã xác thực với vai trò `QTV` / `KTT`
- Tác vụ làm mới đã tồn tại trong hệ thống

### 3.2 Deep-link / Navigation Model

| Loại quan hệ | Khai báo |
|--------------|----------|
| **Phân cấp (Hierarchy)** | `Parent`: DAT-001 — **tab/sub-view**, không phải screen độc lập (D-02, P4 2026-11-07) |
| **Điều hướng (Navigation)** | Entry point chuẩn: DAT-001 click vào tác vụ làm mới → **mở tab "Trạng thái làm mới" ngay trong DAT-001** (`/view/dat/001/a?tab=refresh&refreshJobId=…`). Deep-link dự phòng: `/view/dat/202/a` (mở DAT-001 với tab tương ứng) |
| **Ngữ cảnh (Context Contract)** | `inherits`: companyId, periodId<br>`requiredParams`: `refreshJobId`<br>`restoreOnBack`: true |

**Navigation detail (D-02 — tab trong DAT-001):**

| Từ | Điều kiện | Đến tiếp |
|----|-----------|----------|
| DAT-001 | Click vào tác vụ làm mới | **DAT-001, tab "Trạng thái làm mới"** (nội dung = DAT-202) |
| DAT-202 (tab) | Click Quay lại | DAT-001 (tab "Danh sách") |

---

## §4 Layout (wireframe)

> **SDL:** Xem `SCREEN_DESIGN_LANGUAGE.md` (SoT duy nhất cho UI design).

### 4.1 Pattern Decision

**Pattern:** SDL-A / T2 — Detail + Tabs. Phù hợp vì task = xem chi tiết trạng thái tác vụ làm mới với tab tiến độ và logs.

### 4.2 Zone Allocation

| Zone | ASCII Region | Content | SDL Rule |
|------|--------------|---------|----------|
| Z-CMD | Top | [NAV Quay lại] [PRI Làm mới lại] [SEC Xem log] | R06 |
| Z-WORK | Center | Tabs {Tổng quan|Tiến độ|Logs} | R09 |

### 4.3 Wireframe

```
FULL SCREEN (SDL-A / T2 — Refresh status)
┌─ Z-CMD ───────────────────────────────────────────────────┐
│ [Quay lại]  "Trạng thái làm mới dữ liệu" [PRI Làm mới lại] [SEC Xem log] │
├─ Z-WORK Tabs ──────────────────────────────────────────────┤
│ [Tổng quan ●] | [Tiến độ ○] | [Logs ○]                     │
│                                                                 │
│ ┌─ TAB: TỔNG QUAN ────────────────────────────────────────┐   │
│ │ Mã tác vụ: [REF-202]                                    │   │
│ │ Trạng thái: [Hoàn thành ▼]                               │   │
│ │ Thời gian bắt đầu: [25/10/2026 08:00]                    │   │
│ │ Thời gian kết thúc: [25/10/2026 08:15]                   │   │
│ └─────────────────────────────────────────────────────────┘   │
└───────────────────────────────────────────────────────────────┘
```

**Behavior annotations:**
- Click Làm mới lại → chạy lại tác vụ làm mới
- Click Xem log → xem chi tiết log thực thi

### 4.4 Slot Sheet

| Slot | Zone | Glyph | Required | Width (semantic) | Enable Rule |
|------|------|-------|----------|------------------|-------------|
| backBtn | Z-CMD | [NAV] | ✓ | S | always |
| refreshAgainBtn | Z-CMD | [PRI] | ✓ | S | can refresh |
| viewLogBtn | Z-CMD | [SEC] | ✓ | S | has log |
| tabs | Z-WORK | tab strip | ✓ | L | always |
| refreshForm | Z-WORK | form/detail | ✓ | XL | always |

### 4.5 Binding Sheet

| Slot | Event | App Operation | Domain Operation | Next UI State | Message |
|------|-------|---------------|------------------|---------------|---------|
| backBtn | click | navigate | — | → DAT-001 | DAT202_4 |
| refreshAgainBtn | click | chạy lại làm mới | DAT-REFRESH-AGAIN | LOADING → LOADED | DAT202_5 |
| viewLogBtn | click | xem log | — | → VIEW-LOG | DAT202_6 |
| tabs | change | switch tab | — | LOADED | — |

### 4.6 Exceptions

Không có exception — pattern SDL-A/T2 chuẩn.

### 4.7 ALGO Mapping in Wireframe

| Wireframe Element | ALGO Source | DTO Output Field |
|---|---|---|
| Trạng thái làm mới chi tiết | ALGO-DAT-004 | RefreshJobDTO |

---

## §5 Trường & control

| Mã | Nhãn VN | Kiểu | BB | Nguồn / Ghi chú |
|----|---------|------|----|-----------------|
| `MaNv` | Mã tác vụ | Text | ✓ | RefreshJobDTO.code |
| `TrangThai` | Trạng thái | Dropdown | ✓ | RefreshJobDTO.status |
| `ThoiGianBatDau` | Thời gian bắt đầu | Date | — | RefreshJobDTO.startedAt |
| `ThoiGianKetThuc` | Thời gian kết thúc | Date | — | RefreshJobDTO.finishedAt |

---

## §6 Hành động

| Nút | Kết quả | Quyền |
|-----|---------|-------|
| Làm mới lại | Chạy lại tác vụ làm mới | QTV, KTT |
| Xem log | Xem chi tiết log | QTV, KTT |
| Quay lại | → DAT-001 | QTV, KTT |

---

## §7 API / Dữ liệu (DTO definitions)

### 7.1 Request DTO

```typescript
interface RefreshJobRequest {
    refreshJobId: string;
}
```

### 7.2 Result DTO

```typescript
interface RefreshJobDTO {
    code: string;
    status: 'PENDING' | 'RUNNING' | 'COMPLETED' | 'FAILED';
    startedAt: string;
    finishedAt?: string;
    logUrl?: string;
}
```

---

## §8 Empty / Error states

| State | UX |
|-------|-----|
| LOADING | Skeleton form |
| LOADED | Form đầy đủ dữ liệu |
| ERROR | Banner lỗi + [Thử lại] |
| EMPTY | "Tác vụ làm mới không tồn tại." |

---

## §9 State Machine

```mermaid
stateDiagram-v2
    [*] --> INITIAL
    INITIAL --> LOADING: mount
    LOADING --> LOADED: GET OK
    LOADING --> ERROR: failure
    LOADED --> REFRESHING: click Làm mới lại
    REFRESHING --> LOADED: refresh OK
    REFRESHING --> ERROR: refresh failure
    ERROR --> LOADING: retry
```

**States (≥3 required: INITIAL, LOADING, LOADED, ERROR):** INITIAL, LOADING, LOADED, ERROR, REFRESHING.

---

## §10 §36A Domain Traceability

> **Canonical traceability** sourced from `domain/design.md` §6.1 (chưa có entry DAT-202 — cần domain team bổ sung).

| # | Screen Item | Type | Domain Meaning | DTO Field | ALGO | Use Case | State(s) |
|---|---|---|---|---|---|---|---|
| 1 | refreshForm | form/detail | Chi tiết tác vụ làm mới | — | ALGO-DAT-004 | DAT-REFRESH | LOADED |
| 2 | maNv | text input | Mã tác vụ | `RefreshJobDTO.code` | — | DAT-REFRESH | LOADED |
| 3 | trangThai | dropdown | Trạng thái | `RefreshJobDTO.status` | — | DAT-REFRESH | LOADED |
| 4 | thoiGianBatDau | date | Thời gian bắt đầu | `RefreshJobDTO.startedAt` | — | DAT-REFRESH | LOADED |
| 5 | thoiGianKetThuc | date | Thời gian kết thúc | `RefreshJobDTO.finishedAt` | — | DAT-REFRESH | LOADED |
| 6 | refreshAgainBtn | button [PRI] | Làm mới lại | — | DAT-REFRESH-AGAIN | DAT-REFRESH | REFRESHING |
| 7 | viewLogBtn | button [SEC] | Xem log | — | — | DAT-REFRESH | LOADED |

**Total: 7 items. Status: NEEDS_DOMAIN_REVIEW (<10, placeholder).**

---

## §11 §36B Canonical Checklist

| # | Criterion | Status | Evidence |
|---|-----------|--------|----------|
| 1 | §36A Domain Traceability present (≥10 rows) | PLACEHOLDER | §10: 7 rows |
| 2 | §36A DTO Field column filled | PASS | All rows map to DTO or — |
| 3 | §36A Use Case column filled | PASS | DAT-REFRESH |
| 4 | §4 SDL Pattern Decision (SDL-A / T2) | PASS | §4.1 |
| 5 | §4 Zone Allocation (Z-CMD / Z-WORK) | PASS | §4.2 |
| 6 | §4 ASCII Wireframe (SDL glyphs) | PASS | §4.3 |
| 7 | §4 Slot Sheet | PASS | §4.4 |
| 8 | §4 Binding Sheet | PASS | §4.5 |
| 9 | TypeScript DTO interfaces present | PASS | §7 |
| 10 | State Machine present (≥3 states) | PASS | §9: 5 states |
| 11 | §12 Damodaran / Regulatory BC Mapping | PLACEHOLDER | §12: N/A |
| 12 | I18N keys ≥15 with screen prefix | PASS | §13: keys `DAT202_N` |
| 13 | §14 Liên kết (back links) | PASS | §14 |
| 14 | §11 checklist itself present | PASS | This section |

---

## §12 Damodaran BC Mapping

Không có mapping Damodaran BC phù hợp (màn hình trạng thái làm mới, không phải phân tích tài chính).

---

## §13 I18N keys

```json
{
  "DAT202_1": "Trạng thái làm mới dữ liệu",
  "DAT202_2": "Mã tác vụ",
  "DAT202_3": "Trạng thái",
  "DAT202_4": "Thời gian bắt đầu",
  "DAT202_5": "Thời gian kết thúc",
  "DAT202_6": "Quay lại",
  "DAT202_7": "Làm mới lại",
  "DAT202_8": "Xem log",
  "DAT202_9": "Tổng quan",
  "DAT202_10": "Tiến độ",
  "DAT202_11": "Logs",
  "DAT202_12": "Đang tải...",
  "DAT202_13": "Làm mới thành công",
  "DAT202_14": "Làm mới thất bại",
  "DAT202_15": "Tác vụ làm mới không tồn tại.",
  "DAT202_16": "Thử lại"
}
```

**§13 total: 16 keys. Format: `DAT202_{N}`. vi/en parity: OK. Status: PASS.**

---

## §14 Liên kết

- **Parent**: [DAT/001/a/SPEC.md](../DAT/001/a/SPEC.md)
- **Domain**: [domain/design.md](./domain/design.md) (chưa có entry DAT-202)
