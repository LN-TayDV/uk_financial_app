---
name: fn-home-001-ba-requirements
description: >-
  BA fn-home-001 (Trung tâm điều hành & Radar rủi ro). Barem standard-fix-process + GATE user OK.
  Đọc workflow + business-analysis + SPEC.md nguồn. Hub tổng hợp từ 5 màn đã bootstrap — không bịa số.
---

# fn-home-001 — BA (Phase 1)

**Barem:** [bareme.md](../../../../process/bareme.md) | [standard-fix-process.md](../../../../process/standard-fix-process.md)
**Workflow:** [workflow.md](../../workflow.md)
**SPEC nguồn:** [`fn-screen/spa/HOME-00/SPEC.md`](../../../../../../../skills/fn-screen/spa/HOME-00/SPEC.md)

## Bổ sung fn-home-001

- Màn Main duy nhất module HOME — hub tổng hợp Hero 3 việc ưu tiên, Operating Pulse, Risk Radar
  R1–R4, G0 teaser, Plan vs Actual mỏng + Input Hub (Wave A theo SPEC.md).
- **Không sở hữu dữ liệu riêng** — mọi số liệu phải tái tạo đúng công thức/hằng số từ 5 màn đã
  bootstrap thật: `fn-cf-002`, `fn-data-001`, `fn-cfo-001`, `fn-cfo-002`, `fn-gov-001` (xem
  business-analysis.md §1.2). Không copy số minh hoạ cũ của SPA gốc (đó là placeholder trước khi
  5 màn nguồn có mock thật).
- R4 (công nợ AR/AP — module APAR) và G0 (chính sách vĩ mô — module macro/SIIF) **chưa có màn
  bootstrap** — giữ số minh hoạ tĩnh, không có `navigateToScreenId` thật.
- **Chưa có backend thật** — BA chỉ phạm vi FE mock tái tạo, không được đề xuất field/API vượt quá
  SPEC.md.
- Nếu user yêu cầu nối API thật trong task này → dừng, nhắc lại đây là `new-logic`, cần quy trình
  riêng ngoài Phase 0/BA hiện tại.

## Output

Template 9 section + **⛔ Xác nhận** — dùng cấu trúc [business-analysis.md](../../business-analysis.md) đã điền sẵn cho màn này.

## GATE

User OK → mới Coder. **Coder chỉ được viết `index.vue` + `*.vm.ts` mock — không BE.**
