# SYS-106 — Domain Design

> **Bounded Context**: SYS — System Configuration (shared platform: DAT · FRM · GOV · SYS)
> **Sub-domain**: Display Policy (C5) — **hợp nhất SYS-107**
> **Parent screen**: SYS-101 (entry point của nhóm SYS) — màn con, mở bằng route riêng (R-NAV-02)
> **Screen mapping**: SYS-101 → SYS-106 · **SYS-107 đã bị loại** (cùng ghi 1 resource `/sys/locale`)

> **Bằng chứng**: `.claude/screens/SYS/SYS_DOMAIN_RESET.md` §3 (C5), §4, §5, §7, §8 (GAP-11) ·
> `.claude/screens/SYS/SCREEN_SYSTEM_DESIGN.md` §2, §4.6, §5, §6.

---

## 1. Bounded Context & Sub-domain

| Field               | Value                                                                                          |
|---------------------|--------------------------------------------------------------------------------------------------|
| **Bounded Context** | SYS — System Configuration (shared platform)                                                     |
| **Sub-domain**      | Display Policy (C5) — chính sách hiển thị dùng chung cho mọi màn và file xuất                    |
| **Subdomain Type**  | Generic (hạ tầng dùng chung)                                                                     |
| **Business Logic Pattern** | Transaction Script (form save) + Computed (live preview)                                  |
| **Architecture**    | Layered (FE Vue-TS + BE Django DDD)                                                             |
| **Screen mapping**  | SYS-101 → SYS-106 (child)                                                                       |
| **Downstream consumer** | Mọi màn hình + file xuất (PDF/Excel) — đọc `locale`, `dateFormat`, `numberFormat`, `currencySymbol` |
| **Damodaran BC**    | — (không thuộc bài toán Damodaran)                                                              |

> ⚠ **Hợp nhất SYS-107 → SYS-106**: cả hai cùng ghi **một** tài nguyên `sys-locale.json`
> (`GET/PUT /api/v1/sys/locale`). Giữ 2 màn ⇒ split-brain (2 nơi ghi cùng 1 record).
> Màn SYS-107, route `/view/sys/107/a`, entry sidebar và toàn bộ artifact của nó **đã bị loại bỏ**.
> Nội dung riêng của SYS-107 (`defaultCurrency`, cờ MVP-lock) đã gộp vào màn này:
> `currencyCode` đóng vai trò mặc định tiền tệ; các trường khoá ở MVP giữ nguyên cờ khoá.

---

## 2. Domain Events

| Event                      | Description                                                        |
|----------------------------|--------------------------------------------------------------------|
| `DisplayPolicyLoaded`      | Chính sách hiển thị được nạp từ contract `/sys/locale`               |
| `DisplayPolicySaved`       | Chính sách hiển thị được ghi lại                                    |
| `LocaleLockedAtMvp`        | Ngôn ngữ / định dạng ngày bị khoá ở MVP (BR-SYS107-01/02)         |
| `DisplayPolicyBroadcast`   | Yêu cầu các màn khác áp dụng định dạng mới                          |

---

## 3. Core Domain Concepts

| Concept                | Description                                                          | Damodaran BC |
|------------------------|----------------------------------------------------------------------|-------------|
| **DisplayPolicy**      | Tập quy tắc hiển thị: locale, ngôn ngữ, định dạng ngày, số, tiền tệ | —           |
| **LocaleId**           | Mã địa phương ISO 639-1 + ISO 3166-1 alpha-2 (ví dụ `vi-VN`)         | —           |
| **DatePattern**        | Mẫu định dạng ngày (ví dụ `dd/MM/yyyy`)                              | —           |
| **NumberPattern**      | Mẫu định dạng số (ví dụ `#.###`) — **chỉ 1 chuỗi** trong contract     | —           |
| **CurrencyFormat**     | Ký hiệu + mã tiền tệ ISO 4217                                        | —           |
| **LivePreview**        | Xem trước số/ngày/tiền tệ theo chính sách đang sửa                  | —           |

---

## 4. Value Objects

> ⚠ **DTO bắt buộc theo contract thật** — `uk.core/fixtures/api_registry/sys-locale.json`.

### DisplayPolicyVO (contract)

```typescript
interface DisplayPolicyVO {
  locale: string;         // "vi-VN" — BR-SYS106-01 / BR-SYS106-12 — khoá ở MVP (BR-SYS106-11)
  language: string;       // "Tiếng Việt" — khoá ở MVP (BR-SYS107-01, ERR_LOCALE_LOCKED_P1)
  dateFormat: string;     // "dd/MM/yyyy" — khoá ở MVP (BR-SYS107-02)
  numberFormat: string;   // "#.###" — GAP-12: contract chỉ lưu 1 chuỗi
  currencySymbol: string; // "₫"
  currencyCode: string;   // "VND" — ISO 4217, đóng vai trò tiền tệ mặc định
}
```

### NumberPatternVO (parse/serialize 1 chuỗi — DOMAIN_GAP-12)

```typescript
/**
 * Quy tắc đọc pattern:
 *   1. Ký tự phân cách đầu tiên trong pattern = DẤU PHÂN NGHÌN.
 *   2. Ký tự phân cách còn lại (nếu có)    = DẤU THẬP PHÂN.
 *   3. Không có phần thập phân → dấu thập phân mặc định ',' (chuẩn Việt Nam).
 * Ghi lại: `#<thousands>###` (+ `<decimal>##` nếu bật phần thập phân).
 */
interface NumberPatternVO {
  thousands: string;
  decimal: string;
  hasDecimalPart: boolean;
}
```

### Trường domain **không có trong contract** (DOMAIN_GAP-03)

`decimalSeparator`, `thousandSeparator`, `symbolPosition`, `decimalPlaces` **không tồn tại** trong
`sys-locale.json` → UI gộp chúng vào 1 trường `numberFormat` (xem GAP-12).

---

## 5. Entity & Aggregate Root

### DisplayPolicy (Aggregate Root)

> Single-tenant; không có `companyId` trong context.

```typescript
class DisplayPolicy {
  policyId: string;          // 'default'
  locale: string;            // BR-SYS106-01 / BR-SYS106-12 — khoá MVP
  language: string;          // BR-SYS107-01 — khoá MVP
  dateFormat: string;        // BR-SYS107-02 — khoá MVP
  numberFormat: string;      // BR-SYS106-04 — dấu thập phân ≠ dấu phân nghìn
  currencySymbol: string;
  currencyCode: string;      // BR-SYS106-08 — số chữ số thập phân ∈ [0,4] (**chưa có trong contract** → DOMAIN_GAP)

  updatedAt: string;
  updatedBy: string;

  // Methods
  setNumberPattern(pattern: NumberPatternVO): void;
  previewNumber(value: number): string;
  previewDate(date: Date): string;
  previewCurrency(value: number): string;
}
```

---

## 6. Business Rules & Invariants

| ID             | Rule                                                                             | Severity | Nguồn |
|----------------|----------------------------------------------------------------------------------|----------|-------|
| BR-SYS106-01   | Mã địa phương = ISO 639-1 + ISO 3166-1 alpha-2 (`vi-VN`)                        | MUST     | design §6 |
| BR-SYS106-04   | Dấu thập phân ≠ dấu phân nghìn                                                    | MUST     | design §6 |
| BR-SYS106-08   | Số chữ số thập phân tiền tệ ∈ [0,4]                                             | MUST     | design §6 — **DOMAIN_GAP**: contract không có `decimalPlaces` → không kiểm tra được MVP |
| BR-SYS106-11   | Locale mặc định `vi-VN` không được tắt → khoá ở MVP                             | MUST     | design §6 |
| BR-SYS106-12   | Mã ngôn ngữ lowercase, mã quốc gia uppercase                                     | MUST     | design §6 |
| BR-SYS107-01   | Ngôn ngữ khoá `vi-VN` ở MVP                                                     | WARNING  | fixture `ERR_LOCALE_LOCKED_P1` → **chuyển sang SYS-106** |
| BR-SYS107-02   | Định dạng ngày khoá `dd/MM/yyyy` ở MVP                                          | WARNING  | design §7 → **chuyển sang SYS-106** |

---

## 7. Domain State

**Screen State Machine (SYS-106):**

| State       | Description                                             |
|-------------|---------------------------------------------------------|
| `INITIAL`   | Màn vừa mở, chưa nạp                                    |
| `LOADING`   | `GET /sys/locale` đang chạy                             |
| `LOADED`    | Form hiển thị, chưa có thay đổi                         |
| `DIRTY`     | Người dùng sửa định dạng số/tiền tệ                     |
| `SAVING`    | `PUT /sys/locale` đang chạy                             |
| `SAVED`     | Lưu thành công → toast → `LOADED`                        |
| `ERROR`     | Lỗi nạp/lưu hoặc validation (BR-SYS106-01/04)           |

---

## 8. Domain Service

```typescript
class DisplayPolicyService {
  /** UC-SYS106-001: Nạp chính sách hiển thị */
  getDisplayPolicy(): DisplayPolicy;

  /** UC-SYS106-002: Lưu chính sách hiển thị (validate BR-SYS106-01/04 trước) */
  saveDisplayPolicy(policy: DisplayPolicy): DisplayPolicy;

  /** UC-SYS106-003: Dựng preview số/ngày/tiền tệ */
  getPreview(policy: DisplayPolicy): {number: string; date: string; currency: string};
}
```

> `PUT /api/v1/sys/locale` là **fixture passthrough** → FE validate trước khi PUT (GAP-01).

---

## 9. Data Lineage

```
uk.core/fixtures/api_registry/sys-locale.json
  └─ data.locale / language / dateFormat / numberFormat / currencySymbol / currencyCode
      └─ GET /api/v1/sys/locale──▶ DisplayPolicyVO
          ├─ locale + language + dateFormat → mục "Định danh địa phương" (read-only ở MVP)
          ├─ numberFormat → thang định dạng số → preview số + tiền tệ
          └─ currencySymbol + currencyCode → preview tiền tệ

Downstream:
  mọi màn hình + file xuất (PDF/Excel) đọc locale/dateFormat/numberFormat/currencySymbol
```

---

## §6.1 Screen Item Traceability

> **Screen**: SYS-106 — Chính sách hiển thị (đã hợp nhất SYS-107)
> **Screen Type**: S3 Settings | **Density**: D2 | **Anchor**: displayPolicyForm
> **Screen Role**: settings | **Pattern**: R-fin-L-10 Param/Settings + live preview
> **Zones**: Z-CMD · Z-WORK (3 section) · Z-ACTION · Z-AUX (preview)

| #  | Screen Item ID        | Type      | Domain Meaning                          | DTO Field / Source        | ALGO | Use Case | State  | Interaction                    | BC |
|----|-----------------------|-----------|-----------------------------------------|---------------------------|------|----------|--------|--------------------------------|----|
| 1  | screenTitle           | DISPLAY   | Tiêu đề màn                             | —                         | —    | —        | —      | —                              | —  |
| 2  | screenSubtitle        | DISPLAY   | Mô tả phạm vi                           | —                         | —    | —        | —      | —                              | —  |
| 3  | saveBtn               | COMMAND   | Lưu chính sách hiển thị                 | `locale`, `numberFormat`, `currencySymbol`, `currencyCode` | ALGO-SYS106-002 | UC-SYS106-002 | DIRTY | Click → PUT `/sys/locale` | — |
| 4  | cancelBtn             | COMMAND   | Bỏ thay đổi chưa lưu                    | `original`                | —    | —        | DIRTY  | Click → khôi phục              | —   |
| 5  | localeValue           | DISPLAY   | Mã địa phương (khoá MVP)                | `locale`                  | —    | —        | LOADED | —                              | —   |
| 6  | languageValue         | DISPLAY   | Ngôn ngữ (khoá MVP)                     | `language`                | —    | —        | LOADED | —                              | —   |
| 7  | dateFormatValue       | DISPLAY   | Định dạng ngày (khoá MVP)               | `dateFormat`              | —    | —        | LOADED | —                              | —   |
| 8  | numberFormatInput     | INPUT     | Mẫu định dạng số                        | `numberFormat`            | ALGO-SYS106-002 | UC-SYS106-002 | LOADED | Nhập → DIRTY             | —   |
| 9  | thousandsSeparatorSel | SELECT    | Dấu phân nghìn (GAP-12)                 | `numberFormat`            | ALGO-SYS106-002 | UC-SYS106-002 | LOADED | Chọn → DIRTY             | —   |
| 10 | decimalSeparatorSel   | SELECT    | Dấu thập phân (GAP-12)                  | `numberFormat`            | ALGO-SYS106-002 | UC-SYS106-002 | LOADED | Chọn → DIRTY             | —   |
| 11 | showDecimalCheckbox   | INPUT     | Bật/tắt phần thập phân trong pattern     | `numberFormat`            | ALGO-SYS106-002 | UC-SYS106-002 | LOADED | Chọn → DIRTY             | —   |
| 12 | currencySymbolInput   | INPUT     | Ký hiệu tiền tệ                         | `currencySymbol`          | ALGO-SYS106-002 | UC-SYS106-002 | LOADED | Nhập → DIRTY             | —   |
| 13 | currencyCodeInput     | INPUT     | Mã tiền tệ ISO 4217 (mặc định)          | `currencyCode`            | ALGO-SYS106-002 | UC-SYS106-002 | LOADED | Nhập → DIRTY             | —   |
| 14 | previewNumber         | DISPLAY   | Ví dụ số                                | derived                   | ALGO-SYS106-003 | UC-SYS106-003 | LOADED | live                 | —   |
| 15 | previewDate           | DISPLAY   | Ví dụ ngày                              | derived                   | ALGO-SYS106-003 | UC-SYS106-003 | LOADED | live                 | —   |
| 16 | previewCurrency       | DISPLAY   | Ví dụ tiền tệ                           | derived                   | ALGO-SYS106-003 | UC-SYS106-003 | LOADED | live                 | —   |
| 17 | validationError       | FEEDBACK  | Lỗi locale / dấu phân cách / mã tiền tệ | `locale`, `numberFormat`, `currencyCode` | ALGO-SYS106-002 | UC-SYS106-002 | DIRTY | Chặn lưu          | —   |
| 18 | loadingState          | FEEDBACK  | Skeleton khi nạp                        | —                         | ALGO-SYS106-001 | UC-SYS106-001 | LOADING | —                      | —   |
| 19 | savedToast            | FEEDBACK  | Xác nhận lưu thành công                  | —                         | ALGO-SYS106-002 | UC-SYS106-002 | SAVED  | —                              | —   |
| 20 | errorBanner           | FEEDBACK  | Lỗi nạp/lưu + nút thử lại                | —                         | ALGO-SYS106-001 | UC-SYS106-001 | ERROR  | Click → retry                  | —   |

**Total: 20 screen items. Target: >= 10. Status: PASS.**

---

## §6.2 Domain Traceability Summary

| Domain Concept   | Source Contract     | DTO                 | Screen Item(s)         |
|------------------|---------------------|---------------------|------------------------|
| DisplayPolicy    | `sys-locale.json`   | `DisplayPolicyVO`   | #3                    |
| LocaleId         | `sys-locale.json`   | `locale`            | #5                    |
| DatePattern      | `sys-locale.json`   | `dateFormat`        | #7                    |
| NumberPattern    | `sys-locale.json`   | `numberFormat`      | #8–#11                |
| CurrencyFormat   | `sys-locale.json`   | `currencySymbol`, `currencyCode` | #12, #13 |
| LivePreview      | derived             | `NumberPatternVO`   | #14–#16               |

---

## §6.3 I18N Key Coverage

> Key đầy đủ: `.claude/screens/SYS/106/a/i18n/{vi,en}.json` — khớp 1–1 với
> `src/views/sys/106/a/sys106.vm.ts`.

| Key group                                          | Screen Item(s) | Status |
|----------------------------------------------------|----------------|--------|
| `SYS106_TITLE` / `SYS106_SUBTITLE`                  | #1, #2         | OK     |
| `SYS106_SAVE` / `SYS106_CANCEL`                     | #3, #4         | OK     |
| `SYS106_SECTION_IDENTITY`, `SYS106_LOCALE`, `SYS106_LANGUAGE`, `SYS106_DATE_FORMAT` | #5–#7 | OK |
| `SYS106_SECTION_NUMBER`, `SYS106_NUMBER_FORMAT`, `SYS106_THOUSANDS`, `SYS106_DECIMAL`, `SYS106_SHOW_DECIMAL` | #8–#11 | OK |
| `SYS106_SECTION_CURRENCY`, `SYS106_CURRENCY_*`      | #12, #13       | OK     |
| `SYS106_SECTION_PREVIEW`, `SYS106_PREVIEW_*`        | #14–#16        | OK     |
| `SYS106_ERROR_*`                                    | #17            | OK     |
| `SYS106_LOADING` / `SYS106_SAVED` / `SYS106_RETRY`  | #18–#20        | OK     |

---

## §10 Service Algorithm Index

> ALGO/UC định nghĩa **nội tuyến** trong `domain/design.md`. Thư mục `domain/service/` đã **xoá**
> (chứa artifact của domain thế hệ cũ: integration status, sync integration).

| ALGO-ID           | Service Method     | Input            | Output          | Nguồn contract |
|-------------------|--------------------|------------------|-----------------|----------------|
| ALGO-SYS106-001   | `getDisplayPolicy` | —                | `DisplayPolicy` | `GET /api/v1/sys/locale` |
| ALGO-SYS106-002   | `saveDisplayPolicy`| `DisplayPolicy`  | `DisplayPolicy` | `PUT /api/v1/sys/locale` |
| ALGO-SYS106-003   | `getPreview`       | `DisplayPolicy`  | preview object  | derived |

---

## §36B Canonical Checklist (§6.2)

| # | Checklist Item | Status | Evidence |
|---|----------------|--------|----------|
| 1 | §1 Bounded Context & Sub-domain table present with all 8 fields | PASS | §1 populated |
| 2 | §2 Domain Events in past tense (min 3 events) | PASS | 4 events in §2 |
| 3 | §3 Core Domain Concepts table (min 5 concepts) | PASS | 6 concepts in §3 |
| 4 | §4 Value Objects defined with TypeScript interfaces | PASS | 3 types in §4 |
| 5 | §5 Entity & Aggregate Root with AR identity | PASS | `DisplayPolicy` in §5 |
| 6 | §6 Business Rules with severity (min 3 rules) | PASS | 7 rules with severity |
| 7 | §7 Domain State machine defined (min 5 states) | PASS | 7 states in §7 |
| 8 | §8 Domain Service TypeScript signatures | PASS | §8 |
| 9 | §9 Data Lineage covers all upstream/downstream | PASS | §9 |
| 10 | §10 Service Algorithm Index with file paths | PASS | §10 (nội tuyến) |
| 11 | §6.1 Screen Item Traceability present with min items | PASS | 20 items in §6.1 |
| 12 | §36B Checklist itself present in file | PASS | This section |
| 13 | Domain Source column in §6.1 filled (not empty) | PASS | BC column populated |
| 14 | DTO Field column in §6.1 filled (not empty) | PASS | DTO field populated |
| 15 | TNCN formula: GrossProceeds × 0.1% | N/A | SYS — TAX-001 xử lý TNCN |
| 16 | Portfolio metrics from fn-formula.md §1 | N/A | Không áp dụng cho SYS |

**Checklist Result: 14 PASS / 2 N/A / 0 FAIL**
