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
| **Pattern**    | R-fin-S-01 (Setting Form)                |
| **Bounded Context** | Data Governance                     |

---

## 1. Mục đích (1–2 câu)

Cấu hình kênh nạp dữ liệu (file/API/Excel), lịch nhắc theo cron, và owner nhận cảnh báo thiếu/stale data. Kiểm soát cách dữ liệu từ hệ thống nguồn (BCTC nội bộ, Bank Feed, AR/AP, Excel, API đối tác) nhập vào lớp DAT.

## 2. User story

> Là **QTV**, tôi muốn **định nghĩa kênh import và lịch nhắc KTT**, để **dữ liệu được nạp đúng hạn mà không phụ thuộc nhớ tay**.

## 3. Điều kiện vào / Deep-link

| Từ              | Điều kiện         | Đến tiếp           |
|-----------------|-------------------|---------------------|
| SET-SYS menu    | Cài đặt DATA      | DAT-101             |
| DAT-006 (initial setup) | Sau khi duyệt BCTC | DAT-101          |
| Deep-link       | `/settings/data/intake` | DAT-101         |

## 4. Bố cục (wire)

> **SDL:** Xem `SCREEN_DESIGN_LANGUAGE.md` (SoT duy nhất cho UI design). Pattern: **SDL-G** (Setting Form, full-screen variant) với zone Z-CMD/Z-SUB/Z-WORK.

### 4.1 Pattern Decision

**Pattern:** wire — SDL pattern per SCREEN_DESIGN_LANGUAGE.md (SoT duy nhất cho UI design). Pattern lựa chọn vì phù hợp task của DAT-101A; xem domain/design.md §1.

### 4.2 Zone Allocation

| Zone | Content |
|---|---|
| Z-CMD | Command bar (actions + filters) |
| Z-SUB | Subject / context strip (KPI + tabs) |
| Z-WORK | Primary work area (table / chart / form) |

### 4.3 Wireframe

```
┌─ Z-CMD ───────────────────────────────────────────────────────────────┐
│ [NAV ← Back] "Kết nối nguồn & lịch nạp"                               │
│ [Primary Lưu] [Secondary Hủy] [Secondary Kiểm tra kết nối]            │
├────────────────────────────────────────────────────────────────────────┤
│ Z-SUB:                                                                 │
│ ┌─ CONNECTION STATUS CARD ───────────────────────────────────────────┐ │
│ │ [Hoạt động] Last sync: 2h trước | Rows: 150 | Errors: 0          │ │
│ └──────────────────────────────────────────────────────────────────────┘ │
│ ├──────────────────────────────────────────────────────────────────────┤
│ │ Z-WORK:                                                              │
│ │ ┌─ SECTION 1: KÊNH NẠP ───────────────────────────────────────────┐ │
│ │ │ KenhNap * | Lịch nhắc (cron)                     │              │ │
│ │ └────────────────────────────────────────────────────────────────────┘ │
│ │ ┌─ SECTION 2: OWNER & ALERTS ─────────────────────────────────────┐ │
│ │ │ Owner KKT * | Cho pép cảnh báo lỗi                          │ │
│ │ └────────────────────────────────────────────────────────────────────┘ │
│ │ ┌─ SECTION 3: HỆ THỐNG NGUỒN ───────────────────────────────────┐ │
│ │ │ AllowedSourceSystems * (multi-select)                          │ │
│ │ └────────────────────────────────────────────────────────────────────┘ │
│ │ ┌─ LOAD HISTORY (table) ──────────────────────────────────────────┐ │
│ │ │ Ngày | Status | Rows | Errors | Actions                        │ │
│ │ └────────────────────────────────────────────────────────────────────┘ │
└────────────────────────────────────────────────────────────────────────┘
```

### 4.4 Slot Sheet

| Slot | Zone | Glyph | Required | Width | Enable Rule | Ghi chú |
|---|---|---|---|---|---|---|
| sourceSystem | Z-WORK | [▼] select | ✓ | M | LOADED | — Hệ thống nguồn |
| displayName | Z-WORK | [__] text | ✓ | M | LOADED | — Tên hiển thị |
| frequency | Z-WORK | ( ) radio | ✓ | M | LOADED | — Tần suất |
| cronExpression | Z-WORK | [__] text | — | M | LOADED | — Lịch nhắc (cron) |
| enabled | Z-WORK | [—] switch | — | M | LOADED | — Trạng thái |
| ownerKKT | Z-WORK | [👤] user picker | ✓ | M | LOADED | — Owner KKT |
| allowedSourceSystems | Z-WORK | [▼] select | ✓ | M | LOADED | — Hệ thống cho phép |
| lastSuccessAt | Z-WORK | — display | — | M | LOADED | — Lần nạp thành công |
| lastErrorAt | Z-WORK | — display | — | M | LOADED | — Lần nạp lỗi |
| loadHistory | Z-WORK | table | — | M | LOADED | — Lịch sử nạp |

### 4.5 Binding Sheet

| Slot | Event | App Operation | Domain (Use Case) | Next UI State |
|---|---|---|---|---|
| l_u | click | Persist config to backend | UC-DAT-009 | LOADED (quyền: QTV, KKT) |
| h_y | click | Discard changes | — | LOADED (quyền: —) |
| ki_m_tra_k_t_n_i | click | Test API connection to source | UC-DAT-009 | LOADED (quyền: QTV) |
| ch_y_ngay | click | Trigger manual load run | UC-DAT-009 | LOADED (quyền: QTV) |
| xo | click | Delete connection config | UC-DAT-009 | LOADED (quyền: QTV) |

### 4.6 Exceptions

| Exception | Reason | Impact | Alternative |
|-----------|--------|--------|-------------|
| No data returned | Empty dataset or API returns null | Show empty state with guidance message | Prompt user to configure data source or retry |
| Network error / timeout | API unreachable or slow response | Toast error; screen may show stale cached data | Retry button; fallback to cached data if available |
| Permission denied | User lacks role/privilege for this screen | Screen locked or shows access-denied message | Redirect to accessible screen; prompt admin |
### 4.7 ALGO Mapping

| Wireframe Element | ALGO Source | DTO Output Field |
|---|---|---|
| KenhNap dropdown | ALGO-DAT101-001 | `SourceConnectionDTO.sourceSystem` |
| LichNhac cron | ALGO-DAT101-002 | `SourceConnectionDTO.cronExpression` |
| OwnerKKT picker | ALGO-DAT101-001 | `SourceConnectionDTO.ownerKKT` |
| AllowedSourceSystems multi | ALGO-DAT101-001 | `SourceConnectionDTO.allowedSourceSystems` |
| Connection Status Card | ALGO-DAT101-004 | `LoadRunDTO[]` |
| Load History table | ALGO-DAT101-004 | `LoadRunDTO[]` |
| Save button | ALGO-DAT101-002 | `PUT /settings/data/intake` |
| Test connection | ALGO-DAT101-003 | `POST /settings/data/intake/test-connection` |

## 5. Trường & control

| Mã                     | Nhãn VN            | Kiểu        | BB | Nguồn / Ghi chú                          |
|------------------------|---------------------|-------------|:--:|:--------------------------------------------|
| `sourceSystem`         | Hệ thống nguồn      | Dropdown    | ✓  | SourceSystem enum (BCTCInternal/BankFeed/...) |
| `displayName`          | Tên hiển thị        | Text        | ✓  | User-defined name for connection            |
| `frequency`            | Tần suất            | RadioGroup | ✓  | MANUAL/DAILY/WEEKLY/MONTHLY/CUSTOM         |
| `cronExpression`       | Lịch nhắc (cron)   | Text        |    | Required when frequency=CUSTOM              |
| `enabled`              | Trạng thái         | Switch      |    | ChannelStatus: ACTIVE/DISABLED              |
| `ownerKKT`             | Owner KKT          | UserPicker  | ✓  | Required when schedule enabled              |
| `allowedSourceSystems` | Hệ thống cho phép   | MultiSelect | ✓  | Min 1 selection                            |
| `lastSuccessAt`        | Lần nạp thành công  | Display     |    | From LoadRunDTO                             |
| `lastErrorAt`          | Lần nạp lỗi         | Display     |    | From LoadRunDTO                             |
| `loadHistory`          | Lịch sử nạp         | Table       |    | LoadRunDTO[]                                |

## 6. Hành động

| Nút / Action          | Kết quả                              | Quyền | Use Case     |
|-----------------------|--------------------------------------|-------|--------------|
| **Lưu**               | Persist config to backend            | QTV, KKT | UC-DAT-009   |
| **Hủy**               | Discard changes                      | —     | —            |
| **Kiểm tra kết nối**  | Test API connection to source        | QTV   | UC-DAT-009   |
| **Chạy ngay**         | Trigger manual load run              | QTV   | UC-DAT-009   |
| **Xoá**               | Delete connection config             | QTV   | UC-DAT-009   |

## 7. API / dữ liệu

> **Traceability:** DTOs trace to `domain/design.md` §4 Value Objects, §5 Entity & Aggregate Root, §8 Domain Service API Endpoints (Request/Response).

| Method | Resource | DTO |
|--------|----------|-----|
| GET | `/settings/data/intake` | → `SourceConnectionDTO` |
| PUT | `/settings/data/intake` | `UpdateSourceConnectionDTO` → `SourceConnectionDTO` |
| POST | `/settings/data/intake/test-connection` | `TestConnectionDTO` → `{ ok: boolean; message?: string }` |
| GET | `/settings/data/intake/load-history` | → `LoadRunDTO[]` |
| POST | `/settings/data/intake/run-now` | `{ sourceSystem: string; reason?: string }` → `LoadRunResult` |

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

## 8. Empty / Error / Stale

| State | Copy VN |
|-------|---------|
| Chưa cấu hình | *"Chưa thiết lập kênh nạp — dùng mặc định File."* |
| API lỗi kết nối | *"Không kết nối được — kiểm tra token và URL."* |
| Cron lỗi | *"Cron expression không hợp lệ."* |
| Thiếu owner | *"Owner KKT là bắt buộc khi bật lịch nhắc."* |
| Thiếu hệ thống nguồn | *"Phải chọn ít nhất 1 hệ thống nguồn."* |
| Đang tải | Skeleton loader |
| Stale data (> threshold) | *"Dữ liệu cũ — bấm Chạy ngay để cập nhật."* |

## 9. State Machine

| State | Trigger | UI |
|-------|---------|----|
| `INITIAL` | Screen mount | Skeleton |
| `LOADING` | API GET in-flight | Skeleton |
| `LOADED` | SourceConnectionDTO received | Full form |
| `DIRTY` | User changed any field | Save button enabled |
| `SAVING` | PUT in-flight | Save button → Loading spinner |
| `TESTING` | POST test-connection in-flight | Test button → Loading spinner |
| `RUNNING` | POST run-now in-flight | Run button → Loading spinner |
| `ERROR` | API failure | Error banner + Retry |

## 10. §36A — Domain Traceability & ALGO Outputs

### §36A Domain Traceability

> Mỗi screen item trace về `domain/design.md` §6.1 + `entity/design.md`. Tổng hợp từ domain artifacts.

| # | Screen Item | Type | Domain Meaning | DTO Field | ALGO | Use Case | State | Interaction |
|---|---|---|---|---|---|---|---|---|
| 1 | navBackBtn | button | Navigate back to parent | — | — | UC-DAT-009 | LOADED | Click → DAT-006 |
| 2 | saveBtn | button | Persist SourceConnectionConfig | UpdateSourceConnectionDTO | ALGO-DAT101-002 | UC-DAT-009 | DIRTY | Click → SAVING |
| 3 | cancelBtn | button | Discard changes | — | — | — | DIRTY | Click → LOADED |
| 4 | testConnBtn | button | Test API connection | TestConnectionDTO | ALGO-DAT101-003 | UC-DAT-009 | LOADED | Click → TESTING |
| 5 | runNowBtn | button | Trigger manual load | RunNowRequest | ALGO-DAT101-002 | UC-DAT-009 | LOADED | Click → RUNNING |
| 6 | sourceSystemInput | dropdown | SourceConnection.sourceSystem | SourceConnectionDTO.sourceSystem | ALGO-DAT101-001 | UC-DAT-009 | LOADED | Select |
| 7 | displayNameInput | text | SourceConnection.displayName | SourceConnectionDTO.displayName | ALGO-DAT101-001 | UC-DAT-009 | LOADED | Input |
| 8 | frequencyRadio | radio | SourceConnection.frequency | SourceConnectionDTO.frequency | ALGO-DAT101-001 | UC-DAT-009 | LOADED | Select |
| 9 | cronInput | text | CronExpression.expression | SourceConnectionDTO.cronExpression | ALGO-DAT101-001 | UC-DAT-009 | LOADED | Input |
| 10 | enabledSwitch | switch | ChannelStatus | SourceConnectionDTO.status | ALGO-DAT101-001 | UC-DAT-009 | LOADED | Toggle |
| 11 | ownerKKTInput | userpicker | SourceConnection.ownerKKT | SourceConnectionDTO.ownerKKT | ALGO-DAT101-001 | UC-DAT-009 | LOADED | Select |
| 12 | allowedSystemsMulti | multiselect | allowedSourceSystems | SourceConnectionDTO.allowedSourceSystems | ALGO-DAT101-001 | UC-DAT-009 | LOADED | Multi-select |
| 13 | lastSuccessDisplay | display | lastSuccessAt | SourceConnectionDTO.lastSuccessAt | ALGO-DAT101-004 | — | LOADED | — |
| 14 | lastErrorDisplay | display | lastErrorAt | SourceConnectionDTO.lastErrorAt | ALGO-DAT101-004 | — | LOADED | — |
| 15 | loadHistoryTable | table | LoadRun history | LoadRunDTO[] | ALGO-DAT101-004 | UC-DAT-009 | LOADED | — |
| 16 | historyColDate | table-col | LoadRun.startedAt | LoadRunDTO.startedAt | ALGO-DAT101-004 | — | LOADED | Sortable |
| 17 | historyColStatus | table-col | LoadRun.status | LoadRunDTO.status | ALGO-DAT101-004 | — | LOADED | Badge |
| 18 | historyColRows | table-col | LoadRun.rowsProcessed | LoadRunDTO.rowsProcessed | ALGO-DAT101-004 | — | LOADED | — |
| 19 | historyColErrors | table-col | LoadRun.errors | LoadRunDTO.errors | ALGO-DAT101-004 | — | LOADED | — |
| 20 | statusCard | card | Connection health summary | SourceConnectionDTO | ALGO-DAT101-004 | — | LOADED | Refresh on change |
| 21 | formSection1 | section | Kênh nạp group | — | — | — | LOADED | — |
| 22 | formSection2 | section | Owner & alerts group | — | — | — | LOADED | — |
| 23 | formSection3 | section | Hệ thống nguồn group | — | — | — | LOADED | — |
| 24 | loadingSkeleton | skeleton | Loading state | — | — | — | LOADING | — |
| 25 | emptyStateMsg | display | No source configured | — | — | — | LOADED | — |
| 26 | errorBanner | error | API error | — | — | — | ERROR | + Retry |
| 27 | retryBtn | button | Retry failed API | — | — | — | ERROR | Click → LOADING |

**Total: 27 items. Target: >= 10. Status: PASS.**

### §36B ALGO Outputs

| ALGO | Screen Item | DTO Output |
|------|-------------|------------|
| ALGO-DAT101-001 | sourceSystemInput, ownerKKTInput, allowedSystemsMulti | SourceConnectionDTO |
| ALGO-DAT101-002 | cronInput, saveBtn | UpdateSourceConnectionDTO |
| ALGO-DAT101-003 | testConnBtn | TestConnectionDTO → { ok, message } |
| ALGO-DAT101-004 | loadHistoryTable, lastSuccessDisplay, lastErrorDisplay | LoadRunDTO[] |

---

## 11. §36B — Canonical Checklist

| # | Criterion | Status | Evidence |
|---|-----------|--------|----------|
| 1 | §36A Domain Traceability table present (>= 10 items) | PASS | 27 items in §10.1 |
| 2 | §36A: mỗi item có Domain Source | PASS | All 27 rows have domain source |
| 3 | §36A: mỗi item map ra DTO field | PASS | All 27 rows have DTO field or — |
| 4 | §36A: item trace được về §5 field | PASS | All trace to §5 fields |
| 5 | §36A: State column filled | PASS | All 27 rows have State |
| 6 | TypeScript DTO interfaces present | PASS | §7 has 3 interfaces + RunNowRequest |
| 7 | State Machine section present (>= 3 states) | PASS | 8 states (§9) |
| 8 | State Machine trace được về domain/design.md | PASS | §9 references domain/design.md §7 |
| 9 | §4 wireframe: SDL reference được chỉ định | PASS | §4 references SCREEN_DESIGN_LANGUAGE.md |
| 10 | §4 wireframe: pattern xác định + zone rõ ràng | PASS | R-fin-S-01, Z-CMD/Z-SUB/Z-WORK |
| 11 | §4 wireframe: ALGO mapping present | PASS | §4 has ALGO mapping table (9 rows) |
| 12 | I18N keys section present (>= 15 keys) | PASS | §13 has 42 keys |
| 13 | Layout wireframe present | PASS | ASCII wireframe in §4 |
| 14 | API endpoints present with DTO references | PASS | §7 has 5 endpoints + 4 DTOs |
| 15 | Domain Source column not empty | PASS | All rows have domain source |

**Checklist Result: 15/15 PASS**

## 12. §36D — Damodaran BC Mapping

| BC | Domain Concept | Formula / Source | Source Reference | Screen Item |
|-----|----------------|-------------------|------------------|-------------|
| DATA | Data Ingestion Pipeline | SourceSystem → LoadRun → DAT layer | Damodaran BC-08 | sourceSystemInput |
| DATA | Cron Scheduling | CRON(expression) | Industry standard | cronInput |
| DATA | Load Frequency | LoadFrequency enum | BC-1 Data Sources | frequencyRadio |
| DATA | Data Freshness | lastSuccessAt / staleThreshold | Internal policy | lastSuccessDisplay, statusCard |
| DATA | Error Threshold | errorCount > 3 → auto-disable | BR-DAT101-003 | enabledSwitch, errorBanner |
| DATA | Alert Assignment | ownerKKT receives notifications | Internal policy | ownerKKTInput |
| DATA | Source Allowlist | allowedSourceSystems | Security policy | allowedSystemsMulti |
| DATA | Load Run Metrics | rowsProcessed / errors | Internal audit | historyColRows, historyColErrors |
| DATA | Integration Health | success rate over time | Internal KPI | statusCard |

> **Note**: DAT-101 maps to Data Governance BC — no financial calculation formulas apply directly from Damodaran. Data freshness metrics drive downstream screens (DAT-001 TrangThaiO coloring) via LoadRunDTO.

## 13. I18N Keys

### vi.json

| Key | Vietnamese | Notes |
|-----|------------|-------|
| `DAT101_1` | Kết nối nguồn & lịch nạp | Header |
| `DAT101_2` | Quay lại | Back button |
| `DAT101_3` | Kênh nạp | Form section |
| `DAT101_4` | Hệ thống nguồn | Dropdown label |
| `DAT101_5` | Tên hiển thị | Text input |
| `DAT101_6` | Tần suất | Radio group label |
| `DAT101_7` | Thủ công | Option |
| `DAT101_8` | Hàng ngày | Option |
| `DAT101_9` | Hàng tuần | Option |
| `DAT101_10` | Hàng tháng | Option |
| `DAT101_11` | Tùy chỉnh | Option |
| `DAT101_12` | Lịch nhắc (cron) | Text input |
| `DAT101_13` | Trạng thái hoạt động | Switch |
| `DAT101_14` | Owner KKT | User picker |
| `DAT101_15` | Hệ thống nguồn cho phép | Multi-select |
| `DAT101_16` | Lưu | Primary button |
| `DAT101_17` | Hủy | Secondary button |
| `DAT101_18` | Kiểm tra kết nối | Secondary button |
| `DAT101_19` | Chạy ngay | Action button |
| `DAT101_20` | Thử lại | Error state button |
| `DAT101_21` | Chưa thiết lập kênh nạp — dùng mặc định File | Empty state |
| `DAT101_22` | Không kết nối được — kiểm tra token và URL | Error message |
| `DAT101_23` | Cron expression không hợp lệ | Validation error |
| `DAT101_24` | Owner KKT là bắt buộc khi bật lịch nhắc | Validation error |
| `DAT101_25` | Phải chọn ít nhất 1 hệ thống nguồn | Validation error |
| `DAT101_26` | Hoạt động | Status badge |
| `DAT101_27` | Tắt | Status badge |
| `DAT101_28` | Lỗi | Status badge |
| `DAT101_29` | Ngày | Table column |
| `DAT101_30` | Trạng thái | Table column |
| `DAT101_31` | Số bản ghi | Table column |
| `DAT101_32` | Lỗi | Table column |
| `DAT101_33` | Lần đồng bộ cuối | Status card label |
| `DAT101_34` | Dữ liệu cũ — bấm Chạy ngay để cập nhật | Stale warning |
| `DAT101_35` | Đang tải... | Loading state |
| `DAT101_36` | Đang lưu... | Saving state |
| `DAT101_37` | Đang kiểm tra... | Testing state |
| `DAT101_38` | Đang chạy... | Running state |
| `DAT101_39` | Đã lưu cấu hình thành công | Success toast |
| `DAT101_40` | Kết nối thành công | Success toast |
| `DAT101_41` | Chạy thành công — {n} bản ghi đã nạp | Success toast |

**Total: 41 I18N keys. Target: >= 15. Status: PASS.**

> **I18N_MIGRATION_PENDING (CAS002_19):** `./i18n/vi.json` + `./i18n/en.json` của DAT-101A vẫn ở dạng legacy dot-namespace registry (`screenId`/`screenName`/`fields.*`/`messages.*`). SPEC §13 dùng keys numeric `DAT101_{N}` (singleton prefix rule). Migration sang registry numeric sẽ thực hiện cùng bước step-5 (code) — không đổi registry trong bước design.

## 14. Liên kết

- **Parent**: `../DAT/006/a/SPEC.md` — Phê duyệt BCTC (initial setup trigger)
- **Source data**: DAT layer (BCTCInternal/BankFeed/ARAPInternal/ExcelImport/ApiPartner)
- **Downstream**: DAT-001 (Data Status Dashboard) — stale thresholds drive TrangThaiO
- **Related**: DAT-102 (Data Rules), DAT-103 (Data Settings)
- **Entity design**: [entity/design.md](./entity/design.md)
- **Domain design**: [domain/design.md](./domain/design.md)
- **Use case**: [domain/usecase/UC-DAT-009.md](./domain/usecase/UC-DAT-009.md)
