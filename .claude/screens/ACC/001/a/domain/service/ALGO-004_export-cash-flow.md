# ALGO-004 — exportCashFlow

**Service:** CashFlowAnalysisService
**File:** domain/service/ALGO-004_export-cash-flow.md
**Screen:** ACC-001 — ACC-003 (Export modal)

---

## Input

| Field | Type | Source | Validation |
|---|---|---|---|
| accountId | string | HOM-001 / URL | required |
| period | ReportingPeriod | HOM-001 | required |
| filters | CashFlowFilters | Export modal | same as ALGO-001 |
| format | 'CSV' \| 'XLSX' | Export modal select | default CSV |

## Output

```typescript
interface ExportPayload {
    format: 'CSV' | 'XLSX';
    filename: string;  // "CashFlow_Q3-2026_2026-09-30.csv"
    content: Blob;     // file binary
    rowCount: number;
    generatedAt: string; // ISO timestamp
}
```

## Algorithm

```
FUNCTION exportCashFlow(input): ExportPayload

1. CALL getCashFlowMovements({ ...input, page: 1, pageSize: 10000 })
   // Export all matching rows, no pagination limit

2. BUILD export rows:
   header = ["Ngay", "Loai", "Danh muc", "So tien", "So tien rong",
             "Trang thai", "Muc tich luy", "Vi pham", "Mo ta"]

   FOR EACH statement IN statements:
     row = [
       formatDate(statement.date),
       i18n(statement.type),  // "Tien vao" / "Tien ra"
       i18n(statement.category), // "Hoat dong" / "Dau tu" / "Tai tro"
       formatMoney(statement.amount),
       formatMoney(statement.netAmount),
       i18n(statement.status),
       formatMoney(statement.cumulative),
       statement.isBreachDate ? "Co" : "",
       statement.description
     ]
     rows.push(row)

3. ADD summary rows at bottom:
   rows.push([])  // blank
   rows.push(["Tong tien vao", formatMoney(response.totalInflow)])
   rows.push(["Tong tien ra", formatMoney(response.totalOutflow)])
   rows.push(["Can doi rong", formatMoney(response.netFlow)])
   rows.push(["Nguong thanh khoan", formatMoney(response.safetyThreshold)])
   IF response.breachDate
     rows.push(["Ngay vi pham", response.breachDate])

4. GENERATE file:
   IF format = CSV
     THEN content = toCSV(header + rows)
     ELSE IF format = XLSX
     THEN content = toXLSX(header + rows)

5. filename = "CashFlow_" + period + "_" + today + "." + extension

6. RETURN ExportPayload
```

## Edge Cases

| Case | Handling |
|---|---|
| > 10000 rows | Paginate internally, no user limit |
| No data | Export with only headers, rowCount = 0 |
| CSV encoding | UTF-8 BOM for Excel compatibility |

## Invariants

```
INV-001: rowCount = statements.length (excludes summary rows)
INV-002: filename contains period and generation date
```
