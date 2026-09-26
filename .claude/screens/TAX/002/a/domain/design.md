# TAX-002 — Domain Design

## Bounded Context: Tax Management

## Ubiquitous Language

| Term           | Definition                       |
|----------------|----------------------------------|
| Tax Lot        | Lô chứng khoán để tính thuế      |
| Capital Gain   | Lãi vốn (giá bán - giá mua)      |
| Holding Period | Thời gian nắm giữ                |
| Wash Sale      | Bán lỗ rồi mua lại trong 30 ngày |
| Tax Year       | Năm thuế                         |

---

## Aggregates

### TaxLot (Aggregate Root)

```typescript
interface TaxLot {
  id: string;
  securityId: string;
  purchaseDate: Date;
  purchasePrice: number;
  quantity: number;
  costBasis: number; // quantity * purchasePrice
  
  saleDate?: Date;
  salePrice?: number;
  proceeds?: number; // quantity * salePrice
  
  capitalGain: number; // proceeds - costBasis
  holdingPeriodDays: number;
  isLongTerm: boolean;
  
  taxStatus: TaxStatus;
  washSaleAdjustment: number;
  
  // Methods
  calculateCapitalGain(): number;
  isLongTermHolding(): boolean;
  applyWashSaleRule(adjustedGain: number): void;
}

type TaxStatus = 'OPEN' | 'SOLD' | 'WASH_SALE' | 'EXEMPT';
```

### TaxReport Entity

```typescript
interface TaxReport {
  id: string;
  userId: string;
  taxYear: number;
  
  // Summary
  totalIncome: number;
  shortTermGains: number;
  longTermGains: number;
  totalGains: number;
  totalLosses: number;
  netGainLoss: number;
  
  // Dividends
  totalDividends: number;
  qualifiedDividends: number;
  ordinaryDividends: number;
  
  // Tax
  shortTermTax: number;
  longTermTax: number;
  dividendTax: number;
  totalTax: number;
  paidTax: number;
  outstandingTax: number;
  
  // Status
  status: ReportStatus;
  createdAt: Date;
  updatedAt: Date;
}

type ReportStatus = 'DRAFT' | 'CALCULATED' | 'SUBMITTED' | 'APPROVED';
```

### Dividend Entity

```typescript
interface Dividend {
  id: string;
  securityId: string;
  exDate: Date;
  recordDate: Date;
  paymentDate: Date;
  
  amountPerShare: number;
  totalShares: number;
  grossAmount: number;
  taxWithheld: number;
  netAmount: number;
  
  qualified: boolean;
  taxYear: number;
}
```

---

## Value Objects

```typescript
interface TaxSummary {
  taxYear: number;
  grossIncome: number;
  totalDeductions: number;
  taxableIncome: number;
  estimatedTax: number;
  paidTax: number;
  balanceDue: number;
}

interface TaxBracket {
  minIncome: number;
  maxIncome: number;
  rate: number;
  baseTax: number;
}

interface WashSaleInfo {
  originalLoss: number;
  disallowedLoss: number;
  deferredGain: number;
  adjustment: number;
}
```

---

## Domain Services

```typescript
class TaxService {
  // Reports
  getTaxReport(userId: string, year: number): TaxReport;
  generateTaxReport(userId: string, year: number): TaxReport;
  
  // Tax Lots
  getTaxLots(userId: string, year: number): TaxLot[];
  createTaxLot(purchase: PurchaseData): TaxLot;
  closeTaxLot(lotId: string, sale: SaleData): TaxLot;
  
  // Calculations
  calculateCapitalGains(taxLots: TaxLot[]): CapitalGainsSummary;
  calculateDividendTax(securityId: string, year: number): number;
  calculateWashSaleAdjustment(lotId: string, newPurchases: PurchaseData[]): WashSaleInfo;
  
  // Exports
  exportTaxReport(reportId: string, format: 'PDF' | 'EXCEL'): File;
  
  // Filing
  submitTaxReport(reportId: string): void;
}

interface CapitalGainsSummary {
  shortTermGains: number;
  shortTermLosses: number;
  shortTermNet: number;
  longTermGains: number;
  longTermLosses: number;
  longTermNet: number;
  totalNet: number;
  taxLiability: number;
}
```

---

## Domain Events

```typescript
interface TaxLotCreated {
  eventType: 'TaxLotCreated';
  lotId: string;
  securityId: string;
  quantity: number;
  costBasis: number;
  timestamp: Date;
}

interface TaxLotClosed {
  eventType: 'TaxLotClosed';
  lotId: string;
  capitalGain: number;
  taxYear: number;
  timestamp: Date;
}

interface WashSaleDetected {
  eventType: 'WashSaleDetected';
  lotId: string;
  disallowedAmount: number;
  replacementLotId: string;
  timestamp: Date;
}

interface TaxReportGenerated {
  eventType: 'TaxReportGenerated';
  reportId: string;
  taxYear: number;
  totalTax: number;
  timestamp: Date;
}
```

---

## Business Rules

1. **Capital Gains Tax (Vietnam)**
    - Short-term (< 1 year): 20% of gains
    - Long-term (≥ 1 year): 10% of gains
    - Losses can offset gains within same year
    - Excess losses carried forward (max 3 years)

2. **Dividend Tax**
    - Tax rate: 5% withheld at source
    - No additional tax filing required for dividends

3. **Wash Sale Rule**
    - Loss disallowed if replacement purchased within 30 days before/after
    - Disallowed loss added to replacement lot's cost basis
    - Applies to same security only

4. **Holding Period Calculation**
    - Start: Day after purchase
    - End: Day of sale
    - Long-term: ≥ 365 days

5. **Tax Year**
    - January 1 to December 31
    - Report due: April 30 of following year

---

## API Contract

### Tax Report Endpoints

```typescript
// GET /api/tax/report?year=2026
// Response: TaxReport

// POST /api/tax/report/generate
// Request: { year: number }
// Response: TaxReport

// GET /api/tax/report/:id/pdf
// Response: File (PDF)

// GET /api/tax/report/:id/excel
// Response: File (Excel)
```

### Tax Lots Endpoints

```typescript
// GET /api/tax/lots?year=2026
// Response: TaxLot[]

// GET /api/tax/lots/:id
// Response: TaxLot

// POST /api/tax/lots
// Request: PurchaseData
// Response: TaxLot

// PUT /api/tax/lots/:id/close
// Request: SaleData
// Response: TaxLot
```

### Dividends Endpoints

```typescript
// GET /api/tax/dividends?year=2026
// Response: Dividend[]

// GET /api/tax/dividends/summary?year=2026
// Response: { gross: number, tax: number, net: number }
```
