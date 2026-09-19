# PFL001a - Portfolio List (MÀN CHA)

## Screen Info
- **Code:** PFL001a
- **Context:** Portfolio
- **Name:** Danh mục đầu tư
- **Route:** /portfolios
- **Type:** MÀN CHA

---

## Tabs/Sections
| Code | Name | Parent | Description |
|------|------|--------|-------------|
| PFL001a | **MÀN CHA** | PFL001 | Portfolio List |
| PFL001b | Summary | PFL001a | Portfolio summary stats |
| PFL001c | Allocation | PFL001a | Target allocation overview |

---

## Layout Structure

```
┌─────────────────────────────────────────────────────────┐
│ PFL001_1: Header                                       │
│   - Title, Create button                               │
├─────────────────────────────────────────────────────────┤
│ PFL001_2: Stats Summary                               │
│   - Total Value | Total Gain/Loss | Positions          │
├─────────────────────────────────────────────────────────┤
│ PFL001_3: Portfolio List Table                        │
│   - Name | Value | Gain/Loss | Actions                 │
├─────────────────────────────────────────────────────────┤
│ PFL001_4: Target Allocation Preview                   │
└─────────────────────────────────────────────────────────┘
```

---

## Components
| Component | Description |
|-----------|-------------|
| StatCard | Card hiển thị giá trị thống kê |
| DataTable | Bảng danh sách danh mục |
| Button | Nút tạo mới |
| Modal | Create Portfolio Modal (PFL002b) |

---

## APIs
| API | Method | Endpoint |
|-----|--------|----------|
| /api/portfolios | GET | List portfolios |
| /api/portfolios/:id | GET | Portfolio detail |
| /api/portfolios/:id/positions | GET | Portfolio positions |

---

## I18N Keys
```json
{
  "PFL001": "Danh mục đầu tư",
  "PFL001_1": "Tiêu đề",
  "PFL001_1_1": "Danh sách danh mục",
  "PFL001_2": "Tổng quan",
  "PFL001_2_1": "Tổng giá trị",
  "PFL001_2_2": "Tổng lãi/lỗ",
  "PFL001_2_3": "Số danh mục",
  "PFL001_3": "Danh sách",
  "PFL001_3_1": "Tên",
  "PFL001_3_2": "Giá trị",
  "PFL001_3_3": "Lãi/Lỗ",
  "PFL001_3_4": "Hành động",
  "PFL001_4": "Phân bổ mục tiêu"
}
```

---

## Modal Screens
| Code | Name | Trigger |
|------|------|---------|
| PFL002b | Create Portfolio Modal | Click "Tạo mới" |

---

## Domains Included
| Domain | Entities | Mô Tả |
|--------|----------|--------|
| Portfolio | portfolio | Core portfolio |
| Position | position | Vị thế |
