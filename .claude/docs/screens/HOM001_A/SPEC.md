# HOM001a - Home (MÀN CHÍNH)

## Screen Info
- **Code:** HOM001a
- **Context:** Home
- **Name:** Trang chủ
- **Route:** /home
- **Type:** MÀN CHÍNH

---

## Tabs/Sections
| Code | Name | Description |
|------|------|-------------|
| HOM001a | **MÀN CHÍNH** | Home Overview |
| HOM001b | Quick Actions | Thao tác nhanh |
| HOM001c | Recent Activity | Hoạt động gần đây |

---

## Layout Structure

```
┌─────────────────────────────────────────────────────────┐
│ HOM001_1: Header                                       │
│   - Logo, User menu, Notifications                      │
├─────────────────────────────────────────────────────────┤
│ HOM001_2: Stats Cards (4 cards)                        │
│   - HOM001_2_1: Total Portfolio Value                 │
│   - HOM001_2_2: Total Gain/Loss                       │
│   - HOM001_2_3: Today Change                          │
│   - HOM001_2_4: Pending Orders                        │
├─────────────────────────────────────────────────────────┤
│ HOM001_3: Quick Actions Row                            │
│   - Buy | Sell | Deposit | Withdraw                     │
├─────────────────────────────────────────────────────────┤
│ HOM001_4: Recent Activity Table                        │
│   - Date | Type | Description | Amount | Status         │
├─────────────────────────────────────────────────────────┤
│ HOM001_5: Alerts Section                               │
└─────────────────────────────────────────────────────────┘
```

---

## I18N Keys
```json
{
  "HOM001": "Trang chủ",
  "HOM001_1": "Tổng quan",
  "HOM001_2_1": "Tổng giá trị",
  "HOM001_2_2": "Lãi/Lỗ",
  "HOM001_2_3": "Hôm nay",
  "HOM001_2_4": "Lệnh chờ",
  "HOM001_3_1": "Mua",
  "HOM001_3_2": "Bán",
  "HOM001_3_3": "Nạp tiền",
  "HOM001_3_4": "Rút tiền",
  "HOM001_4": "Hoạt động gần đây"
}
```

---

## Modal Screens
| Code | Name | Trigger |
|------|------|---------|
| HOM002a | Quick Trade Modal | Click Buy/Sell |
