# SEC-002b — Domain Design

**Screen:** SEC-002b — Price Chart Tab Fragment
**Bounded Context:** Market Data (Supporting — Core Reference Data)
**Parent screen:** SEC-002/a (Security Detail)
**Damodaran:** BC-6 (Multiples / Enterprise Value)

---

## Use Cases

### UC-SEC-010: View Price Chart
**Actor:** Investor
**Trigger:** Click "Biểu đồ" tab on SEC-002/a
**Postcondition:** Price chart displayed for selected symbol + period

#### Main Flow
1. Get `symbol` from SEC-002/a route param
2. User selects chart type (LINE/CANDLE/BAR) + period (1D/1W/1M/3M/6M/1Y/ALL)
3. `GET /api/securities/{symbol}/price-history?period={p}&type={t}`
4. Render ECharts with OHLCV data + volume bars

#### Chart Data Calculation
- LINE default: `adjusted_close` (split/dividend adjusted)
- CANDLE: open/high/low/close from `price_history`
- BAR: open/high/low/close from `price_history`
- Volume: `volume` column

---

## Chart Configuration

| Control       | Options                             | Default    |
|---------------|-------------------------------------|------------|
| Chart Type    | LINE, CANDLE, BAR                   | LINE       |
| Period        | 1D, 1W, 1M, 3M, 6M, 1Y, ALL      | 1M         |
| Price Source  | close, adjusted_close               | adjusted_close |
| Volume        | Show/hide                          | Show       |

---

## API Contract

| Method | Resource                                          | DTO                    |
|--------|---------------------------------------------------|------------------------|
| GET    | `/api/securities/{symbol}/price-history`          | `PriceHistoryDTO[]`    |
| GET    | `/api/securities/{symbol}/price-history?period=`  | `PriceHistoryDTO[]`    |

---

## Data Source

- **Primary:** `price_history` table (SEC-002/a)
- **Adjustment factors:** `corporate_action` table for split/dividend adjustments
- **Cache:** Redis cache with 15-min TTL for price data
