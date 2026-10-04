# ALGO-002 — generateTaxReport

**Service:** TaxSummaryService
**File:** domain/service/ALGO-002_generate-tax-report.md
**Screen:** TSX-001

---

## Input

| Field | Type | Source | Validation |
|---|---|---|---|
| portfolioId | string | URL param | required, UUID format |
| year | number | date picker | required, 4-digit year |
| format | 'PDF' \| 'XLSX' | format selector | required |

## Output

```typescript
interface TaxReport {
    filename: string;             // e.g. "Tax_Report_2026_PortfolioABC.pdf"
    content: Blob;                // binary file content
    sections: {
        summary: ReportSection;   // totals, key figures
        lots: ReportSection;      // per-lot detail
        washSales: ReportSection;  // wash sale details
        harvesting: ReportSection; // tax loss harvesting opportunities
    };
    generatedAt: string;          // ISO timestamp
}

interface ReportSection {
    title: string;
    headers: string[];
    rows: (string | number)[][];
    footnotes: string[];
}
```

## Algorithm

```
FUNCTION generateTaxReport(input: { portfolioId, year, format }): TaxReport

1. VALIDATE inputs:
   1a. All required fields present and valid
   1b. format ∈ {PDF, XLSX}

2. CALL getTaxSummary (ALGO-TSX001-001):
   2a. taxSummary = getTaxSummary({ portfolioId, year })

3. FORMAT report sections:

   3a. SUMMARY section:
       headers: ["Metric", "Value (VND)"]
       rows: [
         ["Realized Gains", taxSummary.totals.realizedGains],
         ["Realized Losses", taxSummary.totals.realizedLosses],
         ["Net Gain/Loss", taxSummary.totals.netGainLoss],
         ["Short-Term Gains", taxSummary.totals.shortTermGains],
         ["Long-Term Gains", taxSummary.totals.longTermGains],
         ["Total Tax Due", taxSummary.totals.totalTaxDue],
         ["Tax Withheld", taxSummary.totals.totalTaxPaid],
         ["Outstanding Tax", taxSummary.totals.outstanding]
       ]
       footnotes: [
         "Short-term: holding period < 365 days (25% tax rate)",
         "Long-term: holding period >= 365 days (0.5% financial asset tax)"
       ]

   3b. LOTS section:
       headers: ["Symbol", "Acq. Date", "Sale Date", "Qty", "Proceeds", "Cost Basis", "Gain/Loss", "Term", "Tax Due"]
       rows: FOR each lot IN taxSummary.items:
         [
           lot.symbol,
           lot.acquisitionDate (format: dd/MM/yyyy),
           lot.saleDate (format: dd/MM/yyyy),
           lot.quantity,
           lot.proceeds,
           lot.costBasis,
           lot.realizedGain - lot.realizedLoss,
           lot.holdingTerm,
           lot.taxDue
         ]

   3c. WASH SALES section:
       headers: ["Symbol", "Loss Disallowed", "Replacement Security", "Adjustment Date"]
       rows: FOR each lot IN taxSummary.items WHERE washSaleAdjustment > 0
       footnotes: ["Per Section 1250 IRC — wash sale loss disallowed and added to replacement lot basis"]

   3d. HARVESTING section (opportunity analysis):
       rows: FOR each unrealized_loss_position WHERE loss > threshold
         [
           security.symbol,
           unrealizedLoss,
           potentialTaxSavings = unrealizedLoss × applicableTaxRate,
           "Consider selling to realize tax loss"
         ]
       NOTE: Only include if unrealized positions exist

4. GENERATE file:
   4a. IF format = 'PDF':
         i.   Use PDF generation library (e.g., reportlab, weasyprint)
         ii.  Apply company letterhead from SET-SYS-01
         iii. Add footer: "Generated ${NOW()} | For tax purposes only"
   4b. IF format = 'XLSX':
         i.   Use Excel generation library (e.g., openpyxl)
         ii.  One sheet per section
         iii. Apply currency formatting (VND, #.###)
   4c. filename = "Tax_Report_${year}_${portfolioId.last4chars}.${ext}"

5. RETURN TaxReport { filename, content: Blob, sections, generatedAt: NOW() }
```

## Edge Cases

| Case | Handling |
|---|---|
| No tax lots for year | Summary shows zeros, LOTS/WASH sections empty, still generates valid report |
| Large dataset (1000+ lots) | Paginate in XLSX (max 65535 rows per sheet), chunk in PDF |
| No wash sales | WashSales section shows "No wash sales detected" |
| No harvesting opportunities | Harvesting section shows "No harvesting opportunities found" |
| format not supported | ValidationError |

## Invariants

```
INV-001: content is binary Blob matching requested format
INV-002: filename includes year and portfolio identifier
INV-003: generatedAt = NOW() timestamp
INV-004: All monetary values in VND (no currency conversion in report)
INV-005: Sections contain all data from taxSummary plus harvesting analysis
```

## Data Lineage

```
Input:  TSX-001 export trigger
Source: getTaxSummary output + unrealized positions + SET-SYS-01 header
Output: TaxReport Blob → browser download
```
