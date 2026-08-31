---
name: fn-form-001-ba-requirements
description: >-
  BA fn-form-001 (Thư viện Công thức). Barem standard-fix-process + GATE user OK.
  Đọc workflow + business-analysis + SPEC.md nguồn. Chưa có backend — new-logic ngoài phạm vi.
---

# fn-form-001 — BA (Phase 1)

**Barem:** [bareme.md](../../../../../../framework/process/bareme.md) | [standard-fix-process.md](../../../../../../framework/process/standard-fix-process.md)
**Workflow:** [workflow.md](../../workflow.md)
**SPEC nguồn:** [`fn-screen/spa/MAIN-FORM-01/SPEC.md`](../../../../../../../../skills/fn-screen/spa/MAIN-FORM-01/SPEC.md)

## Bổ sung fn-form-001

- Tra cứu công thức tài chính (catalog curated 39/510) — xem biểu thức, biến, tính thử với số BCTC thật.
- **Chưa có backend thật** — BA chỉ phạm vi FE mock data, không được đề xuất field/API vượt quá SPEC.md.
- Catalog chỉ lấy từ `.cursor/skills/fn-screen/catalog/formulas-map.md` — không tự đặt tên/số công thức khác.
- Nếu user yêu cầu nối API thật trong task này → dừng, nhắc lại đây là `new-logic`.

## Output

Template 9 section + **⛔ Xác nhận** — dùng cấu trúc [business-analysis.md](../../business-analysis.md) đã điền sẵn cho màn này.

## GATE

User OK → mới Coder. **Coder chỉ được viết `index.vue` + `*.vm.ts` + `*.style.css` mock — không BE.**
