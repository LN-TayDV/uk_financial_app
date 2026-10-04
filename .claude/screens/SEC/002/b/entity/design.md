# SEC-002b — Entity Design (Inherits from SEC-002/a)

> **Bounded Context:** Market Data (Supporting — Core Reference Data)
> **Parent:** SEC-002/a
> **Note:** This is a tab fragment. Reads from `price_history` and `security` tables (defined in SEC-002/a/entity/design.md).

---

## Persistence

SEC-002/b reads from entities defined in SEC-002/a:

- **`price_history`** table — primary read source for chart
- **`security`** table — for current price, symbol info
- **`corporate_action`** table — for adjustment factors (split/dividend)

---

## Screen-Specific Query

```typescript
interface ChartDataQuery {
    symbol: string;           // from SEC-002a route param
    chartType: 'LINE' | 'CANDLE' | 'BAR';
    period: '1D' | '1W' | '1M' | '3M' | '6M' | '1Y' | 'ALL';
}
```

---

## Price History Fields Used

| Field          | Usage                                      |
|----------------|-------------------------------------------|
| date           | X-axis                                    |
| open           | BAR/CANDLE open                           |
| high           | BAR/CANDLE high                           |
| low            | BAR/CANDLE low                            |
| close          | LINE default / BAR/CANDLE close           |
| adjusted_close | LINE with adjustments (split, dividends)  |
| volume         | Volume bar chart                          |
