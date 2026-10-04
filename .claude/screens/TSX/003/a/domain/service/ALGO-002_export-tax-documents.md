# ALGO-002 — exportTaxDocuments

**Service:** WithholdingTaxService
**File:** domain/service/ALGO-002_export-tax-documents.md
**Screen:** TSX-003

---

## Input

| Field | Type | Source | Validation |
|---|---|---|---|
| portfolioId | string | URL param | required, UUID format |
| year | number | date picker | required, 4-digit year |
| documentType | '1099' | 'W-8BEN' | null | form | optional |
| format | 'PDF' | format selector | required |

## Output

```typescript
interface TaxDocument {
    type: string;                 // '1099' | 'W-8BEN' | 'TAX_CERTIFICATE'
    filename: string;             // e.g. "1099_2026_ABC.pdf"
    content: Blob;                // binary PDF content
    generatedAt: string;          // ISO timestamp
}
```

## Algorithm

```
FUNCTION exportTaxDocuments(input: { portfolioId, year, documentType?, format }): TaxDocument

1. VALIDATE inputs:
   1a. portfolioId, year, format required
   1b. IF format != 'PDF' THEN throw ValidationError("Only PDF format is supported")
   1c. IF documentType provided AND documentType NOT IN {'1099', 'W-8BEN'}
         THEN throw ValidationError("Invalid documentType")

2. DETERMINE required document types:
   2a. IF documentType provided → generate that specific type
   2b. IF documentType = null → generate all applicable types for this investor/year:
         i.   1099 (for US securities / US taxpayer)
         ii.  W-8BEN (for foreign investors claiming treaty benefits)
         iii. TAX_CERTIFICATE (domestic Vietnamese taxpayer)
   2c. Which document applies:
         i.   IF investor is US person / US taxpayer → 1099 (required by IRS)
         ii.  IF investor is foreign person → W-8BEN
         iii. IF investor is Vietnamese → TAX_CERTIFICATE

3. COLLECT data for each document type:

   3a. 1099-DIV (US dividends):
         i.   CALL getTaxWithholding({ portfolioId, year })
         ii.  Filter: only US-source dividends
         iii. Populate 1099-DIV fields:
               - Payer's TIN
               - Recipient's TIN
               - Gross dividends
               - Federal income tax withheld
               - Foreign country (if applicable)
               - Investment expenses

   3b. W-8BEN (beneficial ownership certification):
         i.   Load investor info (name, country, TIN)
         ii.  Load applicable tax treaty rates
         iii. Populate W-8BEN form fields:
               - Part I: Beneficial Owner identification
               - Part II: Claim of treaty benefits
               - Signature + date

   3c. TAX_CERTIFICATE (Vietnamese withholding tax):
         i.   CALL getTaxWithholding({ portfolioId, year })
         ii.  Populate certificate fields:
               - Company name and MST (from SET-SYS-01)
               - Tax period (year)
               - Total income
               - Tax withheld
               - Net income
               - Tax office jurisdiction

4. GENERATE PDF:
   4a. Use PDF library with template for each document type
   4b. Apply styling: company header, form number, instructions
   4c. 1099: IRS official form layout
   4d. W-8BEN: IRS official form layout (Form W-8BEN)
   4e. TAX_CERTIFICATE: Vietnamese tax authority format

5. SET filename:
   5a. 1099: "1099_DIV_${year}_${portfolioId.last4}.pdf"
   5b. W-8BEN: "W8BEN_${year}_${portfolioId.last4}.pdf"
   5c. TAX_CERTIFICATE: "Tax_Certificate_${year}_${portfolioId.last4}.pdf"
   5d. All types: ZIP file if multiple documents

6. RETURN TaxDocument { type, filename, content: Blob, generatedAt: NOW() }
```

## Edge Cases

| Case | Handling |
|---|---|
| No US-source dividends | 1099 not applicable → skip in multi-document export |
| Foreign investor without treaty | W-8BEN still required, but treaty section empty |
| Vietnamese taxpayer | Only TAX_CERTIFICATE applies |
| Multiple document types | Return first one if single document requested; ZIP if all |
| Document type not applicable | ValidationError with explanation |

## Invariants

```
INV-001: content is a valid PDF binary
INV-002: filename includes year and portfolio identifier
INV-003: generatedAt = NOW() timestamp
INV-004: Each document type follows the official form layout
INV-005: If documentType is specified, only that type is generated
```

## Data Lineage

```
Input:  TSX-003 document export trigger
Source: getTaxWithholding output, investor profile, SET-SYS-01 header
Output: TaxDocument Blob → browser download
```
