# 📋 MASTER SCREEN REGISTRY

**Cập nhật:** 2026-09-20
**Trạng thái:** ✅ Tất cả screens có HTML wireframes + SPEC + Domain + Entity + i18n

---

## TỔNG QUAN THEO CONTEXT

| Context | Tên           | Screens                          | Priority |
|---------|---------------|----------------------------------|----------|
| **HOM** | Home          | HOM-001                          | P0       |
| **PFL** | Portfolio     | PFL-001, PFL-002(a,b,c,d)        | P0       |
| **SEC** | Securities    | SEC-001, SEC-002(a,b,c), SEC-003 | P0       |
| **ORD** | Orders        | ORD-001, ORD-002(a,b)            | P0       |
| **ACC** | Accounts      | ACC-001, ACC-002(a,b,c)          | P0       |
| **TAX** | Tax           | TAX-001, TAX-002                 | P1       |
| **ANL** | Analytics     | ANL-001, ANL-002                 | P1       |
| **SET** | Settings      | SET-001, SET-002, SET-003        | P2       |
| **APA** | Phải thu      | APA-001, APA-002, APA-101        | P0       |
| **CAS** | Cash Flow     | CAS-001~003, CAS-101~102         | P0       |
| **CFN** | CFO Analytics | CFN-001~004, CFN-101~102         | P0       |
| **DAT** | Data          | DAT-001~006, DAT-101~103         | P0       |
| **FRM** | Forecasting   | FRM-001~002, FRM-101~102         | P1       |
| **GOV** | Governance    | GOV-001                          | P0       |
| **SYS** | System        | SYS-101~107                      | P2       |
| **TSX** | Treasury      | TSX-001~003, TSX-101~102         | P1       |
| **UID** | UID           | UID-001~002                      | P2       |

---

## SCREEN CHI TIẾT

### HOM — Home

| Screen  | Type | Section | Status | Mô tả         |
|---------|------|---------|--------|---------------|
| HOM-001 | Main | a       | ✅      | CFO Dashboard |

### PFL — Portfolio

| Screen   | Type  | Section | Status | Mô tả                 |
|----------|-------|---------|--------|-----------------------|
| PFL-001  | Main  | a       | ✅      | Portfolio List        |
| PFL-002  | Main  | a       | ✅      | Portfolio Detail      |
| PFL-002b | Modal | b       | ✅      | Create/Edit Portfolio |
| PFL-002c | Tab   | c       | ✅      | Positions Tab         |
| PFL-002d | Tab   | d       | ✅      | Transactions Tab      |

### SEC — Securities

| Screen   | Type | Section | Status | Mô tả           |
|----------|------|---------|--------|-----------------|
| SEC-001  | Main | a       | ✅      | Security Search |
| SEC-002  | Main | a       | ✅      | Security Detail |
| SEC-002b | Tab  | b       | ✅      | Price Chart     |
| SEC-002c | Tab  | c       | ✅      | Statistics      |
| SEC-003  | Main | a       | ✅      | Watchlist       |

### ORD — Orders

| Screen   | Type  | Section | Status | Mô tả        |
|----------|-------|---------|--------|--------------|
| ORD-001  | Main  | a       | ✅      | Order List   |
| ORD-002  | Main  | a       | ✅      | Order Detail |
| ORD-002b | Modal | b       | ✅      | Create Order |

### ACC — Accounts

| Screen   | Type  | Section | Status | Mô tả           |
|----------|-------|---------|--------|-----------------|
| ACC-001  | Main  | a       | ✅      | Account Balance |
| ACC-002  | Main  | a       | ✅      | Account Detail  |
| ACC-002b | Modal | b       | ✅      | Deposit         |
| ACC-002c | Modal | c       | ✅      | Withdraw        |

### TAX — Tax

| Screen   | Type | Section | Status | Mô tả          |
|----------|------|---------|--------|----------------|
| TAX-001  | Main | a       | ✅      | Tax Management |
| TAX-001b | Tab  | b       | ✅      | Tax Lots       |
| TAX-001c | Tab  | c       | ✅      | Wash Sales     |
| TAX-002  | Main | a       | ✅      | Tax Report     |

### ANL — Analytics

| Screen   | Type | Section | Status | Mô tả               |
|----------|------|---------|--------|---------------------|
| ANL-001  | Main | a       | ✅      | Portfolio Analytics |
| ANL-001b | Tab  | b       | ✅      | Performance         |
| ANL-001c | Tab  | c       | ✅      | Allocation          |
| ANL-001d | Tab  | d       | ✅      | Risk                |
| ANL-002  | Main | a       | ✅      | Rebalance           |

### SET — Settings

| Screen   | Type | Section | Status | Mô tả         |
|----------|------|---------|--------|---------------|
| SET-001  | Main | a       | ✅      | Settings      |
| SET-001b | Tab  | b       | ✅      | Profile       |
| SET-001c | Tab  | c       | ✅      | Notifications |
| SET-001d | Tab  | d       | ✅      | Security      |

---

## LEGACY SCREENS (APA, CAS, CFN, DAT, FRM, GOV, SYS, TSX, UID)

> Các màn này cần được review và cập nhật theo format mới

| Context | Count | Status        |
|---------|-------|---------------|
| APA     | 3     | ⚠️ Cần review |
| CAS     | 5     | ⚠️ Cần review |
| CFN     | 6     | ⚠️ Cần review |
| DAT     | 9     | ⚠️ Cần review |
| FRM     | 4     | ⚠️ Cần review |
| GOV     | 1     | ⚠️ Cần review |
| SYS     | 7     | ⚠️ Cần review |
| TSX     | 5     | ⚠️ Cần review |
| UID     | 2     | ⚠️ Cần review |

---

## CSS VARIABLES

> **KHÔNG phải SoT.** Theo `uk-design/RULES.md §7 C-09`: token thật của hệ thống là
> **KO sass** `uk.fn/.../lib/nittsu/ui/style/sass/` (`nts-*`).
> Vue shim chỉ là **glue**. Bản hex dưới đây chỉ là **giá trị màu màn hình dùng khi
> dựng wireframe HTML** — dùng để tra cứu, **không** được copy làm token sản phẩm.
> Sửa token → sửa ở sass SoT, không sửa ở file này.

<!-- wireframe-only reference values -->

```css
--primary: #2563eb;
--primary-dark: #1d4ed8;
--success: #16a34a;
--success-bg: #dcfce7;
--danger: #dc2626;
--danger-bg: #fee2e2;
--warning: #d97706;
--warning-bg: #fef3c7;
--bg: #f8fafc;
--card-bg: #ffffff;
--border: #e2e8f0;
--text: #1e293b;
--text-light: #64748b;
```

---

## CẤU TRÚC FILE

```
.claude/screens/{CONTEXT}/{NUMBER}/{SECTION}/
├── SPEC.md              # BA Spec chi tiết
├── {context-001}.html  # HTML Wireframe
├── domain/
│   └── design.md       # Domain Design — nguồn gốc nghiệp vụ của màn
├── entity/
│   └── design.md       # Entity Model — suy ra TỪ domain, KHÔNG từ bảng DB
└── i18n/
    ├── vi.json         # Tiếng Việt
    └── en.json         # English
```

> **Hướng bắt buộc** (`investment-architecture`): `domain/design.md` → `entity/design.md`.
> `entity/design.md` **không** được suy ngược từ database table hay từ field của UI.
> Một `entity/design.md` chỉ hợp lệ khi đã trả lời đủ câu hỏi entity research
> (`investment-architecture/ARCHITECTURE.md` §9); chưa đủ thì `ENTITY = NOT READY`.

---

## QUY ƯỚC MÃ HÓA

### Screen ID

```
HOM-001      → Main screen
HOM-001a     → Màn cha (section a)
HOM-001b     → Tab/Modal con

SEC-002b     → Tab b của SEC-002
SEC-002c     → Tab c của SEC-002
```

### I18N Keys

```
HOM-001      → Screen name
HOM-001_1    → Section 1
HOM-001_2    → Section 2
HOM-001_2_1  → Item 1 in section 2
```

---

## WORKFLOW

1. ✅ Hoàn thành tất cả main screens (PFL, SEC, ORD, ACC, TAX, ANL, SET, HOM)
2. ✅ Hoàn thiện tất cả tabs/modals cho các màn chính
3. 🔲 Cập nhật screens cũ (APA, CAS, CFN...)
4. 🔲 Review và merge với screens cũ

---

**Legend:**

- ✅ = Hoàn thành
- 🔲 = Cần làm
- ⚠️ = Cần review
