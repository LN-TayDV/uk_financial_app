---
name: fn-cfo-010-coder
description: >-
  Coder fn-cfo-010. Sau BA OK. Đọc workflow-coder-map. Chỉ Vue hoá UI với mock data — KHÔNG BE.
  ⚠️ Sửa 3 file: 1 màn mới + 2 file cross-screen (data002/data102). KHÔNG sửa cfo004.
---

# fn-cfo-010 — Coder (Phase 2)

**Barem:** [bareme.md](../../../../../../framework/process/bareme.md)
**Coder map:** [workflow-coder-map.md](../../workflow-coder-map.md) — **bắt buộc**, có 2 nhóm Method
**Workflow:** [workflow.md](../../workflow.md)

## Quét theo method

| Method | Coder map |
|--------|-----------|
| `mount()` / mock roll-forward 8 quý (màn mới) | [§ Method-01](../../workflow-coder-map.md#method-01--mount--load-mock-roll-forward-8-quý-màn-mới) |
| Thêm dữ liệu TSCĐ vào `data002`/`data102` | [§ Method-02](../../workflow-coder-map.md#method-02--thêm-dữ-liệu-tscđ-vào-fn-data-002-️-sửa-2-file-đã-tồn-tại) |

## Ràng buộc màn

- **Không tạo bất kỳ file Java/ctx module BE nào** — CAPEX là `new-logic`, ngoài phạm vi.
- Net PP&E/CAPEX 2 kỳ thật phải khớp `data002.a.vm.ts` (2026-Q1: 135 tỷ/7,5 tỷ; 2026-Q2: 140 tỷ/8,0 tỷ).
- **Verify roll-forward khớp công thức cho cả 8 dòng** (không chỉ 2 dòng thật) — Đóng(NG)=Mở+CAPEX,
  Đóng(HMLK)=Mở+Khấu hao, Net=Đóng NG−Đóng HMLK.
- **Sửa `data002.a.vm.ts`: chỉ THÊM key/dòng mới** — dòng "TSCĐ (nguyên giá − hao mòn)" hiện có KHÔNG
  đổi; giá trị `EBIT`/`Lợi nhuận sau thuế` (B02) và tổng dòng `II.` (B03) **tuyệt đối không đổi** khi
  thêm dòng memo Khấu hao/CAPEX.
- **KHÔNG sửa `cfo004.a.vm.ts`/`index.vue`** — chỉ thêm nút điều hướng 1 chiều từ `cfo010`.
- Khấu hao 3,0 tỷ/quý giữ nguyên như BA — không "sửa cho khớp" `cfo004`'s D&A 3,0 tỷ/năm.
- Component/layout: tra `vue-ui-components/README.md` trước, không tạo component mới nếu catalog đã có.
- Không đăng ký `ProgramsManager`.
- **3 bài học bắt buộc:** chỉ `.css` (không `.scss`); không tự tạo `*.prod-entry.ts`; golden pattern
  `@Bean`/`defineScreenRegistration` + `class extends ScreenModel` theo `view/apar/003/a/`.

## Sau code

- [ ] Chạy checklist test-matrix.md § OP liên quan
- [ ] **Bắt buộc chạy OP-06 (regression `data002`/`data102`, đặc biệt TM-06-02/03 so EBIT/LNST/CF trước-sau)**
- [ ] Xác nhận `git diff --stat` KHÔNG có `cfo004.a.vm.ts`/`index.vue`
- [ ] Báo Review theo skills/code-review/SKILL.md
