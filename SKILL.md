# SKILL: THIẾT KẾ MÀN HÌNH

## KÍCH HOẠT
Gõ **"tiếp tục"** hoặc **"/design"**

---

## 🎯 QUY ƯỚC MÃ HÓA

### Screen Code
```
{ContextPrefix}{ScreenNumber}{Section}

HOM001      → Screen 01 (không có a)
HOM001a     → Màn cha (Parent) của screen 01
HOM001b     → Tab/Modal con của HOM001a

HOM002      → Screen 02 (không có a)
HOM002a     → Màn cha (Parent) của screen 02
HOM002b     → Tab/Modal con của HOM002a
```

### Quy tắc
```
1. HOM001a phải tồn tại TRƯỚC khi tạo HOM001b
2. HOM002a phải tồn tại TRƯỚC khi tạo HOM002b
3. a = Màn cha (Parent)
4. b, c, d... = Tab/Modal con
```

### Context Prefix
| Context | Prefix |
|---------|--------|
| Home | HOM |
| Portfolio | PFL |
| Securities | SEC |
| Orders | ORD |
| Tax | TAX |
| Accounts | ACC |
| Analytics | ANL |
| Settings | SET |

---

## 📋 VÍ DỤ

### HOM (Home):
```
HOM001      → Screen 01 (number only)
HOM001a     → Home MÀN CHA của screen 01
HOM001b     → Quick Actions (con của HOM001a)
HOM001c     → Recent Activity (con của HOM001a)

HOM002      → Screen 02 (number only)
HOM002a     → Quick Trade MÀN CHA của screen 02
HOM002b     → Buy Form (con của HOM002a)
HOM002c     → Sell Form (con của HOM002a)
```

### PFL (Portfolio):
```
PFL001      → Screen 01
PFL001a     → Portfolio List MÀN CHA
PFL001b     → Summary Tab (con của PFL001a)
PFL001c     → Allocation Tab (con của PFL001a)

PFL002      → Screen 02
PFL002a     → Create Portfolio MÀN CHA
PFL002b     → Form Tab (con của PFL002a)
```

---

## 🔄 QUY TRÌNH

1. **Domain Design** → `domain/{context}/DOMAIN_DESIGN.md`
2. **Entities** → Liệt kê entities
3. **APIs** → `domain/{context}/API_SPEC.md`
4. **Screens** → Tạo màn cha (a) trước, sau đó mới tạo con (b, c)
5. **I18N** → `app-screens/{context}/i18n/`

---

## I18N Key
```
HOM001      → "Trang chủ"
HOM001_1    → "Tổng quan"
HOM001_2    → "Thao tác nhanh"
```

---

## 🎨 DESIGN SYSTEM

```css
--primary: #2563eb;
--success: #16a34a;
--danger: #dc2626;
--bg: #f8fafc;
--text: #1e293b;
```

---

## ➡️ NEXT

Gõ **"tiếp tục"** → **PFL001a** (Portfolio MÀN CHA)
