# DAT-007 — Domain Design

> **Bounded Context**: Data Management (DAT)
> **Screen Type**: S2 — Data Explorer / Historical Query
> **Parent screen**: DAT-001 (Data Import)

---

## 1. Bounded Context & Sub-domain

| Field | Value |
|-------|-------|
| Bounded Context | Data Management |
| Sub-domain | Historical Data Query |
| Sub-domain Type | Supporting |
| Business Logic Pattern | Read Model (query-only, no write) |
| Architecture | Layered |
| Parent screen | DAT-001a (Data Import) |
| Purpose | Truy vấn dữ liệu lịch sử, drill-down observation tới ô nguồn gốc |

---

## 2. Domain Events

| Event | Description |
|-------|-------------|
| `DataQueryExecuted` | Truy vấn dữ liệu lịch sử được thực thi |
| `DataQualityAlert` | Chất lượng dữ liệu dưới ngưỡng cho phép |
| `CoverageGapDetected` | Phát hiện khoảng trống độ phủ dữ liệu |

---

## 3. Core Domain Concepts

| Concept | Description | Consistent with |
|---------|-------------|-----------------|
| **DataSource** | Nguồn dữ liệu (workbook, ERP, external) | DAT-001 |
| **Dataset** | Tập dữ liệu đã ingest (damodaran_country_erp, ...) | DAT-001 |
| **Observation** | Một điểm dữ liệu (metric × entity × period) | DAT foundation |
| **DataQuality** | Chất lượng dữ liệu (độ chính xác, độ đầy đủ) | DAT foundation |
| **Coverage** | Độ phủ dữ liệu (kỳ, quốc gia, ngành) | DAT foundation |
| **Provenance** | Đường truy xuất (workbook → sheet → cell) | DAT foundation |

---

## 4. Value Objects

### 4.1 DataSourceVO (VO)

| Attribute | Type | Mô tả |
|-----------|------|-------|
| `sourceId` | Identifier | Mã nguồn (PK) |
| `name` | String | Tên nguồn |
| `type` | Enum | Loại (WORKBOOK/ERP/EXTERNAL) |
| `lastIngest` | DateTime? | Lần ingest gần nhất |

### 4.2 DatasetVO (VO)

| Attribute | Type | Mô tả |
|-----------|------|-------|
| `datasetId` | Identifier | Mã dataset (PK) |
| `name` | String | Tên dataset |
| `recordCount` | Number | Số bản ghi |
| `qualityScore` | Number | Điểm chất lượng (0-100) |
| `coveragePercent` | Number | Độ phủ (%) |

### 4.3 ObservationVO (VO)

| Attribute | Type | Mô tả |
|-----------|------|-------|
| `observationId` | Identifier | Mã observation (PK) |
| `metricId` | Identifier | Mã chỉ số (FK) |
| `entityId` | Identifier | Mã đối tượng (FK) |
| `periodId` | Identifier | Mã kỳ (FK) |
| `value` | Number | Giá trị quan sát |
| `provenance` | String | Đường dẫn nguồn (workbook/sheet/cell) |
| `layer` | Enum | Lớp dữ liệu (RAW/REFERENCE/CALCULATED) |

---

## 5. Enums

| ID | Enum | Values | Mô tả |
|----|------|--------|-------|
| E-01 | `DataLayer` | `RAW`, `REFERENCE`, `CALCULATED` | Lớp dữ liệu |
| E-02 | `DataSourceType` | `WORKBOOK`, `ERP`, `EXTERNAL` | Loại nguồn dữ liệu |
| E-03 | `QualityLevel` | `HIGH`, `MEDIUM`, `LOW` | Mức chất lượng |

---

## 6. Domain Service

### 6.1 DataQueryService

| Method | Input | Output | Domain Rule |
|--------|-------|--------|-------------|
| `queryObservations(filters)` | DataQueryFilters | `ObservationVO[]` | Chỉ truy vấn dữ liệu có provenance |
| `getDataQuality(datasetId)` | datasetId | `DataQualityVO` | Điểm chất lượng ≥ 70 |
| `getCoverage(datasetId)` | datasetId | `CoverageVO` | Độ phủ theo kỳ |

### 6.2 Application Service

| Service | Methods |
|---------|---------|
| `HistoricalDataApplicationService` | `queryHistoricalData(request: DataQueryRequest): DataQueryResponse` |

---

## 7. Domain events visible on screen

| Event | Screen effect |
|-------|---------------|
| `DataQueryExecuted` | Hiển thị kết quả truy vấn (bảng observation) |
| `DataQualityAlert` | Cảnh báo chất lượng dữ liệu thấp |
| `CoverageGapDetected` | Cảnh báo khoảng trống độ phủ |
