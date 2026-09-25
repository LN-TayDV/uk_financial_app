# Bảng / dữ liệu dạng bảng

> Canonical rule: [`../RULES.md`](../RULES.md) §2 (TABLE-*, FIN-*, CHART-SCALE) + §4 (IMP-03/15).

---

## 1. TABLE-FIRST-001 (P0)

Job = **tìm · so sánh · kiểm chứng · audit · export · sửa dòng** → **bảng là L1**, không phải chart trang trí.

Áp dụng trước khi dựng:

- Quyết định nào bảng hỗ trợ?
- Thứ tự scan?
- Cột chính?
- Dòng nào **hành động được**?
- Table-first hay summary + drill?

---

## 2. Cấu trúc

```text
header → context → filters → toolbar → table → paging/summary
```

- `nts-t-grid` + `createTGridOptions` (R-comp-03) — **không** `<table>` + `v-for`
- Chữ `height: 100%` cho host `.uk-app-grid-host` (`width: 100%`) + defaults `fillParent` / `stretch:'fill'`
- **Cấm** truyền `width:'100%'` parse thành 100px
- Master/catalog: `selectionMode:'row'` + `selectedRowId` + `@row-click`
- **Cấm** `nts-grid-list` cho business grid
- `<table>` thô chỉ được nếu có **ADR** (ADR-FE-07) và vẫn phải `fmt*`

---

## 3. Cột

| ID | Rule |
|----|------|
| Width | Theo **nội dung / mức quan trọng** — **không** `25% × n` / flex bằng nhau, trừ khi ma trận có ngữ nghĩa cột (ví dụ cột năm B03) |
| Căn | Text **trái** · số **phải** |
| Nhóm số | Cùng ngữ nghĩa phải thẳng hàng để so sánh theo cột |
| Đơn vị | Trên **header**, không nhét chuỗi vào cell |
| Cột trống | Hiện `—` kèm nghĩa, không để trống trơn |

**Cấm:** vanity full-width — 3–5 cột ngắn giãn 1700px ô rỗng (`SPACE-008`).

---

## 4. Chiều cao & scroll

- Chiều cao theo nội dung, hoặc workspace dataset lớn thật
- **Cấm** fix `500px` body cho 4 dòng
- `nts-t-grid`: `minRows: 10, maxRows: 15` — cao theo row, **không** nở theo cha
- **Cấm** lồng scroll trap: page + card + table + modal (AP-FUI-007/018) — chỉ **một** primary scroll
- Nếu grid tự scroll: parent `.tabs-content` `overflow: hidden`

---

## 5. Số trong bảng

| ID | Rule |
|----|------|
| FIN-001 (M) | Dùng `fmtNum/fmtMoney/fmtPct/fmtRatio` + `ensureGridColumnFormats`. **Cấm** `toFixed` thô |
| FIN-002 (M) | Kỳ + tiền tệ/đơn vị ở L0 (và header cột) |
| FIN-003 (M) | Biến động: thực tế · tham chiếu · chênh lệch · hướng · kỳ |
| FIN-004 (R) | Căn theo nhóm ngữ nghĩa để scan dọc |
| FIN-005 (R) | Màu chỉ mang nghĩa — kèm ký hiệu ↑↓ (A11Y-001) |

**Cấm:** khi sửa label/form, đồng thời right-align tiền trong bảng/KPI (gây nhiễu ngoài scope).

---

## 6. Master-detail

- Detail phải thuộc **đúng object** đang chọn
- Detail rỗng = **light empty** ("Chọn một dòng…"), **không** panel rỗng khổng lồ
- **Cấm:** hai master cạnh tranh · detail của object khác selection · detail không liên quan cạnh list

---

## 7. Bảng ↔ Chart

- Một bên PRIMARY, bên kia SUPPORTING
- Cùng họ đối tượng
- **Cấm** chart domain A cạnh table domain B cùng fold nếu không có mode switch
- Chart đặc biệt: **cấm** pie/donut/gauge cho composition N lớn → Top-N + "Khác", bảng xếp hạng, hoặc chuyển mode

---

## 8. Empty / loading / error

| Trạng thái | Yêu cầu |
|------------|---------|
| Empty | Có hướng dẫn + bước kế tiếp, **không** chiếm cực lớn |
| Loading | `useAjax().loading` |
| Error | Dialog / StatusMessage — **không** banner full-width cắt toolbar |
| Không kết quả lọc | Nêu rõ filter nào không khớp + nút xoá filter |

---

## 9. Checklist

- [ ] Job có thực sự là "thao tác trên dòng" không (TABLE-FIRST)
- [ ] Dùng `nts-t-grid`, không `<table>` thô
- [ ] Chiều rộng cột theo nội dung, không bằng nhau tùy tiện
- [ ] Text trái · số phải · đơn vị trên header
- [ ] Không vanity full-width
- [ ] Chiều cao theo nội dung, không fix 500px
- [ ] Một primary scroll, không nested scroll trap
- [ ] Màu số/tăng giảm có ký hiệu đi kèm
- [ ] Có đủ empty / loading / error
- [ ] Detail (nếu có) đúng object đang chọn
