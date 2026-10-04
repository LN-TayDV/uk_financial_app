# SKILL PIPELINE — 9 Skills, 1 Order

> **Date:** 2026-10-04
> **Purpose:** Thứ tự chạy skill khi làm một màn hình mới hoặc sửa màn.

---

## PHÁO ĐÀI — Qui tắc 3 dòng

```
1. Nghĩ cái gì cần làm trước.
2. Làm xong bước đó.
3. Chuyển bước tiếp theo.
```

**Không bao giờ:**
- Thiết kế UI khi chưa biết domain
- Viết code khi HTML mock chưa PASS
- Viết i18n khi text còn thay đổi

---

## SƠ ĐỒ PIPELINE

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                           NEW SCREEN (màn mới)                               │
│                                                                             │
│  Step 1 → Step 2 → Step 3 → Step 4 → Step 5 → Step 6 → Step 7             │
└─────────────────────────────────────────────────────────────────────────────┘

Step 1: RESEARCH          (chỉ làm 1 lần cho toàn bộ project)
Step 2: DOMAIN DESIGN     (làm 1 lần cho mỗi bounded context)
Step 3: SPEC.md          (làm cho mỗi screen)
Step 4: HTML MOCK         (làm cho mỗi screen)
Step 5: REVIEW (gate)     (chạy trước mỗi bước code)
Step 6: CODE DOMAIN       (chạy song song với Step 7)
Step 7: CODE UI           (chạy song song với Step 6)
Step 8: I18N BUNDLE       (sau Step 6 + Step 7)
Step 9: INTEGRATION + QA  (cuối cùng)
```

---

## STEP 1 — RESEARCH (1 lần / toàn bộ project)

**Skill:** `uk-doc` + `uk-damodaran`

**Khi nào:** Trước khi bắt đầu bất kỳ màn nào. Đã làm rồi → skip.

**Làm gì:**
- Thu thập tài liệu tài chính (Excel Damodaran, VAS/Thông tư, industry guide)
- Extract domain knowledge từ Excel → catalog

**Output:**
- `archive/docs/excel/EXTRACTION_MATRIX.md`
- `archive/docs/excel/CONCEPT_CATALOG.md`
- `archive/docs/excel/DDD_DOMAIN_MAP.md`

**Ai làm:** Analyst / AI hỗ trợ

**Đã làm?** Kiểm tra `archive/docs/excel/` có đầy đủ chưa.

---

## STEP 2 — DOMAIN DESIGN (1 lần / mỗi bounded context mới)

**Skill:** `uk-business` + `investment-architecture`

**Khi nào:** Khi gặp bounded context mới (chưa có domain/design.md).

**Làm gì:**
- Xác định bounded context (ví dụ: "Portfolio Management")
- Định nghĩa Entity, Value Object, Enum, Aggregate
- Viết business rules (BR-*)
- Định nghĩa Use Cases (UC-*)
- Thiết kế Request/Result DTO

**Input:** Tài liệu từ Step 1

**Output:**
- `domain/{CTX}/entity/design.md`
- `domain/{CTX}/usecase/UC-*.md`
- `domain/{CTX}/rule/BR-*.md`

**Ai làm:** BA + AI

**Đã làm?** Kiểm tra `domain/{CTX}/entity/design.md` có tồn tại chưa.

**⚠️ QUAN TRỌNG:** Không skip bước này. Nếu domain chưa có → hỏi user hoặc tra cứu `investment-architecture` trước.

---

## STEP 3 — SPEC.md (1 lần / mỗi screen)

**Skill:** `uk-design` (hoặc `uk-business` cho nội dung nghiệp vụ)

**Khi nào:** Trước khi thiết kế HTML mock.

**Làm gì:**
- Viết SPEC.md đầy đủ 14 sections (xem checklist bên dưới)
- Map UI items → DTO fields → Domain concepts (§36A)
- Định nghĩa API endpoints với TypeScript DTO
- Định nghĩa state machine
- Map Damodaran BC codes (nếu liên quan tài chính)
- §36B Canonical Checklist

**14 Sections bắt buộc:**
```
§1  Mục đích (purpose)
§2  User story
§3  Điều kiện vào / Deep-link
§4  Bố cục (wire)
§5  Trường & control
§6  Hành động
§7  API / Dữ liệu (DTO definitions)
§8  Empty / Error states
§9  State Machine
§10 §36A Domain Traceability
§11 §36B Canonical Checklist
§12 Damodaran BC Mapping
§13 I18N keys
§14 Liên kết
```

**Output:** `.claude/screens/{CTX}-{ID}/{variant}/SPEC.md`

**Đã làm?** Kiểm tra SPEC.md có đầy đủ 14 sections chưa.

---

## STEP 4 — HTML MOCK (1 lần / mỗi screen)

**Skill:** `uk-design`

**Khi nào:** Sau khi SPEC.md đã hoàn chỉnh.

**Làm gì:**
- Thiết kế wireframe (ASCII art)
- Áp dụng design tokens (--uk-app-*)
- Áp dụng spatial grammar (layout, density, gap)
- Đặt i18n key placeholders (không hardcode text)
- Định nghĩa state machine UI (INITIAL/LOADING/LOADED/ERROR)

**Output:** `.claude/screens/{CTX}-{ID}/{variant}/index.html`

**⚠️ QUAN TRỌNG:**
- Mọi text phải là `i18n.getText('KEY')` — không hardcode
- Mọi KPI phải trace được về DTO field
- Mọi button phải trace được về Use Case

**Đã làm?** Kiểm tra HTML có hardcode text không.

---

## STEP 5 — REVIEW / AUDIT (gate trước code)

**Skill:** `uk-review`

**Khi nào:** Trước khi bắt đầu code. Sau khi HTML mock xong.

**Làm gì:**
- §36A Domain Traceability check (UI → DTO → Domain)
- §36B Canonical Standard check (HOM-001 quality)
- §36D I18N Compliance check
- Second pass: tìm ≥3 vấn đề ẩn

**Pass criteria:**
- 0 P0 failures
- §36A table present
- §36B checklist present
- All text = i18n keys

**FAIL?** → Quay lại Step 3 hoặc Step 4 sửa trước.

**PASS?** → Tiến hành Step 6 và Step 7.

---

## STEP 6 — CODE DOMAIN (song song với Step 7)

**Skill:** `uk-code-domain`

**Khi nào:** Khi HTML mock đã PASS uk-review.

**Làm gì:**
- Đọc SPEC.md §7 (API/DTO) + entity/design.md
- Tạo TypeScript entity/VO/enum/aggregate
- Tạo domain service methods (ALGO-XXX)
- Tạo TypeScript DTO interfaces

**Output:** `domain/{CTX}/entity/*.ts`, `domain/{CTX}/service/*.ts`

**⚠️ KHÔNG:**
- Sửa HTML mock
- Sửa i18n bundle
- Sửa domain artifacts ngoài spec

---

## STEP 7 — CODE UI (song song với Step 6)

**Skill:** `uk-code-html`

**Khi nào:** Khi HTML mock đã PASS uk-review.

**Làm gì:**
- Scaffold Vue component từ HTML mock
- Bind state management (Pinia store)
- Wire service calls (DialogService pattern)
- Apply i18n bindings
- A11Y compliance (ARIA, keyboard, focus)

**Output:** `view/{CTX}/{screen}.vue`, `view/{CTX}/{screen}.store.ts`, `view/{CTX}/{screen}.ctrl.ts`

**⚠️ KHÔNG:**
- Sửa domain layer
- Sửa HTML mock
- Sửa i18n bundle (Step 8)

---

## STEP 8 — I18N BUNDLE

**Skill:** `uk-code-i18n`

**Khi nào:** Sau khi Step 6 + Step 7 hoàn tất.

**Làm gì:**
- Thu thập tất cả i18n key từ Vue code
- Điền value cho vi.json (Vietnamese)
- Điền value cho en.json (English)
- Verify vi/en keys khớp nhau
- No dev shorthand (DPO, asOf, #19, DATA-04)

**Output:** `src/i18n/vi.json`, `src/i18n/en.json`

**⚠️ QUAN TRỌNG:**
- Không tạo key mới khi đã có key tương đương
- Value phải là ngôn ngữ người dùng cuối (không phải dev term)
- Plural form cho count-dependent text

---

## STEP 9 — INTEGRATION + QA

**Khi nào:** Sau khi Step 6 + 7 + 8 hoàn tất.

**Làm gì:**
- Chạy dev server (`npm run dev`)
- Test golden path (happy path)
- Test edge cases (empty, error, loading)
- Resize viewport (1440 → 1024 → 768)
- Keyboard navigation (Tab, Enter, Escape)
- Console errors check
- Final uk-review audit

**Pass criteria:**
- 0 console errors
- All states render correctly
- i18n text displays correctly
- Responsive works

---

## DECISION TREE — Khi nào làm gì

```
Tôi đang làm gì?
│
├─ "Thiết kế màn mới"
│   ├─ Domain đã có trong domain/{CTX}/? ──NO──→ Step 2: uk-business
│   └─ YES → SPEC.md đã có? ──NO──→ Step 3: uk-design SPEC
│       └─ YES → HTML mock đã PASS? ──NO──→ Step 4: uk-design HTML
│           └─ YES → Step 5: uk-review AUDIT
│
├─ "Sửa bug / refactor"
│   ├─ Bug UI/UX? ──YES──→ Step 5: uk-review audit trước
│   ├─ Bug domain/calculation? ──YES──→ Step 6: uk-code-domain
│   └─ Bug i18n? ──YES──→ Step 8: uk-code-i18n
│
├─ "Research nghiệp vụ mới"
│   └─ Step 1: uk-doc + investment-architecture
│
├─ "Tìm hiểu domain/entity/API"
│   └─ Step 2: investment-architecture
│
└─ "Review trước merge"
    └─ Step 5: uk-review (full audit)
```

---

## SKILL CHEAT SHEET

| Skill | Làm gì | Input | Output | Chạy khi |
|-------|---------|-------|--------|-----------|
| `uk-doc` | Thu thập tài liệu | Nguồn bên ngoài | Doc catalog, Excel extraction | Step 1 (1 lần) |
| `uk-damodaran` | Extract domain từ Excel | Damodaran Excel | Domain Map, Concept Catalog | Step 1 (1 lần) |
| `investment-architecture` | Tra cứu nghiệp vụ | Domain docs | Entity, formula, API | Bất kỳ lúc nào |
| `uk-business` | Thiết kế domain artifacts | Tài liệu | Entity/VO/UC/DTO | Step 2 (mỗi BC mới) |
| `uk-design` | Thiết kế SPEC + HTML mock | Domain artifacts | SPEC.md, HTML mock | Step 3 + Step 4 |
| `uk-review` | Audit deliverables | SPEC/HTML/Code | Audit report (PASS/FAIL) | Step 5 (trước code) |
| `uk-code-domain` | Code domain layer | SPEC.md §7, entity/design.md | TypeScript entity/service | Step 6 (song song Step 7) |
| `uk-code-html` | Code UI layer | HTML mock, domain code | Vue/TS components | Step 7 (song song Step 6) |
| `uk-code-i18n` | Duy trì i18n bundle | Vue code, SPEC | vi.json, en.json | Step 8 (sau code) |

---

## PRECEDENCE (ai thắng)

```
USER MESSAGE
  ↓
LAW.md                      ← UI rule cuối cùng (Lane C)
  ↓
investment-architecture      ← Business/architecture thắng nghiệp vụ
  ↓
uk-business / uk-design     ← Skill owner cho domain/screen
  ↓
uk-code-*                   ← Implementation
  ↓
uk-review                   ← Gate cuối cùng (audit only)
```

**Conflict giải quyết:**
- UI vs Business → hỏi user
- LAW.md vs uk-design → **LAW.md thắng**
- investment-architecture vs uk-design → **investment-architecture thắng** về business

---

## COMMON MISTAKES

| Sai | Đúng |
|-----|-------|
| Bỏ qua Step 1/2, nhảy thẳng Step 4 | Luôn research domain trước |
| Hardcode text trong HTML | Luôn dùng i18n.getText('KEY') |
| Code trước khi SPEC đầy đủ | SPEC → Review PASS → Code |
| Skip Step 5 (review) | Review TRƯỚC khi code |
| i18n sau khi code xong | i18n song song với code |
| Không chạy uk-review cuối | Luôn chạy final audit |

---

## COMMAND → SKILL MAPPING

| Bạn gõ | Skill chạy | Bước |
|---------|-------------|-------|
| `/uk-doc` | `uk-doc` | Step 1 |
| `/uk-damodaran` | `uk-damodaran` | Step 1 |
| `/uk-business` | `uk-business` | Step 2 |
| `/uk-design` | `uk-design` | Step 3 + Step 4 |
| `/uk-review` | `uk-review` | Step 5 |
| `/uk-code-domain` | `uk-code-domain` | Step 6 |
| `/uk-code-html` | `uk-code-html` | Step 7 |
| `/uk-code-i18n` | `uk-code-i18n` | Step 8 |

---

**Tóm lại: RESEARCH → DOMAIN → SPEC → HTML → REVIEW → CODE DOMAIN + CODE UI → I18N → QA**
