---
name: s5-domain-design
description: Business Analyst SoT cho mọi màn hình uk.fn: bounded context, entity/VO/enum, relationship, business rule, use case, request/result DTO. RESEARCH là bước quan trọng nhất — 4 vòng bắt buộc (Research Preparation → Multi-Source → Synthesis → Self-Critique). Mỗi financial metric phải được nghiên cứu từ 3+ nguồn (academic paper, Excel template như Damodaran, user interview, industry standard). KHÔNG phát minh domain khi chưa research kỹ. Phải chạy TRƯỚC s7-screen-design. Dùng cho /fn-ba, tạo màn mới, nghiệp vụ mới.
---

# s5-domain-design — Business Analyst SoT

## Purpose

`s5-domain-design` là Source of Truth cho nghiệp vụ thuần tuý: bounded context, entity, value object, enum, relationship, business rule, use case, request/result DTO.

Mục tiêu cuối cùng: **mỗi dòng UI trong HTML mock (s7-screen-design) phải trace được về một business artifact ở s5-domain-design** — không có UI mồ côi.

```
DOMAIN → BOUNDED CONTEXT → ENTITY / VO / ENUM → RELATIONSHIP → RULE
  → USE CASE → REQUEST DTO → RESULT DTO → (handoff to s7-screen-design)
```

Nguyên tắc cốt lõi: **Không có business rule không trace được về entity/event.** Một business rule chỉ tồn tại khi xác định được: owner (entity) · trigger (event hoặc service call) · precondition · postcondition · side effects.

## When to Use

Tạo màn mới, nghiệp vụ mới, hoặc cần thiết kế domain artifacts (entity/VO/enum/rule/use case/DTO). Chạy TRƯỚC s7-screen-design. Lệnh: `/fn-ba`, `/fn-ba-fix`, `/fn-ba-audit`.

## Workflow — 7 Step (bắt buộc, làm tuần tự, KHÔNG nhảy bước)

### Step 1: RESEARCH — Deep Research (4 vòng)

Research là bước quan trọng nhất. Không research kỹ → domain sai → screen sai → KHÔNG chuyển s7-screen-design.

- **Vòng 0 — Research Preparation:** xác định research scope (metrics cần research: định nghĩa, công thức, data source, business rule); gọi `s1-documentation-research` để chuẩn bị tài liệu gốc (academic paper, Excel template, industry standard); chuẩn bị research matrix; tạo `domain/research-plan.md`.
- **Vòng 1 — Multi-Source Research (BẮT BUỘC):** với mỗi financial metric, thu thập từ ít nhất 3 nguồn khác nhau (academic/CFA, industry/Damodaran Excel, local/Vietnamese standard, user interview). Đọc Excel template theo hệ thống (README → trace formula chain → extract key formulas → identify assumptions → extract business rules). Đọc PDF/academic paper (abstract → definition → formula → application → limitations). Làm user interview (định nghĩa, formula, data source, business rule, benchmark).
- **Vòng 2 — Research Synthesis:** tổng hợp 3+ nguồn → 1 định nghĩa/thực hành chuẩn. So sánh nguồn, tìm consensus/divergence, quyết định standard, ghi evidence. Mỗi quyết định phải có citation.
- **Vòng 3 — Tự đánh giá, phản biện nội bộ (BẮT BUỘC):** stress-test domain (case break invariant, race condition, fee/amount âm, overflow, infinity/NaN, chia cho 0, metric negative), gap analysis (entity/VO thiếu/thừa, event hơn/đủ, service method thiếu). Nếu có issue → quay lại Vòng 1.
- **Vòng 4 — Chốt domain, viết draft đầy đủ:** viết domain draft 11 mục (a–k) cho từng entity (Bounded Context, Entity, Value Object, Enum, Domain Event, Aggregate, Domain Service, CRUD operations, Validation rules, Invariants, External dependencies). Tự kiểm tra cuối. Nếu còn issue → quay lại Vòng 2.

**GATE Step 1:** 0 issue còn lại → Step 1 DONE. Nếu còn: KHÔNG đi tiếp.

**GATE Vòng 3:** 0 P0 gap → Vòng 4. Có P0 → research thêm.

### Step 2: DOMAIN AUDIT

So sánh entity/event/service hiện có vs cần thiết; ghi MISSING list trong `domain/design.md §2`.

**GATE Step 2:** Audit xong + MISSING list rõ → DONE.

### Step 3: USE CASE DESIGN

Mỗi use case = 1 file `domain/usecase/UC-XXX.md`. UC name = Actor + Verb + Object (ví dụ: `RegisterDescriptionCode`, KHÔNG `SubmitForm`). Mỗi UC có trigger, precondition, postcondition, main flow, alternative flow, exception, business rule enforced, DTO, domain event.

**GATE Step 3:** 0 use case thiếu → DONE.

### Step 4: DTO DESIGN

Request DTO (input boundary), Result DTO (snapshot + metadata), View Model (projection cho UI). Field name = user-facing term, mỗi field có type + validation rule reference, không có field "for later".

**GATE Step 4:** 0 DTO thiếu → DONE.

### Step 5: BUSINESS RULE & INVARIANT

Format rule ID: `INV-{CTX}-NNN` (invariant), `BR-{CTX}-NNN` (business rule), `V-{CTX}-NNN` (validation). Mỗi rule có rationale (WHY), test case, trace UC + entity, error message user-facing.

**GATE Step 5:** 0 rule thiếu rationale → DONE.

### Step 6: HANDOFF TO s7-screen-design

Điều kiện bắt buộc: có `domain/research-evidence.md` — citation từ tất cả nguồn đã dùng. Không có evidence = KHÔNG chuyển s7-screen-design.

Handoff checklist: research-plan.md, research-notes.md, research-evidence.md, entity/design.md, domain/design.md (§1 BC · §2 audit · §3 BR/INV · §4 UC · §5 DTO), SPEC.md §9 API/DTO, Bảng Service Algorithm Index placeholder, Bảng UC Index.

### Step 7: REVIEW GATE (§BA-0..§BA-5)

Tự chạy checklist: Entity Quality, Use Case Quality, Rule Quality, DTO Quality, Research Quality (≥3 nguồn/metric, citation đầy đủ, divergence reconciled), P0 Lint (B-L01..B-L08).

**GATE Step 7:** 0 P0 FAIL → DONE. Có P0 FAIL → fix domain document, KHÔNG chuyển s7-screen-design.

### Step 7bis: BUSINESS DESIGN REVIEW (§BA-6) — Domain-sourced, per screen

> Bổ sung 2026-11-05 (WP3). Domain "đúng" **không** bảo đảm màn hình "đúng việc".
> Gate này bắt buộc màn hình được sinh ra từ một mục đích nghiệp vụ đã định nghĩa, chứ
> không phải từ một layout có sẵn.

**GATE Step 7bis:** không có Business Design Brief → **KHÔNG** chuyển s7-screen-design.

Với **mỗi màn hình** mà domain design này phục vụ, ghi vào `domain/design.md` một block
**Business Design Brief** lấy từ domain artifact (KHÔNG lấy từ SPEC hay prototype):

| Field | Nội dung |
|---|---|
| Business goal | Mục tiêu nghiệp vụ, bằng ngôn ngữ nghiệp vụ — không phải tên màn |
| Primary actor | Ai, chịu trách nhiệm gì về quyết định mà màn hình hỗ trợ |
| Business questions | Các câu hỏi nghiệp vụ màn hình phải trả lời |
| Information the user must see | Bắt buộc thấy vs *có thể* thấy (phân cấp thông tin) |
| Actions the user must take | Mỗi hành động → use case |
| Screen ↔ Domain ↔ Entity | Quan hệ rõ ràng; entity nào sở hữu sự thật |
| Input / Output data | Dữ liệu vào/ra + owner |
| Business rules constraining display & interaction | BR/INV nào ràng buộc cách hiển thị và tương tác |
| Chain check | Domain → Entity → Data → Calculation → Analytics → Screen: đứt ở đâu không |

**Bất biến:** không tự sáng tạo field, rule, calculation, API hay nghiệp vụ chưa có căn cứ.
Thiếu căn cứ → `DOMAIN_GAP` / `UNVERIFIED`, ghi vào issue register, KHÔNG tự bịa.

→ Chi tiết tiêu chí: `SCREEN_MASTER/review/TEMPLATES/SCREEN_DESIGN_REVIEW_CHECKLIST.md` §1.
→ Findings: `SCREEN_MASTER/review/UX_UI_ISSUE_REGISTER.md`.

## Rules and Constraints

- KHÔNG tự quyết visual/layout/component/spacing/color, HTML mock/wireframe/SPEC §3 wireframe, Vue/TS/API code.
- KHÔNG sửa entity trong s4-investment-architecture — chỉ mở rộng/tham chiếu.
- Chỉ chuyển tiếp khi domain + DTO chốt xong. Không deliver nửa chừng.
- Mỗi rule = 1 ID = 1 nơi. Không parallel authority.
- Rule mới chỉ thêm sau Abstraction Test (áp dụng >1 use case, không có rule phủ).
- KHÔNG định nghĩa lại DDD tactical rule — node quyết định là `DDD-DECISION-FRAMEWORK.md` (R-101…R-112).
- KHÔNG viết SPEC.md §3 wireframe, KHÔNG viết HTML mock, KHÔNG implement code.

## Output and Validation

Deliverable (`.claude/screens/{CTX}/{NNN}/{a,b,c}/`): SPEC.md, domain/design.md, domain/entity/design.md, domain/service/ALGO-XXX.md (s10-implementation viết), domain/usecase/UC-*.md, i18n/vi.json + en.json (s11-i18n), `{ctx-nnn}.html` (s7-screen-design viết).

File ownership: domain/design.md (s5-domain-design), domain/entity/design.md (s5-domain-design), domain/usecase/UC-*.md (s5-domain-design), i18n/*.json (s11-i18n), *.html (s7-screen-design), SPEC.md (s5-domain-design draft → s7-screen-design final).

## Handoff Contract

**→ s7-screen-design:** entity/design.md; domain/design.md §1–5; SPEC.md §1, §2, §8, §9, §11 (KHÔNG §3 wireframe); domain/usecase/UC-*.md.

**→ s10-implementation:** entity/design.md; domain/design.md §3; domain/usecase/UC-*.md; SPEC.md §9 API/DTO.

**→ s11-i18n:** UC names, enum values, DTO field names, validation error messages.

## Stop Condition

BC identified AND entities complete (id, lifecycle, invariant) AND VO/Enum defined with i18n AND BR/INV/V rules complete AND UC complete AND DTO complete AND Handoff rõ ràng AND §BA-5 P0 Lint = 0 FAIL AND **§BA-6 Business Design Brief có cho mỗi màn**.

→ STOP & chuyển s7-screen-design. KHÔNG tự viết HTML, wireframe, code, hoặc rule mới khi chưa qua abstraction test.

## References

- `.claude/governance/LAW.md` — living domain/UI SoT, thắng mọi thứ
- `s4-investment-architecture` — domain truth (BC, entity, rule authoritative)
- `.claude/archive/docs/ddd/DDD-DECISION-FRAMEWORK.md` — DDD tactical decision authority (R-101…R-112)
- `s1-documentation-research` — source documents (depends_on)
- `s3-financial-reference-damodaran` — Damodaran Excel extraction (depends_on)
