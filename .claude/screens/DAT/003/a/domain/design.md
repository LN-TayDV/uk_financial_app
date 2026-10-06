# DAT-003 — Domain Design

## 1. Bounded Context & Sub-domain
| Field | Value |
|---|---|
| Bounded Context | Data Governance (DAT) |
| Sub-domain | Bank Cash Import |
| Sub-domain Type | Supporting |
| Business Logic Pattern | Transaction Script |
| Architecture | Layered (FE Vue-TS + BE Django DDD) |
| Screen mapping | `04-nguon-du-lieu.md` (parent) |

## 2. Domain Events
| Event | Description |
|---|---|
| `BankStatementImported` | Bank statement data was imported from CSV/JSON |
| `BankStatementSynced` | Bank data was fetched via Open Banking API |
| `BankStatementPublished` | Bank data was published as draft |

## 3. Core Domain Concepts
| Concept | Description | Consistent with parent |
|---|---|---|
| `accountId` | Bank account identifier in the system. Loaded from SET-CF-01 | SET-CF-01 |
| `TenNganHang` | Bank name: VCB, TCB, BIDV... Loaded from SET-CF-01 | SET-CF-01 |
| `SoTaiKhoan` | Bank account number. Unique per accountId | — |
| `SoDu` | Account balance at asOf date. Unit: VND | — |
| `asOf` | Statement date. If > 2 days ago → Stale rule triggers | — |
| `totalAvailable` | Sum of SoDu across all bank accounts. Used for CF-01 header KPI | — |
| `txnDate` | Transaction date from bank statement | — |
| `NoiDung` | Transaction description | — |
| `SoTienThu` | Credit/inflow amount | — |
| `SoTienChi` | Debit/outflow amount | — |
| `SoDuSauGD` | Running balance after each transaction | — |
| `NguonSo` | Source badge: Import (file) or Feed (Open Banking API) | — |
| `LechBctcNh` | % deviation: |TIEN_BCTC - totalAvailable| / TIEN_BCTC x 100% | DAT-002 |

## 4. Value Objects

### BankBalance
```typescript
interface BankBalanceDTO {
  accountId: string;
  tenNganHang: string;
  soTaiKhoan: string;
  soDu: number;           // VND
  asOf: string;           // ISO date
  totalAvailable: number;
  nguonSo: 'IMPORT' | 'FEED';
}
```

### BankTransaction
```typescript
interface BankTransactionDTO {
  accountId: string;
  txnDate: string;        // ISO date
  noiDung: string;
  soTienThu: number;
  soTienChi: number;
  soDuSauGD: number;
}
```

### ReconciliationResult
```typescript
interface ReconciliationResult {
  bctcCash: number;
  totalAvailable: number;
  lechBctcNh: number;    // percentage
  exceedsThreshold: boolean;
  threshold: number;     // from SET-DATA-03
}
```

## 5. Entity & Aggregate Root

### BankAccount (Aggregate Root)

> Represents a single bank account's cash position. Aggregated into totalAvailable for CF-01.

```typescript
class BankAccount {
  accountId: string;
  tenNganHang: string;
  soTaiKhoan: string;
  soDu: number;
  asOf: string;           // ISO date
  nguonSo: 'IMPORT' | 'FEED';
  status: 'DRAFT' | 'CERTIFIED';
  lastSyncAt: string;
  transactions: BankTransaction[];

  // Methods
  isStale(thresholdDays: number): boolean;
  getRunningBalance(): number;
}
```

## 6. Business Rules & Invariants

| ID | Rule | Severity |
|---|---|---|
| BR-DAT003-001 | File JSON/CSV must match bank_cash.json schema (V-BANK-01) | CRITICAL |
| BR-DAT003-002 | SoDu >= 0 (balance cannot be negative) (V-BANK-02) | CRITICAL |
| BR-DAT003-003 | asOf <= today (V-BANK-03) | CRITICAL |
| BR-DAT003-004 | Sum of all account balances = totalAvailable (V-BANK-04) | CRITICAL |
| BR-DAT003-005 | Each transaction: SoDuSauGD = SoDuTruocGD + SoTienThu - SoTienChi (V-BANK-05) | CRITICAL |
| BR-DAT003-006 | LechBctcNh > NguongLech (SET-DATA-03) → warn banner "Lệch BCTC-NH {x}%" | WARNING |
| BR-DAT003-007 | (today - asOf) > StaleThreshold → TrangThaiO = "Stale" on DATA-01 NH cell | WARNING |
| BR-DAT003-008 | Open Banking sync requires MaAPI configured in SET-CF-01 | CRITICAL |

### Reconciliation Check
```
LechBctcNh = |TIEN_BCTC - totalAvailable| / TIEN_BCTC x 100%

IF LechBctcNh > NguongLech (SET-DATA-03):
    → Banner "Lệch BCTC-NH {x}%" (yellow)
    → DATA-01 NH cell = WARNING
```

### Stale Rule
```
IF (today - asOf) > StaleThreshold (SET-DATA-03):
    → TrangThaiO = "Stale"
    → DATA-01 NH cell = Stale badge
```

## 7. Domain State (LOCKED scenario)

| State | Description |
|---|---|
| `INITIAL` | Page loaded, no data |
| `IMPORTING` | File being parsed |
| `SYNCING` | Open Banking API call in-flight |
| `PREVIEW` | Grid displayed with balances + transactions + reconciliation |
| `RECONCILED` | Reconciliation computed, warn banner shown if deviation |
| `PUBLISHING` | POST `/data/bank/publish-draft` in-flight |
| `ERROR` | Validation or sync error |
| `CERTIFIED` | Read-only — must reopen GOV |

## 8. Domain Service
```typescript
// TypeScript signatures
interface BankBalanceQuery { periodId?: string }
interface TransactionQuery { accountId: string; fromDate?: string; toDate?: string }
interface ImportBankCommand {
  accountId: string;
  fileContent: string;   // CSV or JSON
  asOf: string;
}
interface ImportResult {
  success: boolean;
  rowCount: number;
  errors: ValidationErrorDTO[];
}
interface SyncCommand {
  accountIds: string[];
}
interface SyncResult {
  success: boolean;
  syncedAccounts: string[];
  failedAccounts: string[];
  errors: string[];
}
interface PublishDraftCommand { periodId?: string }

interface IBankCashService {
  getBalances(query: BankBalanceQuery): Promise<BankBalanceDTO[]>;
  getTransactions(query: TransactionQuery): Promise<BankTransactionDTO[]>;
  importBank(cmd: ImportBankCommand): Promise<ImportResult>;
  syncBank(cmd: SyncCommand): Promise<SyncResult>;
  publishDraft(cmd: PublishDraftCommand): Promise<PublishResult>;
  reconcileWithBCTC(): Promise<ReconciliationResult>;
}
```

## 9. Data Lineage

```
DAT-003: BankAccount[]
  ├─ accountId, tenNganHang → SET-CF-01 (bank account master)
  ├─ NguonSo = Feed → Open Banking API
  ├─ NguonSo = Import → CSV/JSON file upload
  └─ Published bank data → DAT-001 NH cell (DU)
      ├─ CAS-001 (cash flow statement)
      ├─ CAS-002 (cash forecast)
      ├─ CAS-101 (LanDongBoCuoi)
      └─ CF-01 (bank cash position)

Cash reconciliation:
  DAT-003.totalAvailable ↔ DAT-002.BCTC.TIEN
    └─ DAT-103.nguongLechTienBctcNh (deviation threshold)
        └─ CF-01 deviation banner if exceeded
```

## §6.1 Screen Item Traceability
> Deferred — DAT-003 SPEC.md not yet created.

## §6.2 Domain Traceability Summary
> DAT-003 provides cash position data for CF-01 and cash flow forecasting in CAS-001/CAS-002. Reconciliation with BCTC (DAT-002) ensures data consistency. LanDongBoCuoi timestamp is maintained for staleness detection.

## §6.3 I18N Key Coverage
> Deferred — DAT-003 SPEC.md not yet created.

## 10. Service Algorithm Index
| ALGO-ID | Method | Input | Output | File |
|---|---|---|---|---|
| ALGO-DAT003-001 | getBalances | BankBalanceQuery | BankBalanceDTO[] | fn.ctx/dat/ |
| ALGO-DAT003-002 | getTransactions | TransactionQuery | BankTransactionDTO[] | fn.ctx/dat/ |
| ALGO-DAT003-003 | importBank | ImportBankCommand | ImportResult | fn.ctx/dat/ |
| ALGO-DAT003-004 | syncBank | SyncCommand | SyncResult | fn.ctx/dat/ |
| ALGO-DAT003-005 | publishDraft | PublishDraftCommand | PublishResult | fn.ctx/dat/ |
| ALGO-DAT003-006 | reconcileWithBCTC | — | ReconciliationResult | fn.ctx/dat/ |
| ALGO-DAT003-007 | validateTransactionRow | BankTransactionDTO | ValidationErrorDTO[] | fn.ctx/dat/ |
