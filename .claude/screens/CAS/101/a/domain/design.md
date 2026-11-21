# CAS-101 — Domain Design

## 1. Bounded Context & Sub-domain

| Field | Value |
|---|---|
| Bounded Context | Cash Flow — Bank Account Source Config |
| Sub-domain | Cash Flow & Liquidity Management |
| Sub-domain Type | Supporting |
| Business Logic Pattern | Active Record (CRUD for bank accounts) |
| Architecture | Layered |
| Screen mapping | SET-CF-01 → CAS-001 (provides account data); HOM-001 → CAS-101 (source config) |
| Damodaran Refs | BC-14 (bank account as primary cash position source) |
| Parent screen | 01-phan-he-dong-tien.md |

## 2. Domain Events

| Event | Description |
|---|---|
| `BankAccountLinked` | A new bank account was linked to the organization |
| `BankAccountUpdated` | An existing bank account mapping was edited |
| `BankAccountUnlinked` | A bank account link was deleted |
| `BankConnectionTested` | Open Banking API connection was tested; result stored |

## 3. Core Domain Concepts

| Concept | Description | Consistent with parent |
|---|---|---|
| `TenNganHang` | Bank name; dropdown loaded from SET-SYS-03 (not hardcoded) | BC-14 |
| `SoTaiKhoan` | Bank account number, 10-20 digits; unique per organization; used as accountId in CAS-001 | BC-14 |
| `TenChuTK` | Account holder name; must match the name on the bank statement | |
| `MaAPI` | Open Banking API key/token; masked display; stored encrypted in backend | BC-14 |
| `TaiKhoanKeToan` | GL account mapping: 1111 (Cash on hand VND) or 1121 (Bank deposits); for BCTC reconciliation | B01, BC-14 |
| `TrangThaiKetNoi` | Connection status: HOAT_DONG (green), LOI (red), DANG_KIEM_TRA (yellow) | BC-14 |
| `LanDongBoCuoi` | Last successful sync timestamp; >48h stale threshold triggers badge on CAS-001 | BC-14 |
| `accountId` | Internal UUID/system ID of the bank account link | |

## 4. Value Objects

| VO | Type | Fields / Definition |
|---|---|---|
| `BankConnectionStatus` | enum | `HOAT_DONG \| LOI \| DANG_KIEM_TRA` |
| `TaiKhoanKeToan` | enum | `'1111' \| '1121'` with labels: `1111` = "Tien mat VND", `1121` = "Tien gui NH" |
| `AccountingMapping` | VO | `taiKhoanKeToan: TaiKhoanKeToan`, `label: string`, `bctcSheet: 'B01'`, `bctcRow: string` |
| `BankAccountForm` | VO | `tenNganHang: string`, `soTaiKhoan: string`, `tenChuTK: string`, `maAPI: string`, `taiKhoanKeToan: TaiKhoanKeToan` |
| `ConnectionTestResult` | VO | `success: boolean`, `status: BankConnectionStatus`, `errorMessage?: string`, `lastSync?: string` |

## 5. Entity & Aggregate Root

**Aggregate Root: `BankAccount`**
- Single source of truth for bank account configuration; governs all CF bank feed integrations

| Field | Type | Notes |
|---|---|---|
| `id` | string | UUID; internal identifier |
| `organizationId` | string | |
| `tenNganHang` | string | From SET-SYS-03 bank list |
| `soTaiKhoan` | string | 10-20 digits; unique per org |
| `tenChuTK` | string | Must match bank statement |
| `maAPI` | string | Open Banking token; encrypted at rest |
| `taiKhoanKeToan` | TaiKhoanKeToan | 1111 or 1121; BCTC mapping |
| `trangThaiKetNoi` | BankConnectionStatus | |
| `lanDongBoCuoi` | string \| null | ISO timestamp of last successful sync |
| `createdAt` | string | ISO |
| `updatedAt` | string | ISO |
| `createdBy` | string | Actor |

**Unique constraint:** `(organizationId, soTaiKhoan)` — prevents duplicate account numbers

## 6. Business Rules & Invariants

**Account Number Uniqueness:**
```
NOT EXISTS(account WHERE account.organizationId = currentOrg
           AND account.soTaiKhoan = input.SoTaiKhoan
           AND account.id != input.id)
→ Error: "So tai khoan da duoc lien ket"
```

**Account Number Format:**
```
LEN(SoTaiKhoan) ∈ [10, 20]
AND SoTaiKhoan matches /^\d+$/
→ Error: "So tai khoan phai tu 10-20 chu so"
```

**GL Account Mapping (BCTC reconciliation):**

| TaiKhoanKeToan | Label | BCTC Sheet | Row |
|---|---|---|---|
| 1111 | Tien mat VND | B01 | 111 |
| 1121 | Tien gui NH | B01 | 112 |

**Sync Staleness:**
- Normal: `lanDongBoCuoi` within 24h → no badge
- Stale: `lanDongBoCuoi` > 48h → yellow "Stale" badge on CAS-001 bank tab
- Last sync updates on: successful Open Banking feed, successful DATA-03 import

## 7. Domain State (LOCKED scenario)

| State | Description |
|---|---|
| `INITIAL` | Screen loaded |
| `LOADING` | Fetching bank account list |
| `LOADED` | Account list displayed |
| `EMPTY` | No bank accounts linked |
| `TESTING` | Connection test in progress |
| `ERROR` | API error or validation failure |

## 8. Domain Service

```typescript
// CAS-101 — BankAccountService

interface BankAccountService {
  // ALGO-CAS-013: Link a new bank account
  linkAccount(params: LinkBankAccountCommand): Promise<BankAccountDTO>

  // ALGO-CAS-014: Update an existing bank account
  updateAccount(params: UpdateBankAccountCommand): Promise<BankAccountDTO>

  // ALGO-CAS-015: Delete (unlink) a bank account
  deleteAccount(params: { id: string }): Promise<DeleteResult>

  // ALGO-CAS-016: Test Open Banking API connection
  testConnection(params: TestConnectionCommand): Promise<ConnectionTestResult>

  // List all linked accounts for current org
  getAccounts(): Promise<BankAccountDTO[]>
}

interface BankAccountDTO {
  id: string
  tenNganHang: string
  soTaiKhoan: string
  tenChuTK: string
  taiKhoanKeToan: '1111' | '1121'
  trangThaiKetNoi: 'HOAT_DONG' | 'LOI' | 'DANG_KIEM_TRA'
  lanDongBoCuoi: string | null
  createdAt: string
  updatedAt: string
}

interface LinkBankAccountCommand {
  tenNganHang: string
  soTaiKhoan: string
  tenChuTK: string
  maAPI: string
  taiKhoanKeToan: '1111' | '1121'
  testConnection: boolean  // If true, test before saving
}

interface UpdateBankAccountCommand {
  id: string
  tenNganHang?: string
  soTaiKhoan?: string
  tenChuTK?: string
  maAPI?: string
  taiKhoanKeToan?: '1111' | '1121'
}

interface TestConnectionCommand {
  provider: string    // Bank code (VCB, TCB, BIDV, etc.)
  apiKey: string      // Encrypted or raw token
  accountNumber: string
}

interface ConnectionTestResult {
  success: boolean
  status: 'HOAT_DONG' | 'LOI'
  errorMessage?: string
  lastSync?: string
}
```

## 9. Data Lineage

### §6.1 Screen Item Traceability

| Screen Item | Data Source | Field / API | ALGO |
|---|---|---|
| Page title "Cau hinh Nguon du lieu Dong tien" | Static | I18N: `cas_101_title` |
| Bank account list: account card | CAS-101 | `BankAccountDTO[]` rendered as cards |
| Account card: Bank name | CAS-101 | `BankAccountDTO.tenNganHang` |
| Account card: Account number (masked) | CAS-101 | `BankAccountDTO.soTaiKhoan` (last 4 visible) |
| Account card: Account holder name | CAS-101 | `BankAccountDTO.tenChuTK` |
| Account card: GL mapping | CAS-101 | `BankAccountDTO.taiKhoanKeToan` (1111/1121 label) |
| Account card: Connection status badge | CAS-101 | `BankAccountDTO.trangThaiKetNoi` (green/red/yellow) |
| Account card: Last sync timestamp | CAS-101 | `BankAccountDTO.lanDongBoCuoi` |
| Account card: Stale badge | CAS-101 | `lanDongBoCuoi` > 48h |
| Button: Them tai khoan | CAS-101 | Opens add/edit form |
| Button: Sua | CAS-101 | Opens edit form pre-filled |
| Button: Xoa | CAS-101 | Opens delete confirmation modal |
| Button: Kiem tra ket noi | CAS-101 | POST `/settings/cf/accounts/test-connection` |
| Button: Luu | CAS-101 | PUT `/settings/cf/accounts` |
| Form field: Ten ngan hang dropdown | SET-SYS-03 | Bank list (VCB, TCB, BIDV, VietinBank, ACB, VPBank) |
| Form field: So tai khoan | CAS-101 | `soTaiKhoan` with 10-20 digit validation |
| Form field: Ten chu TK | CAS-101 | `tenChuTK` |
| Form field: Ma API | CAS-101 | `maAPI` (masked input) |
| Form field: TK ke toan mapping | CAS-101 | `taiKhoanKeToan` (1111/1121 radio) |
| Form validation error: Duplicate account | CAS-101 | Unique constraint violation |
| Form validation error: Invalid format | CAS-101 | `LEN(SoTaiKhoan) < 10 or > 20` |
| Delete confirmation modal: Bank + account number | CAS-101 | `TenNganHang + SoTaiKhoan` |
| Empty state: Chua co tai khoan | CAS-101 | No linked accounts |
| Testing spinner on account card | CAS-101 | `TESTING` state during connection test |
| Error detail on account card | CAS-101 | `ConnectionTestResult.errorMessage` |

### §6.2 Domain Traceability Summary

| Direction | BC / Screen | Data Flow |
|---|---|---|
| **Produces for** | CAS-001 | Bank account list + connection status + last sync for CF dashboard |
| **Produces for** | DATA-01 | Matrix NH cell (bank balance data) |
| **Produces for** | DATA-03 | Bank account dropdown in import screen |
| **Consumes from** | SET-SYS-03 | Bank name list for dropdown |
| **Traces to** | fn-formula.md §1 | BC-14 bank account as cash position source |

## §36B Canonical Checklist

- [x] **Bounded Context** — Cash Flow — Bank Account Source Config (PASS)
- [x] **Sub-domain** — Cash Flow & Liquidity Management, Supporting (PASS)
- [x] **Business Logic Pattern** — Active Record (CRUD for bank accounts) (PASS)
- [x] **Entity & Aggregate Root** — BankAccount (AR) (PASS)
- [x] **Value Objects** — BankConnectionStatus, TaiKhoanKeToan, AccountingMapping, BankAccountForm, ConnectionTestResult (PASS)
- [x] **Domain Services** — BankAccountService (linkAccount, updateAccount, deleteAccount, testConnection) (PASS)
- [x] **Domain Events** — 4 events (BankAccountLinked/Updated/Unlinked, BankConnectionTested) (PASS)
- [x] **Business Rules** — Account number uniqueness, format validation, GL mapping, sync staleness (PASS)
- [x] **Domain State** — State machine (INITIAL/LOADING/LOADED/EMPTY/TESTING/ERROR) (PASS)
- [x] **Data Lineage** — produces for CAS-001, DATA-01, DATA-03; consumes SET-SYS-03 (PASS)
- [x] **Screen Traceability** — §6.1 with 25 items (PASS)
- [x] **Algorithm Index** — §10 with ALGO-CAS-013 through ALGO-CAS-016 (PASS)

### §6.3 I18N Key Coverage

| Key Prefix | Coverage |
|---|---|
| `cas_101_` | All screen labels, bank account form labels |
| `cf_account_` | Account card labels, status labels |
| `cf_connection_` | Connection status, test result labels |
| `cf_bank_` | Bank name labels |
| `cf_mapping_` | GL account mapping labels (1111, 1121) |
| `cf_sync_` | Sync timestamp and staleness labels |
| `common_action_` | Common action labels (add, edit, delete, test, save) |
| `common_status_` | Connection status labels |
| `common_validation_` | Validation error messages |

## §10 Service Algorithm Index

| ALGO-ID | Service Method | Input | Output | Status |
|---|---|---|---|---|
| ALGO-CAS-013 | linkBankAccount | `LinkBankAccountCommand` | `BankAccountDTO` | PASS |
| ALGO-CAS-014 | updateAccount | `UpdateBankAccountCommand` | `BankAccountDTO` | PASS |
| ALGO-CAS-015 | deleteAccount | `id` | `DeleteResult` | PASS |
| ALGO-CAS-016 | testConnection | `TestConnectionCommand` | `ConnectionTestResult` | PASS |
