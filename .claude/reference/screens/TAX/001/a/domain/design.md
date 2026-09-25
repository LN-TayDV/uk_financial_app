# TAX-001 — Domain Design

## Bounded Context: Tax Management

## Aggregates

### TaxLot (Aggregate Root)

```typescript
interface TaxLot {
  id: string;
  portfolioId: string;
  securityId: string;
  purchaseDate: Date;
  quantity: number;
  costBasis: number;
  adjustedCostBasis: number;
  term: 'SHORT_TERM' | 'LONG_TERM';
  washStatus: 'WASHED' | 'NOT_WASHED';
  
  // Methods
  calculateGainLoss(currentPrice: number): number;
  isLongTerm(thresholdDays: number): boolean;
  markAsWashed(replacementLotId: string): void;
}
```

### WashSale Entity

```typescript
interface WashSale {
  id: string;
  originalLotId: string;
  replacementSecurityId: string;
  replacementLotId: string;
  disallowedAmount: number;
  disallowedPeriodStart: Date;
  disallowedPeriodEnd: Date;
}
```

## Value Objects

```typescript
interface TaxSummary {
  totalTaxLiability: number;
  shortTermGains: number;
  longTermGains: number;
  shortTermLosses: number;
  longTermLosses: number;
  washSaleDisallowances: number;
}
```

## Domain Services

```typescript
class TaxService {
  getTaxLots(portfolioId: string): TaxLot[];
  calculateTaxSummary(portfolioId: string): TaxSummary;
  getWashSales(portfolioId: string): WashSale[];
  getHarvestingOpportunities(portfolioId: string): HarvestingOpportunity[];
  processHarvesting(lotId: string, replacementSecurityId: string): void;
}
```
