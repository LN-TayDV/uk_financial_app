# fn-apar-003 — Ma trận rủi ro BA & Coder

> Matching: [workflow.md](./workflow.md) · [workflow-coder-map.md](./workflow-coder-map.md) · [business-analysis.md](./business-analysis.md) · [test-matrix.md](./test-matrix.md)

---

## 0. Bối cảnh rủi ro đặc thù (chưa có backend + sửa 3 file có sẵn)

Màn `fn-apar-003` **chưa có entity/API thật** — toàn bộ dữ liệu là mock hard-code trong `*.vm.ts`.
Khác `fn-apar-001`/`002` (chỉ đọc `data004`, không sửa), task này **sửa 3 file đã `fe-built`/PASS
trước đó** (`data002.a.vm.ts`, `data102.a.vm.ts`, `apar001.a.vm.ts`) — rủi ro regression cao hơn hẳn:

| Risk ID | Rủi ro | Vì sao quan trọng |
|---------|--------|--------------------|
| R-FN-APAR-003-01 | Scope creep khi Coder tự ý viết BE | Vi phạm luật cứng "new-logic → không tự code" |
| R-FN-APAR-003-02 | Tồn kho/GVHB 2 kỳ thật lệch với `data002.a.vm.ts` | Phá "nguồn dữ liệu thật" đã tuyên bố |
| R-FN-APAR-003-03 | Sửa `data002.a.vm.ts`/`data102.a.vm.ts` làm hỏng 44 màn khác đang đọc field cũ | **Rủi ro lớn nhất của task này** — 2 file bị sửa được nhiều screen khác tham chiếu (Dupont/Z/WC/CF); chỉ được **thêm** key mới, tuyệt đối không đổi/xoá key cũ |
| R-FN-APAR-003-04 | CCC ở `apar001.a.vm.ts` tính sai công thức hoặc phá layout/test cũ | `apar001` đã PASS 44/44 test trước đó — regression ở đây coi là **bug nghiêm trọng**, không phải task phụ |
| R-FN-APAR-003-05 | DIO tự thiết kế bị hiểu nhầm là chuẩn ngành/canonical | Vi phạm nguyên tắc minh bạch INFERRED vs EVIDENCED — UI phải ghi rõ "công thức tự thiết kế" ở tooltip `? DIO` |
| R-FN-APAR-003-06 | 6 kỳ minh hoạ bị hiển thị lẫn với 2 kỳ thật không phân biệt được | Vi phạm "không bịa dữ liệu" theo nghĩa minh bạch — bảng phải có badge/ghi chú rõ ràng |
| R-FN-APAR-003-07 | Tạo component mới thay vì tái dùng catalog `vue-ui` | Vi phạm CLAUDE.md "component luôn dùng lại" |

---

## 1. Sơ đồ phụ thuộc

```mermaid
flowchart LR
  EXCEL["docs/excel-analysis/06,07,10"] --> BA[business-analysis.md]
  DATA002["data002.a.vm.ts (PERIOD_VALUES)"] -->|đọc + THÊM field| BA
  BA --> D2NEW["data002.a.vm.ts (updated: +TON_KHO, +GVHB)"]
  BA --> D102NEW["data102.a.vm.ts (updated: +2 mapping rows)"]
  D2NEW --> VM3["apar003.a.vm.ts mock"]
  D2NEW --> A1NEW["apar001.a.vm.ts (updated: CCC thật)"]
  VM3 --> UI3[apar/003/a/index.vue]
  A1NEW --> UI1[apar/001/a/index.vue — regression]
```

| Sửa | Ảnh hưởng domino | Test tối thiểu |
|-----|-------------------|-----------------|
| Thêm field `TON_KHO`/`GVHB` vào `data002.a.vm.ts` | Có thể phá bảng "Bộ chỉ tiêu phẳng" của `fn-data-002` nếu render loop không handle field mới đúng cách | Re-test `fn-data-002` OP load màn |
| Thêm 2 dòng vào `data102.a.vm.ts` | Có thể phá grid mapping của `fn-data-102` nếu thiếu field bắt buộc | Re-test `fn-data-102` OP load màn |
| Sửa `vm.ccc` trong `apar001.a.vm.ts` | Phá TM-01-* của `apar001` nếu công thức/format sai | Re-test toàn bộ `apar001` test-matrix.md |

---

## 2. Rủi ro chung (X-01 …)

| ID | Rủi ro | BA | Coder |
|----|--------|-----|-------|
| X-01 | Nhầm scope — code cả BE | Ghi rõ "chỉ FE mock" trong BA §5 | Chỉ tạo/sửa file đã liệt kê §1.3 BA |
| X-03 | Đặt sai field/kiểu so với BA §2.1 | Map field ↔ BA | Copy đúng tên field |
| X-08 | Regression 3 màn khác (`data002`/`data102`/`apar001`) khi build | Ghi rõ case ở business-analysis.md §6 | Giữ tên key cũ ổn định, chỉ thêm mới |

---

## 3. Ma trận theo method (VM, không phải API)

### Method-01 — `mount()` / mock Tồn kho + Turnover/DIO (màn mới)

| Risk ID | Node | Nếu sửa sai | BA xác nhận | Coder |
|---------|------|-------------|-------------|-------|
| R01-01 | Load mock Tồn kho | Số liệu lệch `data002` | Đối chiếu §2.2 business-analysis.md | ✅ |
| R01-02 | Tính Turnover/DIO | Sai công thức/quy ước 91 ngày | So khớp §2.3 business-analysis.md | ✅ |
| R01-03 | Badge "Minh hoạ" | Không phân biệt được 2 kỳ thật vs 6 kỳ minh hoạ | Đối chiếu §2.2 | ✅ |

### Method-02 — Đóng gap CCC cross-screen (⚠️ rủi ro cao nhất)

| Risk ID | Node | Nếu sửa sai | BA xác nhận | Coder |
|---------|------|-------------|-------------|-------|
| R02-01 | Thêm field `data002.a.vm.ts` | Đổi nhầm key cũ, phá 44 màn khác | Chỉ thêm, diff phải show thuần "+" | ⚠️ |
| R02-02 | Thêm mapping `data102.a.vm.ts` | Thiếu `batBuocPack`, phá validate rule khác | Đối chiếu cấu trúc `Data102MapRow` hiện có | ⚠️ |
| R02-03 | CCC `apar001.a.vm.ts` | Sai công thức DSO+DIO−DPO, hoặc phá test cũ | So khớp business-analysis.md §5 checklist | ⚠️ |

---

## 4. Entity dùng chung

**N/A — chưa có entity thật.** File dùng chung (không phải entity, nhưng vai trò tương đương):
`data002.a.vm.ts` (`PERIOD_VALUES`, `FLAT_FIELD_DEFS`), `data102.a.vm.ts` (`Data102MapRow[]`) —
xem workflow.md §1.6.

---

## 5. BA §9 template

- Risk ID: R-FN-APAR-003-01…07
- API regression: N/A — chưa có API
- I/O contract: giữ nguyên tên field mock cũ trong 3 file bị sửa; chỉ thêm field/dòng mới
- 🔒 không đụng: mọi ctx module BE mới; `data004.a.vm.ts`; `apar002.a.vm.ts`; bất kỳ key/dòng nào
  khác ngoài phạm vi đã liệt kê ở business-analysis.md §1.3

---

## 6. Coder checklist

- [ ] Không tạo file BE nào
- [ ] Field mock màn mới khớp tên trong business-analysis.md §2.1
- [ ] Tồn kho/GVHB 2 kỳ thật khớp `data002.a.vm.ts` (sau khi thêm field)
- [ ] `data002.a.vm.ts`/`data102.a.vm.ts` diff **chỉ có dòng thêm mới**, không đổi dòng cũ
- [ ] `apar001.a.vm.ts` CCC = 32,9 ngày, không còn "N/A"
- [ ] Component tái dùng từ catalog `vue-ui`
- [ ] Test FE-only PASS — **cả `apar003` (mới) VÀ regression `data002`/`data102`/`apar001`**
