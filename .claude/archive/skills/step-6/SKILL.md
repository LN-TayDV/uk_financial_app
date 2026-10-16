---
name: step-6
description: >-
  Step-6: Rà soát toàn bộ 75 màn hình trong .claude/screens.
  Mỗi lần gọi /step-6: tất cả màn hình đều được AUDIT → tìm lỗi → sửa → VERIFY.
  KHÔNG phải chỉ 1 màn hình. KHÔNG viết report.
version: 4.0
domain: SHARED
status: WIP
inputs: [.claude/screens (75 màn hình)]
outputs: [Updated specs, Updated prototype, Audit report]
depends_on: [step-1, step-2, step-3, uk-design]
---

# /step-6 — Rà soát toàn bộ màn hình

> **Mỗi lần gọi /step-6:**
> - AUDIT tất cả 75 màn hình
> - Tìm lỗi ở đâu → sửa ở đó
> - Verify sau khi sửa → đảm bảo đúng
> - KHÔNG viết report — chỉ sửa và verify

---

## SCOPE

**75 màn hình, 17 BCs:**

| BC | Screens | BC | Screens |
|---|---|---|---|
| ACC | 8 | HOM | 1 |
| ANL | 2 | ORD | 3 |
| APA | 5 | PFL | 5 |
| CAS | 5 | SEC | 4 |
| CFN | 6 | SET | 3 |
| DAT | 9 | SYS | 7 |
| FRM | 4 | TAX | 2 |
| GOV | 1 | TSX | 8 |
| | | UID | 2 |

---

## PHASE 1 — AUDIT (mỗi màn hình)

**Với mỗi screen: {BC}-{NNN}.{var}**

Đọc và kiểm tra:

```
1. SPEC.md
   □ §1 Purpose: có mục đích không?
   □ §4 Layout: wireframe có không?
   □ §7 API: TypeScript DTO có không?
   □ §9 State Machine: ≥3 states?
   □ §10 §36A: traceability ≥10 rows?
   □ §12 Damodaran: metric links?

2. domain/
   □ domain/design.md: BC + Ubiquitous Language có không?
   □ domain/service/ALGO-*.md: algorithms đầy đủ không?
   □ domain/usecase/UC-*.md: use cases đầy đủ không?

3. entity/design.md
   □ Entities & VOs đầy đủ không?

4. i18n/vi.json
   □ Keys theo pattern {PREFIX}_{N}? (ví dụ CFN101_1)
   □ Enum values có không?

5. prototype/src/views/{BC}/{NNN}/{var}/
   □ index.vue: tồn tại không? match SPEC §4 không?
   □ vm.ts: tồn tại không? match Ubiquitous Language không?
   □ style.css: tồn tại không?

6. Screen ID
   □ Format đúng: {BC}-{NNN}.{variant}?
   □ Không có fake IDs (DAT-HDE, DAT-SET, DAT-CRAWL...)
```

**Kết quả Phase 1:** Danh sách lỗi theo màn hình

---

## PHASE 2 — SỬA SPEC + DOMAIN + I18N

**Với mỗi lỗi tìm được:**

```
A. Nếu SPEC thiếu:
   - Cập nhật SPEC.md §1-§14 đầy đủ
   - Thêm §36A traceability (≥10 rows)
   - Thêm Damodaran metric links (§12)

B. Nếu domain thiếu:
   - Cập nhật domain/design.md (BC, Ubiquitous Language)
   - Tạo/thêm ALGO-*.md nếu cần
   - Tạo/thêm UC-*.md nếu cần

C. Nếu i18n thiếu/sai:
   - Keys theo pattern {PREFIX}_{N}
   - Enum values trong "enum": {}
   - Không dùng nested objects cho keys

D. Nếu Screen ID sai:
   - Sửa ngay — không để fake IDs
```

---

## PHASE 3 — SỬA PROTOTYPE VUE

**Từ SPEC đã cập nhật → implement Vue:**

```
A. vm.ts:
   Layer 1: I18N — keys từ i18n/vi.json, pattern {PREFIX}_{N}
   Layer 2: Types — theo Ubiquitous Language (không tự đặt tên)
   Layer 3: Domain service — theo ALGO-*.md
   Layer 4: State — theo §9 State Machine
   Layer 5: Actions — theo §6 Actions

B. index.vue:
   Template: theo §4 Layout wireframe
   Events: theo §4 Binding Sheet

C. style.css:
   Theo SDL pattern (SCREEN_DESIGN_LANGUAGE.md)
```

---

## PHASE 4 — VERIFY (quan trọng nhất)

**Sau khi sửa mỗi màn hình — ĐỌC LẠI để verify:**

```
1. Đọc SPEC.md → kiểm tra đầy đủ
2. Đọc domain/design.md → kiểm tra đúng
3. Đọc i18n/vi.json → kiểm tra keys đúng pattern
4. Đọc vm.ts → kiểm tra match SPEC
5. Đọc index.vue → kiểm tra match wireframe
6. Đọc style.css → kiểm tra hợp lệ

Chỉ PASS khi:
   ✓ Tất cả § sections đầy đủ
   ✓ Keys i18n đúng pattern
   ✓ Field names match Ubiquitous Language
   ✓ Wireframe match SPEC §4
   ✓ Screen ID đúng format
   ✓ Không có lỗi logic trong code
```

---

## PHASE 5 — AUDIT REPORT (ghi lại, không phải report dài)

**Ghi lại tóm tắt sau mỗi lần chạy:**

```
Màn hình đã AUDIT: 75
Lỗi tìm thấy: N
Đã sửa: N
Đã VERIFY: N

Chi tiết:
  {BC}-{NNN}: FIXED {lỗi}
  {BC}-{NNN}: PASS (không cần sửa)
  {BC}-{NNN}: STILL BROKEN {lỗi còn lại}
```

---

## SCREEN ID RULE — BẮT BUỘC

```
Format: {BC}-{NNN}.{variant}
ĐÚNG:  CFN-101.a, DAT-001.a, ACC-001.a
SAI:   DAT-HDE, DAT-SET, DAT-CRAWL, DAT-104, DAT-105, DAT-106
```

---

## I18N PATTERN — BẮT BUỘC

```json
// i18n/vi.json
{
  "screenId": "CFN-101",
  "screenName": "...",
  "keys": {
    "CFN101_1": "Text",
    "CFN101_2": "Text"
  },
  "enum": {
    "STATUS": {
      "ACTIVE": "Hoạt động",
      "INACTIVE": "Không hoạt động"
    }
  }
}
```

```typescript
// vm.ts
export const i18n = {
    vi: { 'CFN101_1': 'Text', ... },
    en: { 'CFN101_1': 'Text', ... }
}
export function t(key: string): string {
    return i18n[currentLang]?.[key] ?? key
}
```

---

## DOMAIN RULE

```
Không invent tên mới.
Lấy từ:
  - SPEC §1: Ubiquitous Language terms
  - SPEC §5: Field names
  - domain/design.md: BC definitions
  - ALGO-*.md: algorithm logic
```

---

## OUT OF SCOPE

```
❌ Viết báo cáo dài (FINAL_REPORT.md, phase*_spec.md)
❌ Tạo spec/domain/i18n không có trong hệ thống
❌ Sửa HTML files (đã bỏ)
❌ Implement backend
```
