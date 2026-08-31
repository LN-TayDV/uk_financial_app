# 11 — Domain Model (Decision Analytics MVP)

> Entity cho **import → certify → insight**. Không còn ExpenseRequest / Journal workstation.

---

## 1. Sơ đồ

```mermaid
erDiagram
  Organization ||--o{ AnalyticPeriod : has
  Organization ||--o{ ImportBatch : has
  ImportBatch ||--o{ ImportArtifact : contains
  AnalyticPeriod ||--o| PeriodCertification : may_have
  PeriodCertification ||--|{ KpiSnapshot : freezes
  Organization ||--o{ Party : has
  Party ||--o{ ArInvoice : customer
  Party ||--o{ ApInvoice : vendor
  Party ||--o{ CreditLimit : has
  Organization ||--o{ BankAccount : has
  BankAccount ||--o{ BankTxn : has
  CashForecastRun ||--|{ CashForecastLine : lines
  CashForecastRun ||--o| ForecastLock : lock
  Covenant ||--|{ CovenantMeasure : measures
  MarketParamSet ||--o{ MarketParamPoint : history
  FormulaBinding ||--o{ KpiSnapshot : computes
```

---

## 2. Master & tín hiệu

| Entity | Key | Ghi chú |
|--------|-----|---------|
| `Organization` | orgId | MST, CheDoKeToan |
| `AnalyticPeriod` | periodId | Kỳ phân tích (không = kỳ khóa sổ KT) |
| `Party` | partyId | KH/NCC |
| `CreditLimit` | partyId | APAR insight |
| `BankAccount` | soTk | CF |
| `MarketParamSet` | asOf | WACC |
| `IndustryBenchmark` | nganh+year | Peer |
| `Covenant` | id | Banking |

---

## 3. Import & governance

| Entity | Mô tả | Trạng thái |
|--------|-------|------------|
| `ImportBatch` | 1 lần nạp | `Draft\|Published\|Failed` |
| `ImportArtifact` | BCTC / AR / AP / BANK file | schemaVersion |
| `PeriodCertification` | Chốt số kỳ | `Certified\|Reopened` |
| `KpiSnapshot` | Giá trị đóng băng | formulaRef, paramHash, certificationId |
| `ExplainPayload` | Cache panel Explain | inputs[], lineage |

---

## 4. Giao dịch / open items (từ import)

| Entity | Trạng thái |
|--------|------------|
| `ArInvoice` / `ApInvoice` | Open/Partial/Paid *(read từ import)* |
| `BankTxn` | Từ bank sample/feed |
| `CashForecastRun` | scenario + **version** + LockStatus |
| `CashForecastLine` | 13W matrix |
| `LoanScheduleLine` / `RecurringPayment` | Phase 1.1 |
| `ProjectAppraisal` | NPV |
| `AuditLog` | certify, lock, import, param change |

---

## 5. Invariants

| ID | Rule |
|----|------|
| INV-AR | Σ aging bucket = tổng open AR |
| INV-BANK | Σ account balance = totalAvailable (nếu có) |
| INV-CERT | KPI board mặc định = snapshot Certified |
| INV-FORECAST | HOME gap alert ← scenario Locked |
| INV-EXPLAIN | Mọi KPI Core có formulaRef |

---

## 6. Out-of-domain (đã cắt)

`ExpenseRequest`, `ApprovalStep`, `JournalEntry` workstation, `BankRecSession`, `BudgetCell` EXP — **không implement** trừ đổi scope.

---

## 7. API gợi ý (bổ sung)

| | |
|--|--|
| POST `/imports` · POST `/imports/{id}/publish` | DATA |
| POST `/periods/{id}/certify` · `/reopen` | GOV |
| GET `/kpi/{code}/explain?period=` | Explain |
| POST `/cash-forecasts/{id}/versions` · `/lock` | CF-02 |

Chi tiết khung: [12-api-and-events.md](./12-api-and-events.md).
