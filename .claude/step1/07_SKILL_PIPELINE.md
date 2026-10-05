# SKILL PIPELINE — 5 Steps, Domain-First

> **Date:** 2026-10-04
> **Updated:** Domain là trọng tâm. Step-2 phải xong trước Step-3.
> **Canonical Reference:** ACC-001 domain design (13KB, full DDD sections)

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
Step 2: uk-domain      (DDD 10-step: BC → Entity → VO → Aggregate → Event → Rule → ALGO → UC, 1 lần/screen)
Step 3: uk-design      (SPEC.md 14 sections + wireframe từ domain artifacts, 1 lần/screen)
Step 4: uk-review      (audit gate: §36A domain trace + §36B/§36D, READ-ONLY)
Step 5: uk-code        (domain layer + UI layer từ domain artifacts, sau review PASS)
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

**NGUỒN DATA CHÍNH:** Damodaran Excel + VAS/Thông tư + industry standard

**Khi nào:** Trước khi bắt đầu bất kỳ màn nào. Đã làm rồi → skip.

**Làm gì:**
- Thu thập tài liệu tài chính (Excel Damodaran, VAS/Thông tư, industry guide)
- Extract domain knowledge từ Excel → catalog
- Ghi rõ NEEDS_SOURCE cho concept chưa verify

**Output:**
- `archive/docs/excel/EXTRACTION_MATRIX.md`
- `archive/docs/excel/CONCEPT_CATALOG.md`
- `archive/docs/excel/DDD_DOMAIN_MAP.md`
- `.claude/step1_output.md` (concept → source mapping)

**Đã làm?** Kiểm tra `archive/docs/excel/` có đầy đủ chưa.

---

## STEP 2 — DOMAIN DESIGN (1 lần / mỗi screen)

> **DDD là nền tảng. Mọi artifact đều trace được về domain model.**

**Skill:** `uk-domain` (step-2 skill)

**Khi nào:** Trước khi Step-3. Domain design phải xong trước screen design.

**Làm gì (DDD 10-Step Pipeline):**
1. Classify Subdomain Type → Core / Generic / Supporting
2. Choose Business Logic Pattern → Domain Model / Event-Sourced / Active Record / Transaction Script
3. Choose Architecture → Ports & Adapters / CQRS / Layered
4. Design Aggregates (Entity + VO + Enum) — keep SMALL, strongly-consistent only
5. Define Domain Events — past tense, part of aggregate's public interface
6. Define Business Rules + Invariants
7. Define Domain Service + ALGO files — 1 ALGO per service method
8. Define Use Cases — Actor + Verb + Object
9. Define DTOs (Request + Result)
10. Write domain/design.md hoàn chỉnh

**Input (NGUỒN DATA từ Step-1):**
- Damodaran Excel + fn-formula.md (formulas, metrics)
- VAS/Thông tư (regulatory rules)
- SPEC.md §5/§7 (screen data requirements)
- ACC-001 canonical domain design (TEMPLATE)

**Output:**
- `domain/{CTX}/design.md` ← **CORE ARTIFACT** (full DDD 10 sections)
- `domain/{CTX}/entity/design.md`
- `domain/{CTX}/usecase/UC-*.md`
- `domain/{CTX}/service/ALGO-*.md` ← 1 per service method

**Canonical template:** `.claude/screens/ACC/001/a/domain/design.md`

**NGUỒN:**
- **NGUỒN DATA:** Step-1 (Damodaran Excel + fn-formula.md) → formulas, metric definitions
- **FRAMEWORK THAM CHIẾU:** DDD reference (`archive/docs/ddd/`) → cách thiết kế domain
- **TEMPLATE:** ACC-001 canonical → cấu trúc domain/design.md hoàn chỉnh

**⚠️ QUAN TRỌNG:**
- Đọc `DDD-DESIGN-FRAMEWORK.md` trước khi classify subdomain
- Đọc ACC-001 trước khi viết bất kỳ domain/design.md nào
- ALGO file bắt buộc: Input table + TypeScript Output interface + pseudocode + edge cases
- domain/design.md phải có Service Algorithm Index table
- Mỗi financial metric/formula phải trace được về Damodaran (Step-1)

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
| `uk-domain` | DDD 10-step: BC→Entity→VO→Aggregate→Event→Rule→ALGO→UC→DTO | Research, SPEC, ACC-001 | design.md + ALGO + UC | `/step-2` |
| `uk-design` | SPEC.md 14 sections + wireframe từ domain artifacts | Domain design, ALGO index | SPEC.md, §36A table | `/step-3` |
| `uk-review` | Audit gate: §36A trace + §36B/§36D | SPEC, domain | PASS/FAIL report | `/step-4` |
| `uk-code` | Domain layer + UI layer từ domain artifacts | SPEC PASS, ALGO | TypeScript entity, Vue component | `/step-5` |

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
1. MỌI công thức phải trích dẫn nguồn: Damodaran file, sheet, cell
2. MỌI financial metric phải trace được về Step-1 (Damodaran)
3. MỌI entity/field phải trace được về SPEC.md §5
4. MỌI DTO field phải trace được về SPEC.md §7
5. MỌI domain design decision phải tham chiếu DDD framework (Step-2)
6. KHÔNG BAO GIỜ: tự tạo công thức khi chưa đọc Damodaran
7. KHÔNG BAO GIỜ: thêm field không có trong spec
8. KHÔNG BAO GIỜ: "theo kinh nghiệm", "thông thường"
9. KHI không có source → viết "⚠️ NEEDS_SOURCE: [concept]"
```

## LUỒNG NGUỒN THAM CHIẾU

```
Damodaran (NGUỒN DATA)
  ↓
Step-1: Research — extract formula, metric, concept
  ↓
Step-2: Domain Design — thiết kế domain theo DDD framework
  ↓
ACC-001 canonical (TEMPLATE)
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

## CURRENT STATUS (2026-10-05, gap research complete)

| Skill | Done | Pending |
|-------|------|---------|
| uk-research | 58/58 ✅ | 0 |
| uk-domain | 58/58 design ✅, 139 ALGO, 122 UC | §10 Index 16/58 |
| uk-design | §7=58/58 ✅, 5 READY | 53 need §36A/§36B/BC/I18N |
| uk-review | 0/58 | 5 READY → review, 53 PENDING |
| uk-code | 0/58 | BLOCKED (waiting step-4 PASS) |

**Gap research (step-1):** 16 gaps extracted from Damodaran .xls files (G-01..G-17 + G-28 + G-50). All sources already on disk — no download needed. See `.claude/step1_gap_research.md`.

## DOMAIN GAP (Step-2 remaining work)

| Gap | Count | Status |
|-----|-------|--------|
| domain/design.md | 58/58 | ✅ DONE (13 stubs rewritten 2026-10-05) |
| domain/service/ALGO-*.md | 139 exist | Disk scan 2026-10-05 |
| domain/usecase/UC-*.md | 122 exist | Disk scan 2026-10-05 |
| domain/design.md §10 ALGO Index | 16/58 | Remaining: 42 screens need §10 Index added |

**13 Stubs rewritten:** ANL/001 (21KB), UID/002 (17KB), TAX/001 (16KB), ORD/001 (14KB), DAT/103 (13KB), SEC/001 (12KB), TSX/101 (12KB), TSX/102 (11KB), SYS/104 (11KB), SYS/105 (11KB), SYS/107 (11KB), SYS/102 (8KB), SYS/103 (8KB). Total +162KB.

**5 READY for step-4:** ANL-001, ANL-002, GOV-001, UID-001, UID-002

**Step-2 deliverables từ ACC-001 canonical:**
- `domain/design.md` — 10 DDD sections (BC, events, concepts, VOs, entities, rules, state, service, lineage, ALGO index + §6.1 traceability)
- `domain/service/ALGO-*.md` — 1 per service method (Input + Output + Algorithm + Edge cases)
- `domain/usecase/UC-*.md` — 1 per use case (Actor + Verb + Object)

---

**Tóm lại: RESEARCH → DOMAIN → DESIGN → REVIEW → CODE**
