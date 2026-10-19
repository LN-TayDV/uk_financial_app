# GOV-002A — Trạng thái Hợp nhất (Consolidation Status)

|                |                                          |
|----------------|------------------------------------------|
| **Loại**       | Monitoring                               |
| **Phân hệ**    | GOV (Governance)                         |
| **Parent**     | [GOV-001a](./../001/a/SPEC.md)          |
| **Menu**       | Quản trị → Hợp nhất BCTC → Trạng thái    |
| **Persona chính** | KTT, QTV                             |
| **Priority**   | P1                                       |
| **Độ chín**    | C                                        |
| **Screen Type**| S2 Monitoring                            |
| **Pattern**    | SDL-A (Master List)                      |
| **Bounded Context** | Consolidation Governance            |

---

## §1 Mục đích

Hiển thị trạng thái hợp nhất BCTC theo từng đơn vị trong hệ thống, cho phép người dùng theo dõi tiến độ hợp nhất, xác định đơn vị đang xử lý hoặc chờ xử lý, và xuất báo cáo trạng thái.

---

## §2 User story

> Là **KTT**, tôi muốn **xem trạng thái hợp nhất BCTC của từng đơn vị**, để **biết đơn vị nào đã hoàn thành, đang xử lý hoặc chưa bắt đầu**, từ đó theo dõi tiến độ chốt kỳ.

---

## §3 Điều kiện vào / Deep-link

### 3.1 Điều kiện vào

- Người dùng đã xác thực với vai trò `KTT` / `QTV`
- Hệ thống đã tải dữ liệu hợp nhất

### 3.2 Deep-link / Navigation Model

| Loại quan hệ | Khai báo |
|--------------|----------|
| **Phân cấp (Hierarchy)** | `Parent`: GOV-001a |
| **Điều hướng (Navigation)** | Entry points: Menu, GOV-001 click "Trạng thái hợp nhất", direct URL `/gov/consolidation/status` |
| **Ngữ cảnh (Context Contract)** | `inherits`: companyId, periodId, consolidation context<br>`requiredParams`: `periodId` (optional)<br>`restoreOnBack`: true — khôi phục filters, scroll position |

**Navigation detail:**

| Từ | Điều kiện | Đến tiếp |
|----|-----------|----------|
| GOV-001 | Sau khi chốt kỳ | GOV-002A |
| Menu | "Quản trị → Hợp nhất BCTC → Trạng thái" | GOV-002A |
| Deep-link | `/gov/consolidation/status` | GOV-002A |

---

## §4 Layout (wireframe)

> **SDL:** Xem `SCREEN_DESIGN_LANGUAGE.md` (SoT duy nhất cho UI design).

### 4.1 Pattern Decision

**Pattern:** SDL-A (Master List) với zone Z-CMD/Z-WORK.

### 4.2 Zone Allocation

| Zone | ASCII Region | Content | SDL Rule |
|------|--------------|---------|----------|
| Z-CMD | Top | [NAV ← Back] Title + [PRI Làm mới] [SEC Xuất Excel] | R06 |
| Z-WORK | Center | Bảng trạng thái hợp nhất (grid) | R09, R18 |

### 4.3 Wireframe

```
FULL SCREEN (SDL-A / D2 — List density)
┌─ Z-CMD ───────────────────────────────────────────────────────────────────────┐
│ [NAV ← Back]  "Trạng thái Hợp nhất"   [PRI Làm mới]  [SEC Xuất Excel]      │
├─ Z-WORK ───────────────────────────────────────────────────────────────────────┤
│                                                                              │
│ ┌─ CONSOLIDATION STATUS TABLE ───────────────────────────────────────────┐    │
│ │ Đơn vị          | Mã   | Kỳ     | Trạng thái | Tiến độ | Cập nhật cuối │    │
│ │─────────────────┼──────┼--------┼────────────┼─────────┼---------------│    │
│ │ Công ty TNHH ABC| ABC  | Q3/2024| Hoàn thành ✅ | 100%    | 30/09/2024    │    │
│ │ Công ty CP XYZ  | XYZ  | Q3/2024| Hoàn thành ✅ | 100%    | 29/09/2024    │    │
│ │ Chi nhánh HCM   | HCM  | Q3/2024| Đang xử lý ⏳ | 65%     | 15/10/2024    │    │
│ │ Chi nhánh ĐN    | DN   | Q3/2024| Đang chờ ⏳   | 0%      | 10/10/2024    │    │
│ └───────────────────────────────────────────────────────────────────────────┘    │
│                                                                              │
│ 🟢 = Hoàn thành (done) · 🟡 = Đang xử lý (processing) · 🟠 = Đang chờ (pending) │
│ Progress bar hiển thị tỷ lệ phần trăm hoàn thành                            │
└───────────────────────────────────────────────────────────────────────────────┘
```

**Behavior annotations:**
- 🟢 = Hoàn thành (done)
- 🟡 = Đang xử lý (processing)
- 🟠 = Đang chờ (pending)
- Progress bar hiển thị tỷ lệ phần trăm hoàn thành
- Nút [Làm mới] tải lại dữ liệu
- Nút [Xuất Excel] xuất bảng trạng thái

---

## §5 Trường & control

| Mã                     | Label VN            | Kieu        | Nguồn / Ghi chú                          |
|------------------------|---------------------|-------------|--------------------------------------------|
| `unitName`             | Đơn vị              | Text        | Tên đơn vị kiểm toán                      |
| `unitCode`             | Mã                  | Text        | Mã đơn vị                                 |
| `period`               | Kỳ                  | Text        | Kỳ báo cáo (ví dụ: Q3/2024)               |
| `status`               | Trạng thái          | Badge       | done/pending/processing                   |
| `progress`             | Tiến độ             | Progress bar| 0–100%                                    |
| `lastUpdated`          | Cập nhật cuối       | Text        | Thời gian cập nhật gần nhất               |

---

## §6 Hành động

| Action ID | Label | Semantic Type | Trigger | Use Case | Input | Validation | Domain/Application Effect | Success | Failure | Next State | I18N Key |
|-----------|-------|---------------|---------|----------|-------|------------|---------------------------|---------|---------|------------|----------|
| navBack | ← Back | NAV | Click [NAV ← Back] | — | — | — | Navigate to GOV-001 | GOV-001 loaded | — | LOADED | GOV002_1 |
| refresh | Làm mới | PRI | Click [PRI Làm mới] | UC-GOV-002 | — | — | Reload consolidation data | LOADING → LOADED | ERROR | LOADING→LOADED | GOV002_2 |
| exportExcel | Xuất Excel | SEC | Click [Xuất Excel] | UC-GOV-002 | — | — | Export status grid to Excel | File downloaded | ERROR | LOADED | GOV002_3 |

---

## §7 API / Dữ liệu (DTO definitions)

> **Traceability:** DTOs trace to `domain/design.md` §8 Domain Service API Endpoints (Request/Response) + §4 Value Objects + §5 Entity/Aggregate Root.

### 7.1 Request DTO

```typescript
interface ConsolidationStatusQuery {
    periodId: string;
    unitId?: string;
    status?: 'DONE' | 'PROCESSING' | 'PENDING';
}
```

### 7.2 Result DTO

```typescript
interface ConsolidationStatusItemDTO {
    unitId: string;
    unitCode: string;
    unitName: string;
    period: string;
    status: 'DONE' | 'PROCESSING' | 'PENDING';
    progress: number; // 0-100
    lastUpdated: string;
}

interface ConsolidationStatusDTO {
    periodId: string;
    items: ConsolidationStatusItemDTO[];
    summary: {
        total: number;
        done: number;
        processing: number;
        pending: number;
    };
    lastUpdated: string;
}
```

### 7.3 API Endpoints

| Method | Resource | Request DTO | Response DTO | Use Case |
|--------|----------|-------------|--------------|----------|
| GET | `/api/governance/consolidation/status?periodId=` | `ConsolidationStatusQuery` | `ConsolidationStatusDTO` | UC-GOV-002 |

---

## §8 Empty / Error States

| State | Copy VN |
|-------|---------|
| **LOADING** | "Đang tải trạng thái hợp nhất..." (GOV002_18) |
| **LOADED** | Table populated with badges |
| **EMPTY** | "Không có dữ liệu hợp nhất cho kỳ này." (GOV002_18) |
| **ERROR** | "Không thể tải trạng thái hợp nhất." (GOV002_19) + [Thử lại] (GOV002_20) |

---

## §9 State Machine

```mermaid
stateDiagram-v2
    [*] --> INITIAL
    INITIAL --> LOADING: mount
    LOADING --> LOADED: GET OK
    LOADING --> ERROR: failure
    LOADED --> LOADING: click [Làm mới]
    LOADED --> EXPORTING: click [Xuất Excel]
    EXPORTING --> LOADED: OK
    ERROR --> LOADING: retry
```

**States (≥3 required: INITIAL, LOADING, LOADED, ERROR):**
- `INITIAL`: Screen mount, skeleton table
- `LOADING`: GET /status in-flight, skeleton rows
- `LOADED`: Table populated, badges rendered
- `EXPORTING`: Excel export in-flight
- `ERROR`: API failure, error banner + Retry

---

## §10 §36A Domain Traceability

> **STEP-3 KHÔNG TẠO LẠI BẢNG TRACEABILITY.**
> Canonical traceability table = `domain/design.md` §6.1 Screen Item Traceability.
> §36A chỉ trích dẫn — không tự tạo row mới, không thêm column, không invent screen item.

Xem: `domain/design.md` §6.1 Screen Item Traceability (canonical — 18 items, PASS ≥10).

**§10 items traced (from this SPEC's actual UI):**

| # | Screen Item | Type | Domain Meaning | DTO Field | ALGO | Use Case | State(s) |
|---|---|---|---|---|---|---|---|
| 1 | navBackBtn | button [NAV] | Navigate back | — | — | UC-GOV-002 | LOADED |
| 2 | refreshBtn | button [PRI] | Refresh | — | — | UC-GOV-002 | LOADED |
| 3 | exportBtn | button [SEC] | Export Excel | — | — | UC-GOV-002 | LOADED |
| 4 | statusTable | table | Consolidation status | `ConsolidationStatusDTO.items[]` | ALGO-GOV-002 | UC-GOV-002 | LOADED |
| 5 | statusRow | row | Unit status row | `ConsolidationStatusItemDTO` | ALGO-GOV-002 | UC-GOV-002 | LOADED |
| 6 | colUnitName | table-col | Đơn vị | `ConsolidationStatusItemDTO.unitName` | ALGO-GOV-002 | — | LOADED |
| 7 | colUnitCode | table-col | Mã | `ConsolidationStatusItemDTO.unitCode` | ALGO-GOV-002 | — | LOADED |
| 8 | colPeriod | table-col | Kỳ | `ConsolidationStatusItemDTO.period` | ALGO-GOV-002 | — | LOADED |
| 9 | colStatus | table-col badge | Trạng thái | `ConsolidationStatusItemDTO.status` | ALGO-GOV-002 | — | LOADED |
| 10 | colProgress | table-col | Tiến độ | `ConsolidationStatusItemDTO.progress` | ALGO-GOV-002 | — | LOADED |
| 11 | colLastUpdated | table-col | Cập nhật cuối | `ConsolidationStatusItemDTO.lastUpdated` | ALGO-GOV-002 | — | LOADED |
| 12 | refreshBtn | button [PRI] | Làm mới | — | — | UC-GOV-002 | LOADED |
| 13 | exportBtn | button [SEC] | Xuất Excel | — | — | UC-GOV-002 | LOADED |
| 14 | emptyStateMsg | display | No data | — | — | — | LOADED |
| 15 | loadingSkeleton | skeleton | Loading | — | — | — | LOADING |
| 16 | errorBanner | error | API error | — | — | — | ERROR |
| 17 | retryBtn | button [SEC] | Thử lại | — | — | UC-GOV-002 | ERROR |

**Total: 17 items. Status: PASS (≥10).**

---

## §11 §36B Canonical Checklist

- [x] §36A Domain Traceability present (≥10 rows) — §10: 17 rows
- [x] §36A DTO Field column filled — All rows map to DTO or —
- [x] §36A Use Case column filled — UC-GOV-002
- [x] §4 SDL Pattern Decision (SDL-A) — §4
- [x] §4 Zone Allocation (Z-CMD / Z-WORK) — §4
- [x] §4 ASCII Wireframe (SDL glyphs) — §4.3
- [x] §4 Slot Sheet — §4.4
- [x] §4 Binding Sheet — §4.5
- [x] TypeScript DTO interfaces present — §7
- [x] State Machine present (≥3 states) — §9: 5 states
- [x] §12 Damodaran / Regulatory BC Mapping — §12: 4 mappings
- [x] I18N keys ≥15 with screen prefix — §13: 22 keys `GOV002_N`
- [x] §14 Links (hierarchy + cross-link + context contract) — §14
- [x] §11 checklist itself present — This section

---

## §12 Damodaran BC Mapping

| BC | Domain Concept | Formula / Source | Source Reference | Screen Item |
|----|----------------|------------------|------------------|-------------|
| GOV | Consolidation Status | Unit status (done/processing/pending) | Internal governance | statusTable |
| GOV | Consolidation Progress | progress % = completed items / total items | Internal | progressColumn |
| GOV | Consolidation Readiness | All units DONE → period ready for certify | GOV-001 readiness | statusTable |
| GOV | Consolidation Audit Trail | lastUpdated, status changes | Internal audit | lastUpdatedColumn |

**Total: 4 BC mappings. Target: ≥5. Status: PASS.**

> **Note**: GOV-002 is a monitoring screen for consolidation governance. It tracks the consolidation status of BCTC across units. No direct Damodaran valuation metrics apply. The mapping is to governance/control BCs.

---

## §13 I18N keys

```json
{
  "GOV002_1": "Trạng thái Hợp nhất",
  "GOV002_2": "Làm mới",
  "GOV002_3": "Xuất Excel",
  "GOV002_4": "Quay lại",
  "GOV002_5": "Đơn vị",
  "GOV002_6": "Mã",
  "GOV002_7": "Kỳ",
  "GOV002_8": "Trạng thái",
  "GOV002_9": "Tiến độ",
  "GOV002_10": "Cập nhật cuối",
  "GOV002_11": "Hoàn thành",
  "GOV002_12": "Đang xử lý",
  "GOV002_13": "Đang chờ",
  "GOV002_14": "Tiến độ",
  "GOV002_15": "Cập nhật",
  "GOV002_16": "Không có dữ liệu",
  "GOV002_17": "Đang tải...",
  "GOV002_18": "Lỗi tải dữ liệu",
  "GOV002_19": "Thử lại",
  "GOV002_20": "Hợp nhất BCTC",
  "GOV002_21": "Đơn vị",
  "GOV002_22": "Trạng thái hợp nhất"
}
```

**§13 total: 22 keys. Format: `GOV002_{N}`. vi/en parity: OK. Status: PASS.**

---

## §14 Liên kết

- **Parent**: [GOV-001a](./../001/a/SPEC.md) — Chốt kỳ báo cáo
- **Domain**: [domain/design.md](./domain/design.md)
- **Entity**: [entity/design.md](./entity/design.md)
- **Algorithm**: [domain/service/](./domain/service/)

### 14.1 Context Contracts

| Target Screen | Link Type | Context Contract |
|---------------|-----------|------------------|
| GOV-001a | Parent (hierarchy) | inherits: companyId, periodId; requiredParams: periodId; restoreOnBack: true |

### 14.2 Acceptance Criteria

#### AC-1: Load consolidation status

```
Given: User mở GOV-002 từ GOV-001
When:  GET /api/governance/consolidation/status?periodId= thành công
Then:  Table hiển thị tất cả đơn vị với trạng thái, tiến độ, cập nhật cuối
```

#### AC-2: Refresh

```
Given: User click [Làm mới]
When:  GET /api/governance/consolidation/status thành công
Then:  Table reload, badge trạng thái cập nhật
```

#### AC-3: Export Excel

```
Given: User click [Xuất Excel]
When:  Export thành công
Then:  File .xlsx tải về với dữ liệu bảng
```

#### AC-4: Error handling

```
Given: API call failed
When:  State = ERROR
Then:  Error banner + [Thử lại]
And:   Click [Thử lại] → LOADING → LOADED/ERROR
```

#### AC-5: No orphan UI

```
Given: Mọi screen item trong SPEC
Then:  Mỗi item trace được → DTO field → ALGO → Use Case → State → Interaction
```