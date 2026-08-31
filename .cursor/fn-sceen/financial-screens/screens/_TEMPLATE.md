# Template — Đặc tả 1 màn

> Copy khi thêm màn mới. Xóa mục không áp dụng (Setting có thể rút gọn §6–7).

---

## Khi thêm màn mới

1. Tạo folder `screens/{MÃ}/`  
2. Copy `_TEMPLATE.md` → `{MÃ}/SPEC.md` và điền  
3. Sinh `{MÃ}/index.html` (preview HTML gắn SPEC)  
4. Cập nhật `screens/README.md` + `screens/index.html`  
5. Đánh giá lại BA (`99`)

---

# {MÃ} — {Tên tiếng Việt}


| | |
|--|--|
| **Loại** | Main / Setting / Component |
| **Phân hệ** | {HOME\|DATA\|CFO\|…} |
| **Parent** | [`../0x-….md`](../) |
| **Menu** | … |
| **Persona chính** | CFO / KTT / GD / QTV |
| **Priority MVP** | P0 / P1 |
| **Độ chín** | A / B / C |

---

## 1. Mục đích (1–2 câu)

…

## 2. User story

> Là **{vai trò}**, tôi muốn **{…}**, để **{…}**.

## 3. Điều kiện vào / Deep-link

| Từ | Điều kiện | Đến tiếp |
|----|-----------|----------|
| … | … | … |

## 4. Bố cục (wire)

```
┌─────────────────────────────────────┐
│ …                                   │
└─────────────────────────────────────┘
```

## 5. Trường & control

| Mã | Nhãn VN | Kiểu | BB | Nguồn / Ghi chú |
|----|---------|------|:--:|-----------------|

## 6. Table · Chart · Đa kỳ

| | Giá trị |
|--|---------|
| AnalysisMode mặc định | SINGLE / RANGE / … |
| Grain · Horizon | … |
| Bảng | … |
| Chart | … |
| series_id | … |
| TC-01…05 | Có / N/A |

## 7. Hành động

| Nút | Kết quả | Quyền |
|-----|---------|-------|

## 8. Quy tắc & validation

1. …

## 9. API / dữ liệu

| Method | Resource |
|--------|----------|

## 10. Empty / Error / Stale

| State | Copy VN |
|-------|---------|

## 11. UAT tối thiểu

| ID | Given | When | Then |
|----|-------|------|------|

## 12. Cần bổ sung? (review)

| # | Thiếu | Mức | Đề xuất |
|---|-------|:---:|---------|
| 1 | … | P0/P1 | … |

## 13. Liên kết

- Parent module · Rule đa kỳ · Schema · API 12 · Explain
