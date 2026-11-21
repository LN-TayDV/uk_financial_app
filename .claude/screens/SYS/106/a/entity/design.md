# SYS-106 — Entity Design

**Screen:** SYS-106 — Chính sách hiển thị (đã hợp nhất SYS-107)
**Bounded Context:** SYS — System Configuration (shared platform)
**Spec:** `../SPEC.md` §5, §7
**Contract:** `uk.core/fixtures/api_registry/sys-locale.json`

---

## Value Objects

### DisplayPolicyVO (contract)

| Field | Type | Validation | Description | Source |
|---|---|---|---|---|
| locale | string | `/^[a-z]{2,3}-[A-Z]{2}$/` (BR-SYS106-01/12), **khoá ở MVP** (BR-SYS106-11) | Mã địa phương | `locale` |
| language | string | **khoá ở MVP** (BR-SYS107-01 — `ERR_LOCALE_LOCKED_P1`) | Ngôn ngữ | `language` |
| dateFormat | string | **khoá ở MVP** (BR-SYS107-02) | Mẫu ngày | `dateFormat` |
| numberFormat | string | required, phải chứa `#` | Mẫu số — **1 chuỗi duy nhất** | `numberFormat` |
| currencySymbol | string | required, không rỗng | Ký hiệu tiền tệ | `currencySymbol` |
| currencyCode | string | `/^[A-Z]{3}$/` (ISO 4217) | Mã tiền tệ — đóng vai trò mặc định | `currencyCode` |

### NumberPatternVO (parse/serialize trong 1 chuỗi — DOMAIN_GAP-12)

| Field | Type | Validation | Description | Source |
|---|---|---|---|---|
| thousands | string | `'.', ',', ' ', "'"` | Dấu phân nghìn — suy ra từ `numberFormat` | derived |
| decimal | string | `','` hoặc `'.'`, **khác `thousands`** (BR-SYS106-04) | Dấu thập phân | derived |
| hasDecimalPart | boolean | — | Pattern có phần thập phân hay không | derived |

**Quy tắc đọc pattern (đã tài liệu hoá):**
1. Duyệt chuỗi **từ trái sang phải**; ký tự phân cách xuất hiện **đầu tiên** = **dấu phân nghìn**.
2. Ký tự phân cách **khác** xuất hiện tiếp theo (nếu có) = **dấu thập phân**.
3. Không có phần thập phân → dấu thập phân mặc định `,` (chuẩn Việt Nam).

> ⚠ Thứ tự được xác định theo **vị trí trong chuỗi**, không theo thứ tự khai báo của tập dấu phân cách.
> Nếu không, `#,###.##` sẽ bị đọc sai (`.` bị hiểu nhầm là dấu phân nghìn).

**Quy tắc ghi pattern:** `#<thousands>###` (+ `<decimal>##` nếu bật phần thập phân).
→ Pattern seed `#.###` được giữ nguyên khi người dùng không đổi dấu phân cách.

### Trường **không có trong contract** (DOMAIN_GAP-03 / GAP-12)

`decimalSeparator`, `thousandSeparator`, `symbolPosition`, `decimalPlaces` **không tồn tại** trong
`sys-locale.json` → UI gộp vào `numberFormat`; BR-SYS106-08 (số chữ số thập phân ∈ [0,4])
**không kiểm tra được** ở MVP.

---

## Entity (Aggregate Root)

### DisplayPolicy

| Field | Type | Validation | Description | Source |
|---|---|---|---|---|
| policyId | string | PK, cố định `'default'` | Định danh singleton | system |
| locale | string | BR-SYS106-01/12, khoá MVP | Mã địa phương | contract |
| language | string | khoá MVP | Ngôn ngữ | contract |
| dateFormat | string | khoá MVP | Mẫu ngày | contract |
| numberFormat | string | BR-SYS106-04 | Mẫu số | contract |
| currencySymbol | string | required | Ký hiệu tiền tệ | contract |
| currencyCode | string | ISO 4217 | Mã tiền tệ (mặc định) | contract |
| updatedAt | string | read-only | Thời điểm sửa | system (chưa có trong contract) |
| updatedBy | string | read-only | Người sửa | system (chưa có trong contract) |

**Invariants**
- `locale` khớp `^[a-z]{2,3}-[A-Z]{2}$` — BR-SYS106-01 / BR-SYS106-12.
- Dấu thập phân ≠ dấu phân nghìn — BR-SYS106-04.
- `currencyCode` là 3 chữ cái ISO 4217.

---

## DTOs (SPEC §7 — contract thật)

### Response DTO

| DTO | Fields | Source |
|---|---|---|
| `LocaleResponse` | sourceClass, source, how, locale, language, dateFormat, numberFormat, currencySymbol, currencyCode, links | `GET /api/v1/sys/locale` |

### Request DTO

| DTO | Fields | Usage |
|---|---|---|
| `LocaleUpdateRequest` | locale, language, dateFormat, numberFormat, currencySymbol, currencyCode | `PUT /api/v1/sys/locale` |

> ⚠ `PUT` là fixture passthrough (overlay in-memory, không persist, không validate) — GAP-01.
> ⚠ **Hợp nhất SYS-107**: cả 2 màn cũng ghi cùng 1 resource → giữ 1 nơi ghi duy nhất.

---

## Empty / Error States

| State | Copy (vi) | Domain Meaning |
|---|---|---|
| `ERROR` (load) | "Đã xảy ra lỗi. [Thử lại]" | `GET` thất bại |
| `ERROR` (save) | "Không lưu được chính sách hiển thị." | `PUT` thất bại |
| validation locale | "Mã địa phương phải có dạng <mã ngôn ngữ>-<MÃ QUỐC GIA>, ví dụ vi-VN." | BR-SYS106-01 |
| validation dấu | "Dấu thập phân và dấu phân nghìn phải khác nhau." | BR-SYS106-04 |
| validation tiền tệ | "Mã tiền tệ phải là 3 chữ cái theo ISO 4217, ví dụ VND." | ISO 4217 |
| khoá MVP | "Khoá ở MVP" (badge cạnh locale/language/dateFormat) | BR-SYS106-11, BR-SYS107-01/02 |

---

## Data Source

- **Chính sách hiển thị:** `GET /api/v1/sys/locale` (duy nhất — SYS-107 đã bị loại).
- **BC Reference:** — (hạ tầng hiển thị, không thuộc bài toán Damodaran).
- **Consumed by:** mọi màn hình + file xuất (PDF/Excel) — `locale`, `dateFormat`, `numberFormat`, `currencySymbol`.
