# ACC-003 — Domain Design

> **Bounded Context**: Cash Flow & Liquidity Management
> **Screen mapping**: ACC-001 (parent) → ACC-003 (Export modal)
> **Parent domain**: ACC-001/a/domain/design.md

---

## 1. Bounded Context & Sub-domain

| Field | Value |
|---|---|
| Bounded Context | Cash Flow & Liquidity Management |
| Sub-domain | Cash Flow Analysis & Reporting |
| Sub-domain Type | Core |
| Business Logic Pattern | Transaction Script (export transformation) |
| Architecture | Layered |
| Screen mapping | ACC-001 (parent, drill-through) → ACC-003 (Export modal) |
| Parent screen | ACC-001a (Cash Flow detail) |
| Purpose | Export cash flow data in user-selected format with optional date range filter |

---

## 2. Domain Events

| Event | Description |
|---|---|
| `CashFlowExportRequested` | Export triggered with format + date range |
| `CashFlowExportCompleted` | Export file generated and download link ready |
| `CashFlowExportFailed` | Export failed (format error, data error, timeout) |

**Event consumers**: ACC-001 (modal close + refresh), ExportHistoryService (audit log).

---

## 3. Core Domain Concepts

| Concept | Description | Consistent with |
|---|---|---|
| **CashFlowExport** | Command to transform and download cash flow data | ACC-001 CashFlowStatement |
| **ExportFormat** | Output format: PDF / Excel / CSV / JSON | Industry standard |
| **DateRange** | Optional filter on export (dateFrom / dateTo) | CashFlowRequest.filters |
| **CashFlowStatement** | Source data (from ACC-001) | ACC-001/a |
| **CashPosition** | Parent aggregate | ACC-001/a |

---

## 4. Value Objects

```typescript
type ExportFormat = 'PDF' | 'EXCEL' | 'CSV' | 'JSON';

interface ExportRequest {
    accountId: string;
    format: ExportFormat;
    dateFrom?: string;       // ISO date, optional
    dateTo?: string;         // ISO date, optional
    filters?: {
        category?: FlowCategory;
        type?: MovementType;  // INFLOW / OUTFLOW
        status?: MovementStatus;
    };
}

interface ExportResponse {
    exportId: string;
    format: ExportFormat;
    fileName: string;
    downloadUrl: string;     // temporary signed URL
    recordCount: number;
    generatedAt: string;     // ISO datetime
    expiresAt: string;       // URL expiry (e.g., +1 hour)
}

type FlowCategory = 'OPERATING' | 'INVESTING' | 'FINANCING';
type MovementType = 'INFLOW' | 'OUTFLOW';
type MovementStatus = 'COMPLETED' | 'PENDING' | 'BREACH' | 'FAILED';
```

---

## 5. Entity & Aggregate Root

> ACC-003 is a **read-only export transformation** — no new entity or aggregate root.
> Source data is inherited from ACC-001's `CashFlowStatement[]` (via ALGO-004).
> No persistent state on this screen.

---

## 6. Business Rules & Invariants

| ID | Rule | Constraint | Error |
|---|---|---|---|
| INV-EXP-001 | `format` must be one of {PDF, EXCEL, CSV, JSON} | Export rejected | "Định dạng không hỗ trợ" |
| INV-EXP-002 | `dateFrom <= dateTo` if both provided | Export rejected | "Ngày bắt đầu phải trước ngày kết thúc" |
| INV-EXP-003 | `dateFrom` / `dateTo` within current fiscal year | Warning (soft) | Suggestion only |
| INV-EXP-004 | File size estimate < 50MB | Export rejected | "Dữ liệu quá lớn — vui lòng thu hẹp khoảng ngày" |
| INV-EXP-005 | downloadUrl expires after 1 hour | URL invalid after expiry | "Liên kết đã hết hạn — vui lòng tạo lại" |
| INV-EXP-006 | Minimum 1 record to export | Export rejected | "Không có dữ liệu trong khoảng đã chọn" |

---

## 7. Domain State (LOCKED scenario)

> **Not applicable** — ACC-003 is a modal interaction screen (export transformation), not a locked analytical scenario.
> Domain state is derived from ACC-001's `CashFlowStatement[]` filtered by `ExportRequest`.

---

## 8. Domain Service

```typescript
class CashFlowExportService {
    /**
     * ACC-003: Generate export file from cash flow data
     * UC-ACC-003
     * Transforms CashFlowStatement[] to requested format
     * Returns temporary download URL
     */
    exportCashFlow(request: ExportRequest): ExportResponse;

    /**
     * Validate export request without generating file
     */
    validateExportRequest(request: ExportRequest): ValidationResult;

    /**
     * Get supported formats
     */
    getSupportedFormats(): ExportFormat[];
}
```

---

## 9. Data Lineage

```
ACC-001: CashFlowStatement[] (filtered by date range)
    ↓
ACC-003: ExportRequest (format, dateFrom, dateTo, filters)
    ↓
ALGO-004: exportCashFlow → CashFlowStatement[] filtered + transformed
    ↓
ExportResponse: downloadUrl (signed, 1-hour expiry)
    ↓
CashFlowExportCompleted event → ACC-001 modal close
```

### §6.1 Screen Item Traceability

> **Screen**: ACC-003 — Export Cash Flow Modal
> **Screen Type**: S6 Modal (set-modal) | **Density**: D3 | **Anchor**: exportForm
> **Screen Role**: modal | **Pattern**: R-fin-M-03

| # | Screen Item ID | Type | Domain Meaning | DTO Field | ALGO | Use Case | State | Interaction |
|---|---|---|---|---|---|---|---|
| 1 | modalTitle | DISPLAY | "Xuất báo cáo dòng tiền" | — | — | Loaded | — |
| 2 | formatSection | DISPLAY | Chọn định dạng file | — | — | Loaded | — |
| 3 | formatPDF | INPUT | Định dạng PDF | ExportFormat | INV-EXP-001 | Idle/Select | Click |
| 4 | formatEXCEL | INPUT | Định dạng Excel (.xlsx) | ExportFormat | INV-EXP-001 | Idle/Select | Click |
| 5 | formatCSV | INPUT | Định dạng CSV | ExportFormat | INV-EXP-001 | Idle/Select | Click |
| 6 | formatJSON | INPUT | Định dạng JSON | ExportFormat | INV-EXP-001 | Idle/Select | Click |
| 7 | dateRangeSection | DISPLAY | Lọc theo khoảng ngày | — | — | Loaded | — |
| 8 | dateFromInput | INPUT | Ngày bắt đầu (optional) | ExportRequest.dateFrom | INV-EXP-002 | Idle/Invalid | Date picker |
| 9 | dateToInput | INPUT | Ngày kết thúc (optional) | ExportRequest.dateTo | INV-EXP-002 | Idle/Invalid | Date picker |
| 10 | dateRangeError | VALIDATION | dateFrom > dateTo | — | INV-EXP-002 | Invalid | Inline error |
| 11 | dateRangeHint | DISPLAY | Gợi ý chọn trong cùng kỳ tài chính | — | INV-EXP-003 | Loaded | Info text |
| 12 | recordEstimate | DISPLAY | Ước tính số bản ghi | recordCount (estimated) | INV-EXP-004 | Loaded | — |
| 13 | recordEstimateWarning | VALIDATION | Quá lớn | recordCount > limit | INV-EXP-004 | Invalid | Warning |
| 14 | confirmBtn | COMMAND | Bắt đầu xuất | ExportRequest | UC-ACC-003 | Idle/Processing | Click → export |
| 15 | cancelBtn | COMMAND | Huỷ bỏ | — | — | Loaded | Click / Esc |
| 16 | processingIndicator | FEEDBACK | Đang tạo file | — | UC-ACC-003 | Processing | Progress spinner |
| 17 | downloadState | FEEDBACK | File sẵn sàng | ExportResponse | — | Success | Download link |
| 18 | downloadBtn | COMMAND | Tải file | ExportResponse.downloadUrl | — | Success | Click → download |
| 19 | fileInfo | DISPLAY | Tên file, số bản ghi, thời hạn | .fileName · .recordCount · .expiresAt | — | Success | — |
| 20 | errorState | FEEDBACK | Lỗi xuất file | — | UC-ACC-003 | Error | Error message + retry |

**Total: 20 items. Target: >= 15. Status: PASS.**

## §36B Canonical Checklist

| Domain Layer | ACC-003 Mapping | Status |
|---|---|---|
| **Bounded Context** | Cash Flow & Liquidity Management | :white_check_mark: PASS |
| **Entity** | None (read-only transformation) | :white_check_mark: PASS |
| **Value Object** | ExportFormat, ExportRequest, ExportResponse | :white_check_mark: PASS |
| **Aggregate Root** | None — inherits from ACC-001 (CashFlowStatement) | :white_check_mark: PASS |
| **Service** | CashFlowExportService.exportCashFlow() | :white_check_mark: PASS |
| **Domain Event** | CashFlowExportRequested/Completed/Failed | :white_check_mark: PASS |
| **Invariant** | INV-EXP-001..006 | :white_check_mark: PASS |
| **External Dependency** | ACC-001a (source data), ExportHistoryService (audit log) | :white_check_mark: PASS |

## §6.2 Domain Traceability Summary

| Direction | BC / Module | Produces | Consumes | Cross-checks |
|---|---|---|---|---|
| Upstream | ACC-001 | CashFlowStatement | — | — |
| Same | ACC-003 | ExportResponse | CashFlowStatement | — |
| Downstream | — | — | — | — |

## §6.3 I18N Key Coverage

| i18n Key Prefix | Screen Item | Count |
|---|---|---|
| ACC003_1..30 | Modal title, format labels, date labels, buttons | 30 keys |
| ACC003_ENUM | ExportFormat labels | 4 keys |
| **Total** | | **34+ keys** |

---

## §10 Service Algorithm Index

| ALGO-ID | Method | Input | Output | Status |
|---|---|---|---|---|
| ALGO-004 | exportCashFlow | ExportRequest | ExportResponse | :white_check_mark: PASS |
