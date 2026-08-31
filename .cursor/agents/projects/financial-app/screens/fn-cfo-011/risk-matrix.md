# fn-cfo-011 — Ma trận rủi ro BA & Coder

> Matching: [workflow.md](./workflow.md) · [workflow-coder-map.md](./workflow-coder-map.md) · [business-analysis.md](./business-analysis.md) · [test-matrix.md](./test-matrix.md)

---

## 0. Bối cảnh rủi ro đặc thù — KHÁC hẳn `fn-apar-003`/`fn-cfo-010`

Màn này **không có rủi ro cross-screen regression** (không sửa file nào khác) và **không có rủi ro suy
diễn dữ liệu sai** (toàn bộ EVIDENCED, copy nguyên từ Excel). Rủi ro chính là **rủi ro diễn giải/trình
bày** — số liệu đúng 100% nhưng có thể bị đọc sai ngữ cảnh nếu UI không rõ ràng:

| Risk ID | Rủi ro | Vì sao quan trọng |
|---------|--------|--------------------|
| R-FN-CFO-011-01 | Scope creep khi Coder tự ý viết BE | Vi phạm luật cứng "new-logic → không tự code" |
| R-FN-CFO-011-02 | **UI trình bày $870K/$10M như "định giá công ty HÔM NAY"** | Mâu thuẫn trực tiếp với TS 420 tỷ₫/DT 300 tỷ₫ ở mọi màn khác — gây hiểu nhầm nghiêm trọng cho CFO đọc màn, đây là rủi ro nghiêm trọng nhất |
| R-FN-CFO-011-03 | Thiếu ghi chú "(giả định)" ở mục Exit | Trình bày như sự kiện đã xảy ra trong khi công ty vẫn đang hoạt động (có BCTC hàng quý) |
| R-FN-CFO-011-04 | Tự quy đổi USD→VNĐ bằng tỷ giá tự chọn | Vi phạm "không bịa dữ liệu" — Excel không cho tỷ giá |
| R-FN-CFO-011-05 | Vô tình sửa file khác (`data002`, `cfo009`...) | User không duyệt phạm vi cross-screen cho màn này — khác 2 task trước |
| R-FN-CFO-011-06 | Làm tròn/tính lại số liệu khác Excel | Phá tính EVIDENCED — mất giá trị "lấy nguyên số liệu của nó" mà user yêu cầu |
| R-FN-CFO-011-07 | Tạo component mới thay vì tái dùng catalog `vue-ui` | Vi phạm CLAUDE.md "component luôn dùng lại" |

---

## 1. Sơ đồ phụ thuộc

```mermaid
flowchart LR
  EXCEL["FIN-VALUE_DB / FIN-VALUE_CWS (cached values, data_only=True)"] --> BA[business-analysis.md]
  BA --> VM11["cfo011.a.vm.ts mock (100% EVIDENCED)"]
  VM11 --> UI11[cfo/011/a/index.vue]
  UI11 -.điều hướng 1 chiều, không sửa file.-> CFO009["cfo009.a.vm.ts (KHÔNG bị sửa)"]
```

**Không có domino cross-screen** — đây là điểm khác biệt lớn nhất so với `fn-apar-003` (3 file bị sửa)
và `fn-cfo-010` (2 file bị sửa).

---

## 2. Rủi ro chung (X-01 …)

| ID | Rủi ro | BA | Coder |
|----|--------|-----|-------|
| X-01 | Nhầm scope — code cả BE | Ghi rõ "chỉ FE mock" trong BA §5 | Chỉ tạo 3 file dưới `view/cfo/011/a/` |
| X-02 | Diễn giải sai ngữ cảnh (định giá hiện tại vs lịch sử) | BA §1.2 giải thích đầy đủ | Copy đúng banner/ghi chú theo BA §2.5 |

---

## 3. Ma trận theo method (VM, không phải API)

### Method-01 — `mount()` / mock lịch sử gọi vốn

| Risk ID | Node | Nếu sửa sai | BA xác nhận | Coder |
|---------|------|-------------|-------------|-------|
| R01-01 | Load mock 4 vòng | Số liệu lệch bảng BA §2.2 | Đối chiếu từng ô | ✅ |
| R01-02 | Banner/ghi chú USD | Thiếu hoặc sai vị trí | Đối chiếu BA §2.5 quy tắc 3 | ✅ |
| R01-03 | Nhãn "(giả định)" ở Exit | Thiếu | Đối chiếu BA §2.5 quy tắc 4 | ✅ |

---

## 4. Entity dùng chung

**N/A — không có, màn này không cross-screen.**

---

## 5. BA §9 template

- Risk ID: R-FN-CFO-011-01…07
- API regression: N/A
- I/O contract: N/A — không có file nào khác đọc/ghi dữ liệu màn này
- 🔒 không đụng: mọi ctx module BE mới; **mọi file ngoài `view/cfo/011/a/`**

---

## 6. Coder checklist

- [ ] Không tạo file BE nào
- [ ] Số liệu khớp CHÍNH XÁC bảng BA §2.2/§2.3 (không tính lại)
- [ ] Banner "USD, thời điểm sáng lập — không phải định giá hiện tại" hiển thị rõ, cố định
- [ ] Nhãn "(giả định)" ở mọi chỗ nhắc tới Exit
- [ ] `git diff --stat` chỉ có 3 file mới dưới `view/cfo/011/a/` — không file nào khác
- [ ] Component tái dùng từ catalog `vue-ui`
- [ ] Test FE-only PASS
