# DAT-007 — Entity Design

> **Bounded Context**: Data Management (DAT)
> **Screen Type**: S2 — Data Explorer / Historical Query
>
> Template: investment-architecture SKILL.md §40.

---

## CẤN BẰNG (Entity không được sinh từ screen / database / calculation)

Entity được định nghĩa từ **business concept** → **entity research** → **entity model**.
Không sinh từ UI display, schema DB, hay metric tính toán.

---

## 1. Entity Model

### 1.1 DataSource (Entity)

| Attribute | Type | Mô tả |
|-----------|------|-------|
| `sourceId` | Identifier | Mã nguồn (PK) |
| `name` | String | Tên nguồn |
| `type` | DataSourceType | Loại nguồn |
| `connectionString` | String | Chuỗi kết nối |
| `lastIngest` | DateTime? | Lần ingest gần nhất |
| `isActive` | Boolean | Có hoạt động? |

**Lifecycle**: Active → Inactive

### 1.2 Dataset (Entity)

| Attribute | Type | Mô tả |
|-----------|------|-------|
| `datasetId` | Identifier | Mã dataset (PK) |
| `sourceId` | Identifier | Mã nguồn (FK → DataSource) |
| `name` | String | Tên dataset |
| `description` | String | Mô tả |
| `recordCount` | Number | Số bản ghi |
| `qualityScore` | Number | Điểm chất lượng (0-100) |
| `coveragePercent` | Number | Độ phủ (%) |
| `createdAt` | DateTime | Thời gian tạo |
| `updatedAt` | DateTime | Thời gian cập nhật |

**Lifecycle**: Ingesting → Ready → Stale → Archived

### 1.3 Observation (Entity)

| Attribute | Type | Mô tả |
|-----------|------|-------|
| `observationId` | Identifier | Mã observation (PK) |
| `datasetId` | Identifier | Mã dataset (FK → Dataset) |
| `metricId` | Identifier | Mã chỉ số (FK) |
| `entityId` | Identifier | Mã đối tượng (FK) |
| `periodId` | Identifier | Mã kỳ (FK) |
| `value` | Number | Giá trị quan sát |
| `provenance` | String | Đường dẫn nguồn (workbook/sheet/cell) |
| `layer` | DataLayer | Lớp dữ liệu |
| `observedAt` | DateTime | Thời gian quan sát |

**Lifecycle**: Draft → Validated → Superseded

---

## 2. Value Objects

### 2.1 DataQueryFilters (VO)

| Attribute | Type | Mô tả |
|-----------|------|-------|
| `metricId` | Identifier? | Lọc theo chỉ số |
| `entityFilter` | String? | Lọc theo đối tượng |
| `periodFilter` | String? | Lọc theo kỳ |
| `minQuality` | Number? | Chất lượng tối thiểu |
| `limit` | Number? | Giới hạn số kết quả |

### 2.2 DataQualityVO (VO)

| Attribute | Type | Mô tả |
|-----------|------|-------|
| `datasetId` | Identifier | Mã dataset |
| `score` | Number | Điểm chất lượng (0-100) |
| `issues` | String[] | Danh sách vấn đề |
| `lastChecked` | DateTime | Lần kiểm tra gần nhất |

### 2.3 CoverageVO (VO)

| Attribute | Type | Mô tả |
|-----------|------|-------|
| `datasetId` | Identifier | Mã dataset |
| `periodsCovered` | Number | Số kỳ có dữ liệu |
| `totalPeriods` | Number | Tổng số kỳ |
| `coveragePercent` | Number | Độ phủ (%) |

---

## 3. Enums

| ID | Enum | Values | Mô tả |
|----|------|--------|-------|
| E-01 | `DataLayer` | `RAW`, `REFERENCE`, `CALCULATED` | Lớp dữ liệu |
| E-02 | `DataSourceType` | `WORKBOOK`, `ERP`, `EXTERNAL` | Loại nguồn |
| E-03 | `QualityLevel` | `HIGH`, `MEDIUM`, `LOW` | Mức chất lượng |

---

## 4. Relationships

```text
DataSource (1)
  │→ owns Dataset (*)

Dataset (1)
  │→ owns Observation (*)

Observation (1)
  │→ references Dataset (n:1)
  │→ references Metric (n:1) — domain concept, không phải entity trong screen này
  │→ references Entity (n:1) — domain concept, không phải entity trong screen này
  │→ references Period (n:1) — domain concept, không phải entity trong screen này
```

### 4.1 Relationship → UI

```text
Dataset
  ├─(qualityScore) → Hiển thị điểm chất lượng
  ├─(coveragePercent) → Hiển thị độ phủ
  └─(Observation *) → Bảng chi tiết observation

Observation
  ├─(value) → Giá trị quan sát
  ├─(provenance) → Đường dẫn nguồn (workbook/sheet/cell)
  └─(layer) → Lớp dữ liệu (RAW/REFERENCE/CALCULATED)
```

---

## 5. Entity → Screen Item mapping

| Entity | Screen Item | DTO Field | Use Case |
|--------|-------------|-----------|----------|
| Dataset | Tên dataset | dataset.name | UC-DAT-007 |
| Dataset | Số bản ghi | dataset.recordCount | UC-DAT-007 |
| Dataset | Điểm chất lượng | dataset.qualityScore | UC-DAT-007 |
| Dataset | Độ phủ (%) | dataset.coveragePercent | UC-DAT-007 |
| Observation | Giá trị quan sát | observation.value | UC-DAT-007 |
| Observation | Đường dẫn nguồn | observation.provenance | UC-DAT-007 |
| Observation | Lớp dữ liệu | observation.layer | UC-DAT-007 |

---

## 6. Entity lifecycle relevant to DAT-007

### 6.1 Dataset lifecycle

```text
Ingesting (đang nạp dữ liệu)
  ↓ (hoàn tất ingest)
Ready (sẵn sàng truy vấn)
  ↓ (dữ liệu cũ)
Stale (cần ingest lại)
  ↓ (xóa dữ liệu cũ)
Archived (đã lưu trữ)
```

### 6.2 Observation lifecycle

```text
Draft (mới tạo)
  ↓ (xác thực)
Validated (đã kiểm chứng)
  ↓ (thay thế bằng dữ liệu mới)
Superseded (đã bị thay thế)
```

---

## 7. Domain Service

### 7.1 DataQueryService

| Method | Input | Output | Domain Rule |
|--------|-------|--------|-------------|
| `queryObservations(filters)` | DataQueryFilters | `ObservationVO[]` | Chỉ truy vấn có provenance |
| `getDataQuality(datasetId)` | datasetId | `DataQualityVO` | Điểm ≥ 70 |
| `getCoverage(datasetId)` | datasetId | `CoverageVO` | Tính độ phủ |

### 7.2 Application Service

| Service | Methods |
|---------|---------|
| `HistoricalDataApplicationService` | `queryHistoricalData(request: DataQueryRequest): DataQueryResponse` |

Flow: Request DTO → Application Service → DataQueryService (domain logic) → Result DTO → Screen VM

---

## 8. Domain events visible on screen

| Event | Screen effect |
|-------|---------------|
| `DataQueryExecuted` | Hiển thị bảng observation kết quả |
| `DataQualityAlert` | Cảnh báo chất lượng thấp |
| `CoverageGapDetected` | Cảnh báo khoảng trống độ phủ |
