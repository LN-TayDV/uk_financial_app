# SECURITIES Context - Domain Design

## 1. BOUNDED CONTEXT

**Context:** Securities Management
**Mô tả:** Quản lý chứng khoán, tìm kiếm, theo dõi giá, corporate actions

---

## 2. AGGREGATES

### 2.1 Security Aggregate (Aggregate Root)

```typescript
class Security {
  id: string;
  symbol: string;
  name: string;
  exchangeId: string;
  sectorId: string;
  assetClassId: string;
  
  currentPrice: Money;
  dayChange: Money;
  dayChangePercent: Percentage;
  volume: number;
  marketCap: Money;
  
  // Methods
  updatePrice(newPrice: Money): void;
  getPriceHistory(from: Date, to: Date): PriceHistory[];
  getCorporateActions(): CorporateAction[];
}
```

### 2.2 PriceHistory Entity

```typescript
class PriceHistory {
  id: string;
  securityId: string;
  date: Date;
  open: Money;
  high: Money;
  low: Money;
  close: Money;
  volume: number;
  adjustedClose: Money;
}
```

### 2.3 CorporateAction Entity

```typescript
class CorporateAction {
  id: string;
  securityId: string;
  type: 'DIVIDEND' | 'SPLIT' | 'BONUS' | 'RIGHT';
  effectiveDate: Date;
  description: string;
  amount?: Money;
  ratio?: number;
}
```

---

## 3. VALUE OBJECTS

### 3.1 Money
```typescript
interface Money {
  amount: number;
  currency: string;
}
```

### 3.2 PriceQuote
```typescript
interface PriceQuote {
  securityId: string;
  price: Money;
  timestamp: Date;
  source: string;
}
```

---

## 4. DOMAIN SERVICES

### 4.1 SecurityService

```typescript
class SecurityService {
  search(query: string, filters: SearchFilters): Security[];
  getSecurity(id: string): Security;
  getPriceHistory(id: string, period: Period): PriceHistory[];
  getCorporateActions(id: string): CorporateAction[];
  addToWatchlist(userId: string, securityId: string): void;
  removeFromWatchlist(userId: string, securityId: string): void;
}
```

---

## 5. DOMAIN EVENTS

```typescript
interface SecurityPriceUpdated {
  eventType: 'SecurityPriceUpdated';
  securityId: string;
  oldPrice: Money;
  newPrice: Money;
  timestamp: Date;
}

interface CorporateActionAnnounced {
  eventType: 'CorporateActionAnnounced';
  securityId: string;
  actionType: string;
  effectiveDate: Date;
}
```

---

## 6. ENTITIES LIÊN QUAN

| Entity | Table | Mô Tả |
|--------|-------|--------|
| security | security | Core security |
| security_metadata | security_metadata | Additional info |
| price_history | price_history | Historical prices |
| corporate_action | corporate_action | Dividends, splits |
| exchange | exchange | Exchange info |
| sector | sector | Sector classification |
| asset_class | asset_class | Asset class |

---

## 7. SCREENS

| Screen | Tabs | Mô Tả |
|--------|-------|--------|
| SEC001a | **MÀN CHA** | Security Search |
| SEC001b | Search Results | Kết quả tìm kiếm |
| SEC001c | Filters | Bộ lọc |
| SEC002a | **MÀN CHA** | Security Detail |
| SEC002b | Price Chart | Biểu đồ giá |
| SEC002c | Statistics | Thống kê |
| SEC003a | **MÀN CHA** | Watchlist |

---

## 8. I18N KEYS

```
SEC001      = "Tìm kiếm chứng khoán"
SEC001_1    = "Tìm kiếm"
SEC001_1_1  = "Nhập mã hoặc tên"
SEC001_2    = "Kết quả"
SEC001_2_1  = "Mã"
SEC001_2_2  = "Giá"
SEC001_2_3  = "Thay đổi"

SEC002      = "Chi tiết chứng khoán"
SEC002_1    = "Biểu đồ"
SEC002_2    = "Thống kê"
SEC002_2_1  = "Giá cao nhất"
SEC002_2_2  = "Giá thấp nhất"
SEC002_2_3  = "KLBD"

ENUM.ASSET_CLASS.STOCK     = "Cổ phiếu"
ENUM.ASSET_CLASS.BOND      = "Trái phiếu"
ENUM.ASSET_CLASS.ETF        = "ETF"
```
