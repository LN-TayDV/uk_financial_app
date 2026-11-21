---
name: s2-domain-business-research
description: Research & Domain Knowledge Discovery (STEP-1). Nghiên cứu nghiệp vụ, tài liệu gốc, công thức, business rules, events, concepts và relationships cho toàn bộ screens trong MATRIX.md. Output là evidence-based semantic knowledge package làm đầu vào cho DDD Domain Design (STEP-2/s5-domain-design). Chỉ nghiên cứu, KHÔNG thiết kế Entity.
---

# s2-domain-business-research — Research & Domain Knowledge Discovery

## Purpose

STEP-1 là tầng Research. Không thiết kế Entity theo suy đoán. Mục tiêu là xây dựng một **Evidence-Based Domain Knowledge Base** đủ chính xác để STEP-2 thực hiện DDD Domain Discovery. Không phải đếm formula hoặc tạo database model.

## When to Use

Trước khi bất kỳ công việc domain design nào. Chỉ research screen xuất hiện trong `MATRIX.md` (nguồn duy nhất xác định screen phải research). Dùng khi cần thu thập business concept, rule, event, state, relationship, calculation và source bằng chứng cho mỗi screen.

## Workflow

Thực hiện theo thứ tự:

1. Đọc `MATRIX.md`, liệt kê TẤT CẢ screens.
2. Liệt kê source materials, build source registry.
3. Research theo 8 lớp (L1–L8) cho mỗi screen:
   - L1 Business Purpose: screen phục vụ nghiệp vụ gì, actor, input, output, decision, action, downstream impact. KHÔNG mô tả UI.
   - L2 Business Concepts: danh sách concept, phân loại (Business Concept/State/Measure/Metric/Reference Data/Transaction/Event/Rule/Policy/Calculation/Projection/Unknown). Concept KHÔNG đồng nghĩa Entity.
   - L3 Business State: trạng thái nghiệp vụ, mỗi state phải có source hoặc NEEDS_SOURCE.
   - L4 Business Rules: mỗi rule có rule/applies to/trigger/input/output/source/evidence/confidence.
   - L5 Business Events: event làm thay đổi state, không invent event.
   - L6 Relationships: quan hệ nghiệp vụ (From/Relation/To/meaning/evidence/source/confidence).
   - L7 Calculations/Metrics: label-aware formula extraction từ Excel (resolve row/column label → semantic meaning → business metric → candidate domain). Không đoán khi thiếu label → NEEDS_SOURCE.
   - L8 Evidence/Source: source hierarchy (official regulation > accounting standard > institutional doc > CFA/GIPS/IFRS > Damodaran > academic paper > vendor doc > secondary > blog). Mọi claim phải trace source.
4. Reconcile cross-screen concepts (một concept trên nhiều screen = một shared concept, không tạo bản sao).
5. Detect conflicts và gaps (NEEDS_SOURCE / CONFLICT / UNKNOWN / DERIVED / VERIFIED). Không che gap bằng inference.
6. Build `HANDOFF_MANIFEST.md` (danh sách artifact + trạng thái consume bởi STEP-2).
7. Chạy final validation checklist.

## Rules and Constraints

- Phải đọc `MATRIX.md` trước. Không invent screen, không bỏ qua screen "đơn giản", không giới hạn research vào screen có Excel.
- KHÔNG tự suy diễn Entity, Aggregate Root, boundary, repository, table, API, class, UI component. Đó là STEP-2.
- KHÔNG tự tạo formula, business rule, event, Entity. Không dùng "thông thường" hay kiến thức model để biến assumption thành fact.
- Confidence chỉ dùng HIGH/MEDIUM/LOW; HIGH + NO SOURCE vẫn phải NEEDS_SOURCE.
- STEP-2 KHÔNG research lại công việc STEP-1 đã làm; nếu cần thêm knowledge: STEP-2 → NEEDS_RESEARCH → STEP-1 → new evidence → STEP-2.

## Output and Validation

Artifacts (`.claude/step1/`): semantic_formula_catalog.md, business_concept_catalog.md, business_rule_catalog.md, business_event_catalog.md, business_relationship_catalog.md, calculation_dependency_graph.md, cross_screen_concept_registry.md, source_registry.md, evidence_registry.md, gap_registry.md, conflict_registry.md, HANDOFF_MANIFEST.md.

Raw extraction: `.claude/archive/docs/excel/extracted_v2/` (hoặc canonical location project chỉ định).

STEP-1 PASS khi: MATRIX đã đọc, tất cả screens đã research, concepts/states/rules/events/relationships đã catalog, formula đã label-trace, sources đã registry, claims có evidence, NEEDS_SOURCE đã đánh dấu, conflicts đã ghi nhận, cross-screen concepts đã reconcile, candidate domain mapping đã có, HANDOFF_MANIFEST.md đã tạo, không biến assumption thành fact, không tự tạo Entity.

Không tạo `S02_DOMAIN_DISCOVERY_v2.md` / `S03_ARCHITECTURAL_GATE_v2.md` (thuộc STEP-2).

## References

- `.claude/MATRIX.md` — scope SoT
- `s1-documentation-research` — source documents (depends_on)
- DDD decision framework: `.claude/archive/docs/ddd/DDD-DECISION-FRAMEWORK.md` (tactical decisions, read-only)
