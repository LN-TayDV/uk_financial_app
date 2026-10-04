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

## SƠ ĐỒ PIPELINE — 5 SKILLS

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                           NEW SCREEN (màn mới)                               │
│                                                                             │
│  Step 1 → Step 2 → Step 3 → Step 4 → Step 5                                │
└─────────────────────────────────────────────────────────────────────────────┘

Step 1: uk-research     (research concept từ tài liệu gốc, 1 lần/project)
Step 2: uk-domain      (bounded context, entity, DTO, 1 lần/BC mới)
Step 3: uk-design      (SPEC.md 14 sections + wireframe, 1 lần/screen)
Step 4: uk-review      (audit gate, check §36A/§36B/§36D, READ-ONLY)
Step 5: uk-code        (domain layer + UI layer, sau review PASS)
```

**Command thần kỳ:**
- `/step-1` → research all 68 screens
- `/step-2` → domain design all 68 screens
- `/step-3` → design all 68 screens
- `/step-4` → review all 68 screens
- `/step-5` → code all 68 screens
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

## SKILL CHEAT SHEET — 5 SKILLS

| Skill | Làm gì | Input | Output | Lệnh |
|-------|---------|-------|--------|-------|
| `uk-research` | Research concept từ tài liệu gốc | Excel, VAS, paper | CONCEPT_CATALOG, DOMAIN_MAP | `/step-1` |
| `uk-domain` | Bounded context, entity, DTO | Research output, SPEC | entity/design.md, usecase/, DTO | `/step-2` |
| `uk-design` | SPEC.md 14 sections + wireframe | Domain artifacts | SPEC.md, HTML mock | `/step-3` |
| `uk-review` | Audit gate: §36A/§36B/§36D | SPEC.md, Code | PASS/FAIL report | `/step-4` |
| `uk-code` | Domain layer + UI layer | SPEC PASS review | TypeScript entity, Vue component | `/step-5` |

---

## PRECEDENCE (ai thắng)

```
USER MESSAGE
  ↓
LAW.md                    ← UI rule cuối cùng (Lane C)
  ↓
investment-architecture   ← Business/architecture thắng nghiệp vụ
  ↓
uk-domain / uk-design     ← Skill owner cho domain/screen
  ↓
uk-review                 ← Gate cuối cùng (audit only)
  ↓
uk-code                  ← Implementation
```

---

## ANTI-FABRICATION RULES (áp dụng MỌI skill)

> **ĐÂY LÀ BƯỚC DỄ BỊA NHẤT. MỌI AGENT TUYỆT ĐỐI KHÔNG TỰ PHÁT MINH.**

```
1. MỌI công thức phải trích dẫn nguồn: file, sheet, cell
2. MỌI entity/field phải trace được về SPEC.md §5
3. MỌI DTO field phải trace được về SPEC.md §7
4. KHÔNG BAO GIỜ: tự tạo công thức khi chưa đọc nguồn
5. KHÔNG BAO GIỜ: thêm field không có trong spec
6. KHÔNG BAO GIỜ: "theo kinh nghiệm", "thông thường"
7. KHI không có source → viết "⚠️ NEEDS_SOURCE: [concept]"
```

---

## COMMAND → SKILL MAPPING

| Lệnh | Skill | Scope |
|-------|-------|-------|
| `/step-1` | `uk-research` | all 68 screens |
| `/step-2` | `uk-domain` | all 68 screens |
| `/step-3` | `uk-design` | all 68 screens |
| `/step-4` | `uk-review` | all 68 screens |
| `/step-5` | `uk-code` | all 68 screens |

---

## CURRENT STATUS (từ MATRIX.md)

| Skill | Done | Pending |
|-------|------|---------|
| uk-research | 0 | 68 |
| uk-domain | 0 | 68 |
| uk-design | 15 | 53 |
| uk-review | 0 | 68 |
| uk-code | 0 | 68 (blocked) |

---

**Tóm lại: RESEARCH → DOMAIN → DESIGN → REVIEW → CODE**
