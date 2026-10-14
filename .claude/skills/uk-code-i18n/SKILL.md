---
name: uk-code-i18n
description: >-
  I18N bundle (vi.json + en.json) maintenance cho mọi màn hình uk.fn. Đọc UC names,
  enum values, DTO field labels, validation error messages từ uk-business, output
  là i18n key bundle khớp với HTML mock (uk-design) + Vue code (uk-code-vue-screen). Đảm bảo
  §36D i18n compliance: no dev shorthand, vi/en keys khớp nhau, value user-facing.
  Dùng cho /fn-i18n, khi tạo i18n bundle mới, sync giữa vi/en, audit i18n.

version: 1.0
domain: SHARED
status: ACTIVE
inputs: [UC names, enum values, DTO field labels, validation error messages from uk-business; HTML mock from uk-design; Vue code from uk-code-vue-screen]
outputs: [i18n key bundles (vi.json + en.json) per screen]
depends_on: [uk-business, uk-design, uk-code-vue-screen]
---

# uk-code-i18n — I18N Bundle Maintainer

## 1. PURPOSE

`uk-code-i18n` duy trì **i18n bundle** (`vi.json` + `en.json`) cho mọi màn hình uk.fn.

Mục tiêu: **mọi user-visible text đều có key, value = ngôn ngữ người dùng cuối hiểu.**

```
uk-business (UC + enum + DTO + rule)
  + uk-design (HTML mock text)
  ──────────────────────────────
  ↓
i18n bundle
  - vi.json
  - en.json
  + key ordering theo screen layout
  + sync check giữa vi/en
  + §36D compliance
```

### Nguyên tắc cốt lõi

> **i18n là user-facing, không phải developer-facing.**

Mọi giá trị i18n phải là ngôn ngữ người dùng cuối hiểu được:
- ✅ `DPO` (key) → `"Kỳ trả nợ bình quân"` (value)
- ❌ `"DPO"` (value — dev shorthand)

---

## 2. SCOPE

| Thuộc skill này | Phối hợp |
|---|---|
| i18n key bundle (vi/en) | `uk-business` (UC, enum, DTO field) + `uk-design` (HTML mock text) |
| Key ordering (theo screen layout) | `uk-design` (SPEC.md §3 wireframe) |
| Plural form / interpolation | `uk-business` (UC spec) + `uk-design` |
| Validation error messages | `uk-business` (V-{CTX}-NNN) + `uk-design` (form UX) |
| **Thêm business rule** | `uk-business` (KHÔNG ở đây) |
| **Sửa UC/HTML** | `uk-business` / `uk-design` (KHÔNG ở đây) |
| **Vue/TS code** | `uk-code-vue-screen` (KHÔNG ở đây) |

`uk-code-i18n` KHÔNG:
- Thêm business rule mới
- Đổi UC name
- Sửa HTML mock
- Sửa Vue code

`uk-code-i18n` ĐƯỢC:
- Tạo key mới cho text mới
- Sync vi/en
- Refactor key ordering
- Suggest thay thế dev shorthand → user-facing

---

## 3. PRECEDENCE

```
USER MESSAGE
  ↓
.claude/LAW.md
  ↓
uk-business/SKILL.md       ← UC, enum, DTO field, validation
uk-design/SKILL.md         ← HTML mock text, wireframe
  ↓
uk-code-i18n/SKILL.md      ← this file
  ↓
uk-review/SKILL.md         ← §36D audit
  ↓
archive
```

### Authority matrix

| Ai quyết | Scope |
|---|---|
| `uk-business` | UC name (user-facing), enum label, DTO field name, validation message |
| `uk-design` | UI text, layout order, i18n key naming convention |
| `uk-code-i18n` | Bundle structure, key ordering, sync vi/en, plural form |
| `uk-code-vue-screen` | `t('KEY')` usage, runtime resolution |
| `uk-review` | §36D audit (no dev shorthand, sync) |

---

## 4. DESIGN PRINCIPLE

### 4.1 Key = screen + n, không có hậu tố section

Format: `{CTX}{NNN}_{N}`

- ✅ `APA001_1` (APA-001, key #1)
- ✅ `APA001_2_1` (APA-001, key #2.1 — sub-key)
- ❌ `APA001_SECTION_HEADER` (cấm hậu tố section)

### 4.2 Value = user-facing language

| Không được | Phải là |
|---|---|
| `"DPO"` | `"Kỳ trả nợ bình quân"` |
| `"asOf"` | `"Tính đến ngày"` |
| `"#19"` | `"Mục 19"` |
| `"DATA-04"` | `"Dữ liệu khách hàng"` |
| `"BQ"` | `"Số dư cuối kỳ"` |
| `"? DPO"` | `"Kỳ trả nợ bình quân"` |
| `"CERT"` | `"Chứng nhận"` |
| `"TC-01"` | `"Loại 01"` |

### 4.3 Key ordering theo screen layout

Thứ tự key = thứ tự xuất hiện trên screen, không rải rác.

```
1. Page title
2. Breadcrumb
3. Function area (buttons)
4. Criteria / filter
5. Table headers
6. Form fields (theo thứ tự trên form)
7. Status / badge labels
8. Empty/error/loading messages
9. Modal / confirmation
10. Misc
```

### 4.4 Vi/En parallel

Cùng key, cùng nghĩa. KHÔNG được vi/en lệch key. KHÔNG được vi có key mà en thiếu (và ngược lại).

### 4.5 Plural form

```json
{
  "COMMON_TRANSACTION_COUNT": "{count} giao dịch",
  "COMMON_TRANSACTION_COUNT_PLURAL": "{count} giao dịch"
}
```

Hoặc dùng vue-i18n plural:

```json
{
  "en": {
    "COMMON_TRANSACTION_COUNT": "no transactions | {count} transaction | {count} transactions"
  }
}
```

### 4.6 Interpolation

```json
{
  "APA001_DELETE_CONFIRM": "Bạn có chắc xoá mã {code}?"
}
```

Vue: `t('APA001_DELETE_CONFIRM', { code: '0001' })` → `"Bạn có chắc xoá mã 0001?"`

---

## 5. PIPELINE — 6 STEP

### Step 1: READ INPUT

Đọc 4 artifact:

- [ ] `domain/design.md §4` — UC list
- [ ] `domain/design.md §3` — BR/INV/V rules (lấy error message)
- [ ] `domain/entity/design.md` — enum values
- [ ] `domain/dto/*.ts` — DTO field names (user-facing labels)
- [ ] `{ctx-nnn}.html` — HTML mock text
- [ ] `SPEC.md §3` wireframe — layout order
- [ ] Existing `i18n/vi.json` + `en.json` (nếu có)

**Nếu thiếu → STOP, quay lại skill owner.**

### Step 2: KEY INVENTORY

Tạo danh sách key cần có, theo layout order:

```yaml
# Ví dụ APA-001
keys:
  # Page (1-5)
  APA001_1: "Quản lý Khoản phải thu"           # title
  APA001_2: "Trang chủ / Công nợ / Quản lý Khoản phải thu"  # breadcrumb

  # Function area (6-10)
  APA001_3: "Tạo mới"
  APA001_4: "Lưu"
  APA001_5: "Xoá"
  APA001_6: "Xuất Excel"

  # Criteria (11-15)
  APA001_11: "Từ ngày"
  APA001_12: "Đến ngày"
  APA001_13: "Khách hàng"
  APA001_14: "Trạng thái"

  # Table headers (16-25)
  APA001_21: "Số hoá đơn"
  APA001_22: "Ngày phát sinh"
  APA001_23: "Khách hàng"
  APA001_24: "Số tiền"
  APA001_25: "Tuổi nợ"
  APA001_26: "Trạng thái"

  # Form fields (26-35)
  ...

  # Status badges (36-45)
  APA001_41: "Trong hạn"
  APA001_42: "Quá hạn 1-30 ngày"
  APA001_43: "Quá hạn 31-60 ngày"
  APA001_44: "Quá hạn 61-90 ngày"
  APA001_45: "Quá hạn trên 90 ngày"

  # Empty/Error/Loading (46-50)
  APA001_51: "Không có khoản phải thu nào"
  APA001_52: "Không tải được dữ liệu. Vui lòng thử lại."
  APA001_53: "Đang tải..."

  # Modal / Confirm (51-55)
  APA001_56: "Xác nhận xoá"
  APA001_57: "Bạn có chắc xoá khoản phải thu này?"
  APA001_58: "Xác nhận"

  # Validation messages (59-65)
  APA001_61: "Số hoá đơn không được trống"
  APA001_62: "Số tiền phải lớn hơn 0"
  ...

  # Misc (66+)
  ...
```

**Checklist:**
- [ ] Mỗi key trace được về UI element trong mock
- [ ] Mỗi key có user-facing value (không dev shorthand)
- [ ] Key ordering theo screen layout
- [ ] Đủ state (loading, empty, error)

### Step 3: VI.JSON

Tạo `vi.json` theo key inventory:

```json
{
  "APA001_1": "Quản lý Khoản phải thu",
  "APA001_2": "Trang chủ / Công nợ / Quản lý Khoản phải thu",
  "APA001_3": "Tạo mới",
  "APA001_4": "Lưu",
  "APA001_5": "Xoá",
  "APA001_6": "Xuất Excel",
  "APA001_11": "Từ ngày",
  "APA001_12": "Đến ngày",
  "APA001_13": "Khách hàng",
  "APA001_14": "Trạng thái",
  "APA001_21": "Số hoá đơn",
  "APA001_22": "Ngày phát sinh",
  "APA001_23": "Khách hàng",
  "APA001_24": "Số tiền",
  "APA001_25": "Tuổi nợ",
  "APA001_26": "Trạng thái",
  "APA001_41": "Trong hạn",
  "APA001_42": "Quá hạn 1-30 ngày",
  "APA001_43": "Quá hạn 31-60 ngày",
  "APA001_44": "Quá hạn 61-90 ngày",
  "APA001_45": "Quá hạn trên 90 ngày",
  "APA001_51": "Không có khoản phải thu nào",
  "APA001_52": "Không tải được dữ liệu. Vui lòng thử lại.",
  "APA001_53": "Đang tải...",
  "APA001_56": "Xác nhận xoá",
  "APA001_57": "Bạn có chắc xoá khoản phải thu này?",
  "APA001_58": "Xác nhận",
  "APA001_61": "Số hoá đơn không được trống",
  "APA001_62": "Số tiền phải lớn hơn 0"
}
```

**Checklist:**
- [ ] Đúng JSON format (no trailing comma, proper escape)
- [ ] Mỗi key có value (không empty, không null)
- [ ] Value user-facing language
- [ ] Special chars escaped đúng (`"`, `\`, `\n`)

### Step 4: EN.JSON

Tạo `en.json` song song:

```json
{
  "APA001_1": "Receivables Management",
  "APA001_2": "Home / Payables / Receivables Management",
  "APA001_3": "Create",
  "APA001_4": "Save",
  "APA001_5": "Delete",
  "APA001_6": "Export Excel",
  "APA001_11": "From date",
  "APA001_12": "To date",
  "APA001_13": "Customer",
  "APA001_14": "Status",
  "APA001_21": "Invoice number",
  "APA001_22": "Issue date",
  "APA001_23": "Customer",
  "APA001_24": "Amount",
  "APA001_25": "Aging days",
  "APA001_26": "Status",
  "APA001_41": "Current",
  "APA001_42": "Overdue 1-30 days",
  "APA001_43": "Overdue 31-60 days",
  "APA001_44": "Overdue 61-90 days",
  "APA001_45": "Overdue over 90 days",
  "APA001_51": "No receivables",
  "APA001_52": "Failed to load data. Please try again.",
  "APA001_53": "Loading...",
  "APA001_56": "Confirm delete",
  "APA001_57": "Are you sure you want to delete this receivable?",
  "APA001_58": "Confirm",
  "APA001_61": "Invoice number is required",
  "APA001_62": "Amount must be greater than 0"
}
```

**Checklist:**
- [ ] Cùng key set với vi.json (100% match)
- [ ] Cùng nghĩa (translation chính xác)
- [ ] Value user-facing language (không dev shorthand)
- [ ] Giữ interpolation `{var}` syntax

### Step 5: SYNC CHECK

Chạy sync check giữa vi/en:

```typescript
// scripts/check-i18n-sync.ts
import vi from '../i18n/vi.json';
import en from '../i18n/en.json';

function checkSync() {
  const viKeys = new Set(Object.keys(vi));
  const enKeys = new Set(Object.keys(en));

  const viOnly = [...viKeys].filter(k => !enKeys.has(k));
  const enOnly = [...enKeys].filter(k => !viKeys.has(k));

  if (viOnly.length > 0) {
    console.error('vi has keys missing in en:', viOnly);
  }
  if (enOnly.length > 0) {
    console.error('en has keys missing in vi:', enOnly);
  }

  // Check interpolation match
  for (const key of viKeys) {
    if (!enKeys.has(key)) continue;
    const viVars = extractVars(vi[key]);
    const enVars = extractVars(en[key]);
    if (!arraysEqual(viVars, enVars)) {
      console.error(`Mismatch vars for ${key}:`, { vi: viVars, en: enVars });
    }
  }
}

function extractVars(text: string): string[] {
  const matches = text.match(/\{(\w+)\}/g) || [];
  return matches.map(m => m.slice(1, -1));
}

function arraysEqual(a: string[], b: string[]): boolean {
  if (a.length !== b.length) return false;
  const sortedA = [...a].sort();
  const sortedB = [...b].sort();
  return sortedA.every((v, i) => v === sortedB[i]);
}

checkSync();
```

**Checklist:**
- [ ] vi key set = en key set (100%)
- [ ] Mỗi key có value ở cả 2 file
- [ ] Interpolation vars match giữa vi/en
- [ ] Plural form keys match

### Step 6: §36D AUDIT (tự chạy)

#### §36D-1: User-facing language

Grep i18n value cho dev shorthand:

```bash
grep -E "DPO|asOf|#19|DATA-04|BQ|CERT|TC-0[1-9]" i18n/vi.json i18n/en.json
```

Nếu có → fix value → user-facing.

#### §36D-2: HTML mock dùng i18n

Grep HTML cho hardcode text:

```bash
# Tìm text thuần ngoài data-i18n attribute
grep -E '>[A-Z][a-z]+ [a-z]+<' {ctx-nnn}.html
```

Nếu có → wrap với `data-i18n="KEY"` hoặc `i18n.getText('KEY')`.

#### §36D-3: vi/en keys khớp

Chạy sync check (Step 5).

#### §36D-4: Key ordering

Check thứ tự key trong JSON match screen layout order.

**GATE Pipeline:**

```
DONE khi:
  - Step 1 read đủ 4 artifact
  - Step 2 key inventory đầy đủ, theo layout order
  - Step 3 vi.json tạo xong, user-facing values
  - Step 4 en.json tạo xong, sync với vi.json
  - Step 5 sync check pass (0 mismatched keys, 0 mismatched vars)
  - Step 6 §36D audit pass (0 dev shorthand, 0 hardcode)
```

---

## 6. DELIVERABLE

```
view/{CTX}/{NNN}/
├── i18n/
│   ├── vi.json
│   └── en.json
└── i18n-mapping.md        # optional, mapping key → UI element
```

**File ownership:**

| File | Owner |
|---|---|
| `i18n/vi.json` | uk-code-i18n |
| `i18n/en.json` | uk-code-i18n |
| `i18n-mapping.md` | uk-code-i18n (optional, for audit) |

---

## 7. CANONICAL RULES (§I18N)

### §I18N-1 — Authority

| ID | Rule | Lvl |
|---|---|---|
| AUTH-I18N-01 | i18n = user-facing, không phải dev-facing | M |
| AUTH-I18N-02 | Cùng key set giữa vi/en | M |
| AUTH-I18N-03 | Thêm key mới = update cả 2 file | M |

### §I18N-2 — Key Naming

| ID | Rule | Lvl |
|---|---|---|
| KEY-001 | Format `{CTX}{NNN}_{N}` hoặc `{CTX}{NNN}_{N}_{M}` (sub-key) | M |
| KEY-002 | Không hậu tố section (`_HEADER`, `_FOOTER`) | M |
| KEY-003 | Numbering theo layout order, không random | M |
| KEY-004 | Common keys dùng prefix `COMMON:` (vd: `COMMON_SAVE`) | M |
| KEY-005 | Enum keys dùng prefix `CTXNNN_ENUM_` (vd: `APA001_ENUM_ACTIVE`) | M |

### §I18N-3 — Value

| ID | Rule | Lvl |
|---|---|---|
| VAL-001 | Value = user-facing language, không dev shorthand | M |
| VAL-002 | Cấm: DPO, DSO, CCC, asOf, #N, BQ, DATA-NN, ? DPO, CERT, TC-0N | M |
| VAL-003 | Enum value = label đầy đủ (`Trong hạn`, không `CURRENT`) | M |
| VAL-004 | Một concept = một key (không duplicate với wording khác) | M |
| VAL-005 | Độ dài value không quá 200 chars (cho layout) | R |
| VAL-006 | Interpolation giữ chỗ `{var}` (vue-i18n compatible) | M |

### §I18N-4 — Sync

| ID | Rule | Lvl |
|---|---|---|
| SYNC-001 | vi.json và en.json cùng key set | M |
| SYNC-002 | Thêm key = thêm ở cả 2 file | M |
| SYNC-003 | Xoá key = xoá ở cả 2 file | M |
| SYNC-004 | Interpolation vars phải match giữa vi/en | M |
| SYNC-005 | Plural form phải match giữa vi/en | M |

### §I18N-5 — Bundle Structure

| ID | Rule | Lvl |
|---|---|---|
| BUNDLE-001 | JSON format đúng (no trailing comma, proper quote) | M |
| BUNDLE-002 | Special chars escaped (`\"`, `\\`, `\t`, `\r`) | M |
| BUNDLE-003 | Indent 2 spaces hoặc tab (chọn 1, đồng nhất) | R |
| BUNDLE-004 | Sort keys theo layout order | M |
| BUNDLE-005 | Group keys theo region (page/function/criteria/table/form/etc) | R |

### §I18N-6 — Usage

| ID | Rule | Lvl |
|---|---|---|
| USE-001 | Mọi user-visible text trong HTML/Vue = `t('KEY')` hoặc `data-i18n` | M |
| USE-002 | Không hardcode text | M |
| USE-003 | Plural form: `t('KEY', { count: n })` | M |
| USE-004 | Interpolation: `t('KEY', { var: value })` | M |
| USE-005 | Enum label: dùng `t('CTXNNN_ENUM_VALUE')` thay vì hardcode | M |

### §I18N-7 — Pipeline Discipline

| ID | Rule | Lvl |
|---|---|---|
| PIPE-I18N-01 | KHÔNG nhảy step | M |
| PIPE-I18N-02 | KHÔNG thêm key không có trong mock (quay lại uk-design) | M |
| PIPE-I18N-03 | KHÔNG đổi UC name (quay lại uk-business) | M |
| PIPE-I18N-04 | KHÔNG xoá key đang dùng | M |
| PIPE-I18N-05 | KHÔNG sửa Vue/HTML để dùng key cũ (key cũ phải update) | M |

### §I18N-8 — Conflict Register

| ID | Conflict | Resolution |
|---|---|---|
| C-I18N-01 | Vi value ngắn gọn vs user-facing đầy đủ | **User-facing thắng**. Đừng rút gọn khiến user không hiểu. |
| C-I18N-02 | Key naming theo UI vs theo DTO | **UI thắng**. User nhìn thấy label, không phải field name. |
| C-I18N-03 | Thêm key mới ở Vue trước | **KHÔNG ĐƯỢC**. Phải tạo key ở đây trước, rồi mới dùng. |
| C-I18N-04 | Translation literal vs adapted | **Adapted thắng** cho user experience. KHÔNG dịch word-by-word. |

---

## 8. KEY NAMING PATTERN

### Format

```
{CTX}{NNN}_{N}[_{M}]
```

| Part | Ý nghĩa | Example |
|---|---|---|
| `{CTX}` | Context prefix (APA, ACC, HOM, etc) | APA |
| `{NNN}` | Screen number | 001 |
| `{N}` | Sequential number (01, 02, ...) | 21 |
| `{M}` | Optional sub-key | 2 |

### Example

```
APA001_1           ← APA-001, key #1
APA001_21          ← APA-001, key #21
APA001_21_1        ← APA-001, key #21 sub #1
APA001_ENUM_ACTIVE  ← Enum constant
COMMON_SAVE        ← Common across screens
```

### Reserved prefixes

| Prefix | Dùng cho |
|---|---|
| `COMMON_` | Dùng cho nhiều screen (Save, Cancel, OK, Error, Loading, etc) |
| `{CTX}NNN_ENUM_` | Enum values |
| `{CTX}NNN_TABLE_` | Table caption / aria-label |
| `{CTX}NNN_FORM_` | Form caption |
| `{CTX}NNN_MODAL_` | Modal title/message |

---

## 9. VALIDATION ERROR MESSAGE PATTERN

Validation message mapping từ V-{CTX}-NNN:

```
V-{CTX}-NNN  →  CTXNNN_VALIDATION_NNN  →  vi.json value  →  en.json value

Ví dụ:
V-APA-001  →  APA001_VALIDATION_1     →  "Số hoá đơn không được trống"  →  "Invoice number is required"
V-APA-002  →  APA001_VALIDATION_2     →  "Số tiền phải lớn hơn 0"        →  "Amount must be greater than 0"
```

Pattern trong code:

```typescript
// domain/dto/{CTX}DTO.ts
interface Request {
  readonly invoiceNumber: string;  // V-APA-001: required, max 20 chars
  readonly amount: number;         // V-APA-002: > 0
}

// vue component
<th>FORM_FIELD_LABEL</th>
<input :aria-invalid="errors.amount" :aria-errormessage="errors.amount ? $t('ACC005_VALIDATION_2') : ''" />
```

---

## 10. COMMON KEY BUNDLE (gợi ý)

Có thể share giữa các screen:

```json
{
  "COMMON_SAVE": "Lưu",
  "COMMON_CANCEL": "Hủy",
  "COMMON_DELETE": "Xoá",
  "COMMON_CREATE": "Tạo mới",
  "COMMON_EDIT": "Sửa",
  "COMMON_CONFIRM": "Xác nhận",
  "COMMON_CLOSE": "Đóng",
  "COMMON_LOADING": "Đang tải...",
  "COMMON_RETRY": "Thử lại",
  "COMMON_SEARCH": "Tìm kiếm",
  "COMMON_EXPORT": "Xuất",
  "COMMON_IMPORT": "Nhập",
  "COMMON_EMPTY": "Không có dữ liệu",
  "COMMON_ERROR": "Có lỗi xảy ra. Vui lòng thử lại.",
  "COMMON_REQUIRED": "Bắt buộc",
  "COMMON_OPTIONAL": "Tuỳ chọn",
  "COMMON_ACTIVE": "Đang dùng",
  "COMMON_INACTIVE": "Ngưng dùng",
  "COMMON_YES": "Có",
  "COMMON_NO": "Không"
}
```

Khi dùng:
```typescript
t('COMMON_SAVE')
```

---

## 11. HANDOFF CONTRACT

### uk-code-i18n → uk-design

**Output:** i18n bundle (vi/en), sẵn sàng cho HTML mock dùng.

**uk-design sẽ:**
- Wrap text trong HTML với `data-i18n="KEY"` hoặc gọi `i18n.getText('KEY')`
- Đảm bảo mọi text đều có key

### uk-code-i18n → uk-code-vue-screen

**Output:** i18n bundle đã approved, sync.

**uk-code-vue-screen sẽ:**
- Import vi.json + en.json vào main.ts
- Setup `createI18n` với locale + fallback
- Dùng `useI18n()` trong component

### uk-code-i18n → uk-review

**Audit cung cấp:**
- vi.json + en.json
- Key mapping table (key → UI element)

**uk-review sẽ chạy:**
- §36D-1 user-facing language
- §36D-2 HTML mock dùng i18n
- §36D-3 sync vi/en
- §36D-4 key ordering

---

## 12. STOP CONDITION

```
Step 1 read đủ 4 artifact
  AND Step 2 key inventory đầy đủ
  AND Step 3 vi.json tạo xong
  AND Step 4 en.json tạo xong
  STEP 5 sync check pass (0 mismatched)
  STEP 6 §36D audit pass
```

→ **STOP & chuyển uk-design/uk-code-vue-screen**

---

## 13. WORKFLOW COMMANDS

### `/fn-i18n {SCREEN_ID}`

```
PIPELINE:
1. Read input
2. Key inventory
3. vi.json
4. en.json
5. Sync check
6. §36D audit
STOP và chờ user
```

### `/fn-i18n-sync`

Chạy sync check vi/en. Mặc định read-only.

### `/fn-i18n-fix`

Chỉ sửa key cụ thể khi user yêu cầu.

### `/fn-i18n-export`

Export key bundle ra XLSX để translator làm việc.

---

## 14. LESSONS LEARNED

### Bug APA-002 (2026-09-02) — Lessons for uk-code-i18n

| # | Bug | Cách uk-code-i18n phải bắt |
|---|---|---|
| **L-01** | Dev term trong value | **VAL-002**: grep DPO/asOf/etc trong vi.json → fail |
| **L-09** | Text = key (fallback) | **USE-001**: HTML dùng `i18n.getText()`, không hardcode |
| **L-13** | Vi/en key lệch | **SYNC-001**: check vi key set = en key set |
| **L-14** | Interpolation var mismatch | **SYNC-004**: check `{var}` match giữa vi/en |
| **L-15** | Key rải rác không theo layout | **KEY-003**: order theo screen layout |

### Principle to avoid repeat

1. **User-facing language** — không dùng dev term.
2. **Sync first** — vi/en cùng key, cùng nghĩa, cùng var.
3. **Layout order** — key xếp theo screen layout.
4. **Common keys** — share key thay vì duplicate.
5. **Validation từ rule** — error message trỏ V-{CTX}-NNN.
6. **Plural aware** — count = 1, count = n khác nhau.

---

**User-facing → Layout-order → Sync vi/en → §36D → Handoff.**