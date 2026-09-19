# 📋 ENTITY SUMMARY

**Total Tables: 77**

---

## 🎯 QUY ƯỚC MÃ HÓA

```
{ContextPrefix}{ScreenNumber}{Section}

Ví dụ:
DBO001      → Dashboard Screen (MÀN CHÍNH)
DBO001a     → Section a (Tab trong Dashboard)
DBO001b     → Section b
DBO001c     → Section c

Quy tắc: Màn "a" = MÀN HÌNH CHÍNH
         b, c, d... = Sub-sections/Tabs
```

### Context Prefix
| Context | Prefix |
|---------|--------|
| Dashboard | DBO |
| Portfolio | PFL |
| Securities | SEC |
| Orders | ORD |
| Tax | TAX |
| Accounts | ACC |
| Analytics | ANL |
| Settings | SET |

---

## 🏗️ CONTEXTS & SCREENS

---

### 1. DASHBOARD (DBO**)

**Entities:**
| Entity | Screens |
|--------|---------|
| portfolio | DBO001 |
| position | DBO001 |
| risk_metrics | DBO001 |
| notification | DBO001 |

**Screens:**
- DBO001: Dashboard Screen (Main)
  - DBO001a: Overview Stats
  - DBO001b: Portfolio Summary
  - DBO001c: Recent Activity
  - DBO001d: Alerts
- DBO002: Quick Actions Modal

---

### 2. PORTFOLIO (PFL**)

**Entities:**
| Entity | Screens |
|--------|---------|
| portfolio | PFL001 |
| target_allocation | PFL001 |
| target_allocation_entry | PFL001 |
| portfolio_cost_settings | PFL001 |
| portfolio_benchmark | PFL001 |
| investment_goal | PFL002 |

**Screens:**
- PFL001: Portfolio Screen (Main)
  - PFL001a: Portfolio List
  - PFL001b: Summary
  - PFL001c: Allocation
- PFL002: Create Portfolio Modal
  - PFL002a: Form
- PFL003: Portfolio Detail Screen
  - PFL003a: Holdings
  - PFL003b: Performance
  - PFL003c: Transactions

---

### 3. SECURITIES (SEC**)

**Entities:**
| Entity | Screens |
|--------|---------|
| security | SEC001, SEC002 |
| security_metadata | SEC002 |
| price_history | SEC002 |
| corporate_action | SEC002 |
| exchange | SEC001 |
| sector | SEC001 |
| asset_class | SEC001 |

**Screens:**
- SEC001: Security Search Screen (Main)
  - SEC001a: Search Bar
  - SEC001b: Results
  - SEC001c: Filters
- SEC002: Security Detail Screen
  - SEC002a: Price
  - SEC002b: Chart
  - SEC002c: Info
- SEC003: Watchlist Screen
- SEC004: Corporate Actions Screen

---

### 4. ORDERS (ORD**)

**Entities:**
| Entity | Screens |
|--------|---------|
| transaction | ORD001, ORD002 |
| dividend_detail | ORD002 |
| cash_movement | ORD001 |
| position | ORD003 |
| position_lot | ORD003 |

**Screens:**
- ORD001: Order Entry Screen (Main)
  - ORD001a: Buy/Sell Form
  - ORD001b: Order Book
- ORD002: Order History Screen
  - ORD002a: Orders List
  - ORD002b: Filters
- ORD003: Position Screen
  - ORD003a: Position List
  - ORD003b: Lot Details

---

### 5. TAX (TAX**)

**Entities:**
| Entity | Screens |
|--------|---------|
| tax_lot_harvest | TAX001 |
| wash_sale_tracking | TAX001 |
| capital_gains_summary | TAX002 |
| optimized_sell_order | TAX003 |
| tax_report | TAX004 |
| stt_calculation | TAX001 |

**Screens:**
- TAX001: Tax Overview Screen (Main)
  - TAX001a: Summary
  - TAX001b: Wash Sales
  - TAX001c: Harvesting
- TAX002: Capital Gains Screen
- TAX003: Tax Optimization Modal
- TAX004: Tax Report Screen

---

### 6. ACCOUNTS (ACC**)

**Entities:**
| Entity | Screens |
|--------|---------|
| account | ACC001, ACC002 |
| account_balance | ACC001 |
| bank_account | ACC002 |
| cash_flow | ACC003 |
| broker_connection | ACC002 |
| broker | ACC002 |

**Screens:**
- ACC001: Account Screen (Main)
  - ACC001a: Account List
  - ACC001b: Balances
- ACC002: Account Detail Screen
  - ACC002a: Transactions
  - ACC002b: Settings
- ACC003: Cash Flow Screen
- ACC004: Bank Linking Modal

---

### 7. ANALYTICS (ANL**)

**Entities:**
| Entity | Screens |
|--------|---------|
| position_snapshot | ANL001 |
| portfolio_valuation | ANL001 |
| benchmark_value | ANL002 |
| performance_period | ANL001 |
| risk_metrics | ANL003 |
| allocation_snapshot | ANL001 |
| rebalance_trade_recommendation | ANL004 |

**Screens:**
- ANL001: Analytics Screen (Main)
  - ANL001a: Performance
  - ANL001b: Allocation
  - ANL001c: History
- ANL002: Benchmark Compare Screen
- ANL003: Risk Analysis Screen
- ANL004: Rebalancing Screen

---

### 8. SETTINGS (SET**)

**Entities:**
| Entity | Screens |
|--------|---------|
| user | SET001, SET002 |
| user_portfolio | SET001 |
| user_preference | SET001 |
| notification_preference | SET003 |
| system_settings | SET002 |
| audit_log | SET004 |

**Screens:**
- SET001: Settings Screen (Main)
  - SET001a: Profile
  - SET001b: Preferences
- SET002: Security Screen
- SET003: Notifications Screen
- SET004: Audit Log Screen

---

## ➡️ NEXT

Gõ **"tiếp tục"** → Bắt đầu **DBO** context (Dashboard)
