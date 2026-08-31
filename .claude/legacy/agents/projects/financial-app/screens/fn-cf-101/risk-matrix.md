# fn-cf-101 — Ma trận rủi ro BA & Coder

> Matching: [workflow.md](./workflow.md) · [workflow-coder-map.md](./workflow-coder-map.md) · [business-analysis.md](./business-analysis.md) · [test-matrix.md](./test-matrix.md)

---

## 0. Bối cảnh rủi ro đặc thù (chưa có backend + màn CRUD form)

| Risk ID | Rủi ro | Vì sao quan trọng |
|---------|--------|--------------------|
| R-CF101-01 | Scope creep — Coder tự viết BE/Open Banking client thật | Vi phạm luật cứng new-logic |
| R-CF101-02 | **Nút "chết"** — Sửa/Xóa/Kiểm tra kết nối/Lưu/Hủy không phản hồi (bug đã từng xảy ra ở SPA gốc, SPEC §12 mục 2) | Lặp lại lỗi đã biết khi Vue hoá |
| R-CF101-03 | `TenChuTK` bắt buộc gõ tay thay vì mặc định = tên DN (SPEC §12 mục 3, chưa fix ở SPA gốc) | Regression UX nếu Coder không áp dụng cải tiến đã ghi nhận |
| R-CF101-04 | Ảnh hưởng `fn-cf-001` tabs (SPEC §8 quy tắc 3) — nếu sau này 2 mock không đồng nhất | Ghi chú rõ 2 màn dùng mock độc lập trong Phase 0 |

---

## 1. Sơ đồ phụ thuộc

```mermaid
flowchart LR
  SPEC[SPEC.md SET-CF-01] --> BA[business-analysis.md]
  BA --> VM[cf101.a.vm.ts mock — Phase 2]
  VM --> UI[index.vue]
  VM -. "mock độc lập, không liên kết thật" .-> CF001[fn-cf-001 — mock riêng]
```

| Sửa | Ảnh hưởng domino | Test tối thiểu |
|-----|-------------------|-----------------|
| Đổi mock accounts CRUD | Form/list sai đồng bộ | TM-01-*, TM-02-* |

---

## 2. Rủi ro chung (X-01 …)

| ID | Rủi ro | BA | Coder |
|----|--------|-----|-------|
| X-01 | Nhầm scope — code cả BE | Ghi rõ "chỉ FE mock" | Chỉ `index.vue` + `*.vm.ts` |
| X-02 | Nút không phản hồi | Yêu cầu rõ cả 5 nút phải wire | UAT-SETCF01-01/03 |
| X-03 | `TenChuTK` không mặc định tên DN | Ghi rõ trong BA §5 | Set default = mock TenDoanhNghiep |

---

## 3. Ma trận theo method (VM)

### Method-01 — CRUD mock

| Risk ID | Node | Coder # | Nếu sửa sai | BA xác nhận | Coder |
|---------|------|---------|-------------|-------------|-------|
| R01-01 | editAccount | 1 | Form không nạp đúng dòng | UAT-SETCF01-01 | ✅ |
| R01-02 | deleteAccount | 2 | Xóa nhầm dòng / không confirm | UAT-SETCF01-03 | ✅ |
| R01-03 | testConnection | 3 | Không có trạng thái loading/success | — | ✅ |
| R01-04 | saveAccount | 4 | Không set default TenChuTK | SPEC §12 mục 3 | ✅ |

---

## 4. Entity dùng chung

**N/A — chưa có entity thật.**

---

## 5. BA §9 template

- Risk ID: R-CF101-01…04
- API regression: N/A
- I/O contract: giữ field CRUD đúng SPEC §5
- 🔒 không đụng: BE mới

---

## 6. Coder checklist

- [ ] Không tạo file BE nào
- [ ] Cả 5 nút hoạt động thật trên mock state
- [ ] `TenChuTK` mặc định = tên DN, cho phép sửa
- [ ] Test FE-only PASS
