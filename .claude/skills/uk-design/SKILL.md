---
name: uk-design
description: >-
  Screen design skill — SPEC.md + HTML mock. ĐỌC domain artifacts TRƯỚC.
  KHÔNG phát minh domain meaning. Lệnh: /step-3 — chạy cho toàn bộ 68 màn hình.
version: 1.0
---

# uk-design — Screen Design SoT

## ANTI-FABRICATION RULES (STRICT)

> **ĐÂY LÀ BƯỚC DỄ BỊA NHẤT. TUYỆT ĐỐI KHÔNG TỰ TẠO UI FIELD.**

```
1. MỌI screen item phải trace được về SPEC.md §5 (field list)
2. MỌI KPI/label phải có i18n key placeholder
3. MỌI button/action phải trace được về use case
4. MỌI wireframe phải match với actual SPEC.md layout
5. KHÔNG BAO GIỜ: thêm screen item không có trong §5
6. KHÔNG BAO GIỜ: thay đổi API endpoint không có trong §7
7. KHÔNG BAO GIỜ: hardcode text — dùng i18n key placeholder
8. KHI wireframe không khớp spec → báo user, không tự sửa
```

---

## 1. PURPOSE

Thiết kế SPEC.md đầy đủ + HTML mock cho mỗi màn hình.

---

## 2. SPEC.md SECTIONS (14)

```
§1  Mục đích
§2  User story
§3  Điều kiện vào / Deep-link
§4  Layout (wireframe)
§5  Trường & control (field list)
§6  Hành động (action list)
§7  API / Dữ liệu (DTO definitions — TypeScript)
§8  Empty / Error states
§9  State Machine
§10 §36A Domain Traceability (UI → DTO → Domain)
§11 §36B Canonical Checklist (HOM-001 quality)
§12 Damodaran BC Mapping
§13 I18N keys
§14 Liên kết (related screens)
```

---

## 3. §36A DOMAIN TRACEABILITY

Mỗi screen item phải có 1 row trong §36A table:

| Screen Item | Type | Domain Source | DTO Field | Use Case | State(s) |
|---|---|---|---|---|---|
| KPI Card: ROE | KPI | ROE = LNST/VCSH | roe: number | UC-001 | LOADED |
| Table Row: Symbol | Data | Security entity | symbol: string | UC-002 | LOADED |

**Minimum: 10 items per screen.**

---

## 4. §36B CANONICAL CHECKLIST

13 items:

```
[ ] §36A Domain Traceability table present
[ ] §36A table has ≥10 items
[ ] §36A table has Domain Source column
[ ] §36B Checklist section present
[ ] §36B has ≥13 rows
[ ] TypeScript DTO interfaces present
[ ] State Machine section present
[ ] State Machine has ≥3 states
[ ] Damodaran BC mapping present
[ ] I18N keys section present
[ ] I18N keys use screen prefix (CTX-NNN_KEY)
[ ] Layout wireframe present
[ ] API endpoints present with DTO references
```

---

## 5. `/step-3` COMMAND

Gõ `/step-3` → chạy design cho **tất cả 68 màn hình**.

**Logic:**
1. Đọc MATRIX.md — lấy danh sách màn hình chưa done uk-design
2. Với mỗi màn: kiểm tra SPEC.md có đủ 14 sections chưa
3. SPEC chưa đủ → rewrite đầy đủ
4. SPEC đã đủ → chỉ verify §36A + §36B + DTO + State Machine
5. Update MATRIX.md

**ANTI-FABRICATION STEP-3 RULES:**
```
✅ PHẢI: đọc domain/{CTX}/entity/design.md trước khi viết §36A
✅ PHẢI: grep existing SPEC.md trước khi rewrite
✅ PHẢI: verify §5 field list trước khi viết §36A
✅ PHẢI: nếu DTO chưa có trong §7 → dừng, không tự tạo
❌ KHÔNG: thêm field không có trong §5
❌ KHÔNG: thay đổi API endpoint mà không có source
❌ KHÔNG: tạo state machine không có trong spec
❌ KHÔNG: hardcode text — dùng i18n placeholder
```
