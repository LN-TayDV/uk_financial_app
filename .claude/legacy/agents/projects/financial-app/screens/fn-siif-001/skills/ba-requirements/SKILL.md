---
name: fn-siif-001-ba-requirements
description: >-
  BA fn-siif-001 (Hub Rủi ro Đầu tư Quốc gia, MAIN-SIIF-00). Barem standard-fix-process + GATE user OK.
  Đọc workflow + business-analysis + SPEC.md/index.html nguồn. Module P-Explore, port nguyên mock — không bịa taxonomy/số liệu.
---

# fn-siif-001 — BA (Phase 1)

**Barem:** [bareme.md](../../../../process/bareme.md) | [standard-fix-process.md](../../../../process/standard-fix-process.md)
**Workflow:** [workflow.md](../../workflow.md)
**SPEC nguồn:** [`fn-screen/spa/MAIN-SIIF-00/SPEC.md`](../../../../../../../skills/fn-screen/spa/MAIN-SIIF-00/SPEC.md) +
[`index.html`](../../../../../../../skills/fn-screen/spa/MAIN-SIIF-00/index.html)

## Bổ sung fn-siif-001

- Màn Hub duy nhất module SIIF (`P-Explore` — không thuộc CFO Decision Analytics MVP). 6 màn còn lại
  (`MAIN-SIIF-01…05`, `SET-SIIF-01`) **chưa có SPEC.md/mock** — không tạo, chỉ mock router no-op.
- **Không sở hữu nguồn dữ liệu nào khác đã bootstrap** (khác HOME-00/GOV-01) — toàn bộ số liệu port
  **nguyên văn** từ `index.html` (`COUNTRIES`/`PROJECT_EMPHASIS`/`HORIZON_EMPHASIS`/`CHAIN_META`).
  Không tự nghĩ ra taxonomy/số liệu khác.
- SPEC §12 "Taxonomy Loại hình dự án chưa chốt BA" là ghi chú cho **thiết kế mới sau này** — không
  áp dụng ở task port này. BA/Coder giữ nguyên 5 giá trị MFG/EXT/RE/SVC/FIN.
- Badge "Prototype thăm dò — chưa MVP" bắt buộc hiển thị trên UI (SPEC §4).
- 5 quy tắc SPEC §8 là luật cứng của màn này — BA phải liệt kê đủ trong scope, không được rút gọn:
  (1) không cộng dồn 5 layer, (2) không `%` ở Layer 4, (3) mọi chain có nhãn 🔶/🔷, (4) Layer 2 ghi
  "ước lượng chuyên gia" nếu nguồn Delphi/khảo sát, (5) đổi hồ sơ phải đổi số liệu thật.
- **Chưa có backend thật** — BA chỉ phạm vi FE mock port từ mock, không được đề xuất field/API vượt
  quá SPEC.md.
- Nếu user yêu cầu nối API thật hoặc thiết kế BE domain SIIF trong task này → dừng, nhắc lại đây là
  `new-logic`, cần quy trình riêng ngoài Phase 0/BA hiện tại.

## Output

Template 9 section + **⛔ Xác nhận** — dùng cấu trúc [business-analysis.md](../../business-analysis.md) đã điền sẵn cho màn này.

## GATE

User OK → mới Coder. **Coder chỉ được viết `index.vue` + `*.vm.ts` mock — không BE, không tạo 6 màn
`MAIN-SIIF-01…05`/`SET-SIIF-01`.**
