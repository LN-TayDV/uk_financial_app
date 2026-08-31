---
name: fn-cfo-011-code-review
description: >-
  Review fn-cfo-011. Barem: BA scope, no BE code, no rewrite, test FE-only PASS.
  ⚠️ Kiểm tra riêng: số liệu khớp CHÍNH XÁC Excel (§2.2/§2.3), banner USD/giả định có đủ,
  git diff chỉ có 3 file mới dưới view/cfo/011/a/.
---

# fn-cfo-011 — Review (Phase 3)

**Barem:** [bareme.md](../../../../../../framework/process/bareme.md)
**Coder map:** [workflow-coder-map.md](../../workflow-coder-map.md)

## Bổ sung fn-cfo-011

- [ ] Không có file Java/ctx module BE mới nào trong diff
- [ ] Field VM khớp tên business-analysis.md §2.1
- [ ] **Số liệu bảng lịch sử gọi vốn (§2.2) và Exit scenario (§2.3) khớp CHÍNH XÁC — tự đối chiếu từng
      ô, không chỉ tin lời Coder**
- [ ] **Banner "USD, thời điểm sáng lập — không phải định giá hiện tại" hiển thị rõ, cố định**
- [ ] Nhãn "(giả định)" xuất hiện đầy đủ ở mọi chỗ nhắc Exit
- [ ] **`git diff --stat` CHỈ có 3 file mới dưới `view/cfo/011/a/`** — không file nào khác trong diff
- [ ] Component tái dùng từ catalog, không tạo mới ngoài xác nhận
- [ ] Chỉ `.css`, không có file `.scss` mới; không có `*.prod-entry.ts` tạo tay
- [ ] Golden pattern `@Bean`/`defineScreenRegistration` + `class extends ScreenModel` đúng `view/apar/003/a/`/`view/cfo/010/a/`
- [ ] Test FE-only (test-matrix.md) đã chạy thủ công — PASS
- [ ] Không đụng 🔒 trong coder-map (mọi file ngoài `view/cfo/011/a/`, BE)
