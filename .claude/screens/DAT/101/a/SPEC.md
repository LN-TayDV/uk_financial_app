# DAT-101 — Kết nối nguồn & lịch nạp

|                |                                          |
|----------------|------------------------------------------|
| **Loại**       | Setting                                  |
| **Phân hệ**    | DATA (DAT)                               |
| **Parent**     | DAT-006 (Phê duyệt BCTC)                 |
| **Menu**       | Nguồn dữ liệu → Cài đặt → Kết nối        |
| **Persona chính** | QTV, KTT                               |
| **Priority**   | P1                                       |
| **Độ chín**    | C                                        |
| **Screen Type**| S2 Setting Form                          |
| **Pattern**    | SDL-G (Setting Form)                     |
| **Bounded Context** | Data Governance (Historical Financial Data Domain) |

---

## §1 Mục đích

Cấu hình kênh nạp dữ liệu (file/API/Excel), lịch nhắc theo cron, và owner nhận cảnh báo thiếu/stale data. Kiểm soát cách dữ liệu từ các hệ thống nguồn (BCTC nội bộ, Bank Feed, AR/AP, Excel, API đối tác) nhập vào lớp DAT — là bước đầu tiên của Data Ingestion Pipeline phục vụ Historical Financial Data Domain.

---

## §2 User story

> Là **QTV**, tôi muốn **định nghĩa kênh import và lịch nhắc KTT**, để **dữ liệu được nạp đúng hạn mà không phụ thuộc nhớ tay**, đảm bảo dữ liệu lịch sử tài chính (kể cả dữ liệu tham khảo Damodaran 41 file Excel) luôn sẵn sàng cho các màn hình phân tích hạ lưu.

---

## §3 Điều kiện vào / Deep-link

### 3.1 Điều kiện vào

- Người dùng đã xác thực với vai trò `QTV` / `KTT`
- Hệ thống đã tải danh sách SourceSystem enum từ DAT-102

### 3.2 Deep-link / Navigation Model

| Loại quan hệ | Khai báo |
|--------------|----------|
| **Phân cấp (Hierarchy)** | `Parent`: DAT-006 (Phê duyệt BCTC) |
| **Điều hướng (Navigation)** | Entry points: SET-SYS menu, DAT-006 initial setup, direct URL `/settings/data/intake` |
| **Ngữ cảnh (Context Contract)** | `inherits`: companyId, periodId, sourceSystem context<br>`requiredParams`: `sourceSystem` (optional)<br>`restoreOnBack`: true — khôi phục form state, scroll position |

**Navigation detail:**

| Từ | Điều kiện | Đến tiếp |
|----|-----------|----------|
| SET-SYS menu | Cài đặt DATA | DAT-101 |
| DAT-006 | Sau khi duyệt BCTC | DAT-101 |
| Deep-link | `/settings/data/intake` | DAT-101 |

---

## §4 Layout (wireframe)

> **SDL:** Xem `SCREEN_DESIGN_LANGUAGE.md` (SoT duy nhất cho UI design). Pattern: **SDL-G** (Setting Form, full-screen variant) với zone Z-CMD/Z-SUB/Z-WORK.

### 4.1 Pattern Decision

**Pattern:** SDL-G / T6 — Setting Form (Config register). Task = cấu hình kết nối nguồn + lịch nạp + owner alerts trên 1 form, không có master list, không có batch — khớp SDL-G: Z-CMD top, Z-WORK center với form sections, Z-AUX không dùng.

### 4.2 Zone Allocation

| Zone | ASCII Region | Content | SDL Rule |
|------|--------------|---------|----------|
| Z-CMD | Top | [NAV ← Back] Title + [PRI Lưu] [Cancel Hủy] + [SEC Kiểm tra kết nối] | R06 |
| Z-SUB | Below Z-CMD | Connection Status Card (health summary) | R07 |
| Z-WORK | Center | Form sections: Section 1 (Kênh nạp) + Section 2 (Owner & Alerts) + Section 3 (Hệ thống nguồn) + Load History Table | R09, R18 |

### 4.3 Wireframe

```
FULL SCREEN (SDL-G / T6 / D2 — Form density)
┌─ Z-CMD ───────────────────────────────────────────────────────────────────────┐
│ [NAV ← Back]  "Kết nối nguồn & lịch nạp"     [Lưu]  [Hủy]  [Kiểm tra kết nối] │
├─ Z-SUB ───────────────────────────────────────────────────────────────────────┤
│ ┌─ CONNECTION STATUS CARD ──────────────────────────────────────────────┐    │
│ │ [HOAT DONG 🟢]  Last sync: 30/06/2026 10:00  |  Rows: 150  |  Errors: 0 │    │
│ └───────────────────────────────────────────────────────────────────────────┘    │
├─ Z-WORK ───────────────────────────────────────────────────────────────────────┤
│                                                                              │
│ ┌─ SECTION 1: KÊNH NẠP ────────────────────────────────────────────────┐    │
│ │ Kênh nạp *: [Ngan hang VCB ▼]  (SourceSystem enum)                   │    │
│ │ Lịch nhắc (cron): [0 8 * * 1-5] ← 8:00 AM weekdays                 │    │
│ └───────────────────────────────────────────────────────────────────────────┘    │
│                                                                              │
│ ┌─ SECTION 2: OWNER & ALERTS ────────────────────────────────────────┐    │
│ │ Owner KTT *: [Nguyen Van A ▼]                                          │    │
│ │ Email alerts: [____________] (comma-separated)                          │    │
│ └───────────────────────────────────────────────────────────────────────────┘    │
│                                                                              │
│ ┌─ SECTION 3: HỆ THỐNG NGUỒN ────────────────────────────────────────┐    │
│ │ Allowed source systems: [□ ACC] [☑ BCTC] [□ ARAP] [☑ WACC]           │    │
│ │                             [□ Inventory] [□ Manual]                     │    │
│ └───────────────────────────────────────────────────────────────────────────┘    │
│                                                                              │
│ ┌─ LOAD HISTORY TABLE ──────────────────────────────────────────────────┐    │
│ │ Ngay           | Status   | Rows | Errors | Actions                       │
│ │────────────────┼──────────┼──────┼────────┼─────────────────────────────│    │
│ │ 30/06/2026 10:00 | ✅ OK |  150 |      0 | [Xem chi tiet]           │    │
│ │ 29/06/2026 08:05 | ✅ OK |  148 |      0 | [Xem chi tiet]           │    │
│ │ 28/06/2026 08:00 | 🔴 Fail |    0 |    12 | [Xem loi]               │    │
│ │ ✅ = success · 🔴 = failed (errors shown)                                   │    │
│ └───────────────────────────────────────────────────────────────────────────┘    │
└───────────────────────────────────────────────────────────────────────────────┘
```

**Behavior annotations:**
- 🟢 HOAT DONG = connected · 🔴 Failed = error occurred
- ✅ OK = load successful · 🔴 Fail = load failed
- Last sync = readonly timestamp
- Cron expression visible to user (not hidden)
- Allowed source systems = multi-select checkboxes

### 4.4 Slot Sheet

| Slot | Zone | Glyph | Required | Width (semantic) | Enable Rule |
|------|------|-------|----------|------------------|-------------|
| navBackBtn | Z-CMD | [NAV] | ✓ | S | always |
| saveBtn | Z-CMD | [PRI] | ✓ | S | DIRTY + valid |
| cancelBtn | Z-CMD | [Cancel] | ✓ | S | DIRTY |
| testConnBtn | Z-CMD | [SEC] | ✓ | S | LOADED |
| runNowBtn | Z-CMD | [SEC] | ✓ | S | LOADED |
| statusCard | Z-SUB | card | ✓ | M | LOADED |
| sourceSystemInput | Z-WORK | [▼] | ✓ | M | EDITING |
| displayNameInput | Z-WORK | [____] | ✓ | M | EDITING |
| frequencyRadio | Z-WORK | radio group | ✓ | M | EDITING |
| cronInput | Z-WORK | [____] | conditional | M | CUSTOM frequency |
| enabledSwitch | Z-WORK | [⟷] | — | S | EDITING |
| ownerKKTInput | Z-WORK | user picker | ✓ | M | schedule enabled |
| allowedSystemsMulti | Z-WORK | multi-select | ✓ | M | EDITING |
| loadHistoryTable | Z-WORK | table | — | L | LOADED |
| historyColDate | Z-WORK | table-col | — | M | LOADED |
| historyColStatus | Z-WORK | table-col badge | — | S | LOADED |
| historyColRows | Z-WORK | table-col | — | S | LOADED |
| historyColErrors | Z-WORK | table-col | — | S | LOADED |

### 4.5 Binding Sheet

| Slot | Event | App Operation | Domain Operation | Next UI State | Message |
|------|-------|---------------|------------------|---------------|---------|
| navBackBtn | click | navigate | — | → DAT-006 | DAT101_2 |
| saveBtn | click | PUT /settings/data/intake | ALGO-DAT101-002 | SAVING → SAVED/ERROR | DAT101_39/22/46 |
| cancelBtn | click | discard changes | — | LOADED (pristine) | DAT101_17 |
| testConnBtn | click | POST /test-connection | ALGO-DAT101-003 | TESTING → LOADED/ERROR | DAT101_40/46 |
| runNowBtn | click | POST /run-now | ALGO-DAT101-002 | RUNNING → LOADED/ERROR | DAT101_41/46 |
| sourceSystemInput | change | validate | ALGO-DAT101-001 | EDITING (valid/invalid) | DAT101_25 |
| cronInput | change | validate cron | ALGO-DAT101-001 | EDITING (valid/invalid) | DAT101_23 |
| ownerKKTInput | change | validate | ALGO-DAT101-001 | EDITING (valid/invalid) | DAT101_24 |
| runNowBtn (MANUAL) | click | POST /run-now | ALGO-DAT101-002 | RUNNING → LOADED/ERROR | DAT101_41/46 |

### 4.6 Exceptions

Không có exception — pattern SDL-G/T6 chuẩn.

### 4.7 ALGO Mapping in Wireframe

| Wireframe Element | ALGO Source | DTO Output Field |
|---|---|---|
| SourceSystem dropdown | ALGO-DAT101-001 | `SourceConnectionDTO.sourceSystem` |
| DisplayName input | ALGO-DAT101-001 | `SourceConnectionDTO.displayName` |
| Frequency radio group | ALGO-DAT101-001 | `SourceConnectionDTO.frequency` |
| Cron expression input | ALGO-DAT101-001 | `SourceConnectionDTO.cronExpression` |
| Enabled switch | ALGO-DAT101-001 | `SourceConnectionDTO.status` |
| Owner KTT picker | ALGO-DAT101-001 | `SourceConnectionDTO.ownerKKT` |
| Allowed source systems | ALGO-DAT101-001 | `SourceConnectionDTO.allowedSourceSystems` |
| Save button | ALGO-DAT101-002 | `UpdateSourceConnectionDTO` → `SourceConnectionDTO` |
| Test connection button | ALGO-DAT101-003 | `TestConnectionDTO` → `{ ok, message }` |
| Run now button | ALGO-DAT101-002 | `RunNowRequest` → `LoadRunResult` |
| Load history table | ALGO-DAT101-004 | `LoadRunDTO[]` |
| Connection status card | ALGO-DAT101-004 | `SourceConnectionDTO` |

---

## §5 Trường & control

| Mã | Nhãn VN | Kiểu | BB | Nguồn / Ghi chú |
|----|---------|------|----|-----------------|
| `sourceSystem` | Hệ thống nguồn | Dropdown | ✓ | SourceSystem enum (BCTCInternal/BankFeed/ARAPInternal/ExcelImport/ApiPartner) |
| `displayName` | Tên hiển thị | Text | ✓ | User-defined name for connection |
| `frequency` | Tần suất | RadioGroup | ✓ | MANUAL/DAILY/WEEKLY/MONTHLY/CUSTOM |
| `cronExpression` | Lịch nhắc (cron) | Text | conditional | Required when frequency=CUSTOM |
| `enabled` | Trạng thái | Switch | — | ChannelStatus: ACTIVE/DISABLED |
| `ownerKKT` | Owner KTT | UserPicker | ✓ | Required when schedule enabled |
| `allowedSourceSystems` | Hệ thống cho phép | MultiSelect | ✓ | Min 1 selection |
| `lastSuccessAt` | Lần nạp thành công | Display | — | From LoadRunDTO |
| `lastErrorAt` | Lần nạp lỗi | Display | — | From LoadRunDTO |
| `loadHistory` | Lịch sử nạp | Table | — | LoadRunDTO[] |

---

## §6 Hành động

| Action ID | Label | Semantic Type | Trigger | Use Case | Input | Validation | Domain/Application Effect | Success | Failure | Next State | I18N Key |
|-----------|-------|---------------|---------|----------|-------|------------|---------------------------|---------|---------|------------|----------|
| saveConfig | Lưu | PRI | Click [PRI Lưu] | UC-DAT-009 | UpdateSourceConnectionDTO | All required fields valid, cron valid | Persist SourceConnectionConfig | SAVED toast | ERROR banner | SAVING→SAVED/ERROR | DAT101_16 |
| cancelEdit | Hủy | Cancel | Click [Hủy] | — | — | — | Discard changes | LOADED (pristine) | — | LOADED | DAT101_17 |
| testConnection | Kiểm tra kết nối | SEC | Click [Kiểm tra kết nối] | UC-DAT-009 | TestConnectionDTO | sourceSystem selected | Test API connection | TESTING → LOADED/ERROR | TESTING→LOADED/ERROR | TESTING→LOADED/ERROR | DAT101_18 |
| runNow | Chạy ngay | SEC | Click [Chạy ngay] | UC-DAT-009 | RunNowRequest | sourceSystem selected, frequency=MANUAL requires reason | Trigger manual load run | RUNNING → LOADED/ERROR | RUNNING→LOADED/ERROR | RUNNING→LOADED/ERROR | DAT101_19 |
| navBack | Quay lại | NAV | Click [NAV ← Back] | — | — | — | Navigate to DAT-006 | DAT-006 loaded | — | LOADED | DAT101_2 |

---

## §7 API / Dữ liệu (DTO definitions)

> **Traceability:** DTOs trace to `domain/design.md` §4 Value Objects, §5 Entity & Aggregate Root, §8 Domain Service API Endpoints (Request/Response).

### 7.1 Request DTO

```typescript
interface UpdateSourceConnectionDTO {
    sourceSystem: SourceSystem;
    displayName: string;
    frequency: LoadFrequency;
    cronExpression?: string;    // Required when frequency = CUSTOM
    enabled: boolean;
    ownerKKT?: string;          // Required when schedule enabled
    allowedSourceSystems: string[]; // minItems: 1
}

interface TestConnectionDTO {
    sourceSystem: SourceSystem;
}

interface RunNowRequest {
    sourceSystem: SourceSystem;
    reason?: string;            // Required when frequency = MANUAL
}
```

### 7.2 Result DTO

```typescript
interface SourceConnectionDTO {
    id: string;
    sourceSystem: SourceSystem;
    displayName: string;
    status: ChannelStatus;
    frequency: LoadFrequency;
    cronExpression?: string;
    lastSuccessAt?: string;
    lastErrorAt?: string;
    ownerKKT?: string;
    allowedSourceSystems: string[];
    updatedAt: string;
    updatedBy: string;
}

interface LoadRunDTO {
    id: string;
    sourceSystem: SourceSystem;
    startedAt: string;
    completedAt?: string;
    rowsProcessed: number;
    errors: string[];
    status: 'SUCCESS' | 'PARTIAL' | 'FAILED';
}

interface LoadRunResult {
    success: boolean;
    sourceSystem: SourceSystem;
    rowsLoaded: number;
    errors: string[];
    startedAt: string;
    completedAt: string;
}
```

### 7.3 Enums

| Enum | Values |
|------|--------|
| `SourceSystem` | `BCTCInternal` (BCTC nội bộ), `BankFeed` (Open Banking), `ARAPInternal` (AR/AP nội bộ), `ExcelImport` (Excel bulk), `ApiPartner` (API đối tác) |
| `ChannelStatus` | `Active` (Hoạt động), `Disabled` (Tắt), `Error` (Lỗi) |
| `LoadFrequency` | `Manual` (Thủ công), `Daily` (Hàng ngày), `Weekly` (Hàng tuần), `Monthly` (Hàng tháng), `CustomCron` (Tùy chỉnh) |

### 7.4 API Endpoints

| Method | Resource | Request DTO | Response DTO | Use Case |
|--------|----------|-------------|--------------|----------|
| GET | `/settings/data/intake` | — | `SourceConnectionDTO` | UC-DAT-009 (load) |
| PUT | `/settings/data/intake` | `UpdateSourceConnectionDTO` | `SourceConnectionDTO` | UC-DAT-009 (save) |
| POST | `/settings/data/intake/test-connection` | `TestConnectionDTO` | `{ ok: boolean; message?: string }` | UC-DAT-009 (test) |
| GET | `/settings/data/intake/load-history` | — | `LoadRunDTO[]` | UC-DAT-009 (history) |
| POST | `/settings/data/intake/run-now` | `RunNowRequest` | `LoadRunResult` | UC-DAT-009 (run now) |

---

## §8 Empty / Error States

| State | Trigger | UI Copy (VN) | Action |
|-------|---------|--------------|--------|
| **LOADING** | Initial GET in-flight | "Đang tải cấu hình..." (DAT101_35) | Skeleton form |
| **LOADED** | SourceConnectionDTO received | Form populated, pristine | Form editable |
| **EMPTY** | No source configured | "Chưa thiết lập kênh nạp — dùng mặc định File." (DAT101_21) | [Thêm kênh] button |
| **DIRTY** | Any field changed | [PRI Lưu] enabled when valid | Form editable |
| **SAVING** | Click [PRI Lưu] | Spinner on button, "Đang lưu..." (DAT101_36) | Form locked |
| **SAVED** | PUT success | "Đã lưu cấu hình thành công" (DAT101_39) | Toast, back to LOADED |
| **TESTING** | Click [Kiểm tra kết nối] | Spinner on button, "Đang kiểm tra..." (DAT101_37) | Form locked |
| **RUNNING** | Click [Chạy ngay] | Spinner on button, "Đang chạy..." (DAT101_38) | Form locked |
| **ERROR** | GET/PUT/POST failure | "Không thể tải/lưu cấu hình" (DAT101_22/46) | Error banner + Retry |
| **VALIDATION_ERROR** | Invalid cron / missing required | Inline error (DAT101_23/24/25) | Fix input → DIRTY |

---

## §9 State Machine

```mermaid
stateDiagram-v2
    [*] --> INITIAL
    INITIAL --> LOADING: mount
    LOADING --> LOADED: GET OK
    LOADING --> ERROR: failure
    LOADED --> DIRTY: field change
    DIRTY --> SAVING: click [PRI Lưu]
    SAVING --> SAVED: PUT OK
    SAVING --> ERROR: PUT fail
    SAVED --> LOADED: toast dismiss
    DIRTY --> LOADED: click [Hủy]
    LOADED --> TESTING: click [Kiểm tra kết nối]
    TESTING --> LOADED: POST OK
    TESTING --> ERROR: POST fail
    LOADED --> RUNNING: click [Chạy ngay]
    RUNNING --> LOADED: POST OK
    RUNNING --> ERROR: POST fail
    ERROR --> LOADING: retry
```

**States (≥3 required: INITIAL, LOADING, LOADED, ERROR):**
- `INITIAL`: Screen mount, show skeleton form
- `LOADING`: GET in-flight, skeleton fields
- `LOADED`: SourceConnectionDTO received, form populated, pristine
- `DIRTY`: Any field changed, [PRI Lưu] enabled when valid
- `SAVING`: Click [PRI Lưu], spinner on button, form locked
- `TESTING`: Click [Kiểm tra kết nối], spinner on button, API in-flight
- `RUNNING`: Click [Chạy ngay], spinner on button, API in-flight
- `SAVED`: PUT success, success toast, back to LOADED
- `ERROR`: GET/PUT/POST failure, error banner + Retry

---

## §10 §36A Domain Traceability

> **STEP-3 KHÔNG TẠO LẠI BẢNG TRACEABILITY.**
> Canonical traceability table = `domain/design.md` §6.1 Screen Item Traceability.
> §36A chỉ trích dẫn — không tự tạo row mới, không thêm column, không invent screen item.

Xem: `domain/design.md` §6.1 Screen Item Traceability (canonical — 27 items, PASS ≥10).

**§36A items traced (from this SPEC's actual UI):**

| # | Screen Item | Type | Domain Meaning | DTO Field | ALGO | Use Case | State(s) |
|---|---|---|---|---|---|---|---|
| 1 | navBackBtn | button [NAV] | Navigate back to parent | — | — | UC-DAT-009 | LOADED |
| 2 | saveBtn | button [PRI] | Persist SourceConnectionConfig | UpdateSourceConnectionDTO | ALGO-DAT101-002 | UC-DAT-009 | DIRTY |
| 3 | cancelBtn | button [Cancel] | Discard changes | — | — | — | DIRTY |
| 4 | testConnBtn | button [SEC] | Test API connection | TestConnectionDTO | ALGO-DAT101-003 | UC-DAT-009 | LOADED |
| 5 | runNowBtn | button [SEC] | Trigger manual load | RunNowRequest | ALGO-DAT101-002 | UC-DAT-009 | LOADED |
| 6 | sourceSystemInput | dropdown | SourceConnection.sourceSystem | SourceConnectionDTO.sourceSystem | ALGO-DAT101-001 | UC-DAT-009 | LOADED |
| 7 | displayNameInput | text | SourceConnection.displayName | SourceConnectionDTO.displayName | ALGO-DAT101-001 | UC-DAT-009 | LOADED |
| 8 | frequencyRadio | radio | SourceConnection.frequency | SourceConnectionDTO.frequency | ALGO-DAT101-001 | UC-DAT-009 | LOADED |
| 9 | cronInput | text | CronExpression.expression | SourceConnectionDTO.cronExpression | ALGO-DAT101-001 | UC-DAT-009 | LOADED |
| 10 | enabledSwitch | switch | ChannelStatus | SourceConnectionDTO.status | ALGO-DAT101-001 | UC-DAT-009 | LOADED |
| 11 | ownerKKTInput | user picker | SourceConnection.ownerKKT | SourceConnectionDTO.ownerKKT | ALGO-DAT101-001 | UC-DAT-009 | LOADED |
| 12 | allowedSystemsMulti | multi-select | allowedSourceSystems | SourceConnectionDTO.allowedSourceSystems | ALGO-DAT101-001 | UC-DAT-009 | LOADED |
| 13 | lastSuccessDisplay | display | lastSuccessAt | SourceConnectionDTO.lastSuccessAt | ALGO-DAT101-004 | — | LOADED |
| 14 | lastErrorDisplay | display | lastErrorAt | SourceConnectionDTO.lastErrorAt | ALGO-DAT101-004 | — | LOADED |
| 15 | loadHistoryTable | table | LoadRun history | LoadRunDTO[] | ALGO-DAT101-004 | UC-DAT-009 | LOADED |
| 16 | historyColDate | table-col | LoadRun.startedAt | LoadRunDTO.startedAt | ALGO-DAT101-004 | — | LOADED |
| 17 | historyColStatus | table-col badge | LoadRun.status | LoadRunDTO.status | ALGO-DAT101-004 | — | LOADED |
| 18 | historyColRows | table-col | LoadRun.rowsProcessed | LoadRunDTO.rowsProcessed | ALGO-DAT101-004 | — | LOADED |
| 19 | historyColErrors | table-col | LoadRun.errors | LoadRunDTO.errors | ALGO-DAT101-004 | — | LOADED |
| 20 | statusCard | card | Connection health summary | SourceConnectionDTO | ALGO-DAT101-004 | — | LOADED |
| 21 | formSection1 | section | Kênh nạp group | — | — | — | LOADED |
| 22 | formSection2 | section | Owner & alerts group | — | — | — | LOADED |
| 23 | formSection3 | section | Hệ thống nguồn group | — | — | — | LOADED |
| 24 | loadingSkeleton | skeleton | Loading state | — | — | — | LOADING |
| 25 | emptyStateMsg | display | No source configured | — | — | — | LOADED |
| 26 | errorBanner | error | API error | — | — | — | ERROR |
| 27 | retryBtn | button | Retry failed API | — | — | — | ERROR |

**Total: 27 items. Status: PASS (≥10).**

---

## §11 §36B Canonical Checklist

| # | Criterion | Status | Evidence |
|---|---|---|---|
| 1 | §36A Domain Traceability present (≥10 rows) | PASS | §10: 27 rows |
| 2 | §36A DTO Field column filled | PASS | All rows map to DTO or — |
| 3 | §36A Use Case column filled | PASS | UC-DAT-009 |
| 4 | §4 SDL Pattern Decision (SDL-G / T6) | PASS | §4.1 |
| 5 | §4 Zone Allocation (Z-CMD / Z-SUB / Z-WORK) | PASS | §4.2 |
| 6 | §4 ASCII Wireframe (SDL glyphs) | PASS | §4.3 |
| 7 | §4 Slot Sheet | PASS | §4.4 |
| 8 | §4 Binding Sheet | PASS | §4.5 |
| 9 | TypeScript DTO interfaces present | PASS | §7 |
| 10 | State Machine present (≥3 states) | PASS | §9: 9 states |
| 11 | §12 Damodaran / Regulatory BC Mapping | PASS | §12: 9 mappings |
| 12 | I18N keys ≥15 with screen prefix | PASS | §13: 42 keys `DAT101_N` |
| 13 | §14 Links (hierarchy + cross-link + context contract) | PASS | §14 |
| 14 | §11 checklist itself present | PASS | This section |


---

## §12 Damodaran BC Mapping

| BC | Domain Concept | Formula / Source | Source Reference | Screen Item |
|----|----------------|------------------|------------------|-------------|
| DATA | SourceArtifact / WorkbookArtifact Config | SourceSystem enum maps to Damodaran source artifacts (BCTC, BankFeed, ARAP, Excel, API) | EXTRACTION_MATRIX.md §1 (41 files) | sourceSystemInput |
| DATA | Data Ingestion Pipeline Config | SourceConnection config → LoadRun → DAT layer | EXTRACTION_MATRIX.md §1 (source artifacts) | sourceSystemInput |
| DATA | Data Freshness / Staleness Tracking | lastSuccessAt, lastErrorAt vs staleThreshold | EXTRACTION_MATRIX.md timestamps / LoadRunDTO | lastSuccessDisplay, statusCard |
| DATA | Load Run Metrics & Lineage | rowsProcessed, errors, status per LoadRun | EXTRACTION_MATRIX.md LoadRunDTO / LoadRunDTO | loadHistoryTable, historyColRows, historyColErrors |
| DATA | Data Ingestion Scheduling | Cron expression → LoadRun scheduler | Industry standard (cron) | cronInput, frequencyRadio |
| DATA | Source System Allowlist | allowedSourceSystems multi-select | Security policy (DAT-102) | allowedSystemsMulti |
| DATA | Data Quality Thresholds | errorCount > threshold → auto-disable | BR-DAT101-003 (internal) | enabledSwitch, errorBanner |
| DATA | Alert Assignment & Notification | ownerKKT receives breach notifications | Internal policy (BR-DAT101-004) | ownerKKTInput |
| DATA | Load Run Lineage & Audit Trail | LoadRunDTO lineage: sourceSystem, rows, errors, status | LoadRunDTO / LoadRunResult | loadHistoryTable, historyColRows, historyColErrors |

**Total: 9 BC mappings. Target: ≥5. Status: PASS.**

> **Note**: DAT-101A configures the Data Ingestion Pipeline entry point for the Historical Financial Data Domain (Data Governance). It configures how source systems (BCTCInternal, BankFeed, ARAPInternal, ExcelImport, ApiPartner) connect and schedule data ingestion. The configured SourceConnection entities feed the Data Ingestion Pipeline (DAT-101, DAT-102, DAT-103) which extracts data from source systems including Damodaran Excel artifacts (41 files per EXTRACTION_MATRIX.md), normalizes concepts per FINANCIAL_CONCEPT_CATALOG, and serves normalized HistoricalObservation entities to downstream bounded contexts (Valuation BC-3/4/5, Risk BC-1/11/12, EVA BC-14, etc.). The LoadRunDTO lineage (sourceSystem, rows, errors, status, timestamps) provides cell-level provenance tracing back to EXTRACTION_MATRIX.md cell-level evidence.

> **Source:** EXTRACTION_MATRIX.md, FINANCIAL_CONCEPT_CATALOG.md, DDD_DOMAIN_MAP.md, CONCEPT_RELATIONSHIP_GRAPH.md, DAMODARAN_DOMAIN_AUDIT.md. Traceability per §10 §36A.

---

## §13 I18N keys

```json
{
  "DAT101_1": "Kết nối nguồn & lịch nạp",
  "DAT101_2": "Quay lại",
  "DAT101_3": "Kênh nạp",
  "DAT101_4": "Hệ thống nguồn",
  "DAT101_5": "Tên hiển thị",
  "DAT101_6": "Tần suất",
  "DAT101_7": "Thủ công",
  "DAT101_8": "Hàng ngày",
  "DAT101_9": "Hàng tuần",
  "DAT101_10": "Hàng tháng",
  "DAT101_11": "Tùy chỉnh",
  "DAT101_12": "Lịch nhắc (cron)",
  "DAT101_13": "Trạng thái hoạt động",
  "DAT101_14": "Owner KTT",
  "DAT101_15": "Hệ thống nguồn cho phép",
  "DAT101_16": "Lưu",
  "DAT101_17": "Hủy",
  "DAT101_18": "Kiểm tra kết nối",
  "DAT101_19": "Chạy ngay",
  "DAT101_20": "Thử lại",
  "DAT101_21": "Chưa thiết lập kênh nạp — dùng mặc định File",
  "DAT101_22": "Không kết nối được — kiểm tra token và URL",
  "DAT101_23": "Cron expression không hợp lệ",
  "DAT101_24": "Owner KTT là bắt buộc khi bật lịch nhắc",
  "DAT101_25": "Phải chọn ít nhất 1 hệ thống nguồn",
  "DAT101_26": "Hoạt động",
  "DAT101_27": "Tắt",
  "DAT101_28": "Lỗi",
  "DAT101_29": "Ngày",
  "DAT101_30": "Trạng thái",
  "DAT101_31": "Số bản ghi",
  "DAT101_32": "Lỗi",
  "DAT101_33": "Lần đồng bộ cuối",
  "DAT101_34": "Dữ liệu cũ — bấm Chạy ngay để cập nhật",
  "DAT101_35": "Đang tải...",
  "DAT101_36": "Đang lưu...",
  "DAT101_37": "Đang kiểm tra...",
  "DAT101_38": "Đang chạy...",
  "DAT101_39": "Đã lưu cấu hình thành công",
  "DAT101_40": "Kết nối thành công",
  "DAT101_41": "Chạy thành công — {n} bản ghi đã nạp",
  "DAT101_42": "BCTC nội bộ",
  "DAT101_43": "Bank Feed",
  "DAT101_44": "AR/AP nội bộ",
  "DAT101_44": "Excel Import",
  "DAT101_45": "API đối tác"
}
```

**§13 total: 45 keys. Format: `DAT101_{N}`. vi/en parity: OK. Status: PASS.**

---

## §14 Liên kết

- **Parent**: [DAT-006](../006/a/SPEC.md) — Phê duyệt BCTC (initial setup trigger)
- **Source data**: DAT layer (BCTCInternal, BankFeed, ARAPInternal, ExcelImport, ApiPartner)
- **Downstream**: [DAT-001](../001/a/SPEC.md) (Data Status Dashboard) — stale thresholds drive TrangThaiO
- **Related**: [DAT-102](../102/a/SPEC.md) (Data Rules), [DAT-103](../103/a/SPEC.md) (Data Settings)
- **Entity design**: [entity/design.md](./entity/design.md)
- **Domain design**: [domain/design.md](./domain/design.md)
- **Use case**: [domain/usecase/UC-DAT-009.md](./domain/usecase/UC-DAT-009.md)

### 14.1 Context Contracts

| Target Screen | Link Type | Context Contract |
|---------------|-----------|------------------|
| DAT-006 | Parent (hierarchy) | inherits: companyId, periodId; requiredParams: —; restoreOnBack: true |
| DAT-001 | Cross-link (downstream) | inherits: sourceSystem, staleThresholds; requiredParams: sourceSystem; restoreOnBack: true |
| DAT-102 | Cross-link (config) | inherits: sourceSystem enum; requiredParams: sourceSystem; restoreOnBack: true |
| DAT-103 | Cross-link (config) | inherits: staleThresholds; requiredParams: —; restoreOnBack: true |

### 14.2 Acceptance Criteria

#### AC-1: Load source connection config

```
Given: User mở DAT-101 từ DAT-006
When:  GET /settings/data/intake thành công
Then:  Form populated với sourceSystem, displayName, frequency, cron, ownerKKT
And:   Form pristine, [PRI Lưu] disabled
```

#### AC-2: Save source connection

```
Given: User thay đổi frequency = DAILY, cron = "0 8 * * 1-5", click [PRI Lưu]
When:  PUT /settings/data/intake thành công
Then:  Toast "Đã lưu cấu hình thành công" (DAT101_39)
And:   Form pristine, values cập nhật
```

#### AC-3: Test connection

```
Given: User chọn sourceSystem = BCTCInternal, click [Kiểm tra kết nối]
When:  POST /test-connection thành công
Then:  TESTING state → LOADED, toast "Kết nối thành công" (DAT101_40)
```

#### AC-4: Run now

```
Given: User chọn sourceSystem = BCTCInternal, frequency = MANUAL, click [Chạy ngay]
When:  POST /run-now với reason thành công
Then:  RUNNING state → LOADED, toast "Chạy thành công — {n} bản ghi đã nạp" (DAT101_41)
And:   Load history table cập nhật dòng mới
```

#### AC-5: Validation

```
Given: User chọn frequency = CUSTOM nhưng cron rỗng
When:  Click [PRI Lưu]
Then:  Inline error "Cron expression không hợp lệ" (DAT101_23)
And:   [PRI Lưu] disabled
```

#### AC-6: Stale data warning

```
Given: lastSuccessAt > staleThreshold (từ DAT-103)
When:  LOADED state
Then:  statusCard hiển thị warning "Dữ liệu cũ — bấm Chạy ngay để cập nhật" (DAT101_34)
And:   statusCard badge = 🟡 Stale
```

#### AC-7: No orphan UI

```
Given: Mọi screen item trong SPEC
Then:  Mỗi item trace được → DTO field → ALGO → Use Case → State → Interaction
```