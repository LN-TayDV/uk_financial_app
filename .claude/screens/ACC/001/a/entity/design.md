# ACC-001 — Entity / Value Object / Enum Design

> **Domain consistency**: Entity and VO design follows same bounded context as HOM-001 (Cash Flow & Liquidity
> Management). Data is consistent with LOCKED_V2 scenario.

---

## Entities

### CashFlowStatement (Aggregate Root)

| Field      | Type            | Constraints  | Domain source                          |
|------------|-----------------|--------------|----------------------------------------|
| id         | UUID            | PK           | —                                      |
| accountId  | UUID            | FK → Account | Account.id                             |
| period     | ReportingPeriod | NOT NULL     | Q3-2026                                |
| category   | FlowCategory    | NOT NULL     | CF-001 (Operating/Investing/Financing) |
| date       | LocalDate       | NOT NULL     | CashMovement.date                      |
| amount     | MonetaryAmount  | NOT NULL     | CashMovement.amount                    |
| type       | MovementType    | NOT NULL     | INFLOW / OUTFLOW                       |
| status     | MovementStatus  | NOT NULL     | PENDING / COMPLETED / BREACH           |
| reference  | String          | nullable     | Transaction.ref                        |
| cumulative | MonetaryAmount  | —            | Running total from start of period     |
| createdAt  | Timestamp       | auto         | —                                      |

### CashPositionSnapshot (Entity)

| Field           | Type           | Constraints | Domain source                         |
|-----------------|----------------|-------------|---------------------------------------|
| id              | UUID           | PK          | —                                     |
| reportingDate   | LocalDate      | NOT NULL    | Q3-2026 checkpoint                    |
| totalCash       | MonetaryAmount | NOT NULL    | CashPosition.liquidity                |
| availableCash   | MonetaryAmount | NOT NULL    | CashPosition.liquidityAmount          |
| pendingCash     | MonetaryAmount | —           | CashPosition.pendingAmount            |
| safetyThreshold | MonetaryAmount | NOT NULL    | CashShortfall.safetyThreshold (120t)  |
| breachDetected  | boolean        | —           | CashShortfall.isBreaching             |
| breachDate      | LocalDate      | nullable    | CashShortfall.breachDate (2026-08-25) |

### CashMovement (Entity)

| Field               | Type           | Constraints               |
|---------------------|----------------|---------------------------|
| id                  | UUID           | PK                        |
| cashFlowStatementId | UUID           | FK → CashFlowStatement.id |
| amount              | MonetaryAmount | NOT NULL                  |
| category            | FlowCategory   | NOT NULL                  |
| description         | String         | NOT NULL                  |
| status              | MovementStatus | default PENDING           |

---

## Value Objects

### MonetaryAmount

```typescript
class MonetaryAmount {
  amount: Decimal(18,2);   // in billion VND (consistent with HOM-001 scale)
  currency: Currency;      // VND
}
```

### ReportingPeriod (VO)

```typescript
class ReportingPeriod {
  startDate: LocalDate;   // 2026-07-01
  endDate: LocalDate;     // 2026-09-30
  quarters: number;       // 3 (Q3-2026)
}
```

---

## Enums

### FlowCategory

| Value     | Vietnamese label | Source |
|-----------|------------------|--------|
| OPERATING | Hoạt động        | CF-001 |
| INVESTING | Đầu tư           | CF-001 |
| FINANCING | Tài trợ          | CF-001 |
| TRANSFER  | Chuyển khoản     | CF-001 |

### MovementType

| Value   | Vietnamese label |
|---------|------------------|
| INFLOW  | Tiền vào         |
| OUTFLOW | Tiền ra          |

### MovementStatus

| Value     | Vietnamese label | Priority |
|-----------|------------------|----------|
| COMPLETED | Hoàn thành       | 1        |
| PENDING   | Đang xử lý       | 2        |
| BREACH    | Vi phạm ngưỡng   | 3        |
| FAILED    | Thất bại         | 4        |

### TimeFilter

| Value        | Vietnamese label |
|--------------|------------------|
| TODAY        | Hôm nay          |
| LAST_7_DAYS  | 7 ngày qua       |
| LAST_30_DAYS | 30 ngày qua      |
| THIS_QUAR    | Quý này          |
| CUSTOM       | Tùy chỉnh        |

### ExportFormat

| Value | Vietnamese label |
|-------|------------------|
| PDF   | PDF              |
| EXCEL | Excel            |
| CSV   | CSV              |

---

## Relationships

```
Account (1) ─── (1) ──> CashPositionSnapshot
Account (1) ─── (n) ──> CashFlowStatement
CashFlowStatement (1) ─── (n) ──> CashMovement
```

**Domain consistency note**: CashFlowStatement.accountId aligns with Account aggregate in the same bounded context.
Cumulative running total is consistent with `CashTrendVO` in HOM-001 (same Q3 2026 LOCKED_V2 scenario data).

---

## §8 Domain Service

```typescript
interface CashFlowAnalysisService {
    /**
     * ACC-001: Retrieve cash flow movements for a period.
     * Query: UC-ACC-001
     * Request: CashFlowRequest { accountId, period, filters }
     * Result: CashFlowResponse { statements[], totalInflow, totalOutflow, balance }
     */
    getCashFlowStatement(query: CashFlowRequest): CashFlowResponse;

    /**
     * ACC-001 → ACC-002b: Update flow category for a movement.
     * Command: UC-ACC-002
     * Request: UpdateFlowCategoryRequest { movementId, category }
     */
    updateMovementCategory(request: UpdateFlowCategoryRequest): void;

    /**
     * ACC-001 → ACC-003: Export cash flow data.
     * Query: UC-ACC-003
     * Request: CashFlowRequest + { format: ExportFormat }
     * Result: ExportPayload { downloadUrl }
     */
    exportCashFlow(query: CashFlowRequest & { format: ExportFormat }): ExportPayload;
}
```

### Application Service (thin orchestration layer)

```typescript
class HomeDecisionCenterApplicationService {
    constructor(private service: CashFlowAnalysisService) {}
    
    async handle(acc001Query: CashFlowRequest): Promise<CashFlowResponse> {
        const response = this.service.getCashFlowStatement(acc001Query);
        this.trackBreachPeriod(response.breachDate);
        return response;
    }
}
```
