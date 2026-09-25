# 📋 SCREEN REFERENCE INDEX

> **Vai trò (2026-09-25):** `.claude/screens/**` là **REFERENCE** — wireframe HTML + BA intent.
> **KHÔNG phải SSOT.** Khi tài liệu này mâu thuẫn code → `uk.fn/fn.web/.../view/**` thắng
> ([`../skills/uk-design/RULES.md` §7 C-11](../skills/uk-design/RULES.md)).
> **Token màu / CSS variable:** SoT là KO sass `nts.uk.com.js.web/.../lib/nittsu/ui/style/sass/`
> theo [`../LAW.md`](../LAW.md) §MUST. Bảng hex đã bị gỡ khỏi đây vì tạo SSOT thứ hai (C-09).

**Cập nhật:** 2026-09-20 · **Đối chiếu filesystem:** 2026-09-25

---

## TỔNG QUAN THEO CONTEXT

> ⚠ **Đội hình trên đĩa (đã đối chiếu 2026-09-25) ≠ bảng dưới.** Bảng này là **ý định thiết kế**.
> Sai lệch đã biết: `SET-002` · `SET-003` · `TAX-001b/c` · `ANL-001b/c/d` **không tồn tại**;
> `SYS` có `101–105,107` (không có `106`).
> Trạng thái `✅` = *có file spec*, **không** = *đã verify đầy đủ*. Danh sách màn thật trên đĩa: `ls .claude/screens/`.

| Context | Tên | Screens (ý định) | Priority | Có code ở `uk.fn/**/view/**`? |
|---------|------|-------------------|----------|------------------------------|
| **HOM** | Home | HOM-001 | P0 | ✅ `home/001` |
| **PFL** | Portfolio | PFL-001, PFL-002(a,b,c,d) | P0 | ❌ **không có** |
| **SEC** | Securities | SEC-001, SEC-002(a,b,c), SEC-003 | P0 | ❌ **không có** |
| **ORD** | Orders | ORD-001, ORD-002(a,b) | P0 | ❌ **không có** |
| **ACC** | Accounts | ACC-001, ACC-002(a,b,c) | P0 | ❌ **không có** |
| **TAX** | Tax | TAX-001, TAX-002 | P1 | ❌ **không có** |
| **ANL** | Analytics | ANL-001, ANL-002 | P1 | ❌ **không có** (`sbiz` là context riêng) |
| **SET** | Settings | SET-001(a,b,c,d) | P2 | ❌ **không có** |
| **APA** | Phải thu | APA-001, APA-002, APA-101 | P0 | ✅ `apar/001,002,101` |
| **CAS** | Cash Flow | CAS-001~003, CAS-101~102 | P0 | ✅ `cf/*` |
| **CFN** | CFO Analytics | CFN-001~004, CFN-101~102 | P0 | ✅ `cfo/*` |
| **DAT** | Data | DAT-001~006, DAT-101~103 | P0 | ✅ `data/*` (khớp 1–1) |
| **FRM** | Forecasting | FRM-001~002, FRM-101~102 | P1 | ⚠ `form/101` |
| **GOV** | Governance | GOV-001 | P0 | ✅ `gov/001` |
| **SYS** | System | SYS-101~107 | P2 | ✅ `sys/101–106` (lệch id 106↔107) |
| **TSX** | Treasury | TSX-001~003, TSX-101~102 | P1 | ❌ **không có** |
| **UID** | UID | UID-001~002 | P2 | ❌ **không có** |
| *(thiếu)* | — | — | — | ⚠ `cbm/ sbiz/ func/ demo/` **có code nhưng không có spec ở đây** |

---

## SCREEN CHI TIẾT

### HOM — Home

| Screen | Type | Section | Status | Mô tả |
|--------|-------|----------|--------|--------|
| HOM-001 | Main | a | ✅ | CFO Dashboard |

### PFL — Portfolio

| Screen | Type | Section | Status | Mô tả |
|--------|-------|----------|--------|--------|
| PFL-001 | Main | a | ✅ | Portfolio List |
| PFL-002 | Main | a | ✅ | Portfolio Detail |
| PFL-002b | Modal | b | ✅ | Create/Edit Portfolio |
| PFL-002c | Tab | c | ✅ | Positions Tab |
| PFL-002d | Tab | d | ✅ | Transactions Tab |

### SEC — Securities

| Screen | Type | Section | Status | Mô tả |
|--------|-------|----------|--------|--------|
| SEC-001 | Main | a | ✅ | Security Search |
| SEC-002 | Main | a | ✅ | Security Detail |
| SEC-002b | Tab | b | ✅ | Price Chart |
| SEC-002c | Tab | c | ✅ | Statistics |
| SEC-003 | Main | a | ✅ | Watchlist |

### ORD — Orders

| Screen | Type | Section | Status | Mô tả |
|--------|-------|----------|--------|--------|
| ORD-001 | Main | a | ✅ | Order List |
| ORD-002 | Main | a | ✅ | Order Detail |
| ORD-002b | Modal | b | ✅ | Create Order |

### ACC — Accounts

| Screen | Type | Section | Status | Mô tả |
|--------|-------|----------|--------|--------|
| ACC-001 | Main | a | ✅ | Account Balance |
| ACC-002 | Main | a | ✅ | Account Detail |
| ACC-002b | Modal | b | ✅ | Deposit |
| ACC-002c | Modal | c | ✅ | Withdraw |

### TAX — Tax

| Screen | Type | Section | Status | Mô tả |
|--------|-------|----------|--------|--------|
| TAX-001 | Main | a | ✅ | Tax Management |
| TAX-001b | Tab | b | ✅ | Tax Lots |
| TAX-001c | Tab | c | ✅ | Wash Sales |
| TAX-002 | Main | a | ✅ | Tax Report |

### ANL — Analytics

| Screen | Type | Section | Status | Mô tả |
|--------|-------|----------|--------|--------|
| ANL-001 | Main | a | ✅ | Portfolio Analytics |
| ANL-001b | Tab | b | ✅ | Performance |
| ANL-001c | Tab | c | ✅ | Allocation |
| ANL-001d | Tab | d | ✅ | Risk |
| ANL-002 | Main | a | ✅ | Rebalance |

### SET — Settings

| Screen | Type | Section | Status | Mô tả |
|--------|-------|----------|--------|--------|
| SET-001 | Main | a | ✅ | Settings |
| SET-001b | Tab | b | ✅ | Profile |
| SET-001c | Tab | c | ✅ | Notifications |
| SET-001d | Tab | d | ✅ | Security |

---

## LEGACY SCREENS (APA, CAS, CFN, DAT, FRM, GOV, SYS, TSX, UID)

> Các màn này cần được review và cập nhật theo format mới

| Context | Count | Status |
|---------|-------|--------|
| APA | 3 | ⚠️ Cần review |
| CAS | 5 | ⚠️ Cần review |
| CFN | 6 | ⚠️ Cần review |
| DAT | 9 | ⚠️ Cần review |
| FRM | 4 | ⚠️ Cần review |
| GOV | 1 | ⚠️ Cần review |
| SYS | 7 | ⚠️ Cần review |
| TSX | 5 | ⚠️ Cần review |
| UID | 2 | ⚠️ Cần review |

---

## CSS VARIABLES

**Không khai báo ở đây.** Token thật nằm ở KO sass `nts.uk.com.js.web/.../lib/nittsu/ui/style/sass/`
→ build `common.bundle`. Vue shim chỉ là glue. Xem [`../LAW.md`](../LAW.md) §MUST.

## CẤU TRÚC FILE

```
.claude/screens/{CONTEXT}/{NUMBER}/{SECTION}/
├── SPEC.md              # BA Spec chi tiết
├── {context-001}.html  # HTML Wireframe
├── domain/
│   └── design.md       # Domain Design (TypeScript)
├── entity/
│   └── design.md       # Entity Design (Tables)
└── i18n/
    ├── vi.json         # Tiếng Việt
    └── en.json         # English
```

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
