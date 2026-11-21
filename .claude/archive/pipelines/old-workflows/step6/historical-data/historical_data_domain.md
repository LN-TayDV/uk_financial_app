# Historical Data Domain Model

## Overview
The historical data domain manages the storage, retrieval, and governance of historical financial data used by both Investment Portfolio Management and Corporate Financial Management systems. It includes transactional historical data (e.g., cash flows, positions, orders), time-series analytical data (e.g., metrics over time), and reference data (e.g., source system configurations, import logs).

This domain supports:
- Historical data import from various source systems (bank feeds, ERP, Excel, manual entry)
- Data validation, deduplication, correction, and versioning
- Historical data storage and retrieval for analytics and reporting
- Historical data governance (provenance, audit trail, access control)
- Computation of historical metrics and time-series analysis

## Key Entities

### 1. HistoricalDataPoint (Aggregate Root)
Represents a single historical data fact (e.g., a cash flow transaction, a position snapshot, an order event).

| Field | Type | Validation | Description |
|---|---|---|---|
| id | UUID | PK, auto | Unique identifier |
| dataSourceId | UUID | FK → SourceConnection | Source of the data |
| dataType | DataType | required | Type of data (TRANSACTION, POSITION, ORDER, etc.) |
| entityId | UUID | optional | Reference to the parent entity (e.g., accountId, portfolioId, securityId) |
| periodId | PeriodId | required | Period to which this data point belongs |
| value | HistoricalValue | required | The actual value (amount, quantity, price, etc.) |
| metadata | HistoricalMetadata | optional | Additional context (e.g., transaction reference, description) |
| isCorrected | boolean | default false | Indicates if this is a corrected version |
| correctedBy | UUID | optional | UUID of the correcting data point |
| createdAt | datetime | required | Timestamp of data creation |
| createdBy | UUID | required | User or system that created the data |
| updatedAt | datetime | auto | Last update timestamp |
| updatedBy | UUID | auto | Last updating user/system |

**Invariants:**
- If `isCorrected = true`, then `correctedBy` must point to a valid HistoricalDataPoint.
- `periodId` must be within the valid historical horizon defined by the PeriodSpineConfig.

### 2. TimeSeriesSnapshot (Aggregate Root)
Represents a snapshot of a time series metric at a specific point in time (used for analytical workloads).

| Field | Type | Validation | Description |
|---|---|---|---|
| id | UUID | PK, auto | Unique identifier |
| metricId | UUID | FK → MetricDefinition | The metric being measured |
| periodId | PeriodId | required | Period of the snapshot |
| value | number | required | The metric value |
| isCertified | boolean | required | Whether the period is certified (per GOV-001) |
| createdAt | datetime | required | Timestamp of snapshot creation |
| createdBy | UUID | required | User or system that created the snapshot |

**Relationships:**
- Belongs to a MetricDefinition (which defines the metric formula, unit, etc.)
- Multiple snapshots form a time series for a given metric.

### 3. LoadRun (Aggregate Root)
Represents a historical data import or load execution.

| Field | Type | Validation | Description |
|---|---|---|---|
| id | UUID | PK, auto | Unique identifier |
| sourceConnectionId | UUID | FK → SourceConnection | Source of the data |
| loadType | LoadType | required | Type of load (FULL, INCREMENTAL, REFRESH) |
| startedAt | datetime | required | Start timestamp |
| completedAt | datetime | optional | End timestamp |
| status | LoadStatus | required | Current status (PENDING, RUNNING, SUCCESS, FAILED) |
| rowsProcessed | number | default 0 | Number of data points processed |
| rowsFailed | number | default 0 | Number of data points that failed validation |
| errorLog | string | optional | Serialized error log |
| createdAt | datetime | required | Timestamp of run creation |
| createdBy | UUID | required | User or system that initiated the run |

**Invariants:**
- If `status = SUCCESS` or `FAILED`, then `completedAt` must be set.
- `rowsFailed` ≤ `rowsProcessed`.

### 4. SourceConnection (Aggregate Root)
Represents a configured connection to an external data source (from DAT subsystem).

| Field | Type | Validation | Description |
|---|---|---|---|
| id | UUID | PK, auto | Unique identifier |
| sourceSystem | SourceSystem | required | Type of source system (BCTCInternal, BankFeed, etc.) |
| displayName | string | required | Human-readable name |
| status | ChannelStatus | required | Connection status (ACTIVE, DISABLED, ERROR) |
| frequency | LoadFrequency | required | Load frequency (MANUAL, DAILY, etc.) |
| cronExpression | string | optional | Cron expression for scheduled loads (if frequency=CUSTOM) |
| lastSuccessAt | datetime | optional | Last successful load timestamp |
| lastErrorAt | datetime | optional | Last failed load timestamp |
| errorCount | number | auto | Consecutive error count |
| ownerKTT | string | optional | Notification owner (KTT user) |
| allowedSourceSystems | string[] | required | List of allowed source systems for this connection |
| updatedAt | datetime | auto | Last update timestamp |
| updatedBy | UUID | auto | Last updating user/system |

**Relationships:**
- One-to-many with LoadRun (a source connection can have many load runs).

### 5. PeriodSpineConfig (Aggregate Root)
Defines the historical horizon and fiscal year settings (from TSX subsystem).

| Field | Type | Validation | Description |
|---|---|---|---|
| id | UUID | PK, auto | Unique identifier |
| maxHistoryMonths | number | required | Maximum months of historical data to retain |
| maxHistoryYears | number | required | Maximum years of historical data to retain |
| fiscalYearStartMonth | number | required (1-12) | Month that starts the fiscal year |
| allowFutureActual | boolean | default false | Whether to allow actual data in future periods |
| showUncertified | boolean | default false | Whether to display uncertified periods in UI |
| createdAt | datetime | required | Timestamp of creation |
| createdBy | UUID | required | User or system that created the config |
| updatedAt | datetime | auto | Last update timestamp |
| updatedBy | UUID | auto | Last updating user/system |

**Invariants:**
- `maxHistoryMonths` ≥ 0 and ≤ 120 (10 years)
- `maxHistoryYears` ≥ 0 and ≤ 20
- `fiscalYearStartMonth` between 1 and 12
- The effective historical horizon is calculated as: `maxHistoryYears * 12 + maxHistoryMonths` months.

### 6. MetricDefinition (Aggregate Root)
Defines a metric that can be analyzed over time (from TSX subsystem).

| Field | Type | Validation | Description |
|---|---|---|---|
| id | UUID | PK, auto | Unique identifier |
| metricId | string | required | Short code (e.g., #CT30 for ROE) |
| metricName | string | required | Full name (e.g., Return on Equity) |
| formula | string | required | The formula used to calculate the metric |
| unit | Unit | required | Unit of measurement (PERCENT, AMOUNT, RATIO, etc.) |
| dataSource | DataSourceType | required | Source of the base data (BCTC, VAS, MANUAL) |
| isCertifiedBasedOn | boolean | default false | Whether certification depends on GOV-001 |
| createdAt | datetime | required | Timestamp of creation |
| createdBy | UUID | required | User or system that created the definition |

**Relationships:**
- One-to-many with TimeSeriesSnapshot (a metric has many snapshots over time).

## Key Value Objects

### 1. PeriodId
Represents a specific period in time (e.g., 2026-Q2).

| Field | Type | Description |
|---|---|---|
| year | number | Year (e.g., 2026) |
| grain | Grain | Grain of the period (M/Q/Y) |
| label | string | Display label (e.g., "Q2-2026") |

### 2. Grain
Enumeration of time granularity.

| Field | Type | Description |
|---|---|---|
| value | 'M' \| 'Q' \| 'Y' | Month, Quarter, Year |

### 3. HistoricalValue
Represents a historical value with unit and currency.

| Field | Type | Description |
|---|---|---|
| amount | number | Numerical value |
| currency | Currency | Currency code (VND, USD, etc.) |
| unit | Unit | Unit of measurement (AMOUNT, PERCENT, SHARES, etc.) |

### 4. HistoricalMetadata
Additional context for a historical data point.

| Field | Type | Description |
|---|---|---|
| reference | string | Transaction reference (e.g., NAP_001, WIT_002) |
| description | string | Free-form description |
| tags | string[] | Optional tags for categorization |

## Key Enums

### 1. DataType
Type of historical data.

| Value | Description |
|---|---|
| TRANSACTION | Financial transaction (cash flow, bank transaction) |
| POSITION | Holding or position snapshot (e.g., portfolio holdings) |
| ORDER | Securities order (buy/sell) |
| ACCOUNT | Account master data (e.g., bank account details) |
| METRIC | Calculated metric (e.g., ROE, debt-to-equity) |
| REFERENCE | Reference data (e.g., exchange rates, interest rates) |

### 2. SourceSystem
Type of external data source.

| Value | Description |
|---|---|
| BCTCInternal | Internal BCTC system (Excel/manual) |
| BankFeed | Open Banking API |
| ARAPInternal | Internal AR/AP system |
| ExcelImport | Bulk Excel import |
| ApiPartner | Third-party API partner |

### 3. ChannelStatus
Status of a data source connection.

| Value | Description |
|---|---|
| ACTIVE | Connection is active and functioning |
| DISABLED | Connection is temporarily disabled |
| ERROR | Connection is in error state |

### 4. LoadFrequency
Frequency of scheduled data loads.

| Value | Description |
|---|---|
| MANUAL | Manual load only |
| DAILY | Daily scheduled load |
| WEEKLY | Weekly scheduled load |
| MONTHLY | Monthly scheduled load |
| CUSTOM | Custom cron expression |

### 5. LoadStatus
Status of a data load run.

| Value | Description |
|---|---|
| PENDING | Load scheduled but not started |
| RUNNING | Load is currently executing |
| SUCCESS | Load completed successfully |
| FAILED | Load failed with errors |

### 6. LoadType
Type of data load operation.

| Value | Description |
|---|---|
| FULL | Full reload of all data |
| INCREMENTAL | Incremental load of new/changed data |
| REFRESH | Refresh of existing data (replace) |

### 7. Unit
Unit of measurement for values.

| Value | Description |
|---|---|
| AMOUNT | Monetary amount (with currency) |
| PERCENT | Percentage value |
| RATIO | Ratio value (unitless) |
| SHARES | Number of shares |
| COUNT | Count of items |
| DATE | Date value |

### 8. Currency
Currency code for monetary amounts.

| Value | Description |
|---|---|
| VND | Vietnamese Dong |
| USD | US Dollar |
| EUR | Euro |
| ... | Other currencies as needed |

### 9. DataSourceType
Source of base data for metrics.

| Value | Description |
|---|---|
| BCTC | Base data from BCTC financial statements |
| VAS | Vietnamese Accounting Standard data |
| MANUAL | Manually entered data |
| EXTERNAL | External data provider |

## Relationships

```
SourceConnection (1) ── (n) LoadRun
LoadRun (1) ── (n) HistoricalDataPoint (for imported data)
PeriodSpineConfig (1) ── (n) HistoricalDataPoint (defines valid period range)
PeriodSpineConfig (1) ── (n) TimeSeriesSnapshot (defines valid period range)
MetricDefinition (1) ── (n) TimeSeriesSnapshot
TimeSeriesSnapshot (1) ── (n) HistoricalDataPoint (if storing snapshots as data points)
HistoricalDataPoint (1) ── (n) HistoricalDataPoint (correction chain)
```

## Data Sources and BC References

### Base Data Sources
- **BCTC**: Base financial statements (Balance Sheet, Income Statement, Cash Flow Statement) from the company's ERP or manual entry.
- **VAS**: Vietnamese Accounting Standard adjustments and disclosures.
- **MANUAL**: Manually entered data (e.g., management adjustments, assumptions).
- **EXTERNAL**: External data providers (e.g., market data, economic indicators).

### BC References (from Damodaran)
The following Damodaran Base Components (BCs) are referenced in the historical data domain:

| BC | Description | Usage |
|---|---|---|
| BC-1 | Data Sources | Referenced in DAT-101a for source systems |
| BC-3 | Time Spine | Used in TSX subsystem for period definitions, CAGR, TTM |
| BC-5 | Performance KPIs | Used in TSX subsystem for Δ QoQ, Δ YoY metrics |
| BC-14 | Portfolio NAV / Liquidity | Referenced in CAS subsystem for cash flow forecasting and position valuation |

## Historical Data Governance

### 1. Data Validation
- Each HistoricalDataPoint must pass validation rules based on its dataType and sourceSystem.
- Validation includes data type checks, range checks, referential integrity (e.g., entityId exists), and duplication checks.

### 2. Deduplication
- HistoricalDataPoints are deduplicated based on a composite key: (dataSourceId, dataType, entityId, periodId, value.hash).
- Duplicates are flagged and handled according to the data governance policy (e.g., keep latest, merge, or reject).

### 3. Corrections and Versioning
- When a historical data point is found to be incorrect, a new HistoricalDataPoint is created with `isCorrected = true` and `correctedBy` pointing to the original.
- The original record is retained for audit trail.
- Correction records must be approved by an authorized user (KTT or QTV).

### 4. Provenance and Audit Trail
- Each HistoricalDataPoint records its source (dataSourceId), creator (createdBy), and timestamp (createdAt).
- LoadRun records provide provenance for bulk imports: which source connection, when it ran, and how many rows were processed.
- The system maintains an immutable audit trail of all changes to historical data.

### 5. Access Control
- Access to historical data is governed by user roles (KTT, CFO, QTV, GD) and data sensitivity.
- Certain historical data (e.g., unpublished forecasts) may be restricted to specific roles.

## Integration with Analytical Systems

### Time Series Analytics (TSX Subsystem)
- The TSX subsystem reads HistoricalDataPoint data (specifically of dataType = METRIC) and organizes it into TimeSeriesSnapshot objects for efficient analytical querying.
- The PeriodSpineConfig defines the historical horizon (how far back to load) and the fiscal year settings.
- Metrics are defined in MetricDefinition entities, which specify the formula, unit, and data source.

### Cash Flow and Position Reporting (ACC and CAS Subsystems)
- The ACC subsystem uses HistoricalDataPoint of dataType = TRANSACTION to build CashFlowStatement entities.
- The CAS subsystem uses HistoricalDataPoint of dataType = POSITION to build CashPosition entities (for bank account positions) and of dataType = TRANSACTION to build BankTransaction entities.
- Historical forecast scenarios (CAS-102) are stored as HistoricalDataPoint of dataType = METRIC (for the forecast metric values) or as a separate ForecastScenario entity.

### Order and Portfolio Management (ORD and PFL Subsystems)
- The ORD subsystem uses HistoricalDataPoint of dataType = ORDER to track order history and execution.
- The PFL subsystem uses HistoricalDataPoint of dataType = POSITION to track portfolio holdings over time and of dataType = TRANSACTION to track transaction history (buys/sells).

## Implementation Considerations

### Storage
- Historical data should be stored in a centralized historical data warehouse or data lake for efficient querying and analytics.
- Hot/warm/cold storage tiers can be used based on data age and access frequency.

### Performance
- Indexing on (dataSourceId, dataType, entityId, periodId) is critical for efficient retrieval.
- Partitioning by periodId (e.g., monthly partitions) can improve query performance for historical ranges.

### Security
- Encryption at rest and in transit for sensitive historical data.
- Role-based access control (RBAC) for data access and modification.

### Data Quality
- Automated data quality checks during import (validation rules, duplication detection).
- Data quality dashboards to monitor data freshness, error rates, and completion rates.

## Conclusion
The historical data domain provides a unified foundation for storing, managing, and accessing historical financial data across both business systems. By standardizing on entities like HistoricalDataPoint and TimeSeriesSnapshot, and enforcing data governance principles, the system ensures data integrity, traceability, and usability for analytics, reporting, and decision-making.
