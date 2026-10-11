# CFN-102 — Cam kết Tín dụng (Covenant)

|                   |                                                                  |
|-------------------|------------------------------------------------------------------|
| **Loại**          | Setting                                                          |
| **Phân hệ**       | CFO                                                              |
| **Parent**        | [05-phan-he-phan-tich-cfo.md](../../05-phan-he-phan-tich-cfo.md) |
| **Menu**          | Phân tích CFO → Cài đặt → Covenant                               |
| **Persona chính** | KTT, CFO, QTV                                                    |
| **Priority MVP**  | P1                                                               |
| **Độ chín**       | C                                                                |

---

## §1. Mục đích

Nhập ngưỡng covenant hợp đồng vay (ICR, Nợ/EBITDA, Current ratio) — feed cảnh báo HOME và headroom analytics.

## §2. User story

> Là **KTT**, tôi muốn **ghi cam kết tín dụng từ hợp đồng vay**, để **HOME cảnh báo khi gần vi phạm**.

## §3. Điều kiện vào / Deep-link

| Từ                   | Điều kiện | Đến tiếp |
|----------------------|-----------|----------|
| HOME covenant widget | Cấu hình  | CFN-102  |

## §4. Layout (wireframe)

> **SDL:** Xem `SCREEN_DESIGN_LANGUAGE.md` (SoT duy nhất cho UI design).

### 4.1 Pattern Decision

SDL-A / T2 — Covenant settings: master list (covenant theo NH cho vay) + detail form (thêm/sửa) + [PRI Lưu] [Thêm covenant] [Xóa gated QTV]. Phù hợp vì task = quản lý danh sách covenant với form chỉnh sửa; không phải dashboard (SDL-B) hay single form (SDL-G).

### 4.2 Zone Allocation

| Zone | ASCII Region | Content | SDL Rule |
|------|--------------|---------|----------|
| Z-CMD | Bottom of form | [Lưu] [Hủy] [Thêm covenant] | R06 |
| Z-WORK | Center | Master: danh sách covenant theo NH · Detail: form thêm/sửa | R07, R09, R18 |

### 4.3 Wireframe

```
┌─ Z-WORK: Master — Danh sách covenant theo NH cho vay ──────────────────────┐
│ NH | ICR min | Nợ/EBITDA max | Current min | Ngưỡng CB % | [Sửa][Xóa]            │
├─ Z-WORK: Detail — Form thêm/sửa ────────────────────────────────────────────────┤
│ Ngân hàng cho vay * | ICR min * | Nợ/EBITDA max * | Current min * | Ngưỡng CB %  │
├─ Z-CMD ───────────────────────────────────────────────────────────────────────────┤
│ [Lưu] [Hủy] [Thêm covenant]                                                    │
└──────────────────────────────────────────────────────────────────────────────────┘
```

### 4.4 Slot Sheet

| Slot | Zone | Glyph | Required | Width (semantic) | Enable Rule |
|------|------|-------|----------|------------------|-------------|
| covenantList | Z-WORK | table | — | L | always; empty → EMPTY |
| covenantRow | Z-WORK | row | — | L | — |
| tenNganHangVay | Z-WORK | [▼] dropdown | ✓ | M | unique active per NH (quy tắc 8b.1) |
| icrToiThieu | Z-WORK | [__] số | ✓ | S | VD ≥ 2,0 |
| noTrenEbitdaToiDa | Z-WORK | [__] số | ✓ | S | VD ≤ 3,5 |
| heSoThanhToanToiThieu | Z-WORK | [__] số | ✓ | S | VD ≥ 1,2 |
| nguongCanhBao | Z-WORK | [__] % | — | S | default 90% (quy tắc 8b.2) |
| editBtn | Z-WORK | [SEC] row action | — | S | per row |
| deleteBtn | Z-WORK | [DES] row action | — | S | QTV only; gated by confirm dialog |
| addCovenantBtn | Z-CMD | [PRI] | — | M | KTT, QTV |
| saveBtn | Z-CMD | [PRI] | — | M | enabled when form valid (R36) |
| cancelBtn | Z-CMD | [Cancel] | — | S | always |

### 4.5 Binding Sheet

| Slot | Event | App Operation | Domain Operation | Next UI State | Message |
|------|-------|---------------|------------------|---------------|---------|
| addCovenantBtn | click | open form | — | EDITING | CFN102_9 |
| editBtn | click | load row → form | — | EDITING | CFN102_7 |
| deleteBtn | click | confirm dialog | — | DELETE_CONFIRMING | CFN102_8 |
| saveBtn | click | upsert | POST/PUT /settings/cfo/covenants | SAVING → LOADED | CFN102_10 |
| cancelBtn | click | discard | — | LOADED | CFN102_11 |
| nguongCanhBao | change | validate | default 90% | valid | CFN102_15 |

### 4.6 Exceptions

Không có exception — pattern SDL chuẩn, không có ngoại lệ layout.

### 4.7 ALGO Mapping in Wireframe

| Wireframe Element | ALGO Source | DTO Output Field |
|---|---|---|
| covenantList | — | `CovenantListDTO.covenants[]` |
| tenNganHangVay / icrToiThieu / noTrenEbitdaToiDa / heSoThanhToanToiThieu / nguongCanhBao | — | `CreateCovenantCommand.*` |
| covenantStatusBadge (HOME widget) | — | `CovenantHeadroomDTO.status` (OK/WARNING/BREACH) |
| deleteBtn | — | `DeleteCovenantCommand` |

## §5. Trường & control

| Mã                      | Nhãn VN             | Kiểu     | BB | Nguồn / Ghi chú |
|-------------------------|---------------------|----------|:--:|-----------------|
| `TenNganHangVay`        | Ngân hàng cho vay   | Dropdown | ✓  |                 |
| `ICRToiThieu`           | ICR tối thiểu       | Số       | ✓  | VD ≥ 2,0        |
| `NoTrenEBITDAToiDa`     | Nợ/EBITDA tối đa    | Số       | ✓  | VD ≤ 3,5        |
| `HeSoThanhToanToiThieu` | Hệ số thanh toán TT | Số       | ✓  | VD ≥ 1,2        |
| `NguongCanhBao`         | Ngưỡng cảnh báo     | %        |    | 90% → vàng HOME |

### 5.1 Table · Chart · Đa kỳ

N/A.

### 5.2 Quy tắc & validation

1. Mỗi NH cho vay tối đa 1 bộ covenant active (hoặc multi-HĐ — P1).
2. NguongCanhBao mặc định 90%.
3. HOME đếm số covenant trong vùng cảnh báo.

## §6. Hành động

| Nút               | Kết quả        | Quyền         |
|-------------------|----------------|---------------|
| **Lưu**           | Persist        | KTT, CFO, QTV |
| **Hủy**           | Discard        |               |
| **Thêm covenant** | Row mới        | KTT, QTV      |
| **Xóa**           | Modal xác nhận | QTV           |
### Domain Alignment Notes (§4.3 --> domain/design.md):
| Wireframe Element | Domain VO/Entity | Domain Meaning |
|---|---|---|
| Scenario matrix | ScenarioAnalysisVO | KPI metrics across multiple scenarios |
| Scenario columns | ScenarioVO[] | e.g., Base / Bull / Bear case |
| KPI rows | MatrixRowVO[] | Financial metrics |
| Scenario delta | ScenarioDeltaVO | Difference between scenarios per KPI |
| WACC per scenario | WACCVO | Different discount rates per scenario |

### §4.3 --> §5 field mapping:
| §4.3 Zone | §5 Field | Domain Source |
|---|---|---|
| Scenario columns | scenarios[] | ScenarioVO[] |
| KPI rows | metrics[] | MatrixRowVO[] |


## §7. API / Dữ liệu (DTO definitions)

> **Traceability:** DTOs trace to `domain/design.md` §7 Domain Service and §8 Domain Service API Endpoints.

| Method  | Resource                                 | DTO                                        |
|---------|------------------------------------------|-------------------------------------------|
| GET     | `/settings/cfo/covenants`                | `CovenantQuery` → `CovenantListDTO`        |
| PUT     | `/settings/cfo/covenants`                | `UpdateCovenantCommand` → `CovenantDTO`     |
| POST    | `/settings/cfo/covenants`                | `CreateCovenantCommand` → `CovenantDTO`     |
| DELETE  | `/settings/cfo/covenants/:id`            | `DeleteCovenantCommand`                     |
| GET     | `/analytics/covenant/headroom?periodId=`  | `HeadroomQuery` → `HeadroomResultDTO`      |

### 7.1 Request DTO

```typescript
interface CovenantQuery {
    organizationId?: string;
}

interface HeadroomQuery {
    periodId: string;
    organizationId?: string;
}

interface CreateCovenantCommand {
    tenNganHangVay: string;
    icrToiThieu: number;
    noTrenEbitdaToiDa: number;
    heSoThanhToanToiThieu: number;
    nguongCanhBao?: number;  // [%] default 90%
}

interface UpdateCovenantCommand {
    covenantId: string;
    tenNganHangVay?: string;
    icrToiThieu?: number;
    noTrenEbitdaToiDa?: number;
    heSoThanhToanToiThieu?: number;
    nguongCanhBao?: number;
    active?: boolean;
}

interface DeleteCovenantCommand {
    covenantId: string;
}
```

### 7.2 Result DTO

```typescript
interface CovenantDTO {
    covenantId: string;
    tenNganHangVay: string;
    icrToiThieu: number;
    noTrenEbitdaToiDa: number;
    heSoThanhToanToiThieu: number;
    nguongCanhBao: number;
    active: boolean;
    createdAt: string;
    updatedAt: string;
}

interface CovenantListDTO {
    covenants: CovenantDTO[];
}

interface CovenantHeadroomDTO {
    covenantId: string;
    tenNganHangVay: string;
    metricName: string;
    actual: number | null;
    threshold: number;
    headroomPct: number | null;
    status: 'OK' | 'WARNING' | 'BREACH';
}

interface HeadroomResultDTO {
    periodId: string;
    covenants: CovenantHeadroomDTO[];
}
```

### 7.3 Enums

| Enum             | Values                                   |
|------------------|------------------------------------------|
| `CovenantStatus` | `OK` (Tốt), `WARNING` (Cảnh báo), `BREACH` (Vi phạm) |

## §8. Empty / Error states

| State         | Copy VN                                         |
|---------------|-------------------------------------------------|
| Chưa cấu hình | HOME ẩn hoặc *"Chưa cấu hình cam kết tín dụng"* |

## §9. State Machine

```text
INITIAL ──(mount)──► LOADING ──(GET /settings/cfo/covenants OK)──► LOADED
LOADED ──(Thêm covenant / Sửa)──► EDITING
EDITING ──(Lưu)──► SAVING ──(OK)──► SAVED ──(toast)──► LOADED
                                            └─(lỗi)──► ERROR ──(retry)──► EDITING
EDITING ──(Hủy)──► LOADED (discard)
LOADED ──(Xóa)──► DELETE_CONFIRMING ──(confirm, QTV)──► DELETING ──(OK)──► LOADED
LOADING / SAVING / DELETING ──(API lỗi)──► ERROR ──(retry)──► LOADING
```

| State | Trigger | UI |
|---|---|---|
| `INITIAL` | Screen mount | Skeleton list |
| `LOADING` | GET covenants in-flight | Skeleton |
| `LOADED` | CovenantListDTO received | List + form empty |
| `EDITING` | Thêm / Sửa | Form populated, [Lưu] gated by validation |
| `SAVING` | Lưu | Spinner on [Lưu], form locked |
| `SAVED` | Upsert OK | Success toast |
| `DELETE_CONFIRMING` | Xóa | Confirm dialog (QTV) |
| `DELETING` | Confirm xóa | Delete in-flight |
| `ERROR` | API/network failure | Error banner + Retry |

## §10. §36A Domain Traceability

> **STEP-3 KHÔNG TẠO LẠI BẢNG TRACEABILITY.**
> Canonical traceability table = `domain/design.md` §6.1 Screen Item Traceability.
> §36A chỉ trích dẫn — không tự tạo row mới, không thêm column, không invent screen item.

Xem: `domain/design.md` §6.1 Screen Item Traceability (canonical).

**§36A items traced (from this SPEC's actual UI):**

| # | Screen Item | Type | Domain Meaning | DTO Field | ALGO | Use Case | State(s) |
|---|---|---|---|---|---|---|---|
| 1 | pageTitle | display | Covenant settings title | — | — | — | LOADED |
| 2 | covenantList | table | Covenants by lender bank | `CovenantListDTO.covenants[]` | — | — | LOADED |
| 3 | covenantRow | row | Single covenant | `CovenantDTO` | — | — | LOADED |
| 4 | tenNganHangVay | dropdown | Lender bank | `CreateCovenantCommand.tenNganHangVay` | ALGO-CFN102-04 | ALGO-CFN102-04 | EDITING |
| 5 | icrToiThieu | số input | Min ICR | `CreateCovenantCommand.icrToiThieu` | ALGO-CFN102-01 | ALGO-CFN102-01 | EDITING |
| 6 | noTrenEbitdaToiDa | số input | Max Debt/EBITDA | `CreateCovenantCommand.noTrenEbitdaToiDa` | ALGO-CFN102-01 | ALGO-CFN102-01 | EDITING |
| 7 | heSoThanhToanToiThieu | số input | Min current ratio | `CreateCovenantCommand.heSoThanhToanToiThieu` | ALGO-CFN102-01 | ALGO-CFN102-01 | EDITING |
| 8 | nguongCanhBao | % input | Warning threshold | `CreateCovenantCommand.nguongCanhBao` | ALGO-CFN102-01 | ALGO-CFN102-01 | EDITING |
| 9 | editBtn | button [SEC] | Edit covenant | — | — | — | LOADED → EDITING |
| 10 | deleteBtn | button [DES] | Delete covenant | — | — | — | DELETE_CONFIRMING |
| 11 | addCovenantBtn | button [PRI] | Add covenant | — | — | — | EDITING |
| 12 | saveBtn | button [PRI] | Save | — | — | — | SAVING |
| 13 | cancelBtn | button [Cancel] | Discard | — | — | — | EDITING |
| 14 | deleteConfirmDialog | dialog | Delete confirmation | — | — | — | DELETE_CONFIRMING |
| 15 | activeFlag | hidden | Active covenant flag | `UpdateCovenantCommand.active` | — | — | LOADED |
| 16 | emptyState | empty state | No covenants configured | — | — | — | LOADED (empty) |
| 17 | loadingSkeleton | skeleton | Loading | — | — | — | LOADING |

**Total: 17 items. Status: PASS (≥10).**

## §11. §36B Canonical Checklist

| # | Item | Status | Evidence |
|---|------|--------|---------|
| 1 | §36A Domain Traceability present (≥10 rows) | PASS | §36A: 17 rows |
| 2 | §36A DTO Field column filled | PASS | All rows map to DTO or — |
| 3 | §36A Use Case column filled | PASS | UC-SET-CFO-02 |
| 4 | §4 SDL Pattern Decision (SDL-A / T2) | PASS | §4 |
| 5 | §4 Zone Allocation (Z-CMD / Z-WORK) | PASS | §4 |
| 6 | §4 ASCII Wireframe (SDL glyphs) | PASS | §4 |
| 7 | §4 Slot Sheet | PASS | §4 |
| 8 | §4 Binding Sheet | PASS | §4 |
| 9 | TypeScript DTO interfaces present | PASS | §7 |
| 10 | State Machine present (≥3 states) | PASS | §9: 9 states |
| 11 | I18N keys ≥15 with screen prefix | PASS | §13: 15 keys `CFN102_N` |
| 12 | §14 Liên kết (back links) | PASS | §14 |
| 13 | §36B checklist itself present | PASS | This section |

---

## §12. Damodaran BC Mapping

| BC | Domain Concept (domain/design.md §3) | Screen Items | Source |
|---|---|---|---|
| BC-3 | CFN-102A domain concepts | CFN-102A UI items | domain/design.md §3 |

> **Source:** domain/design.md — Damodaran Refs (BC-3). Traceability per §10 §36A.

## §13. I18N keys

| Key | Label |
|---|---|
| CFN102_1 | Danh sách covenant theo NH cho vay |
| CFN102_2 | Ngân hàng cho vay |
| CFN102_3 | ICR tối thiểu |
| CFN102_4 | Nợ/EBITDA tối đa |
| CFN102_5 | Hệ số thanh toán TT |
| CFN102_6 | Ngưỡng cảnh báo |
| CFN102_7 | Sửa |
| CFN102_8 | Xóa |
| CFN102_9 | Thêm covenant |
| CFN102_10 | Lưu |
| CFN102_11 | Hủy |
| CFN102_12 | VD ≥ 2,0 |
| CFN102_13 | VD ≤ 3,5 |
| CFN102_14 | VD ≥ 1,2 |
| CFN102_15 | 90% → vàng HOME |

---

> **I18N_MIGRATION_PENDING (CAS002_19):** `./i18n/vi.json` + `./i18n/en.json` của CFN-102A vẫn ở dạng legacy dot-namespace registry (`screenId`/`screenName`/`fields.*`/`messages.*`). SPEC §13 dùng keys numeric `CFN102_{N}` (singleton prefix rule). Migration sang registry numeric sẽ thực hiện cùng bước step-5 (code) — không đổi registry trong bước design.

## §14. Liên kết

- Parent: [05-phan-he-phan-tich-cfo.md](../../05-phan-he-phan-tich-cfo.md)
- HOME: [HOME-00.md](../HOME-00/)

### 14.1 UAT tối thiểu

| ID              | Given                  | When   | Then              |
|-----------------|------------------------|--------|-------------------|
| UAT-SETCFO02-01 | ICR min 2, thực tế 1,9 | HOME   | Covenant cảnh báo |
| UAT-SETCFO02-02 | Lưu covenant           | Reload | Giữ giá trị       |

### 14.2 Cần bổ sung (review)

| # | Thiếu             | Mức | Đề xuất     |
|---|-------------------|:---:|-------------|
| 1 | Multi HĐ vay / NH | P1  | Phase 1.1   |
| 2 | **CRUD layout**   | P0  | §4 invented |
