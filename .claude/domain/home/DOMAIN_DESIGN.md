# HOME Context - Domain Design

## 1. BOUNDED CONTEXT

**Context:** Home / Dashboard
**Mô tả:** Màn hình tổng quan hiển thị thông tin chính từ nhiều domains

---

## 2. AGGREGATES

### 2.1 Dashboard Aggregate (Read-only)

**Purpose:** Tổng hợp dữ liệu từ nhiều domains để hiển thị

**Entities:**
- DashboardSummary (Value Object)
- QuickAction (Value Object)
- ActivityItem (Value Object)
- AlertItem (Value Object)

---

## 3. VALUE OBJECTS

### 3.1 DashboardSummary
```typescript
interface DashboardSummary {
  totalPortfolioValue: Money;
  totalGainLoss: Money;
  totalGainLossPercent: Percentage;
  todayChange: Money;
  todayChangePercent: Percentage;
  positionCount: number;
  orderCount: number;
  pendingOrderCount: number;
}
```

### 3.2 QuickAction
```typescript
interface QuickAction {
  id: string;
  type: 'BUY' | 'SELL' | 'TRANSFER' | 'DEPOSIT' | 'WITHDRAW';
  label: string;
  icon: string;
  route: string;
}
```

### 3.3 ActivityItem
```typescript
interface ActivityItem {
  id: string;
  type: 'ORDER' | 'DIVIDEND' | 'DEPOSIT' | 'WITHDRAW';
  title: string;
  description: string;
  amount?: Money;
  timestamp: Date;
  status: string;
}
```

### 3.4 AlertItem
```typescript
interface AlertItem {
  id: string;
  type: 'INFO' | 'WARNING' | 'SUCCESS';
  title: string;
  message: string;
  actionUrl?: string;
  isRead: boolean;
}
```

---

## 4. DOMAIN SERVICES

### 4.1 DashboardService

```typescript
class DashboardService {
  // Lấy tổng quan dashboard
  getDashboardSummary(portfolioId: string): DashboardSummary

  // Lấy quick actions
  getQuickActions(): QuickAction[]

  // Lấy recent activities
  getRecentActivities(limit: number): ActivityItem[]

  // Lấy alerts
  getAlerts(userId: string): AlertItem[]

  // Refresh dashboard data
  refreshDashboard(portfolioId: string): void
}
```

---

## 5. DOMAIN EVENTS

```typescript
// DashboardSubscribed
interface DashboardRefreshed {
  eventType: 'DashboardRefreshed';
  portfolioId: string;
  timestamp: Date;
}

// AlertClicked
interface AlertClicked {
  eventType: 'AlertClicked';
  alertId: string;
  userId: string;
  timestamp: Date;
}
```

---

## 6. ENTITIES LIÊN QUAN

| Entity | Domain | Mô Tả |
|--------|--------|---------|
| portfolio | Portfolio | Danh mục đầu tư |
| position | Position | Vị thế |
| transaction | Orders | Giao dịch |
| order | Orders | Lệnh |
| security | Securities | Chứng khoán |
| alert | Notification | Thông báo |

---

## 7. SCREENS

| Screen | Tabs | Mô Tả |
|--------|-------|--------|
| HOM001a | **MÀN CHÍNH** | Home Dashboard |
| HOM001b | Quick Actions | Thao tác nhanh |
| HOM001c | Recent Activity | Hoạt động gần đây |
| HOM002a | **MÀN CHÍNH** (Modal) | Quick Trade |

---

## 8. I18N KEYS

```
HOM001a     = "Trang chủ"
HOM001a_1   = "Tổng quan"
HOM001a_1a  = "Tổng giá trị"
HOM001a_1b  = "Lãi/Lỗ"
HOM001a_1c  = "Số vị thế"

HOM001b     = "Thao tác nhanh"
HOM001b_1   = "Mua"
HOM001b_2   = "Bán"
HOM001b_3   = "Nạp tiền"
HOM001b_4   = "Rút tiền"

HOM001c     = "Hoạt động gần đây"
HOM001c_1   = "Ngày"
HOM001c_2   = "Mô tả"
HOM001c_3   = "Số tiền"
```
