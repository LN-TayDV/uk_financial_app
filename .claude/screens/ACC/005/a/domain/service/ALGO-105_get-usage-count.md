# ALGO-105 — getUsageCount

## Input
`code: string`

## Output
`number` — count of `CashFlowStatement` rows referencing `code`

## Algorithm

```
1. SEARCH CashFlowStatement WHERE description.code = input.code
2. RETURN COUNT(rows)
```

Used to drive UI affordances:
- `usageCount === 0` → Xóa button enabled, Kích hoạt button enabled (only if isActive=false)
- `usageCount > 0`  → Xóa button disabled with tooltip, Kích hoạt hidden
- Category dropdown `disabled` when usageCount > 0