---
name: fn-sys-106-ba-requirements
description: >-
  BA fn-sys-106 (Ngôn ngữ & định dạng). Barem standard-fix-process + GATE user OK. Đọc workflow +
  business-analysis + SPEC.md nguồn. Chưa có backend — new-logic ngoài phạm vi.
---

# fn-sys-106 — BA (Phase 1)

**Barem:** [bareme.md](../../../../../../framework/process/bareme.md) | [standard-fix-process.md](../../../../../../framework/process/standard-fix-process.md)
**Workflow:** [workflow.md](../../workflow.md)
**SPEC nguồn:** [`fn-screen/spa/SET-SYS-07/SPEC.md`](../../../../../../../../skills/fn-screen/spa/SET-SYS-07/SPEC.md)

## Bổ sung fn-sys-106

- Locale VN cố định (MVP lock) — chưa có backend, BA chỉ phạm vi FE mock.
- 3/4 field là label readonly, **không** dựng thành input.
- Không nhầm với bộ lọc tiền tệ đa dòng của `fn-cf-001` (2 khái niệm khác nhau, SPEC §12 mục 1).

## Output

Template 9 section + **⛔ Xác nhận** — dùng [business-analysis.md](../../business-analysis.md).

## GATE

User OK → mới Coder. **3 label MVP-lock phải readonly; đơn vị tiền mặc định VND.**
