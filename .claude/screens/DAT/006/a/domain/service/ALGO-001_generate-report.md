# ALGO-001 — generateReport

**Service:** ReportService
**File:** domain/service/ALGO-001_generate-report.md
**Screen:** DAT-006

---

## Input

| Field | Type | Source | Validation |
|---|---|---|---|
| reportTemplateId | string | Template selector | required |
| parameters | record | Parameter form | optional, default {} |
| format | 'PDF' \| 'XLSX' \| 'HTML' | Format selector | required |
| periodId | string | Period selector | required |

## Output

```typescript
interface ReportResult {
    reportId: string;
    filename: string;
    content: Blob;
    pageCount: number;
    generatedAt: string;           // ISO timestamp
    sizeBytes: number;
}
```

## Algorithm

```
FUNCTION generateReport(input: GenerateReportRequest): ReportResult

1. reportId = UUID()
2. generatedAt = NOW()

3. LOAD template WHERE id = input.reportTemplateId
   3a. Get template definition: query definitions, layout, styles

4. MERGE parameters:
   4a. Fill template placeholders with input.parameters
   4b. Resolve periodId → period label

5. EXECUTE data queries:
   5a. FOR each data section in template:
         Execute query with periodId
         Map results to template section

6. RENDER report:
   6a. IF format = 'PDF'
         THEN render HTML → convert to PDF via PDF renderer
   6b. IF format = 'XLSX'
         THEN render data to XLSX workbook format
   6c. IF format = 'HTML'
         THEN render to HTML document

7. COMPUTE pageCount (PDF only):
   7a. Count pages in rendered PDF

8. GENERATE filename:
   8a. pattern: "{templateName}_{periodLabel}_{YYYYMMDD}.{ext}"
   8b. Sanitize filename

9. sizeBytes = content.length

10. STORE report metadata (id, templateId, periodId, format, generatedAt)

11. RETURN ReportResult
```

## Edge Cases

| Case | Handling |
|---|---|
| Template not found | Throw error: "Template not found" |
| Missing required parameters | Return error listing missing fields |
| Data query fails | Return error with query name |
| Unsupported format | Throw error: "Unsupported format" |
| Large report (>50MB) | Stream content, set timeout |

## Invariants

```
INV-001: content != null AND content.length > 0
INV-002: filename matches pattern: {name}_{period}_{date}.{ext}
INV-003: generatedAt is ISO timestamp
INV-004: pageCount > 0 for PDF format
```

## Data Lineage

```
Input:  DAT-006 → reportTemplateId, parameters, format, periodId
Source: Report template definitions + data tables
Output: ReportResult (Blob) → DAT-006 download
```
