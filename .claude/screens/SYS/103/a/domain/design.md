# SYS-103 — Domain Design

> **Bounded Context**: Settings (Supporting — Generic)
> **Sub-domain**: Bank Account Default Configuration
> **Parent screen**: SYS-101 (Settings Hub)
> **Screen mapping**: SYS-101 → SYS-103 (bank default). SET-CF-01 is the detailed configuration.

---

## 1. Bounded Context & Sub-domain

| Field               | Value                                                                           |
|---------------------|---------------------------------------------------------------------------------|
| **Bounded Context** | Settings (Supporting — Generic)                                                   |
| **Sub-domain**      | Bank Account Default Configuration                                                |
| **Subdomain Type**  | Supporting                                                                     |
| **Business Logic Pattern** | Transaction Script (form save)                                       |
| **Architecture**    | Layered (FE Vue-TS + BE Django DDD)                                            |
| **Screen mapping**  | SYS-101 → SYS-103 (bank default selection). SET-CF-01 = detailed config.       |
| **Downstream consumer** | CF-01 (Dashboard — defaultAccountId determines default bank display)         |
| **Damodaran BC**    | BC-1 (Data Sources)                                                              |

---

## 2. Domain Events

| Event                 | Description                                                     |
|-----------------------|-----------------------------------------------------------------|
| `BankDefaultLoaded`   | Bank default settings loaded from backend                       |
| `BankDefaultSaved`    | Bank default settings persisted                                  |
| `AccountsLoaded`       | Cash flow account list loaded from SET-CF-01                   |

---

## 3. Core Domain Concepts

| Concept                      | Description                                                   | Damodaran BC |
|-----------------------------|---------------------------------------------------------------|-------------|
| **DefaultAccount**          | Cash flow account shown by default on CF-01 dashboard          | BC-1        |
| **CashFlowAccount**        | Bank account with transactions (from SET-CF-01)               | BC-1        |
| **LinkSetCf01**            | Navigation link to SET-CF-01 for detailed bank configuration   | —           |

---

## 4. Value Objects

### CashFlowAccountVO
```typescript
interface CashFlowAccountVO {
  id: string;
  bankName: string;        // e.g. "VCB"
  accountNumber: string;   // e.g. "1234567890"
  accountName: string;
  currency: 'VND' | 'USD';
}
```

### BankDefaultVO
```typescript
interface BankDefaultVO {
  defaultAccountId: string;
  defaultAccountName: string;  // from CashFlowAccount
  updatedAt: string;
}
```

---

## 5. Entity & Aggregate Root

### BankDefaultSettings (Aggregate Root)

> Per-user/organization default bank account selection.

```typescript
class BankDefaultSettings {
  configId: string;

  // Default bank account for CF-01 display
  defaultAccountId: string;    // FK → CashFlowAccount
  defaultAccountName: string;  // cached from CashFlowAccount

  // Audit
  updatedAt: string;
  updatedBy: string;

  // Methods
  setDefaultAccount(accountId: string): void;
}
```

---

## 6. Business Rules & Invariants

| ID            | Rule                                                                   | Severity    |
|---------------|------------------------------------------------------------------------|-------------|
| BR-SYS103-01  | defaultAccountId must exist in SET-CF-01 account list                   | CRITICAL    |
| BR-SYS103-02  | If SET-CF-01 has no accounts → show empty state with link to SET-CF-01 | WARNING     |
| BR-SYS103-03  | DefaultAccountId change → CF-01 immediately shows new default account   | WARNING     |

---

## 7. Domain State

**Screen State Machine:**

| State       | Description                                      |
|-------------|--------------------------------------------------|
| `INITIAL`   | Page loaded, settings not yet fetched            |
| `LOADING`   | GET accounts + settings in-flight                 |
| `LOADED`    | Form displayed                                   |
| `DIRTY`     | User changed selection, save available            |
| `SAVING`   | PUT settings in-flight                          |
| `SAVED`     | Save confirmed                                   |
| `ERROR`     | Save or load error                              |

---

## 8. Domain Service

```typescript
class BankDefaultSettingsService {
  /**
   * UC-SYS103-001: Load bank default settings
   */
  getBankDefaultSettings(): BankDefaultSettings;

  /**
   * UC-SYS103-002: Save bank default settings
   */
  saveBankDefaultSettings(settings: BankDefaultSettings): BankDefaultSettings;

  /**
   * UC-SYS103-003: Get available cash flow accounts (from SET-CF-01)
   * Read-only — detailed configuration is in SET-CF-01
   */
  getCashFlowAccounts(): CashFlowAccountVO[];
}
```

---

## 9. Data Lineage

```
SET-CF-01 (Cash flow account configuration)
  └─ CashFlowAccount[] → SYS-103 dropdown (read-only)
      └─ id → BankDefaultSettings.defaultAccountId
          └─ CF-01: defaultAccountId → default bank display on dashboard

CF-01 dashboard:
  └─ defaultAccountId from SYS-103
      └─ Shows CashFlowAccount as primary bank account
      └─ Bank account transactions, balances, movements
```

---

## §6.1 Screen Item Traceability

> **Screen**: SYS-103 — Tài khoản ngân hàng (nguồn thanh khoản)
> **Screen Type**: S3 Settings | **Density**: D2 | **Anchor**: bankForm
> **Screen Role**: settings | **Pattern**: PATTERN-006 (Form with Sections)

| # | Screen Item ID | Type | Domain Meaning | DTO Field | Use Case | State | Interaction | BC |
|---|---|---|---|---|---|---|---|---|
| 1 | headerTitle | DISPLAY | Page title - Ngân hàng — nguồn thanh khoản | — | — | Static | — | — |
| 2 | linkSetCf01 | NAVIGATION | LinkSetCf01VO — link cấu hình chi tiết | — | — | LOADED | Click → navigate SET-CF-01 | — |
| 3 | defaultAccountDropdown | SELECT | BankDefaultVO — TK mặc định CF-01 | BankDefaultSettingsDTO.defaultAccountId | UC-SYS103-002 | LOADED | Change → dirty | BC-1 |
| 4 | accountOption | DISPLAY | CashFlowAccountVO — tài khoản option | CashFlowAccountVO[] | UC-SYS103-003 | LOADED | — | BC-1 |
| 5 | accountOptionLabel | DISPLAY | CashFlowAccountVO — label: "VCB 1234..." | CashFlowAccountVO.accountNumber | UC-SYS103-003 | LOADED | — | BC-1 |
| 6 | emptyAccountsWarning | STATUS | EmptyDataVO — chưa có tài khoản | — | UC-SYS103-003 | LOADED | — (shown when no accounts) | — |
| 7 | emptyAccountsLink | NAVIGATION | LinkSetCf01VO — [Cấu hình CF] | — | — | LOADED | Click → navigate SET-CF-01 | — |
| 8 | saveBtn | COMMAND | SaveBankDefaultSettings command — lưu | — | UC-SYS103-002 | DIRTY | Click → save | — |
| 9 | cancelBtn | COMMAND | DiscardChanges command — hủy | — | UC-SYS103-002 | DIRTY | Click → discard | — |
| 10 | loadingState | FEEDBACK | Loading skeleton | — | UC-SYS103-001 | LOADING | — | — |
| 11 | savedIndicator | FEEDBACK | Saved confirmation | — | UC-SYS103-002 | SAVED | — | — |
| 12 | errorState | FEEDBACK | ErrorMessageVO — lỗi | — | UC-SYS103-002 | ERROR | — + retry | — |

**Total: 12 screen items. Target: >= 10. Status: PASS.**

---

---

## §6.2 Domain Traceability Summary

| Domain Concept         | Source Entity             | DTO                     | Screen Item(s)  |
|---------------------|-------------------------|-------------------------|----------------|
| Default bank account  | BankDefaultSettings      | BankDefaultSettingsDTO    | #3            |
| Cash flow accounts    | SET-CF-01 (read-only)  | CashFlowAccountVO[]      | #4, #5        |

---

## §6.3 I18N Key Coverage

| Key                        | Screen Item            | Status |
|----------------------------|----------------------|--------|
| `SYS.bank.title`            | headerTitle          | OK     |
| `SYS.bank.defaultAccount`   | defaultAccountDropdown | OK     |
| `SYS.bank.linkCf01`        | linkSetCf01          | OK     |
| `SYS.bank.emptyAccounts`   | emptyAccountsWarning | OK     |
| `SYS.bank.save`             | saveBtn              | OK     |

---

## §10 Service Algorithm Index

| ALGO-ID | Service Method | Input | Output | File |
|---|---|---|---|---|
| ALGO-SYS103-001 | getBankDefaultSettings | — | BankDefaultSettings | domain/service/ALGO-SYS103-001_get-bank-default-settings.md |
| ALGO-SYS103-002 | saveBankDefaultSettings | BankDefaultSettings | BankDefaultSettings | domain/service/ALGO-SYS103-002_save-bank-default-settings.md |
| ALGO-SYS103-003 | getCashFlowAccounts | — | CashFlowAccountVO[] | domain/service/ALGO-SYS103-003_get-cash-flow-accounts.md |
