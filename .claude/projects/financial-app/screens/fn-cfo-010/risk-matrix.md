# fn-cfo-010 — Ma trận rủi ro BA & Coder

> Matching: [workflow.md](./workflow.md) · [workflow-coder-map.md](./workflow-coder-map.md) · [business-analysis.md](./business-analysis.md) · [test-matrix.md](./test-matrix.md)

---

## 0. Bối cảnh rủi ro đặc thù (chưa có backend + toàn bộ Gross/Hao mòn là suy diễn)

Màn `fn-cfo-010` **chưa có entity/API thật**. Khác `fn-apar-003` (chỉ 2 field mới, giá trị đọc lại
nguyên xi từ nguồn có sẵn), task này phải **suy diễn toàn bộ Gross PP&E/Hao mòn lũy kế** từ 1 số ròng
— rủi ro dữ liệu cao hơn hẳn:

| Risk ID | Rủi ro | Vì sao quan trọng |
|---------|--------|--------------------|
| R-FN-CFO-010-01 | Scope creep khi Coder tự ý viết BE | Vi phạm luật cứng "new-logic → không tự code" |
| R-FN-CFO-010-02 | Net PP&E/CAPEX 2 kỳ thật lệch với `data002.a.vm.ts` | Phá "nguồn dữ liệu thật" đã tuyên bố |
| R-FN-CFO-010-03 | Công thức roll-forward sai ở BẤT KỲ dòng nào trong 8 dòng (không chỉ 2 dòng thật) | Vì toàn bộ chuỗi là suy diễn có kiểm chứng toán học nội bộ — 1 dòng sai sẽ phá tính nhất quán của cả bảng, khó phát hiện bằng mắt hơn lỗi số liệu đơn giản |
| R-FN-CFO-010-04 | Sửa `data002.a.vm.ts` (thêm dòng memo B02/B03) làm đổi giá trị EBIT/LNST/tổng CF đầu tư | **Rủi ro lớn nhất** — các giá trị này được nhiều màn khác (Dupont, Z-Score...) tin cậy; đổi dù 1đ sẽ phá canonical toàn hệ thống |
| R-FN-CFO-010-05 | Khấu hao 3,0 tỷ/quý bị "sửa" để khớp `fn-cfo-004`'s 3,0 tỷ/năm, phá roll-forward đã verify | Đây là 2 baseline độc lập có chủ đích (business-analysis.md §1.3 điểm 1, §9 điểm 2) — không được âm thầm hợp nhất |
| R-FN-CFO-010-06 | Vô tình sửa `cfo004.a.vm.ts` khi thêm nút điều hướng | User đã xác nhận KHÔNG sửa file đó, chỉ điều hướng 1 chiều |
| R-FN-CFO-010-07 | Tạo component mới thay vì tái dùng catalog `vue-ui` | Vi phạm CLAUDE.md "component luôn dùng lại" |

---

## 1. Sơ đồ phụ thuộc

```mermaid
flowchart LR
  EXCEL["docs/excel-analysis/06,08,09,10"] --> BA[business-analysis.md]
  DATA002["data002.a.vm.ts (Net PP&E 140/135, CF đầu tư -8/-7,5)"] -->|đọc + THÊM field/dòng memo| BA
  BA --> D2NEW["data002.a.vm.ts (updated: +4 field, +2 dòng memo)"]
  BA --> D102NEW["data102.a.vm.ts (updated: +4 mapping rows, +pack)"]
  D2NEW --> VM10["cfo010.a.vm.ts mock (roll-forward 8 quý)"]
  VM10 --> UI10[cfo/010/a/index.vue]
  UI10 -.điều hướng 1 chiều, không sửa file.-> CFO004["cfo004.a.vm.ts (KHÔNG bị sửa)"]
```

| Sửa | Ảnh hưởng domino | Test tối thiểu |
|-----|-------------------|-----------------|
| Thêm 4 field `data002.a.vm.ts` | Có thể phá bảng "Bộ chỉ tiêu phẳng" nếu render loop không handle field mới | Re-test `fn-data-002` OP load màn (tab phẳng) |
| Thêm dòng memo B02/B03 | Có thể vô tình đổi EBIT/LNST/tổng CF đầu tư nếu chèn sai vị trí trong mảng | Re-test `fn-data-002` tab B02/B03 — **so số EBIT/LNST/Tổng CF trước/sau** |
| Thêm 4 dòng + pack `data102.a.vm.ts` | Có thể phá grid mapping/pack rules nếu thiếu field bắt buộc | Re-test `fn-data-102` OP load màn |

---

## 2. Rủi ro chung (X-01 …)

| ID | Rủi ro | BA | Coder |
|----|--------|-----|-------|
| X-01 | Nhầm scope — code cả BE | Ghi rõ "chỉ FE mock" trong BA §5 | Chỉ tạo/sửa file đã liệt kê §1.3 BA |
| X-03 | Đặt sai field/kiểu so với BA §2.1 | Map field ↔ BA | Copy đúng tên field |
| X-08 | Regression `data002`/`data102` (EBIT/LNST/CF đầu tư đổi giá trị) | Ghi rõ case ở business-analysis.md §6 | Giữ giá trị subtotal cũ nguyên vẹn, chỉ thêm dòng/field mới |

---

## 3. Ma trận theo method (VM, không phải API)

### Method-01 — `mount()` / mock roll-forward 8 quý (màn mới)

| Risk ID | Node | Nếu sửa sai | BA xác nhận | Coder |
|---------|------|-------------|-------------|-------|
| R01-01 | Load mock roll-forward | Số liệu lệch `data002` | Đối chiếu §2.2 business-analysis.md | ✅ |
| R01-02 | Tính Net PP&E/Hệ số tái đầu tư | Sai công thức | So khớp §2.3 business-analysis.md | ✅ |
| R01-03 | Verify roll-forward 8 dòng | 1 dòng lệch Đóng≠Mở+CAPEX | Đối chiếu bảng §2.2 từng dòng | ✅ |
| R01-04 | Badge "Minh hoạ"/"Thật" | Không phân biệt được | Đối chiếu §2.2 | ✅ |

### Method-02 — Thêm dữ liệu TSCĐ vào `data002`/`data102` (⚠️ rủi ro cao nhất)

| Risk ID | Node | Nếu sửa sai | BA xác nhận | Coder |
|---------|------|-------------|-------------|-------|
| R02-01 | Thêm field `data002.a.vm.ts` (`PERIOD_VALUES`) | Đổi nhầm key cũ | Chỉ thêm, diff phải show thuần "+" trên `PERIOD_VALUES` | ⚠️ |
| R02-02 | Thêm dòng memo B02 (Khấu hao) | Vô tình đổi `EBIT`/`Lợi nhuận sau thuế` | **So số EBIT/LNST trước/sau — phải giống hệt** | ⚠️ |
| R02-03 | Thêm dòng memo B03 (CAPEX) | Vô tình đổi tổng dòng `II.` | **So số tổng CF đầu tư trước/sau — phải giống hệt** | ⚠️ |
| R02-04 | Thêm mapping + pack `data102.a.vm.ts` | Thiếu field bắt buộc, phá validate | Đối chiếu cấu trúc `Data102MapRow`/`PACK_OPTIONS` hiện có | ⚠️ |

---

## 4. Entity dùng chung

**N/A — chưa có entity thật.** File dùng chung: `data002.a.vm.ts` (`PERIOD_VALUES`, field-definition
array, `B02_ROWS`, `B03_DATA`), `data102.a.vm.ts` (`Data102MapRow[]`, `PACK_OPTIONS`) — xem workflow.md §1.6.

---

## 5. BA §9 template

- Risk ID: R-FN-CFO-010-01…07
- API regression: N/A — chưa có API
- I/O contract: giữ nguyên tên field/giá trị subtotal cũ trong 2 file bị sửa; chỉ thêm field/dòng mới
- 🔒 không đụng: mọi ctx module BE mới; `cfo004.a.vm.ts`/`index.vue`; `apar00*.a.vm.ts`; giá trị
  EBIT/LNST trong B02; tổng dòng `II.` trong B03; dòng "TSCĐ (nguyên giá − hao mòn)" trong B01

---

## 6. Coder checklist

- [ ] Không tạo file BE nào
- [ ] Field mock màn mới khớp tên trong business-analysis.md §2.1
- [ ] Net PP&E/CAPEX 2 kỳ thật khớp `data002.a.vm.ts` (sau khi thêm field)
- [ ] Roll-forward khớp công thức cho **cả 8 dòng**
- [ ] `data002.a.vm.ts`/`data102.a.vm.ts` diff chỉ có dòng thêm mới (trừ 1-2 dòng array-literal append đã được duyệt, giống tiền lệ `PACK_OPTIONS` ở `fn-apar-003`)
- [ ] EBIT/LNST (B02) và tổng CF đầu tư (B03) không đổi giá trị
- [ ] KHÔNG có file nào trong diff thuộc `cfo004.a.vm.ts`/`index.vue`
- [ ] Component tái dùng từ catalog `vue-ui`
- [ ] Test FE-only PASS — cả `cfo010` (mới) VÀ regression `data002`/`data102`
