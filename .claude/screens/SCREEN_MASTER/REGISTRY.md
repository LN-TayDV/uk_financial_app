# 📋 MASTER SCREEN REGISTRY

> ## 🟡 REFERENCE — `programs.json` ĐÃ XOÁ (không còn là SoT)
>
> Đường dẫn runtime trước đây: `uk.fn/fn.web/nts.uk.fn.web/src/main/webapp/view/_registry/programs.json`
> (**FE program registry SSOT**, `$comment`). File này **đã bị xoá** khỏi repository, nên KHÔNG thể dùng
> làm nguồn truths cho runtime. Bản đăng ký màn hình duy nhất hiện có là inventory trong file này
> + `info/MIGRATION_CHECKPOINT.md` + `info/FEATURE_TREE.md` (tất cả nằm trong `.claude/screens/prototype/`).
>
> **Hai đơn vị đo khác nhau — đừng so sánh chéo:**
>
> | Đơn vị | Số | Cách đếm |
> |---|---|---|
> | **Prototype screen** (`.claude/screens/prototype/src/views`) | **87** | Mỗi màn = `index.vue` + `{screen}.vm.ts` (+ `{screen}.style.css`) — đếm disk 2026-11-07 |
> | **SPEC file** (`.claude/screens/{CTX}/{NNN}/{sec}/SPEC.md`) | **87** | 72 screen group × variants (ACC 8 · ANL 2 · APA 5 · AUTH 1 · CAS 5 · CFN 6 · DAT 14 · FRM 4 · GOV 2 · HOM 1 · ORD 3 · PFL 7 · SEC 4 · SET 7 · SYS 6 · TAX 2 · TSX 8 · UID 2) |
> | **Screen group** (`{CTX}/{NNN}`, excl. `*_shared`) | **72** | 1 màn chính + các variant section (a/b/c…) |
> | **Context** (bounded context) | **18** | HOM, PFL, SEC, ORD, ACC, TAX, ANL, SET, APA, CAS, CFN, DAT, FRM, GOV, SYS, TSX, UID, **AUTH** (M-03, registered 2026-11-07) |
>
> **Mapping context (mới ↔ cũ/runtime prefix)** — tham chiếu từ `programs.json` trước khi xoá:
>
> | Context prototype | Prefix runtime (programs.json, đã xoá) | Tình trạng mapping | Ghi chú |
> |-------------------|----------------------------------------|--------------------|---------|
> | APA | `apar` | ✅ ĐÃ XÁC NHẬN (declared) | i18n `APAR001_*`, SPEC `apar001.*`, runtime `getModel('APAR001_A')` |
> | GOV | `gov` | ✅ Trùng tên chính xác | Namespace id khớp |
> | SYS | `sys` | ✅ Trùng tên chính xác | Namespace id khớp |
> | DAT | `data` | ⚠️ UNVERIFIED | Gốc tên tương tự, `DAT/001/a/i18n` dùng `"screenId": "DAT-001"` (gạch ngang) — chưa verify |
> | HOM | `home` | ⚠️ UNVERIFIED | Gốc tên tương tự, runtime `HOME001_A` vs prototype `HOM001_*` — lệch 1 ký tự |
> | ACC, ANL, CAS, CFN, FRM, ORD, PFL, SEC, SET, TAX, TSX, UID | (không có prefix runtime) | Chỉ có docs | 12 context design intent, không phải runtime fact |
> | (prefix runtime không có docs) | `cbm`, `cf`, `cfo`, `demo`, `form`, `func`, `sbiz` | — | 7 prefix runtime không có corresponding context docs |
>
> `DAT`/`data` và `HOM`/`home` giữ trạng thái **UNVERIFIED** (chỉ khớp số thứ tự + chủ đề). 12 context
> docs-only là **design intent**, giữ lại như thiết kế — **không** được coi là runtime fact (vì
> `programs.json` đã xoá, không thể verify lại).
>
> ⇒ Dòng *"✅ Tất cả screens có HTML wireframes + SPEC + Domain + Entity + i18n"* bên dưới
> **không đúng** với runtime (runtime registry không còn tồn tại).
>
> **Đã chốt 2026-10-04** (`investment-architecture/ARCHITECTURE.md` §53.4 Q1): runtime intent =
> **Vietnamese SME Corporate Finance + ERP**. 12 context docs-only kia là **design intent**, giữ
> lại như thiết kế — **không** được coi là runtime fact.
>
> **Đừng dùng file này làm nguồn cho navigation hay task assignment.** `programs.json` đã xoá;
> dùng `info/MIGRATION_CHECKPOINT.md` / `info/FEATURE_TREE.md` làm tham chiếu inventory.

**Cập nhật:** 2026-11-07 (registry resync theo M-02/M-03 + drift disk: 18 ctx · 73 group · 87 SPEC · 87 view). Trước đó: 2026-10-21 (gỡ tham chiếu `programs.json` đã xoá)
**Trạng thái:** ✅ *thiết kế* đầy đủ (87 SPEC) · ❌ *implement* chỉ có 12/18 context (theo prototype inventory; AUTH + 12 docs-only = design intent, không runtime fact)


---

## TỔNG QUAN THEO CONTEXT

> **Disk truth (2026-11-07 resync):** 18 context · 72 screen group · 87 SPEC · 87 view.
> Bản bảng này trước 2026-11-07 ghi thiếu (17 ctx / 77 view, lệch 6–10 màn tuỳ ctx) — đã sửa theo `find .claude/screens -name SPEC.md`.

| Context | Tên           | Screens                          | Priority |
|---------|---------------|----------------------------------|----------|
| **HOM** | Home          | HOM-001                          | P0       |
| **PFL** | Portfolio     | PFL-001, PFL-002(a,b,c,d,e,f)    | P0       |
| **SEC** | Securities    | SEC-001, SEC-002(a,b), SEC-003   | P0       |
| **ORD** | Orders        | ORD-001, ORD-002(a,b)            | P0       |
| **ACC** | Accounts      | ACC-001, ACC-002(a,b,c), ACC-003, ACC-005, ACC-101, ACC-102 | P0 |
| **TAX** | Tax           | TAX-001, TAX-002                 | P1       |
| **ANL** | Analytics     | ANL-001, ANL-002                 | P1       |
| **SET** | Settings      | SET-001(a,b,c,d), SET-002, SET-003, SET-004 | P2 |
| **APA** | Phải thu      | APA-001, APA-002, APA-003, APA-101, APA-102 | P0 |
| **CAS** | Cash Flow     | CAS-001~003, CAS-101~102         | P0       |
| **CFN** | CFO Analytics | CFN-001~004, CFN-101~102         | P0       |
| **DAT** | Data          | DAT-001~007, DAT-101~104, DAT-200~202 | P0 |
| **FRM** | Forecasting   | FRM-001~002, FRM-101~102         | P1       |
| **GOV** | Governance    | GOV-001, GOV-002                 | P0       |
| **SYS** | System        | SYS-101~106                      | P2       |
| **TSX** | Treasury      | TSX-001~003, TSX-101~102         | P1       |
| **UID** | UID           | UID-001~002                      | P2       |
| **AUTH** | Auth (M-03)  | AUTH-001                         | P0       |

> **Ghi chú resync:**
> - **SYS-101~106** (không còn 107) — M-02 DELETE, caveat legacy-numbering đã resolve (row 59 MATRIX gốc từ bulk commit `63fc4edd` "addd", không phải transcription tree legacy).
> - **AUTH-001** (M-03 REGISTER) — entry-screen, runtime `/api/v1/auth` thật (4 route). Provisioning domain + view reorg + i18n prefix `AUTH_N`↔`AUTH001_N` = item P9 (chưa làm).
> - **ACC** tăng thêm ACC-003/005/101/102; **DAT** thêm 007/104/200–202; **PFL-002** thêm e,f; **SET-001** thêm b,c,d; **GOV** thêm 002; **APA** thêm 003/102.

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

## LEGACY SCREENS (AUTH, APA, CAS, CFN, DAT, FRM, GOV, SYS, TSX, UID)

> Các màn này cần được review và cập nhật theo format mới.
> **Count = disk truth 2026-11-07** (SPEC files per context).

| Context | Count | Status        |
|---------|-------|---------------|
| AUTH    | 1     | 🔶 M-03 registered (provisioning → P9) |
| APA     | 5     | ⚠️ Cần review |
| CAS     | 5     | ⚠️ Cần review |
| CFN     | 6     | ⚠️ Cần review (M-13 / M-06 → P5) |
| DAT     | 14    | ⚠️ Cần review |
| FRM     | 4     | ⚠️ Cần review |
| GOV     | 2     | ⚠️ Cần review |
| SYS     | 6     | ⚠️ Cần review (M-02: 107 removed) |
| TSX     | 8     | ⚠️ Cần review |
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
