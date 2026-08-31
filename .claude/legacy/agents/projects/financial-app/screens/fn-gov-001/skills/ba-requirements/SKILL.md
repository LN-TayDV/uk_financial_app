---
name: fn-gov-001-ba-requirements
description: >-
  BA fn-gov-001 (Chốt số kỳ phân tích). Barem standard-fix-process + GATE user OK.
  Đọc workflow + business-analysis + SPEC.md nguồn. Chưa có backend — new-logic ngoài phạm vi.
---

# fn-gov-001 — BA (Phase 1)

**Barem:** [bareme.md](../../../../process/bareme.md) | [standard-fix-process.md](../../../../process/standard-fix-process.md)
**Workflow:** [workflow.md](../../workflow.md)
**SPEC nguồn:** [`fn-screen/spa/MAIN-GOV-01/SPEC.md`](../../../../../../../skills/fn-screen/spa/MAIN-GOV-01/SPEC.md)

## Bổ sung fn-gov-001

- Màn Main duy nhất module GOV — chốt số 1 kỳ (tab mặc định) hoặc chốt hàng loạt dải kỳ (tab wizard
  G5, 3 bước). Không có `MAIN-GOV-02` — wizard là tab trên chính GOV-01 (SPEC §8 rule 8).
- Ma trận sẵn sàng theo kỳ **phải** dùng lại đúng spine 10-quý của `fn-data-001` — không bịa dải số
  độc lập (xem business-analysis.md §1.1, risk R-GOV001-02).
- **Chưa có backend thật** — BA chỉ phạm vi FE mock data, không được đề xuất field/API vượt quá SPEC.md.
- Nếu user yêu cầu nối API thật trong task này → dừng, nhắc lại đây là `new-logic`, cần quy trình riêng ngoài Phase 0/BA hiện tại.

## Output

Template 9 section + **⛔ Xác nhận** — dùng cấu trúc [business-analysis.md](../../business-analysis.md) đã điền sẵn cho màn này.

## GATE

User OK → mới Coder. **Coder chỉ được viết `index.vue` + `*.vm.ts` mock — không BE.**
