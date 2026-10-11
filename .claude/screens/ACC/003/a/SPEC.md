# ACC-003 — Xuất báo cáo dòng tiền

|              |                                    |
|--------------|------------------------------------|
| **Loại**     | Modal                              |
| **Phân hệ**  | ACC                                |
| **Menu**     | ACC-001 (parent) — drill-through   |
| **Priority** | P2                                 |
| **Độ chín**  | B                                  |
| **Screen Type** | S6 Modal (set-modal)             |
| **Pattern**  | SDL-G / T6 (Export Modal)         |
| **Bounded Context** | Cash Flow & Liquidity Management |

---

## §1. Mục đích

Modal xuất báo cáo dòng tiền — cho phép người dùng chọn định dạng (PDF/Excel/CSV/JSON), khoảng ngày tùy chọn, và tải file với link có thời hạn 1 giờ. Dữ liệu nguồn từ ACC-001 (CashFlowStatement[]).

## §2. User Story

> Là **nhà quản lý tài chính**, tôi muốn **xuất báo cáo dòng tiền** theo định dạng tôi chọn, để **nộp báo cáo hoặc phân tích offline**.

## §3. Điều kiện vào / Deep-link

| Từ        | Điều kiện       | Đến tiếp |
|-----------|-------------------|----------|
| ACC-001  | Click "Xuất"      | ACC-003 (modal) |
| Deep-link | `/acc/001/export` | ACC-003 (modal) |

## §4. Layout / Wireframe / Detail

### 4.1 SDL Pattern Decision
- **Pattern:** SDL-G / T6 — Setting Dialog (Export Modal)
- **Type:** T6
- **Primary Task:** Chọn định dạng xuất + khoảng ngày tùy chọn + tải file
- **Why this pattern:** Task nhỏ, tập trung: chọn định dạng (radio) + tùy chọn khoảng ngày + xuất file — không cần full screen. Khớp SDL-G: Z-DLG-BODY cho fields, Z-DLG-CMD cho [PRI] [Cancel]. Không dùng full screen vì không có CRUD master, không có bảng kết quả riêng.

### 4.2 Zone Allocation (dialog: đủ 2 zone)
| Zone | ASCII Region | Content | SDL Rule |
|------|--------------|---------|----------|
| Z-DLG-BODY | Upper | Radio nhóm định dạng · date range · record estimate · (success: file info + download link) | R33-R35 |
| Z-DLG-CMD | Bottom | [PRI Bắt đầu xuất] [Cancel Hủy] | R25 |

### 4.3 ASCII Wireframe
```
┌─ Z-DLG-BODY ─────────────────────────────────────────────────────────┐
│ Xuất báo cáo dòng tiền                                           ✕   │
│                                                                        │
│ Định dạng *                                                           │
│ ○ PDF   ○ Excel (.xlsx)   ○ CSV   ○ JSON                             │
│                                                                        │
│ Khoảng ngày (tùy chọn)                                               │
│ [Từ ngày __]  [Đến ngày __]   ← hint: chọn trong cùng kỳ tài chính  │
│                                                                        │
│ Ước tính: ~{n} bản ghi                                               │
│                                                                        │
│ ── (success state) ───────────────────────────────────────────────    │
│ File sẵn sàng: report_Q3-2026.xlsx — 1.240 bản ghi                  │
│ Link hết hạn sau: 1 giờ                                              │
├─ Z-DLG-CMD ──────────────────────────────────────────────────────────┤
│                    [PRI Bắt đầu xuất]  [Cancel Hủy]                  │
└────────────────────────────────────────────────────────────────────────┘
```

### 4.4 Slot Sheet
| Slot | Zone | Glyph | Required | Width (semantic) | Enable Rule (R36-R39) |
|------|------|-------|----------|------------------|------------------------|
| formatRadio | Z-DLG-BODY | ○ radio group (4) | ✓ | M | always enabled; default PDF |
| dateFrom | Z-DLG-BODY | [__] date | — | S | always enabled |
| dateTo | Z-DLG-BODY | [__] date | — | S | enabled after dateFrom (R28) |
| recordEstimate | Z-DLG-BODY | display | — | S | computed on date change |
| downloadLink | Z-DLG-BODY | link | — | L | visible only in success state |
| exportBtn | Z-DLG-CMD | [PRI] | — | M | enabled when format selected (errors.isEmpty, R36) |
| cancelBtn | Z-DLG-CMD | [Cancel] | — | S | always enabled (R25: PRI trước Cancel) |
| closeBtn | Z-DLG-BODY | ✕ | — | S | always enabled |

### 4.5 Binding Sheet
| Slot | Event | App Operation | Domain Operation | Next UI State | Message |
|------|-------|---------------|------------------|---------------|---------|
| formatRadio | change | UI state | — | format selected | — |
| dateFrom/dateTo | change | estimate records | — | estimate updated | INV-EXP-002 if dateFrom > dateTo |
| exportBtn | click | UC-ACC-003 ExportCashFlow | CashFlowStatement[] → file | GENERATING → SUCCESS | ACC003_20 on failure |
| downloadLink | click | download signed URL | — | download started | ACC003_22 |
| cancelBtn/closeBtn | click/Esc | close modal | — | CLOSED | — |

### 4.6 Exceptions

### 4.7 ALGO Mapping

| Wireframe Element | ALGO Source | DTO Output Field |
|---|---|---|
| formatRadio | ALGO-004 | `ExportRequest.format` |
| dateFrom / dateTo | ALGO-004 | `ExportRequest.dateFrom` / `dateTo` |
| recordEstimate | ALGO-001 | `ExportResponse.recordCount` (estimated) |
| downloadLink | ALGO-004 | `ExportResponse.downloadUrl` (signed, 1h expiry) |
| exportBtn | ALGO-004 | `POST /api/acc/cashflow/export` → `ExportResponse` |

| Wireframe Element | ALGO Source | DTO Output Field |
|---|---|---|
| formatRadio | ALGO-004 | `ExportRequest.format` |
| dateFrom / dateTo | ALGO-004 | `ExportRequest.dateFrom` / `dateTo` |
| recordEstimate | ALGO-001 | `ExportResponse.recordCount` (estimated) |
| downloadLink | ALGO-004 | `ExportResponse.downloadUrl` (signed, 1h expiry) |
| exportBtn | ALGO-004 | `POST /api/acc/cashflow/export` → `ExportResponse` |


## §5. Fields & Controls

| Mã | Nhãn VN | Kiểu | BB | Nguồn / Domain |
|----|---------|------|:--:|----------------|
| `format` | Định dạng | Radio | ✓ | ExportFormat: PDF/EXCEL/CSV/JSON |
| `dateFrom` | Từ ngày | Date | | ISO date, optional |
| `dateTo` | Đến ngày | Date | | ISO date, optional |
| `recordEstimate` | Ước tính bản ghi | Display | | recordCount (estimated) |
| `downloadUrl` | Link tải file | Link | | Signed URL, 1 giờ hết hạn |

### 5.1 Enum — ExportFormat
| Value | Label VN | Notes |
|-------|----------|-------|
| `PDF` | PDF | |
| `EXCEL` | Excel (.xlsx) | |
| `CSV` | CSV | |
| `JSON` | JSON | |

## §6. Actions

| Action ID | Label | Semantic Type | Trigger | Use Case | Input | Validation | Domain/Application Effect | Success | Failure | Next State | I18N Key |
|-----------|-------|---------------|---------|----------|-------|------------|---------------------------|---------|---------|------------|----------|
| startExport | Bắt đầu xuất | PRI | Click | UC-ACC-003 | ExportRequest | format selected, dateFrom ≤ dateTo, estimated size < 50MB | Create export file, return signed URL | SUCCESS state | ERROR state | GENERATING→SUCCESS/ERROR | ACC003_14 |
| downloadFile | Tải file | PRI | Click | UC-ACC-003 | — | downloadUrl exists | Download file from signed URL | File downloaded | Expired link | SUCCESS | ACC003_16 |
| cancel | Hủy | SEC | Click / Esc | — | — | — | Close modal | CLOSED | — | CLOSED | ACC003_15 |

## §7. API / DTO

> **Traceability:** DTOs trace to `domain/design.md` §8 Domain Service API Endpoints (Request/Response) + §4 Value Objects + §5 Entity/Aggregate Root.

### 7.1 Request — `ExportRequest`
```typescript
interface ExportRequest {
    accountId: string;
    format: 'PDF' | 'EXCEL' | 'CSV' | 'JSON';
    dateFrom?: string;
    dateTo?: string;
}
```

### 7.2 Response — `ExportResponse`
```typescript
interface ExportResponse {
    exportId: string;
    format: 'PDF' | 'EXCEL' | 'CSV' | 'JSON';
    fileName: string;
    downloadUrl: string;
    recordCount: number;
    generatedAt: string;
    expiresAt: string;
}
```

### 7.3 API Endpoints
| Method | Resource | Request DTO | Response DTO | Use Case |
|--------|----------|-------------|--------------|----------|
| POST | `/api/acc/cashflow/export` | `ExportRequest` | `ExportResponse` | UC-ACC-003 |

## §8. Validation (Business Rules)

| Rule | Constraint | Error Message |
|------|-----------|---------------|
| INV-EXP-001 | `format` must be one of {PDF, EXCEL, CSV, JSON} | "Định dạng không hỗ trợ" |
| INV-EXP-002 | `dateFrom <= dateTo` if both provided | "Ngày bắt đầu phải trước ngày kết thúc" |
| INV-EXP-003 | `dateFrom` / `dateTo` within current fiscal year (soft) | Suggestion only |
| INV-EXP-004 | Estimated file size < 50MB | "Dữ liệu quá lớn — vui lòng thu hẹp khoảng ngày" |
| INV-EXP-005 | downloadUrl expires after 1 hour | "Liên kết đã hết hạn — vui lòng tạo lại" |
| INV-EXP-006 | Minimum 1 record to export | "Không có dữ liệu trong khoảng đã chọn" |

## §9. State Machine

```text
INITIAL ──(mount)──► LOADING ──(pre-fetch estimate defaults)──► LOADED ──(open modal)──► IDLE
    │                    │                                        │
    │                    │                                        ├─(date change)──► VALIDATING ──(estimate done)──► IDLE
    │                    │                                        ├─(click [PRI Bắt đầu xuất])──► GENERATING
    │                    │                                        └─(click Hủy/✕)──► CLOSED
    │                    │
    │                    └─(pre-fetch error)──► ERROR ──(retry)──► LOADING
    │
    └─(not opened)─────────────────────────────────────────────────► (never rendered)

IDLE ──(dateFrom/dateTo change)──► VALIDATING ──(estimate done)──► IDLE
    │                              │
    │                              └─(validation error)──► IDLE (inline error)
    │
    ├─(click [PRI Bắt đầu xuất])──► GENERATING ──(API success)──► SUCCESS
    │                              │
    │                              └─(API failure)──► ERROR
    │
    └─(click Hủy/✕)──► CLOSED

GENERATING ──(API success)──► SUCCESS ──(click [Tải file] / [Hủy] / ✕)──► CLOSED
    │
    └─(API failure)──► ERROR

SUCCESS ──(click [Tải file] / [Hủy] / ✕)──► CLOSED
ERROR ──(retry / fix input)──► IDLE
CLOSED ──(parent ACC-001 click "Xuất")──► LOADING
```

**States:**
- `INITIAL`: Modal component mounted, not yet opened
- `LOADING`: Pre-fetching export estimate defaults
- `LOADED`: Defaults ready, modal ready to open
- `IDLE`: Modal opened, format radio (default PDF), empty date range
- `VALIDATING`: dateFrom/dateTo change, estimate recomputed
- `GENERATING`: Spinner on button, "Đang tạo file...", form locked
- `SUCCESS`: File info + signed downloadUrl (1h expiry), [Tải file]
- `ERROR`: Error message, modal stays open, retry possible
- `CLOSED`: Modal not visible

**Transitions:**

| From | Event | To | Side Effects |
|------|-------|----|--------------|
| INITIAL | Component mount | LOADING | Pre-fetch export estimate defaults |
| LOADING | Pre-fetch success | LOADED | Store defaults |
| LOADING | Pre-fetch error | ERROR | Show error, allow retry |
| LOADED | Parent opens modal | IDLE | Open modal with defaults |
| IDLE | dateFrom/dateTo change | VALIDATING | Recompute estimate, validate INV-EXP-002 |
| VALIDATING | Estimate done | IDLE | Update record estimate display |
| VALIDATING | Validation error | IDLE | Show inline error |
| IDLE | Click [PRI Bắt đầu xuất] | GENERATING | Fire POST /api/acc/cashflow/export |
| GENERATING | API success | SUCCESS | Show file info + download link |
| GENERATING | API failure | ERROR | Show error, keep modal open |
| SUCCESS | Click [Tải file] / [Hủy] / ✕ | CLOSED | Download / close modal |
| ERROR | Retry / fix input | IDLE | Re-enable export button |
| CLOSED | Parent ACC-001 click "Xuất" | LOADING | Re-fetch defaults |

## §10. §36A — Domain Traceability

> **STEP-3 KHÔNG TẠO LẠI BẢNG TRACEABILITY.**
> Canonical traceability table = `domain/design.md` §6.1 Screen Item Traceability.
> §36A chỉ trích dẫn — không tự tạo row mới, không thêm column, không invent screen item.

Xem: `domain/design.md` §6.1 Screen Item Traceability (canonical).

**§10 items traced (from this SPEC's actual UI):**

| # | Screen Item | Type | Domain Meaning | DTO Field | ALGO | Use Case | State(s) |
|---|---|---|---|---|---|---|---|
| 1 | modalTitle | display | Export report title | — | — | — | IDLE |
| 2 | formatRadio | radio group | ExportFormat | `ExportRequest.format` | — | UC-ACC-003 | IDLE |
| 3 | dateFrom | date input | Reporting period from | `ExportRequest.dateFrom` | — | UC-ACC-003 | IDLE/VALIDATING |
| 4 | dateTo | date input | Reporting period to | `ExportRequest.dateTo` | — | UC-ACC-003 | IDLE/VALIDATING |
| 5 | recordEstimate | display | Record count estimate | `ExportResponse.recordCount` | — | UC-ACC-003 | VALIDATING |
| 6 | exportBtn | button [PRI] | Export command | — | — | UC-ACC-003 | IDLE → GENERATING |
| 7 | cancelBtn | button [Cancel] | Cancel command | — | — | — | IDLE/GENERATING |
| 8 | closeBtn | button ✕ | Close command | — | — | — | IDLE/SUCCESS |
| 9 | fileNameDisplay | display | Exported file name | `ExportResponse.fileName` | — | UC-ACC-003 | SUCCESS |
| 10 | recordCountDisplay | display | Record count | `ExportResponse.recordCount` | — | UC-ACC-003 | SUCCESS |
| 11 | downloadUrlLink | link | Signed download URL | `ExportResponse.downloadUrl` | — | UC-ACC-003 | SUCCESS |
| 12 | expiryNotice | display | URL 1-hour expiry | `ExportResponse.expiresAt` | — | UC-ACC-003 | SUCCESS |
| 13 | generatingIndicator | spinner | Export in-flight | — | — | UC-ACC-003 | GENERATING |
| 14 | successState | state | Export completed | `ExportResponse` | — | UC-ACC-003 | SUCCESS |
| 15 | errorState | state | Export failed | `ExportResponse.error` | — | UC-ACC-003 | ERROR |

**Total: 15 items. Status: PASS (≥10).**

## §11. §36B — Canonical Checklist

| # | Item | Status | Evidence |
|---|------|--------|---------|
| 1 | §36A Domain Traceability present (≥10 rows) | PASS | §10: 15 rows |
| 2 | §36A DTO Field column filled | PASS | All rows map to ExportRequest/ExportResponse or — |
| 3 | §36A Use Case column filled | PASS | UC-ACC-003 on export-related items |
| 4 | §4 SDL Pattern Decision (SDL-G / T6) | PASS | §4.1 |
| 5 | §4 Zone Allocation (Z-DLG-BODY / Z-DLG-CMD) | PASS | §4.2 |
| 6 | §4 ASCII Wireframe (SDL glyphs) | PASS | §4.3 |
| 7 | §4 Slot Sheet | PASS | §4.4 |
| 8 | §4 Binding Sheet | PASS | §4.5 |
| 9 | TypeScript DTO interfaces present | PASS | §7.1 / §7.2 |
| 10 | State Machine present (≥3 states) | PASS | §9: 6 states |
| 11 | §36D Damodaran / Regulatory BC Mapping | PASS | §12 |
| 12 | I18N keys ≥15 with screen prefix | PASS | §13: 23 keys `ACC003_N` |
| 13 | §14 Liên kết (back links) | PASS | §14: parent ACC-001 |
| 14 | §36B checklist itself present | PASS | This section |

## §12. Damodaran BC Mapping

| BC | Domain Concept | Formula | Regulatory Ref | Screen Item |
|---|---|---|---|---|
| ACC | CashFlowStatement | Σ(INFLOW) − Σ(OUTFLOW) | VAS 26 / IAS 7 | Source data from ACC-001 |
| ACC | Export transformation | CashFlowStatement[] → PDF/Excel/CSV/JSON | Industry standard | confirmBtn → downloadBtn |
| ACC | Download URL | Signed URL, 1-hour expiry | Security | downloadUrl |

> **Note**: ACC-003 is an export transformation screen — no financial calculation formulas apply. Cash flow data flows from ACC-001 (CashFlowStatement[]). Damodaran metrics are not applicable.

## §13. I18N Keys

**I18N status:** LEGACY dot-namespace registry (./i18n/vi.json + en.json, 23 keys). Numeric `ACC003_{N}` migration PENDING per CAS002_19 — do not issue new keys in legacy format; new texts must be registered as `ACC003_{N}` per G.1.

| Key | Vietnamese | English |
|-----|------------|---------|
| ACC003_1 | Xuất báo cáo dòng tiền | Export Cash Flow Report |
| ACC003_2 | Định dạng | Format |
| ACC003_3 | PDF | PDF |
| ACC003_4 | Excel | Excel |
| ACC003_5 | CSV | CSV |
| ACC003_6 | JSON | JSON |
| ACC003_7 | Khoảng ngày (tùy chọn) | Date Range (optional) |
| ACC003_8 | Từ ngày | From Date |
| ACC003_9 | Đến ngày | To Date |
| ACC003_10 | Gợi ý: chọn trong cùng kỳ tài chính | Suggestion: choose within same fiscal period |
| ACC003_11 | Ngày bắt đầu phải trước ngày kết thúc | Start date must be before end date |
| ACC003_12 | Ước tính: ~{n} bản ghi | Estimate: ~{n} records |
| ACC003_13 | Dữ liệu quá lớn — vui lòng thu hẹp khoảng ngày | Data too large — please narrow date range |
| ACC003_14 | Bắt đầu xuất | Start Export |
| ACC003_15 | Hủy | Cancel |
| ACC003_16 | Tải file | Download File |
| ACC003_17 | File sẵn sàng | File Ready |
| ACC003_18 | {filename} — {n} bản ghi | {filename} — {n} records |
| ACC003_19 | Link hết hạn sau: 1 giờ | Link expires in: 1 hour |
| ACC003_20 | Không thể tạo file — vui lòng thử lại | Failed to generate file — please retry |
| ACC003_21 | Không có dữ liệu trong khoảng đã chọn | No data in selected range |
| ACC003_22 | Bắt đầu tải file... | Starting download... |
| ACC003_23 | Đang tạo file... | Generating file... |

**§13 total: 23 keys. Format: `ACC003_{N}`. vi/en parity: OK. Status: PASS (legacy registry with migration note).**

## §14. Links

- **Parent**: [ACC-001a](../001/a/SPEC.md) — Cash Flow detail → click "Xuất"
- **Source data**: ACC-001 (CashFlowStatement[] filtered by date range)
- **Downstream**: Export file (PDF/Excel/CSV/JSON) → user
- **Event**: CashFlowExportCompleted → ACC-001 modal close + refresh
- **Domain Design**: [domain/design.md](./domain/design.md)
- **Entity Design**: [entity/design.md](./entity/design.md)
- **SCREEN_DESIGN_LANGUAGE.md**: [SDL](../../skills/uk-design/SCREEN_DESIGN_LANGUAGE.md)