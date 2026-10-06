# GOV-001 — Domain Design

> **Bounded Context**: GOV (Governance)
> **Sub-domain**: Tax Compliance & Legal Control (Core)
> **Screen mapping**: GOV-001 (parent) → GOV-001a (Tax Status Dashboard) → GOV-001b (Legal Status Dashboard) / GOV-001c (Audit Trail)
> **Policy Sources**: TT 111/2013/TT-BTC (TNCN Securities) · TT 78/2014/TT-BTC (TNCN general) · VBHN_2015 (TNDN/CIT) · VAT Law 2008 + TT 219/2013/TT-BTC (VAT) · ND 91/2019/ND-CP (Transfer Pricing)
> **Damodaran Refs**: BC-3 (tamper-evident audit trail) · BC-4 (WACC & cost of capital) · BC-5 (Portfolio analytics)
> **Aggregate Root**: `TaxDocument` · **Entity**: `LegalContract`, `PolicyDocument`

---

## 1. Bounded Context & Sub-domain

| Field | Value |
|---|---|
| Bounded Context | GOV (Governance) |
| Sub-domain | Tax Compliance & Legal Control |
| Sub-domain Type | Core |
| Business Logic Pattern | Domain Model |
| Architecture | Ports & Adapters |
| Screen mapping | GOV-001 (hub) → GOV-001a (Tax Status) → GOV-001b (Legal Status) · GOV-001c (Audit Trail) |
| Child screens | GOV-001b (Legal Contract Checklist) · GOV-001c (Audit Trail) |

---

## 2. Domain Events

| Event | Description |
|---|---|
| `TaxDocumentPending` | A tax document was created with PENDING certification status. Triggered when a tax computation is completed but not yet certified/stamped. |
| `TaxDocumentCertified` | A tax document received CERT status (signed + stamped). Consumers: BCTC final lock (DAT), WACC paramHash update (CFN-101), Portfolio snapshot (PFL). |
| `TaxDocumentLocked` | Tax document reached LOCKED state (reporting period closed). Immutable. |
| `TaxDocumentArchived` | Tax document archived after period closure. |
| `LegalContractPending` | Legal contract status set to PENDING (awaiting signature/stamp). |
| `LegalContractCertified` | Legal contract fully executed and certified. |
| `PolicyDocumentUpdated` | Internal policy document updated (version increment). |
| `AuditTrailAppended` | New audit entry recorded for any domain state change. |
| `CertificationGatePassed` | All CERT-required documents for a period passed. Unlocks BCTC finalization (DAT). |
| `CertificationGateFailed` | One or more required documents remain PENDING. Blocks BCTC finalization. |

---

## 3. Core Domain Concepts

| Concept | Description | Consistent with |
|---|---|---|
| `TaxDocument` | Aggregate Root — tracks tax computation and certification lifecycle for a specific tax type within a reporting period. Identity: taxDocId = "{TaxType}-{periodId}-{version}". | domain/model/TaxDocument |
| `LegalContract` | Entity — tracks legal contract lifecycle (draft → pending → certified → locked). Identity: contractId. | domain/model/LegalContract |
| `PolicyDocument` | Entity — tracks internal policy documents (policy, SOP, governance). Identity: policyId. | domain/model/PolicyDocument |
| `CertStatus` | Enum: PENDING (awaiting signature/stamp), CERTIFIED (signed + stamped, immutable), LOCKED (period closed), ARCHIVED (archived). | SPEC.md |
| `TaxType` | Enum: TNDN (CIT), TNCN (PIT), VAT. Determines which computation algorithm applies. | SPEC.md |
| `RiskLevel` | Enum: LOW, MEDIUM, HIGH, CRITICAL. Computed per document based on overdue days and amount. | SPEC.md |
| `TaxPeriod` | Value Object identifying the fiscal period for tax computation (e.g., "2026-Q2" for TNDN quarterly, "2026-06" for VAT monthly). | ReportingPeriod spine |
| `TaxAmount` | Value Object: grossAmount, taxAmount, netAmount, currency (VND). Computed per TaxType algorithm. | TT 111/2013 §11.b.2 · VBHN_2015 §10 |
| `CertifyCommand` | Command to transition PENDING document to CERTIFIED. Guarded by role (KTT/QTV), document completeness, and no overdue dependencies. | SPEC.md |
| `WACCParamHash` | SHA-256 hash of WACC inputs (Rf, Rm-Rf, Beta, D/V, Rd, T) at cert time. CERT triggers WACC paramHash update for CFN-101. | CFN-101 · BC-4 |
| `AuditEntry` | Immutable log entry: actor, action, timestamp, before/after state. Sourced from GET /api/gov/audit-trail. | SPEC.md |

---

## 4. Value Objects

### TaxDocumentId

| Field | Type | Invariant |
|---|---|---|
| value | string | Format: "{TaxType}-{periodId}-{version}", e.g., "TNDN-2026-Q2-v1". Uniqueness enforced. |

### TaxPeriod

| Field | Type | Invariant |
|---|---|---|
| periodId | string | From ReportingPeriod spine, e.g., "2026-Q2" |
| taxType | TaxType | Determines filing frequency (TNDN: quarterly, VAT: monthly, TNCN: monthly/event-driven) |
| dueDate | Date | Per Vietnamese tax calendar: TNDN Q deadline = 30th day after quarter end; VAT monthly = 20th; TNCN = 10th |
| filingStatus | string | "on_time" / "late" / "overdue" |

### TaxAmount

| Field | Type | Invariant |
|---|---|---|
| grossAmount | number | Revenue / proceeds before tax |
| taxAmount | number | Computed tax per TaxType algorithm |
| netAmount | number | grossAmount - taxAmount |
| currency | string | Fixed: "VND" |
| computationBasis | string | Legal basis, e.g., "VBHN_2015 §10" for TNDN, "TT 111/2013 §11.b.2" for TNCN Securities |

### TaxComputationResult

| Field | Type | Invariant |
|---|---|---|
| taxType | TaxType | TNDN / TNCN / VAT |
| periodId | string | Reporting period |
| taxAmount | number | Computed tax amount |
| effectiveRate | number | taxAmount / grossAmount (for display) |
| computationBasis | string | Legal reference |
| computationDate | Date | When computed |
| computedBy | string | Actor |

### ContractParty

| Field | Type | Invariant |
|---|---|---|
| partyType | string | "counterparty" / "internal" |
| name | string | Legal entity name |
| taxId | string | MST of counterparty (if applicable) |
| role | string | "vendor" / "customer" / "partner" / "employee" |

### AuditEntry

| Field | Type | Invariant |
|---|---|---|
| id | string | UUID |
| timestamp | Date | ISO 8601 |
| actorId | string | User who performed action |
| actorName | string | Display name |
| action | string | "CERTIFY" / "LOCK" / "ARCHIVE" / "UPDATE" / "UNLOCK" |
| documentType | string | "TaxDocument" / "LegalContract" / "PolicyDocument" |
| documentId | string | Target document identifier |
| beforeState | string | JSON serialized state before action |
| afterState | string | JSON serialized state after action |
| reason | string | Optional free-text reason |

---

## 5. Entity & Aggregate Root

### TaxDocument (Aggregate Root)

| Field | Type | Validation | Description |
|---|---|---|---|
| taxDocId | string | PK, required, format "{TaxType}-{periodId}-{version}" | Business identity |
| taxType | TaxType | required | TNDN / TNCN / VAT |
| periodId | string | required, from ReportingPeriod spine | "2026-Q2" |
| periodLabel | string | computed | "Q2/2026" |
| status | CertStatus | required | PENDING / CERTIFIED / LOCKED / ARCHIVED |
| taxAmount | TaxAmount | required when status != PENDING | Computed tax result |
| computationBasis | string | required | Legal reference (TT 111/2013, VBHN_2015, VAT Law) |
| riskLevel | RiskLevel | required | Computed from overdue days and amount |
| certifierId | string | conditional (required if CERTIFIED) | KTT user id |
| certifierName | string | conditional (required if CERTIFIED) | Display name |
| certifiedAt | Date | conditional (required if CERTIFIED) | ISO 8601 |
| signedDocRef | string | conditional | Reference to signed/stamped document |
| stampDate | Date | conditional | Date of stamp |
| dueDate | Date | required | Per Vietnamese tax calendar |
| overdueDays | number | computed | Calendar days past dueDate (0 if not overdue) |
| waccParamHash | string | required (CERTIFIED) | WACC paramHash at cert time (from CFN-101) |
| dataHash | string | required (CERTIFIED) | SHA-256 of source data at cert time |
| lockedAt | Date | conditional (required if LOCKED) | When period was closed |
| version | number | auto-increment | Version per cert action |

**Lifecycle:**
```
PENDING (initial, computed, awaiting signature/stamp)
  → CERTIFIED (via CertifyCommand: signed + stamped)
  → LOCKED (via LockCommand: reporting period closed)
  → ARCHIVED (via ArchiveCommand: after period closure)

PENDING → CERTIFIED → LOCKED → ARCHIVED
```

**Invariant:**
- CERTIFIED tax documents are immutable — cannot be changed without reopen
- taxAmount must match FormulaCatalog computation for the same period
- overdueDays computed from dueDate; riskLevel derived from overdueDays
- WACC paramHash captured at CERT time (tamper-evident, linked to CFN-101)
- CERT triggers downstream: BCTC lock (DAT), WACC paramHash update (CFN-101), Portfolio snapshot (PFL)

### LegalContract (Entity)

| Field | Type | Validation | Description |
|---|---|---|---|
| contractId | string | PK, required | UUID or business ID |
| contractType | string | required | "service_agreement" / "loan" / "lease" / "employment" / "partnership" |
| contractTitle | string | required | Display title |
| parties | ContractParty[] | required, min 2 | Counterparties |
| effectiveDate | Date | required | Start date |
| expirationDate | Date | optional | End date |
| value | number | required | Contract value in VND |
| currency | string | fixed: "VND" | — |
| status | CertStatus | required | PENDING / CERTIFIED / LOCKED |
| riskLevel | RiskLevel | required | Computed from expiration and value |
| signedDate | Date | conditional | Date signed |
| stampRef | string | conditional | Stamp reference |
| certifierId | string | conditional | Who certified |
| certifierName | string | conditional | Display name |
| certifiedAt | Date | conditional | ISO 8601 |
| overdueDays | number | computed | Days past expirationDate (0 if not expired) |

**Lifecycle:**
```
DRAFT → PENDING (submitted) → CERTIFIED (executed) → LOCKED (period closed)
```

### PolicyDocument (Entity)

| Field | Type | Validation | Description |
|---|---|---|---|
| policyId | string | PK, required | UUID |
| policyType | string | required | "accounting_policy" / "SOP" / "governance" / "transfer_pricing" |
| title | string | required | Display title |
| version | string | required, format "v{n}" | "v1", "v2", etc. |
| effectiveDate | Date | required | Effective date |
| approvedBy | string | required | Approver name |
| approvedAt | Date | required | Approval timestamp |
| status | CertStatus | required | CERTIFIED / LOCKED |
| certifiedAt | Date | conditional | When approved |
| fileRef | string | optional | Reference to uploaded document |

### Enums

#### TaxType

| Value | i18n | Tax | Legal Basis | Rate | Filing Frequency |
|---|---|---|---|---|---|
| TNDN | Thuế TNDN | Corporate Income Tax | VBHN_2015 §10 | 20% standard | Quarterly (by 30th day after quarter end) |
| TNCN | Thuế TNCN | Personal Income Tax | TT 111/2013/TT-BTC §11.b.2 | 0.1% gross proceeds | Event-driven (per SELL transaction) · Monthly |
| VAT | Thuế GTGT | Value Added Tax | VAT Law 2008 + TT 219/2013 | 10% standard (0% / 5% / 10%) | Monthly (by 20th) |

#### CertStatus

| Value | i18n | Description |
|---|---|---|
| PENDING | Chờ chứng nhận | Computed, awaiting signature/stamp |
| CERTIFIED | Đã chứng nhận | Signed + stamped, immutable for period |
| LOCKED | Đã khóa | Period closed, fully locked |
| ARCHIVED | Đã lưu trữ | Archived after period closure |

#### RiskLevel

| Value | i18n | Description | Computation |
|---|---|---|---|
| LOW | Thấp | On time, no issues | overdueDays = 0 AND status = CERTIFIED |
| MEDIUM | Trung bình | Slightly overdue or complex | 0 < overdueDays <= 30 |
| HIGH | Cao | Significantly overdue | 30 < overdueDays <= 90 |
| CRITICAL | Nghiêm trọng | Critical overdue or large amount | overdueDays > 90 OR taxAmount > threshold |

---

## 6. Business Rules & Invariants

| Rule ID | Statement | Severity | Legal Basis |
|---|---|---|---|
| GOV-TX-01 | TNDN taxAmount = grossRevenue × 0.20 (20% standard rate per VBHN_2015 §10) | MUST | VBHN_2015 §10 |
| GOV-TX-02 | TNCN (Securities) taxAmount = grossProceeds × 0.001 (0.1% per SELL transaction per TT 111/2013 §11.b.2) | MUST | TT 111/2013 §11.b.2 |
| GOV-TX-03 | VAT taxAmount = taxableAmount × rate (0%, 5%, or 10% per VAT Law 2008 + TT 219/2013) | MUST | VAT Law 2008 · TT 219/2013 |
| GOV-TX-04 | TNDN due date = 30 days after quarter end (Q1: Apr 30, Q2: Jul 30, Q3: Oct 30, Q4: Jan 30 next year) | MUST | TT 151/2014/TT-BTC |
| GOV-TX-05 | VAT due date = 20th of following month | MUST | VAT Law 2008 Art. 13 |
| GOV-TX-06 | TNCN due date = 10th of following month (salary); event-driven for securities | MUST | TT 111/2013 Art. 16 |
| GOV-TX-07 | RiskLevel = CRITICAL if overdueDays > 90 OR taxAmount > 1,000,000,000 VND | MUST | Internal policy |
| GOV-TX-08 | RiskLevel = HIGH if 30 < overdueDays <= 90 | MUST | Internal policy |
| GOV-TX-09 | RiskLevel = MEDIUM if 0 < overdueDays <= 30 | MUST | Internal policy |
| GOV-TX-10 | RiskLevel = LOW if overdueDays = 0 AND status = CERTIFIED | MUST | Internal policy |
| GOV-LG-01 | Only role KTT or QTV can execute CertifyCommand on TaxDocument | MUST | GOV-01 |
| GOV-LG-02 | Only role KTT or QTV can execute CertifyCommand on LegalContract | MUST | GOV-01 |
| GOV-LG-03 | LegalContract cannot be CERTIFIED unless all party signatures present | MUST | ND 91/2019/ND-CP |
| GOV-LG-04 | PolicyDocument (transfer_pricing) cannot be CERTIFIED unless TP documentation complete | MUST | ND 2018/2014/ND-CP |
| GOV-GATE-01 | BCTC finalization (DAT) is blocked if any TaxDocument for the period has status != CERTIFIED | MUST | BC-3 audit trail |
| GOV-GATE-02 | Portfolio snapshot (PFL) is triggered on every TaxDocument.CERTIFIED event | MUST | BC-5 integration |
| GOV-GATE-03 | WACC paramHash (CFN-101) is updated when any TaxDocument reaches CERTIFIED | MUST | BC-4 integration |
| GOV-LOCK-01 | TaxDocument transitions to LOCKED when reporting period closes (DAT period lock) | MUST | BC-3 |
| GOV-LOCK-02 | LegalContract transitions to LOCKED when reporting period closes | MUST | BC-3 |
| GOV-LOCK-03 | CERTIFIED documents cannot be modified — must unlock via ReopenCommand | MUST | GOV-06 |

---

## 7. Domain State (LOCKED scenario)

When a TaxDocument or LegalContract reaches LOCKED status:

```
LOCKED document:
  → Immutable: no edits, no deletes
  → TaxDocument: taxAmount frozen, computationBasis frozen, waccParamHash frozen
  → LegalContract: all fields frozen
  → PolicyDocument: all fields frozen
  → BCTC (DAT) is locked at the same time
  → AuditTrail entry recorded with action = "LOCK"

On CERTIFICATION GATE evaluation:
  → Fetch all TaxDocuments where periodId = currentKy
  → If ANY TaxDocument.status != CERTIFIED:
       GOV-GATE-01 blocks BCTC finalization
       Emit CertificationGateFailed event
       Show warning: "KyBaoCao chua duoc cham dut thue cho ky {period}"
  → If ALL TaxDocuments.status == CERTIFIED:
       Emit CertificationGatePassed event
       Unblock BCTC finalization
       Trigger downstream: WACC paramHash update, Portfolio snapshot

On CERT trigger (TaxDocument.CERTIFIED):
  → Fetch current WACC params from SET-CFN-101
  → Compute waccParamHash = SHA-256(sorted(Rf, Rm-Rf, Beta, D/V, Rd, T))
  → Update TaxDocument.waccParamHash
  → Emit WACCParamHashComputed event (CFN-101 consumer)
  → Emit PortfolioSnapshotRequested event (PFL consumer)
  → Emit BCTCLockUpdate event (DAT consumer)

On Reopen (CERTIFIED → PENDING):
  → Verify user role KTT/QTV
  → Verify no downstream CERT depends on this document
  → Transition status → PENDING
  → Clear certifierId, certifierName, certifiedAt
  → Emit AuditTrailAppended with before/after states
  → Downstream consumers receive unlock signal
```

---

## 8. Domain Service

```typescript
// TypeScript signatures

interface ITaxComplianceService {
  // UC-GOV-TX-001: Get tax status for all tax types
  getTaxStatus(query: { periodId: string }): TaxStatusDTO;

  // UC-GOV-TX-002: Get legal status for all contract types
  getLegalStatus(query: { periodId: string }): LegalStatusDTO;

  // UC-GOV-TX-003: Certify a single tax document
  certifyTaxDocument(command: CertifyTaxCommand): CertifyTaxResult;

  // UC-GOV-TX-004: Certify a legal contract
  certifyContract(command: CertifyContractCommand): CertifyContractResult;

  // UC-GOV-TX-005: Compute tax amount for a specific TaxType
  computeTax(command: ComputeTaxCommand): TaxComputationResult;

  // UC-GOV-TX-006: Evaluate certification gate
  evaluateCertGate(query: { periodId: string }): CertGateResult;

  // UC-GOV-TX-007: Lock all documents for a period (called by DAT on period close)
  lockPeriodDocuments(command: LockPeriodCommand): LockPeriodResult;

  // UC-GOV-TX-008: Reopen a certified document
  reopenDocument(command: ReopenDocumentCommand): ReopenResult;
}

interface ITaxComplianceReadService {
  getAuditTrail(query: { periodId: string; documentType?: string }): AuditTrailDTO[];
  getTaxDocuments(query: { periodId: string; taxType?: TaxType }): TaxDocumentDTO[];
  getLegalContracts(query: { periodId: string; status?: CertStatus }): LegalContractDTO[];
  getPolicyDocuments(query: { periodId: string }): PolicyDocumentDTO[];
}

// DTOs

interface TaxStatusDTO {
  periodId: string;
  periodLabel: string;
  taxDocuments: TaxDocumentDTO[];
  gateStatus: 'PASSED' | 'BLOCKED';
  blockedReasons: string[];
  asOf: Date;
}

interface TaxDocumentDTO {
  taxDocId: string;
  taxType: TaxType;
  periodId: string;
  periodLabel: string;
  status: CertStatus;
  taxAmount: TaxAmount;
  computationBasis: string;
  riskLevel: RiskLevel;
  dueDate: Date;
  overdueDays: number;
  certifierId?: string;
  certifierName?: string;
  certifiedAt?: Date;
  waccParamHash?: string;
  signedDocRef?: string;
}

interface LegalStatusDTO {
  periodId: string;
  periodLabel: string;
  contracts: LegalContractDTO[];
  policies: PolicyDocumentDTO[];
  gateStatus: 'PASSED' | 'BLOCKED';
  blockedReasons: string[];
}

interface LegalContractDTO {
  contractId: string;
  contractType: string;
  contractTitle: string;
  parties: ContractParty[];
  effectiveDate: Date;
  expirationDate?: Date;
  value: number;
  status: CertStatus;
  riskLevel: RiskLevel;
  overdueDays: number;
  signedDate?: Date;
  stampRef?: string;
  certifierId?: string;
  certifierName?: string;
  certifiedAt?: Date;
}

interface PolicyDocumentDTO {
  policyId: string;
  policyType: string;
  title: string;
  version: string;
  effectiveDate: Date;
  approvedBy: string;
  approvedAt: Date;
  status: CertStatus;
  certifiedAt?: Date;
}

interface CertifyTaxCommand {
  taxDocId: string;
  signedDocRef?: string;
  stampDate?: Date;
}

interface CertifyTaxResult {
  success: boolean;
  taxDocument: TaxDocumentDTO;
  waccParamHash?: string;
  gateStatus?: 'PASSED' | 'BLOCKED';
  downstreamEvents?: string[];
}

interface CertifyContractCommand {
  contractId: string;
  signedDate: Date;
  stampRef?: string;
}

interface CertifyContractResult {
  success: boolean;
  contract: LegalContractDTO;
}

interface ComputeTaxCommand {
  taxType: TaxType;
  periodId: string;
  grossAmount: number;
  transactionDate?: Date;   // Required for TNCN Securities (per SELL event)
}

interface ComputeTaxResult {
  taxType: TaxType;
  periodId: string;
  grossAmount: number;
  taxAmount: number;
  netAmount: number;
  effectiveRate: number;
  computationBasis: string;
  computationDate: Date;
}

interface CertGateResult {
  periodId: string;
  gateStatus: 'PASSED' | 'BLOCKED';
  taxDocumentsPending: string[];   // taxDocIds not yet CERTIFIED
  contractsPending: string[];      // contractIds not yet CERTIFIED
  blockedReasons: string[];
  evaluatedAt: Date;
}

interface LockPeriodCommand {
  periodId: string;
  lockedBy: string;
}

interface LockPeriodResult {
  periodId: string;
  taxDocumentsLocked: number;
  contractsLocked: number;
  policiesLocked: number;
  lockedAt: Date;
}

interface ReopenDocumentCommand {
  documentType: 'TaxDocument' | 'LegalContract' | 'PolicyDocument';
  documentId: string;
  reason: string;   // min 10 chars
}

interface ReopenResult {
  success: boolean;
  documentType: string;
  documentId: string;
  newStatus: CertStatus;
}

interface AuditTrailDTO {
  entries: AuditEntry[];
  totalCount: number;
  page: number;
  pageSize: number;
}
```

---

## 9. Data Lineage

```
SOURCE SYSTEMS
  ├── BCTC (DAT) — Revenue, expense, profit data
  │     └── TNDN grossRevenue = profitBeforeTax data
  ├── Securities Trading System
  │     └── TNCN grossProceeds = Σ SELL transaction values per period
  ├── Accounting Ledger (nh_supply)
  │     └── VAT taxableAmount = outputVAT - inputVAT (net)
  ├── SET-CFN-101 (WACC parameters)
  │     └── Rf, (Rm-Rf), Beta, D/V, Rd, T → waccParamHash at CERT time
  ├── ReportingPeriod spine (SET-SYS-05)
  │     └── periodId → tax filing due dates
  └── Legal Management System
        └── Contract details, party info, execution status

      ↓ computeTax (ALGO-GOV-TX-001/002/003)

DOMAIN COMPUTATION
  ├── TNDN: taxAmount = grossRevenue × 0.20                    [GOV-TX-01 · VBHN_2015 §10]
  ├── TNCN Securities: taxAmount = grossProceeds × 0.001        [GOV-TX-02 · TT 111/2013 §11.b.2]
  ├── VAT: taxAmount = taxableAmount × rate (0%/5%/10%)        [GOV-TX-03 · TT 219/2013]
  ├── overdueDays = max(0, today - dueDate)
  ├── riskLevel = computed from overdueDays + taxAmount         [GOV-TX-07..10]
  └── waccParamHash = SHA-256(sorted(Rf, Rm-Rf, Beta, D/V, Rd, T))  [CFN-101]

      ↓ certifyTaxDocument / certifyContract

TAX DOCUMENT AGGREGATE / LEGAL CONTRACT ENTITY (persisted)
  ├── status = CERTIFIED
  ├── certifierId, certifierName, certifiedAt
  ├── waccParamHash (at CERT time)
  ├── signedDocRef, stampDate (TaxDocument)
  └── AuditEntry appended

      ↓ Domain Events

CONSUMERS (event-driven)
  ├── DAT (BCTC) → BCTC lock/unlock on certGate evaluation
  ├── CFN-101 → WACC paramHash updated on TaxDocument.CERTIFIED
  ├── PFL (Portfolio) → Portfolio snapshot on TaxDocument.CERTIFIED
  └── GOV-001c (Audit Trail) → GET /api/gov/audit-trail
```

### §6.1 Screen Item Traceability

> **Screen**: GOV-001a — Tax & Legal Control (Main Dashboard)
> **Screen Type**: S3 Detail | **Density**: D1 | **Anchor**: certGateStatus
> **Screen Role**: main | **Pattern**: R-fin-R-01

| # | Screen Item ID | Type | Domain Meaning | DTO Field | Use Case | State | Interaction |
|---|---|---|---|---|---|---|---|
| 1 | certGateStatus | DISPLAY | Overall certification gate status (PASSED/BLOCKED) | TaxStatusDTO.gateStatus | UC-GOV-TX-006 | Loaded | Color-coded |
| 2 | periodLabel | DISPLAY | Current reporting period | TaxStatusDTO.periodLabel | — | Loaded | — |
| 3 | taxDocTable | DISPLAY | All TaxDocuments for period | TaxDocumentDTO[] | UC-GOV-TX-001 | Loaded | Sortable |
| 4 | taxTypeCol | DISPLAY | Tax type badge (TNDN/TNCN/VAT) | TaxDocumentDTO.taxType | UC-GOV-TX-001 | Loaded | Badge |
| 5 | taxStatusCol | DISPLAY | Certification status | TaxDocumentDTO.status | UC-GOV-TX-001 | Loaded | Badge |
| 6 | grossAmountCol | KPI | Gross amount subject to tax | TaxDocumentDTO.taxAmount.grossAmount | UC-GOV-TX-001 | Loaded | Formatted |
| 7 | taxAmountCol | KPI | Computed tax amount | TaxDocumentDTO.taxAmount.taxAmount | UC-GOV-TX-001 | Loaded | Formatted |
| 8 | rateCol | DISPLAY | Effective tax rate (%) | TaxDocumentDTO.taxAmount.effectiveRate | UC-GOV-TX-001 | Loaded | Percentage |
| 9 | dueDateCol | DISPLAY | Filing due date | TaxDocumentDTO.dueDate | UC-GOV-TX-001 | Loaded | Color-coded overdue |
| 10 | overdueDaysCol | ANALYSIS | Days past due date | TaxDocumentDTO.overdueDays | UC-GOV-TX-001 | Loaded | Color-coded |
| 11 | riskLevelCol | STATUS | Risk assessment | TaxDocumentDTO.riskLevel | UC-GOV-TX-001 | Loaded | Badge |
| 12 | certByCol | DISPLAY | Certifier name | TaxDocumentDTO.certifierName | UC-GOV-TX-001 | Loaded | — |
| 13 | certifiedAtCol | DISPLAY | Certification timestamp | TaxDocumentDTO.certifiedAt | UC-GOV-TX-001 | Loaded | — |
| 14 | waccParamHashCol | DISPLAY | WACC hash at cert time | TaxDocumentDTO.waccParamHash | UC-GOV-TX-001 | Loaded | Truncated, tooltip |
| 15 | contractTable | DISPLAY | All LegalContracts for period | LegalContractDTO[] | UC-GOV-TX-002 | Loaded | Sortable |
| 16 | contractTypeCol | DISPLAY | Contract type | LegalContractDTO.contractType | UC-GOV-TX-002 | Loaded | Badge |
| 17 | contractStatusCol | DISPLAY | Certification status | LegalContractDTO.status | UC-GOV-TX-002 | Loaded | Badge |
| 18 | contractValueCol | KPI | Contract value | LegalContractDTO.value | UC-GOV-TX-002 | Loaded | Formatted |
| 19 | expirationDateCol | DISPLAY | Contract expiry | LegalContractDTO.expirationDate | UC-GOV-TX-002 | Loaded | — |
| 20 | contractRiskCol | STATUS | Risk level | LegalContractDTO.riskLevel | UC-GOV-TX-002 | Loaded | Badge |
| 21 | policyTable | DISPLAY | Policy documents | PolicyDocumentDTO[] | UC-GOV-TX-002 | Loaded | — |
| 22 | certifyTaxBtn | COMMAND | Certify selected TaxDocument | CertifyTaxCommand | UC-GOV-TX-003 | Idle | Click → POST |
| 23 | certifyContractBtn | COMMAND | Certify selected contract | CertifyContractCommand | UC-GOV-TX-004 | Idle | Click → POST |
| 24 | computeTaxBtn | COMMAND | Trigger tax computation | ComputeTaxCommand | UC-GOV-TX-005 | Idle | Click → ALGO |
| 25 | auditTrailBtn | COMMAND | Navigate to audit trail | — | UC-GOV-TX-007 | Idle | Click → GOV-001c |
| 26 | gateBlockedWarning | ANALYSIS | Blocked reasons for cert gate | TaxStatusDTO.blockedReasons | UC-GOV-TX-006 | Loaded | Warning banner |
| 27 | tndnInfo | DISPLAY | TNDN computation info | computationBasis = VBHN_2015 §10 | UC-GOV-TX-001 | Loaded | Tooltip |
| 28 | tcncInfo | DISPLAY | TNCN computation info | computationBasis = TT 111/2013 §11.b.2 | UC-GOV-TX-001 | Loaded | Tooltip |
| 29 | vatInfo | DISPLAY | VAT computation info | computationBasis = VAT Law + TT 219/2013 | UC-GOV-TX-001 | Loaded | Tooltip |
| 30 | reopenBtn | COMMAND | Reopen certified document | ReopenDocumentCommand | UC-GOV-TX-008 | Idle | Click → dialog |

**Total: 30 items. Target: >= 15. Status: PASS.**

### §6.2 Domain Traceability Summary

| Domain Layer | GOV-001 Mapping |
|---|---|
| **Bounded Context** | GOV (Governance) — Tax Compliance & Legal Control |
| **Sub-domain Type** | Core |
| **Aggregate Root** | TaxDocument — lifecycle PENDING → CERTIFIED → LOCKED → ARCHIVED |
| **Entity** | LegalContract, PolicyDocument |
| **Value Object** | TaxAmount, TaxPeriod, TaxComputationResult, ContractParty, AuditEntry |
| **Enum** | TaxType (TNDN/TNCN/VAT), CertStatus (PENDING/CERTIFIED/LOCKED/ARCHIVED), RiskLevel (LOW/MEDIUM/HIGH/CRITICAL) |
| **Domain Event** | TaxDocumentCertified, TaxDocumentLocked, LegalContractCertified, AuditTrailAppended, CertificationGatePassed, CertificationGateFailed |
| **Business Rule** | GOV-TX-01..10 · GOV-LG-01..04 · GOV-GATE-01..03 · GOV-LOCK-01..03 |
| **Upstream** | CFN-101 (WACC params), DAT (BCTC), PFL (Portfolio) |
| **Downstream** | DAT (BCTC final lock), CFN-101 (WACC paramHash update), PFL (Portfolio snapshot) |

### §6.3 I18N Key Coverage

| i18n Key | VN | EN | Used By |
|---|---|---|---|
| GOV001_TAX_title | Kiểm soát Thuế và Pháp lý | Tax & Legal Control | Screen title |
| GOV001_TAX_gate_passed | Đã đủ điều kiện chứng nhận | Certification gate passed | Gate badge |
| GOV001_TAX_gate_blocked | Chưa đủ điều kiện chứng nhận | Certification gate blocked | Gate badge |
| GOV001_TAX_tndn | Thuế TNDN | CIT (Corporate Income Tax) | Table column |
| GOV001_TAX_tcnc | Thuế TNCN | PIT (Personal Income Tax) | Table column |
| GOV001_TAX_vat | Thuế GTGT | VAT (Value Added Tax) | Table column |
| GOV001_TAX_pending | Chờ chứng nhận | Pending Certification | Status badge |
| GOV001_TAX_certified | Đã chứng nhận | Certified | Status badge |
| GOV001_TAX_locked | Đã khóa | Locked | Status badge |
| GOV001_TAX_archived | Đã lưu trữ | Archived | Status badge |
| GOV001_TAX_risk_low | Thấp | Low | Risk badge |
| GOV001_TAX_risk_medium | Trung bình | Medium | Risk badge |
| GOV001_TAX_risk_high | Cao | High | Risk badge |
| GOV001_TAX_risk_critical | Nghiêm trọng | Critical | Risk badge |
| GOV001_TAX_gross | Số tiền chịu thuế | Gross Amount | Column header |
| GOV001_TAX_amount | Số thuế | Tax Amount | Column header |
| GOV001_TAX_rate | Thuế suất | Rate | Column header |
| GOV001_TAX_duedate | Hạn nộp | Due Date | Column header |
| GOV001_TAX_overdue | Quá hạn {n} ngày | Overdue {n} days | Column |
| GOV001_TAX_certby | Người chứng nhận | Certified By | Column header |
| GOV001_TAX_certifiedat | Thời điểm CN | Certified At | Column header |
| GOV001_TAX_wacc_hash | Hash WACC | WACC Hash | Column header |
| GOV001_TAX_btn_certify | Chứng nhận | Certify | Action button |
| GOV001_TAX_btn_compute | Tính thuế | Compute Tax | Action button |
| GOV001_TAX_btn_reopen | Mở lại | Reopen | Action button |
| GOV001_TAX_btn_audit | Nhật ký kiểm toán | Audit Trail | Action button |
| GOV001_TAX_blocked_reason | Chưa đủ điều kiện: {reason} | Not ready: {reason} | Warning banner |
| GOV001_LGL_title | Hợp đồng & Chính sách | Contracts & Policies | Section title |
| GOV001_LGL_contract | Hợp đồng | Contract | Table |
| GOV001_LGL_policy | Chính sách | Policy | Table |
| GOV001_LGL_value | Giá trị HĐ | Contract Value | Column header |
| GOV001_LGL_expiry | Ngày hết hạn | Expiration Date | Column header |
| GOV001_LGL_btn_certify | Chứng nhận HĐ | Certify Contract | Action button |
| GOV001_CONFIRM_certify | Xác nhận chứng nhận {type}? Hành động không thể hoàn tác. | Confirm certify {type}? This action cannot be undone. | Confirmation |
| GOV001_CONFIRM_reopen | Mở lại tài liệu {id}? Lý do bắt buộc. | Reopen document {id}? Reason required. | Confirmation |
| GOV001_ERROR_reopen_reason | Vui lòng nhập lý do (tối thiểu 10 ký tự). | Please enter a reason (min 10 characters). | Validation |
| GOV001_TAX_basis_tndn | VBHN_2015 §10 — Thuế suất 20% | VBHN_2015 §10 — 20% rate | Info tooltip |
| GOV001_TAX_basis_tcnc | TT 111/2013 §11.b.2 — 0.1% giá bán | TT 111/2013 §11.b.2 — 0.1% gross proceeds | Info tooltip |
| GOV001_TAX_basis_vat | Luật VAT 2008 + TT 219/2013 — 10% | VAT Law 2008 + TT 219/2013 — 10% | Info tooltip |

---

## 10. Service Algorithm Index

| ALGO-ID | Method | Input | Output | File |
|---|---|---|---|---|
| ALGO-GOV-TX-001 | getTaxStatus | {periodId} | TaxStatusDTO | domain/service/TaxComplianceService |
| ALGO-GOV-TX-002 | getLegalStatus | {periodId} | LegalStatusDTO | domain/service/TaxComplianceService |
| ALGO-GOV-TX-003 | certifyTaxDocument | CertifyTaxCommand | CertifyTaxResult | domain/service/TaxComplianceService |
| ALGO-GOV-TX-004 | certifyContract | CertifyContractCommand | CertifyContractResult | domain/service/TaxComplianceService |
| ALGO-GOV-TX-005 | computeTNDN | {grossRevenue, periodId} | ComputeTaxResult | domain/service/TaxComputationService · [GOV-TX-01] |
| ALGO-GOV-TX-006 | computeTNCN | {grossProceeds, transactionDate, periodId} | ComputeTaxResult | domain/service/TaxComputationService · [GOV-TX-02 · TT 111/2013 §11.b.2] |
| ALGO-GOV-TX-007 | computeVAT | {taxableAmount, rate, periodId} | ComputeTaxResult | domain/service/TaxComputationService · [GOV-TX-03] |
| ALGO-GOV-TX-008 | evaluateCertGate | {periodId} | CertGateResult | domain/service/CertGateService · [GOV-GATE-01] |
| ALGO-GOV-TX-009 | computeRiskLevel | {overdueDays, taxAmount, documentType} | RiskLevel | domain/service/RiskAssessmentService · [GOV-TX-07..10] |
| ALGO-GOV-TX-010 | lockPeriodDocuments | LockPeriodCommand | LockPeriodResult | domain/service/TaxComplianceService · [GOV-LOCK-01..03] |
| ALGO-GOV-TX-011 | reopenDocument | ReopenDocumentCommand | ReopenResult | domain/service/TaxComplianceService |
| ALGO-GOV-TX-012 | getAuditTrail | {periodId, documentType?, page?, pageSize?} | AuditTrailDTO | domain/service/AuditTrailService |
| ALGO-GOV-TX-013 | computeWACCParamHash | WACC inputs | SHA-256 hex string | domain/service/HashComputationService · [CFN-101 integration] |
