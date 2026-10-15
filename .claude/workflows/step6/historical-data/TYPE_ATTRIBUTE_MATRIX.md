# Historical Data Type Attribute Matrix

## Purpose
Define the complete attribute set for each historical data type, deciding
which attributes are shared across subsystems and which are domain-specific.

## Shared Attributes (all types)
| Attribute | Type | Description |
|---|---|---|
| id | UUID | Primary key |
| sourceSystem | enum | Origin system (BCTCInternal, BankFeed, MarketData) |
| loadedAt | datetime | When the record was loaded |
| loadedBy | UUID | Who loaded it |
| version | int | Record version (optimistic locking) |
| validFrom | datetime | Temporal validity start |
| validTo | datetime | Temporal validity end |
| isDeleted | boolean | Soft delete flag |
| createdBy | UUID | Creator |
| createdAt | datetime | Creation timestamp |
| updatedAt | datetime | Last update timestamp |

## Type-Specific Attributes

### TRANSACTION (BC-14 / BC-15)
| Attribute | Type | Required | Owner |
|---|---|---|---|
| transactionId | string | yes | — |
| amount | number | yes | — |
| currency | string | yes | — |
| transactionDate | date | yes | — |
| counterpartyId | string | yes | — |
| accountCode | string | yes | — |
| direction | enum (INFLOW/OUTFLOW) | yes | — |
| category | string | no | — |
| description | string | no | — |
| reconciliationStatus | enum | no | BC-15 |

### POSITION (BC-14)
| Attribute | Type | Required | Owner |
|---|---|---|---|
| positionId | string | yes | — |
| securityId | string | yes | — |
| quantity | number | yes | — |
| averageCost | number | yes | — |
| valuationDate | date | yes | — |
| marketValue | number | yes | — |
| unrealizedPnL | number | yes | — |
| portfolioId | string | yes | — |

### ORDER (BC-14)
| Attribute | Type | Required | Owner |
|---|---|---|---|
| orderId | string | yes | — |
| securityId | string | yes | — |
| side | enum (BUY/SELL) | yes | — |
| quantity | number | yes | — |
| orderType | enum (LIMIT/MARKET) | yes | — |
| limitPrice | number | no | — |
| status | enum | yes | — |
| executionDate | date | no | — |
| fillPrice | number | no | — |

### FINANCIAL_STATEMENT (BC-15)
| Attribute | Type | Required | Owner |
|---|---|---|---|
| statementId | string | yes | — |
| statementType | enum (BCTC/TINHONG) | yes | — |
| period | string (YYYY-QN) | yes | — |
| lineItemCode | string | yes | — |
| value | number | yes | — |
| unit | enum (VND/THOUSAND/MILLION) | yes | — |
| isAudited | boolean | no | — |

### MARKET_PRICE (Shared)
| Attribute | Type | Required | Owner |
|---|---|---|---|
| priceId | string | yes | — |
| symbol | string | yes | — |
| date | date | yes | — |
| open | number | yes | — |
| high | number | yes | — |
| low | number | yes | — |
| close | number | yes | — |
| volume | number | yes | — |
| source | enum | yes | — |

### EXCHANGE_RATE (Shared)
| Attribute | Type | Required | Owner |
|---|---|---|---|
| rateId | string | yes | — |
| fromCurrency | string | yes | — |
| toCurrency | string | yes | — |
| date | date | yes | — |
| rate | number | yes | — |
| source | enum | yes | — |

### INDICATOR (Shared)
| Attribute | Type | Required | Owner |
|---|---|---|---|
| indicatorId | string | yes | — |
| code | string | yes | — |
| date | date | yes | — |
| value | number | yes | — |
| unit | string | yes | — |
| source | enum | yes | — |

### FORECAST_ASSUMPTION (BC-15)
| Attribute | Type | Required | Owner |
|---|---|---|---|
| assumptionId | string | yes | — |
| scenario | string | yes | — |
| period | string | yes | — |
| assumptionKey | string | yes | — |
| value | number | yes | — |
| unit | string | yes | — |

## Shared vs Domain-Specific Decision

| Concern | Decision | Rationale |
|---|---|---|
| Audit trail | Shared | All types must be auditable |
| Versioning | Shared | All types support temporal versioning |
| Source system tracking | Shared | Provenance is cross-cutting |
| Validation rules | Domain-specific | Business rules differ by BC |
| Reconciliation | BC-15 only | Only financial statements reconcile |
| Portfolio attribution | BC-14 only | Investment-specific |
| Tax calculation | BC-15 only | Tax is corporate |

## Configuration Decision

Shared configuration (in SYS/DAT):
- Source system registry
- Currency list
- Period spine
- User/role definitions
- Notification templates

Domain-specific configuration:
- BC-14: Portfolio limits, order routing rules, benchmark definitions
- BC-15: Tax codes, covenant thresholds, APAR aging buckets, forecast scenarios