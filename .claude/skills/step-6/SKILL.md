---
name: step-6
description: >-
  Step-6: Sau khi analyze dữ liệu Damodaran (Step-1), cập nhật SPEC.md, domain/,
  entity/, i18n/ cho từng màn hình → rồi dùng specs đã cập nhật để implement prototype Vue.
  Mỗi màn hình có SPEC.md riêng, domain riêng, entity riêng, i18n riêng.
  Step-6 không viết report — Step-6 cập nhật screen specs và implement prototype.
version: 2.0
domain: SHARED
status: WIP
inputs: [Step-1 extraction results, Step-2 domain design, Step-3 SPEC files, Step-5 Vue prototype]
outputs: [Updated SPEC.md per screen, Updated domain/entity/i18n per screen, Updated Vue prototype]
depends_on: [step-1, step-2, step-3, uk-design]
---

# /step-6 — Update Screen Specs + Implement Prototype

> **Mục tiêu: Mỗi lần chạy Step-6 → cập nhật SPEC + domain + i18n → sửa prototype Vue**
>
> Step-6 KHÔNG viết report. Step-6:
> 1. Analyze dữ liệu (Damodaran metrics, formulas, historical data)
> 2. Cập nhật SPEC.md cho màn hình liên quan
> 3. Cập nhật domain/ entity/ i18n/ nếu cần
> 4. Từ SPEC đã cập nhật → implement/update prototype Vue

---

## WORKFLOW — 3 BƯỚC

```
Bước 1: ANALYZE
  Step-1 extraction results
    → Tìm metrics/formulas/historical data liên quan đến từng screen
    → Đọc SPEC.md hiện tại của screen đó
    → Xác định gaps: screen thiếu gì, cần cập nhật gì

Bước 2: UPDATE SPEC + DOMAIN + I18N
  Với mỗi screen cần cập nhật:
    a) Cập nhật SPEC.md:
       - §1 Purpose: mục đích screen
       - §4 Layout: wireframe (nếu có thay đổi UI)
       - §7 API/DTO: interfaces (nếu có thay đổi data model)
       - §10 §36A: screen item traceability (≥10 rows)
       - §12 Damodaran BC Mapping: metrics/formulas liên quan
    b) Cập nhật domain/:
       - domain/design.md: Bounded Context, Ubiquitous Language
       - domain/service/ALGO-*.md: service algorithms
       - domain/usecase/UC-*.md: use cases
       - entity/design.md: entities & value objects
    c) Cập nhật i18n/vi.json:
       - Thêm keys theo pattern: {PREFIX}_{N} (ví dụ CFN101_1, CFN101_2)
       - Không dùng nested object — dùng flat keys trong "keys": {}
       - Enum values trong "enum": {}

Bước 3: IMPLEMENT PROTOTYPE
  Từ SPEC.md đã cập nhật → implement Vue:
    a) Đọc SPEC.md → hiểu §4 Layout, §5 Fields, §6 Actions, §7 API
    b) Đọc domain/design.md → hiểu Ubiquitous Language, Domain Events
    c) Đọc i18n/vi.json → dùng keys trong Vue template
    d) Viết {screen}.vm.ts:
       - Layer 1: I18N — import từ i18n/vi.json
       - Layer 2: Types — theo Ubiquitous Language (không tự đặt tên)
       - Layer 3: Domain service — theo ALGO-*.md
       - Layer 4: State — theo §9 State Machine
       - Layer 5: Actions — theo §6 Actions
    e) Viết index.vue:
       - Template: theo §4 Layout wireframe
       - Slots: theo §4 Slot Sheet
       - Events: theo §4 Binding Sheet
    f) Viết {screen}.style.css:
       - Theo SDL pattern (xem SCREEN_DESIGN_LANGUAGE.md)
```

---

## FILE STRUCTURE MỖI MÀN HÌNH

```
.claude/screens/{BC}/{NNN}/{variant}/
├── SPEC.md                      ← CẬP NHẬT: đầy đủ §1-§14
├── domain/
│   ├── design.md               ← CẬP NHẬT: BC, Ubiquitous Language, Domain Events
│   ├── service/
│   │   └── ALGO-{NNN}_{name}.md ← CẬP NHẬT: service algorithms
│   └── usecase/
│       └── UC-{BC}-{NNN}.md   ← CẬP NHẬT: use cases
├── entity/
│   └── design.md               ← CẬP NHẬT: entities & value objects
├── i18n/
│   ├── vi.json                 ← CẬP NHẬT: keys theo pattern {PREFIX}_{N}
│   └── en.json
└── (không có .html — đã bỏ)

.claude/screens/prototype/src/views/{BC}/{NNN}/{variant}/
├── index.vue                    ← VIẾT LẠI: theo SPEC §4 Layout
├── {screen}.vm.ts              ← VIẾT LẠI: theo domain + ALGO
└── {screen}.style.css          ← VIẾT LẠI: theo SDL pattern
```

---

## I18N PATTERN — QUAN TRỌNG

**SAI:**
```typescript
// ❌ Không dùng nested object cho screen keys
export const i18n = {
    vi: {
        'cfn_101_label_rf': 'Rf',
        'cfn_101_hint_rf': 'Hint',
    }
}
```

**ĐÚNG:**
```typescript
// ✅ i18n/vi.json dùng flat keys trong "keys": {}
// vm.ts import từ i18n registry hoặc hardcode theo pattern {PREFIX}_{N}

export const i18n = {
    vi: {
        'CFN101_1': 'Tham số WACC & CAPM',
        'CFN101_2': 'Lưu',
        'CFN101_3': 'Hủy',
        // ... keys từ i18n/vi.json "keys": {}
    }
}

export function t(key: string): string {
    return i18n[currentLang]?.[key] ?? key
}
```

**i18n/vi.json pattern:**
```json
{
  "screenId": "CFN-101",
  "screenName": "CFN-101 — Tham số WACC & CAPM",
  "keys": {
    "CFN101_1": "Tham số WACC & CAPM",
    "CFN101_2": "Lưu"
  },
  "enum": {
    "SOURCE_TYPE": {
      "MANUAL": "Thủ công",
      "DAMODARAN": "Lấy từ Damodaran"
    }
  }
}
```

---

## DOMAIN PATTERN — LẤY TỪ SPEC, KHÔNG INVENT

**Mỗi màn hình có:**
- **Ubiquitous Language** — terms từ SPEC §1 hoặc domain/design.md
- **ALGO-*.md** — service algorithms với Input/Output/Algorithm/Edge Cases/Invariants/Data Lineage
- **Entity/VOs** — theo §5 Fields trong SPEC

**VÍ DỤ CFN-101:**
```
Ubiquitous Language (domain/design.md):
  LaiSuatPhiRuiRo (Rf)  → field: laiSuatPhiRuiRo
  PhanBuRuiRo (ERP)     → field: phanBuRuiRo
  Beta                  → field: beta
  TyLeNoVCSH (D/V)      → field: tyLeNoVCSH
  ChiPhiVayTruocThue    → field: chiPhiVayTruocThue
  ThueSuatTNDN          → field: thueSuatTNDN

ALGO-001 (domain/service/):
  calculateWACCParameters() → WACCService.calculate()

Entity:
  WACCInputs  → interface { laiSuatPhiRuiRo, phanBuRuiRo, beta, ... }
  WACCResults → interface { chiPhiVonCoPhan, chiPhiVaySauThue, wacc, paramHash }
```

---

## SCREEN ID RULE — BẮT BUỘC

**Mọi domain/màn hình phải có screen ID hợp lệ:**

```
Format: {BC}-{NNN}.{variant}
Examples:
  CFN-101.a     ✅ (Corporate Finance, screen 101, variant a)
  DAT-001.a     ✅ (Data, screen 001, variant a)
  ACC-001.a     ✅ (Accounting, screen 001, variant a)
  DAT-HDE       ❌ (sai format — không có .variant)
  DAT-SET       ❌ (sai format)
  DAT-CRAWL     ❌ (sai format)
```

**Sub-domain trong data:**
- Dùng `DAT.HISTORICAL`, `DAT.REFERENCE` trong documentation
- KHÔNG dùng làm screen ID
- Mỗi sub-domain nằm trong screen đã có sẵn (ví dụ: DAT-001.a)

---

## CHECKLIST — TRƯỚC KHI COMMIT

Trước khi commit Step-6, đảm bảo:

```
□ SPEC.md: đầy đủ §1-§14, §36A (≥10 rows), §36B
□ domain/design.md: BC, Ubiquitous Language, Domain Events
□ domain/service/ALGO-*.md: service algorithms
□ i18n/vi.json: keys theo pattern {PREFIX}_{N}, enum values
□ Prototype index.vue: theo §4 Layout, §6 Actions
□ Prototype vm.ts: theo Ubiquitous Language + ALGO
□ Prototype style.css: theo SDL pattern
□ Screen ID: đúng format {BC}-{NNN}.{variant}
□ Không viết report — chỉ cập nhật spec + implement
□ Protected dir (.claude/screens/prototype/) không bị sửa sai
```

---

## OUT OF SCOPE

```
❌ Viết report (FINAL_REPORT.md, phase*_spec.md)
❌ Tạo metric/formula mới từ đầu (chỉ cập nhật từ Step-1)
❌ Tạo domain/entity/i18n mới không có trong hệ thống
❌ Sửa HTML files (đã bỏ)
❌ Implement backend/crawler code
```

---

## VÍ DỤ MINH HỌA

**Scenario: Cập nhật CFN-101**

```
1. Analyze:
   - Step-1: wacccalc.xlsx có WACC formulas
   - Step-6 metric registry: MTX-RISK-001 (Rf), MTX-RISK-002 (ERP), MTX-RISK-003 (Beta)
   - CFN-101 SPEC: là WACC setting form, SDL-G/T2 pattern

2. Update SPEC + Domain:
   - SPEC §12: thêm Damodaran BC Mapping → MTX-RISK-* metrics
   - domain/design.md §12: cập nhật WACC chain formulas
   - i18n/vi.json: thêm keys CFN101_1 → CFN101_48

3. Implement Prototype:
   - vm.ts: WACCInputs interface theo Ubiquitous Language
   - vm.ts: WACCService.calculate() theo ALGO-001
   - index.vue: 3 cards (CAPM / Cơ cấu / Kết quả) theo §4 wireframe
   - style.css: SDL-G pattern
```
