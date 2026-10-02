# DescriptionCode — Entity Design

> **Aggregate Root**: DescriptionCodeBook (catalog of all DescriptionCode instances)
> **Bounded Context**: Cash Flow & Liquidity Management (Master Data sub-domain)
> **File**: entity/design.md

---

## Entity: DescriptionCode

```typescript
interface DescriptionCode {
    code: string;           // 4-char numeric "0001" — PK
    label: string;          // "Chi phí cuối kỳ" — max 120 chars
    category: FlowCategory; // OPERATING | INVESTING | FINANCING
    isActive: boolean;      // true if not soft-deleted
    usageCount: number;     // count of CashFlowStatement referencing
    createdAt: string;      // ISO datetime
    updatedAt: string;      // ISO datetime
}
```

## Value Objects

```typescript
type FlowCategory = 'OPERATING' | 'INVESTING' | 'FINANCING';

interface DescriptionCodeId {
    value: string;  // "0001"
    // INV: must match /^[0-9]{4}$/
}
```

## Aggregate Root: DescriptionCodeBook

```typescript
class DescriptionCodeBook {
    items: DescriptionCode[];

    findByCode(code: string): DescriptionCode | null;
    exists(code: string): boolean;
    count(): number;
    countActive(): number;
    countByCategory(category: FlowCategory): number;
}
```

## Invariants

| ID          | Description                                                                  |
|-------------|------------------------------------------------------------------------------|
| INV-DESC-001| `code` matches regex `/^[0-9]{4}$/`                                           |
| INV-DESC-002| `code` is unique across the catalog                                           |
| INV-DESC-003| `category` ∈ {OPERATING, INVESTING, FINANCING}                                |
| INV-DESC-004| A code can only be soft-deleted when `usageCount == 0`                        |
| INV-DESC-005| A code can only be reactivated when `usageCount == 0`                         |
| INV-DESC-006| A code with `usageCount > 0` is auto-`isActive=false` (computed at read-time)  |
| INV-DESC-007| `label` non-empty, max 120 chars                                              |
| INV-DESC-008| `label` is editable on referenced codes (no history break)                    |
| INV-DESC-009| `category` is NOT editable on referenced codes (would change aggregation)     |
| INV-AGGR-01 | At least one OPERATING code must exist in the catalog                         |

## Domain Events

| Event                       | Payload                                                  |
|-----------------------------|----------------------------------------------------------|
| DescriptionCodeCreated      | `{ code, label, category, timestamp }`                   |
| DescriptionCodeUpdated      | `{ code, patch, previousValues, timestamp }`             |
| DescriptionCodeDeactivated  | `{ code, reason: 'manual' | 'auto', timestamp }`         |
| DescriptionCodeReactivated  | `{ code, timestamp }`                                    |

## Seed data (initial 10 records)

| Code | Label                      | Category    | isActive | usageCount |
|------|----------------------------|-------------|----------|------------|
| 0001 | Chi phí cuối kỳ            | OPERATING   | false*   | 1          |
| 0002 | Đầu tư cổ phiếu            | INVESTING   | false*   | 1          |
| 0003 | Vay ngân hàng              | FINANCING   | false*   | 1          |
| 0004 | Trả lương                  | OPERATING   | false*   | 1          |
| 0005 | Mua thiết bị               | INVESTING   | false*   | 1          |
| 0006 | Thu tiền bán hàng          | OPERATING   | false*   | 1          |
| 0007 | Chi trả nhà cung cấp       | OPERATING   | false*   | 1          |
| 0008 | Hoàn tất danh mục cũ       | OPERATING   | false    | 0          |
| 0009 | Dự phòng tài chính         | FINANCING   | false    | 0          |
| 0010 | Đầu tư trái phiếu          | INVESTING   | true     | 0          |

(*) usageCount > 0 → INV-DESC-006 forces isActive=false at read-time.
