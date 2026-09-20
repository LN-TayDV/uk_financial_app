# 📋 ENTITY SUMMARY

**Total Tables: 77**

---

## 🎯 QUY ƯỚC MÃ HÓA

```
Screen Code: {ContextPrefix}{ScreenNumber}{Section}

Quy tắc:
1. Mỗi screen number phải có màn cha (a) TRƯỚC
2. a = Màn cha (Parent)
3. b, c, d... = Tab/Modal con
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

## 🏗️ SCREENS & TABS

---

### 1. HOM (Home) ✅

| Screen | Type | Parent | Status |
|--------|-------|--------|--------|
| HOM001 | Screen 01 | - | ✅ |
| HOM001a | **MÀN CHA** | HOM001 | ✅ |
| HOM001b | Quick Actions | HOM001a | ✅ |
| HOM001c | Recent Activity | HOM001a | ✅ |
| HOM002 | Screen 02 | - | ✅ |
| HOM002a | **MÀN CHA** | HOM002 | ✅ |
| HOM002b | Quick Trade Modal | HOM002a | ✅ |

---

### 2. PFL (Portfolio) ✅ [ARCHIVED — moved to `archive/screens-legacy/`]

| Screen | Type | Parent | Status |
|--------|-------|--------|--------|
| PFL001 | Screen 01 | - | ✅ |
| PFL001a | **MÀN CHA** | PFL001 | ✅ |
| PFL001b | Summary | PFL001a | ✅ |
| PFL001c | Allocation | PFL001a | ✅ |
| PFL002 | Screen 02 | - | ✅ |
| PFL002a | **MÀN CHA** | PFL002 | ✅ |
| PFL002b | Create Form | PFL002a | ✅ |

---

### 3. SEC (Securities) ✅

| Screen | Type | Parent | Status |
|--------|-------|--------|--------|
| SEC001 | Screen 01 | - | ✅ |
| SEC001a | **MÀN CHA** | SEC001 | ✅ |
| SEC001b | Search | SEC001a | ✅ |
| SEC001c | Results | SEC001a | ✅ |
| SEC002 | Screen 02 | - | |
| SEC002a | **MÀN CHA** | SEC002 | |
| SEC002b | Price Chart | SEC002a | |
| SEC002c | Statistics | SEC002a | |
| SEC003 | Screen 03 | - | |
| SEC003a | **MÀN CHA** | SEC003 | |

---

### 4. ORD (Orders)

| Screen | Type | Parent | Domains |
|--------|-------|--------|---------|
| ORD001 | Screen 01 | - | |
| ORD001a | **MÀN CHA** | ORD001 | Orders |
| ORD001b | Order Form | ORD001a | Orders |

---

### 5. TAX (Tax)

| Screen | Type | Parent | Domains |
|--------|-------|--------|---------|
| TAX001 | Screen 01 | - | |
| TAX001a | **MÀN CHA** | TAX001 | TaxLot |
| TAX001b | Summary | TAX001a | TaxLot |

---

### 6. ACC (Accounts)

| Screen | Type | Parent | Domains |
|--------|-------|--------|---------|
| ACC001 | Screen 01 | - | |
| ACC001a | **MÀN CHA** | ACC001 | Account |
| ACC001b | Account List | ACC001a | Account |

---

### 7. ANL (Analytics)

| Screen | Type | Parent | Domains |
|--------|-------|--------|---------|
| ANL001 | Screen 01 | - | |
| ANL001a | **MÀN CHA** | ANL001 | Portfolio |
| ANL001b | Performance | ANL001a | Portfolio |

---

### 8. SET (Settings)

| Screen | Type | Parent | Domains |
|--------|-------|--------|---------|
| SET001 | Screen 01 | - | |
| SET001a | **MÀN CHA** | SET001 | User |
| SET001b | Profile | SET001a | User |

---

## 📁 FILE LOCATIONS

```
.claude/
├── domain/
│   ├── entities/00-ENTITY_SUMMARY.md   ← File này
│   ├── home/
│   ├── portfolio/
│   └── securities/
│
├── screens/
│   ├── HOM001_A/      [ARCHIVED → `archive/screens-legacy/`]
│   ├── PFL001_A/     [ARCHIVED → `archive/screens-legacy/`]
│   └── SEC001_A/     [ARCHIVED → `archive/screens-legacy/`]
│
└── SKILL.md
```

---

## ➡️ NEXT

Gõ **"tiếp tục"** → **ORD001a** (Orders MÀN CHA)
