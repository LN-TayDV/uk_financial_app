---
name: fn-cfo-011-ba-requirements
description: >-
  BA fn-cfo-011 (Lịch sử Gọi vốn & Cơ cấu Sở hữu). Barem standard-fix-process + GATE user OK.
  Không có SPEC.md mock SPA — số liệu 100% EVIDENCED từ FIN-VALUE_DB/CWS trong Excel gốc.
  Chưa có backend — new-logic. Màn KHÔNG cross-screen. ⚠️ Đọc BA §1.2 trước khi viết bất kỳ text nào.
---

# fn-cfo-011 — BA (Phase 1)

**Barem:** [bareme.md](../../../../../../framework/process/bareme.md) | [standard-fix-process.md](../../../../../../framework/process/standard-fix-process.md)
**Workflow:** [workflow.md](../../workflow.md)
**Nguồn:** [`docs/excel-analysis/06-aggregate-roots.md`](../../../../../../../../docs/excel-analysis/06-aggregate-roots.md) §11

## Bổ sung fn-cfo-011

- Lịch sử 4 vòng gọi vốn (Founder×2, Investor×2) + kịch bản Exit giả định, **100% EVIDENCED** copy từ
  cached values thật của `FIN-VALUE_DB`/`FIN-VALUE_CWS` — không suy diễn, không tính lại.
- **Quyết định phạm vi đã đảo ngược theo yêu cầu trực tiếp của user** — trước đó `10-ui-gap-analysis.md`
  xếp Cap Table/Dilution là OUT OF SCOPE; user đã yêu cầu build lại, dùng nguyên số liệu Excel.
- **⚠️ Đọc BA §1.2 trước khi viết bất kỳ text nào** — số liệu USD quy mô startup ($870K-$25M) mâu thuẫn
  với công ty VN quy mô lớn (TS 420 tỷ₫) đang phân tích ở mọi màn khác; BA đã chọn khung "lịch sử sáng
  lập" để giải quyết, không phải "định giá hiện tại".
- **Màn này KHÔNG cross-screen** — không sửa `data002`/`data102`/bất kỳ file nào khác, khác hẳn
  `fn-apar-003`/`fn-cfo-010`.
- Nếu user yêu cầu nối API thật trong task này → dừng, nhắc lại đây là `new-logic`, cần quy trình riêng.

## Output

Template 10 section (thêm §1.2 khung diễn giải) + **⛔ Xác nhận** — dùng cấu trúc
[business-analysis.md](../../business-analysis.md) đã điền sẵn, lưu ý **§9 có 3 điểm cần user xác nhận**.

## GATE

User OK (bao gồm cả 3 điểm §9) → mới Coder. **Coder chỉ tạo 3 file mới dưới `view/cfo/011/a/` — không
BE, không sửa bất kỳ file nào khác.**
