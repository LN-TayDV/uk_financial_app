# DAT-101 — Domain Design

## 1. Bounded Context & Sub-domain
| Field | Value |
|---|---|
| Bounded Context | Data Governance (DAT) |
| Sub-domain | Source Connection Configuration |
| Sub-domain Type | Supporting |
| Business Logic Pattern | Transaction Script |
| Architecture | Layered (FE Vue-TS + BE Django DDD) |
| Screen mapping | `SET-DAT-01` (settings hub) → DAT-101 |

## 2. Domain Events
| Event | Description |
|---|---|
| `SourceConnectionUpdated` | Source connection configuration was saved |
| `LoadRunStarted` | Manual load run triggered |
| `LoadRunCompleted` | Scheduled or manual load run finished |
| `LoadRunFailed` | Load run encountered errors |

## 3. Core Domain Concepts
| Concept | Description | Consistent with parent |
|---|---|---|
| `KenhNap` | Data load channel (manual vs scheduled) | — |
| `LichNap` | Cron schedule for automatic loading | — |
| `SourceSystem` | Source system type: BCTC_INTERNAL, BANK_FEED, AR_AP, EXCEL, API_PARTNER | — |
| `ChannelStatus` | Channel state: ACTIVE, DISABLED, ERROR | — |
| `LastSuccessAt` | Timestamp of last successful load | — |
| `LoadFrequency` | Load cadence: Manual, Daily, Weekly, Monthly, CustomCron | — |

## 4. Value Objects

### SourceSystem
```typescript
enum SourceSystem {
  BCTCInternal = 1,   // BCTC nội bộ (Excel/manual)
  BankFeed = 2,        // Open Banking API
  ARAPInternal = 3,   // AR/AP kế toán nội bộ
  ExcelImport = 4,     // Excel bulk
  ApiPartner = 5,      // Đối tác API
}
```

### ChannelStatus
```typescript
enum ChannelStatus {
  Active = 1,
  Disabled = 2,
  Error = 3,
}
```

### LoadFrequency
```typescript
enum LoadFrequency {
  Manual = 1,
  Daily = 2,
  Weekly = 3,
  Monthly = 4,
  CustomCron = 5,
}
```

### SourceConnection
```typescript
interface SourceConnectionDTO {
  id: string;
  sourceSystem: SourceSystem;
  displayName: string;
  status: ChannelStatus;
  lastSuccessAt: string | null;
  lastErrorAt: string | null;
  frequency: LoadFrequency;
  cronExpression?: string;
  updatedAt: string;
}

interface UpdateSourceConnectionDTO {
  sourceSystem: SourceSystem;
  displayName: string;
  frequency: LoadFrequency;
  cronExpression?: string;
  enabled: boolean;
}
```

## 5. Entity & Aggregate Root

### SourceConnectionConfig (Aggregate Root)

> System-wide source connection configuration. Controls how data flows from external systems into the DAT layer.

```typescript
class SourceConnectionConfig {
  id: string;
  sourceSystem: SourceSystem;
  displayName: string;
  status: ChannelStatus;
  frequency: LoadFrequency;
  cronExpression?: string;
  lastSuccessAt?: string;
  lastErrorAt?: string;
  errorCount: number;
  updatedAt: string;
  updatedBy: string;

  // Methods
  isActive(): boolean;
  isStale(): boolean;
  recordSuccess(): void;
  recordError(): void;
  autoDisableIfThreshold(): void; // BR-DAT-103
}
```

## 6. Business Rules & Invariants

| ID | Rule | Severity |
|---|---|---|
| BR-DAT101-001 | Cron must be outside business hours: >= 18:00 or <= 06:00 | WARNING |
| BR-DAT101-002 | Manual load requires a reason (stored in audit log) | WARNING |
| BR-DAT101-003 | If error count > 3 consecutive → auto-disable channel + notify QTV | WARNING |

## 7. Domain State (LOCKED scenario)

| State | Description |
|---|---|
| `INITIAL` | Page loaded |
| `LOADING` | Fetching source list |
| `LOADED` | Form displayed |
| `DIRTY` | User changed config |
| `SAVING` | PUT in-flight |
| `RUNNING` | Manual load run in progress |
| `ERROR` | Save or load error |

## 8. Domain Service
```typescript
// TypeScript signatures
interface LoadRunResult {
  success: boolean;
  sourceId: string;
  rowsLoaded: number;
  errors: string[];
  startedAt: string;
  completedAt: string;
}

interface IIntegrationService {
  getSources(): Promise<SourceConnectionDTO[]>;
  updateSource(id: string, dto: UpdateSourceConnectionDTO): Promise<SourceConnectionDTO>;
  runNow(sourceId: string, reason?: string): Promise<LoadRunResult>;
  getHistory(query: { source?: string; from?: string; to?: string }): Promise<LoadRunDTO[]>;
}
```

## 9. Data Lineage

```
DAT-101: SourceConnectionConfig
  ├─ SourceSystem = BCTCInternal → DAT-002 (BCTC import)
  ├─ SourceSystem = BankFeed → DAT-003 (Open Banking sync)
  ├─ SourceSystem = ARAPInternal → DAT-004 (AR/AP import)
  ├─ SourceSystem = ExcelImport → DAT-006 (bulk history)
  └─ SourceSystem = ApiPartner → Partner API → DAT layer

Scheduled runs:
  Cron job → IIntegrationService.runNow()
    └─ SourceConnectionConfig.autoDisableIfThreshold()
        └─ QTV notification if disabled
```

## §6.1 Screen Item Traceability
> Deferred — DAT-101 SPEC.md not yet created.

## §6.2 Domain Traceability Summary
> DAT-101 is the adapter layer for data ingestion. It configures how external data sources connect and schedule loads into the DAT layer.

## §6.3 I18N Key Coverage
> Deferred — DAT-101 SPEC.md not yet created.

## 10. Service Algorithm Index
| ALGO-ID | Method | Input | Output | File |
|---|---|---|---|---|
| ALGO-DAT101-001 | getSources | — | SourceConnectionDTO[] | fn.ctx/dat/ |
| ALGO-DAT101-002 | updateSource | id, UpdateSourceConnectionDTO | SourceConnectionDTO | fn.ctx/dat/ |
| ALGO-DAT101-003 | runNow | sourceId, reason | LoadRunResult | fn.ctx/dat/ |
| ALGO-DAT101-004 | getHistory | query | LoadRunDTO[] | fn.ctx/dat/ |
| ALGO-DAT101-005 | autoDisableIfThreshold | sourceId | void | fn.ctx/dat/ |
