---
name: fn-apar-101-ba-requirements
description: >-
  BA fn-apar-101 (Hạn mức tín dụng & kỳ hạn). Barem standard-fix-process + GATE user OK.
  Đọc workflow + business-analysis + SPEC.md nguồn. Chưa có backend — new-logic ngoài phạm vi.
---

# fn-apar-101 — BA (Phase 1)

**Barem:** [bareme.md](../../../../../../framework/process/bareme.md) | [standard-fix-process.md](../../../../../../framework/process/standard-fix-process.md)
**Workflow:** [workflow.md](../../workflow.md)
**SPEC nguồn:** [`fn-screen/spa/SET-APAR-01/SPEC.md`](../../../../../../../../skills/fn-screen/spa/SET-APAR-01/SPEC.md)

## Bổ sung fn-apar-101

- Master hạn mức tín dụng/số ngày nợ/%CK sớm theo đối tác — dùng cảnh báo `fn-apar-001`/`fn-apar-002`.
  Tab 2 hiển thị chuẩn aging readonly.
- **Chưa có backend thật** — BA chỉ phạm vi FE mock data, không được đề xuất field/API vượt quá SPEC.md.
- **Tên đối tác bắt buộc khớp `fn-data-004`** — dùng `<datalist>`, không input tự do.
- Nếu user yêu cầu nối API thật trong task này → dừng, nhắc lại đây là `new-logic`.

## Output

Template 9 section + **⛔ Xác nhận** — dùng cấu trúc [business-analysis.md](../../business-analysis.md) đã điền sẵn cho màn này.

## GATE

User OK → mới Coder. **Coder chỉ được viết `index.vue` + `*.vm.ts` + `*.style.css` mock — không BE.**
