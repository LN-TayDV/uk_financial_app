# ACC-003 — Entity Design

> **Bounded Context**: Cash Flow & Liquidity Management
> **Screen Type**: S2 — Analysis (Export Modal)
>
> Template: investment-architecture SKILL.md §40.

---

## CẤN BẰNG (Entity không được sinh từ screen / database / calculation)

Entity được định nghĩa từ **business concept** → **entity research** → **entity model**.
Không sinh từ UI display, schema DB, hay metric tính toán.

---

## 1. Entity Model

### 1.1 CashFlowExport (Entity)

| Attribute     | Type       | Mô tả                  |
|---------------|------------|------------------------|
| `exportId`    | Identifier | Mã xuất file (PK)      |
| `accountId`   | Identifier | Mã tài khoản (FK)      |
| `format`      | Enum       | Định dạng xuất (PDF/EXCEL/CSV/JSON) |
| `dateFrom`    | Date?      | Ngày bắt đầu lọc       |
| `dateTo`      | Date?      | Ngày kết thúc lọc      |
| `status`      | Enum       | Trạng thái (PENDING/COMPLETED/FAILED) |
| `fileUrl`     | String?    | Đường dẫn tải file     |
| `requestedAt` | DateTime   | Thời gian yêu cầu      |
| `completedAt` | DateTime?  | Thời gian hoàn tất     |

**Lifecycle**: PENDING → COMPLETED / FAILED

> ACC-003: Xuất dữ liệu dòng tiền theo định dạng và khoảng ngày chọn.

### 1.2 ExportFormat (Entity)

| Attribute   | Type       | Mô tả              |
|-------------|------------|--------------------|
| `formatId`  | Identifier | Mã định dạng (PK)  |
| `code`      | String     | Mã (PDF, EXCEL, CSV, JSON) |
| `mimeType`  | String     | MIME type          |
| `extension` | String     | Phần mở rộng file  |

> ACC-003: Các định dạng xuất được hỗ trợ.

---

## 2. Value Objects

### 2.1 DateRange (VO)

| Attribute | Type   | Mô tả          |
|-----------|--------|----------------|
| `from`    | Date   | Ngày bắt đầu   |
| `to`      | Date   | Ngày kết thúc  |

> ACC-003: Khoảng ngày lọc dữ liệu xuất.

### 2.2 ExportRequest (VO)

| Attribute   | Type       | Mô tả              |
|-------------|------------|--------------------|
| `accountId` | Identifier | Mã tài khoản       |
| `format`    | ExportFormat | Định dạng xuất   |
| `dateRange` | DateRange? | Khoảng ngày lọc    |
| `filters`   | Filter[]   | Bộ lọc danh mục/loại |

> ACC-003: Đối tượng yêu cầu xuất dữ liệu.

---

## 3. Enums

| ID   | Enum           | Values                              | Mô tả             |
|------|----------------|-------------------------------------|-------------------|
| E-01 | `ExportFormat` | `PDF`, `EXCEL`, `CSV`, `JSON`       | Định dạng xuất    |
| E-02 | `ExportStatus` | `PENDING`, `COMPLETED`, `FAILED`    | Trạng thái xuất   |

---

## 4. Relationships

```text
CashFlowExport (1)
  │→ references Account (n:1) — tài khoản xuất
  │→ references ExportFormat (n:1) — định dạng xuất

CashFlowStatement (1)
  │→ generates CashFlowExport (*) — nhiều lần xuất từ 1 báo cáo
```

### 4.1 Relationship → UI

```text
CashFlowExport
  ├─(format) → Chọn định dạng xuất (PDF/EXCEL/CSV/JSON)
  ├─(dateFrom, dateTo) → Lọc khoảng ngày
  ├─(status) → Trạng thái xuất file
  └─(fileUrl) → Liên kết tải file
```

---

## 5. Entity → Screen Item mapping

| Entity          | Screen Item             | DTO Field           | Use Case   |
|-----------------|-------------------------|---------------------|------------|
| CashFlowExport  | Định dạng xuất          | export.format       | UC-ACC-003 |
| DateRange       | Khoảng ngày lọc         | export.dateRange    | UC-ACC-003 |
| ExportStatus    | Trạng thái xuất         | export.status       | UC-ACC-003 |
| ExportRequest   | Yêu cầu xuất            | export.request      | UC-ACC-003 |

---

## 6. Entity lifecycle relevant to ACC-003

### 6.1 CashFlowExport lifecycle

```text
PENDING (yêu cầu đã gửi)
  ↓ (xử lý xuất)
COMPLETED (file sẵn sàng tải)
  ↓ (lỗi hệ thống)
FAILED (xuất thất bại)
```

---

## 7. Domain Service

### 7.1 CashFlowExportService

| Method                              | Input                    | Output       | Domain Rule |
|-------------------------------------|--------------------------|--------------|-------------|
| `requestExport(request)`            | ExportRequest            | CashFlowExport | QTV/Analyst role |
| `getExportStatus(exportId)`         | exportId                 | ExportStatus | Read-only |
| `getDownloadUrl(exportId)`          | exportId                 | String       | COMPLETED only |

### 7.2 Application Service

| Service                                | Methods                                                                 |
|----------------------------------------|-------------------------------------------------------------------------|
| `CashFlowExportApplicationService`     | `requestExport(request: ExportRequest): ExportResponse`                 |

Flow: Request DTO → Application Service → CashFlowExportService (domain logic) → Result DTO → Screen VM

---

## 8. Domain events visible on screen

| Event                  | Screen effect                  |
|------------------------|--------------------------------|
| `CashFlowExportRequested` | Hiển thị trạng thái PENDING   |
| `CashFlowExportCompleted` | Hiển thị liên kết tải file   |
| `CashFlowExportFailed`    | Hiển thị thông báo lỗi       |
