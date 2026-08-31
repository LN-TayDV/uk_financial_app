# business-analysis — fn-sys-103 (SET-SYS-03 — Tài khoản ngân hàng, MERGE stub)

> SPEC nguồn: [`fn-screen/spa/SET-SYS-03/SPEC.md`](../../../../../../skills/fn-screen/spa/SET-SYS-03/SPEC.md)
> **Ma trận test thao tác:** [test-matrix.md](./test-matrix.md)

---

## 1. Tổng quan nghiệp vụ

### 1.1 Màn hình làm gì

Điểm vào cấu hình thanh khoản — **KHÔNG CRUD** tài khoản (đã MERGE toàn bộ CRUD sang
`SET-CF-01`/`fn-cf-101`). Màn này chỉ còn 2 việc: (1) link mở cấu hình chi tiết, (2) chọn 1 TK
làm mặc định hiển thị trên dashboard `fn-cf-001`.

### 1.2 Luồng end-to-end (Phase 0 — mock, chưa BE)

```
Mở màn → mock danh sách TK (riêng, độc lập với mock của fn-cf-101) hard-code
       → user chọn TK mặc định từ dropdown
       → user Lưu → cập nhật mock state cục bộ
       → user Hủy → khôi phục lựa chọn ban đầu
       → user bấm "Mở cấu hình chi tiết" → navigate route thật tới fn-cf-101 (đã fe-built)
(Chưa có API /settings/sys/bank-default thật — chỉ mock UI)
```

---

## 2. Phân tích theo Field/Control

| Mã field | Nhãn VN | Kiểu | Nguồn/công thức | Case hiển thị sai có thể xảy ra |
|----------|---------|------|-------------------|-----------------------------------|
| `LinkSetCf01` | Cấu hình chi tiết | Link/Button | Navigate → `fn-cf-101` | Link chết / sai route |
| `TaiKhoanHienThiMacDinh` | TK mặc định CF-01 | Dropdown (BB) | Mock list riêng (tham chiếu cấu trúc TK của `fn-cf-101`, KHÔNG chia sẻ state thật) | Option mock thiếu, hoặc chọn được TK "không tồn tại" |

---

## 3. FE vs BE validation gap

**N/A — BE chưa tồn tại**, validation FE theo SPEC §8: TK mặc định phải tồn tại trong danh sách
mock (không cho chọn giá trị rỗng/không hợp lệ).

---

## 4. Rủi ro Entity

**N/A — chưa có entity thật**, xem [risk-matrix.md](./risk-matrix.md).

---

## 5. Checklist Coder

- [ ] Đọc SPEC.md §5 + §12 mục 1 trước khi code (xác nhận đây là MERGE stub, không phải CRUD đầy đủ)
- [ ] workflow-coder-map 🔒 (không tạo BE, không dựng lại CRUD)
- [ ] test-matrix TM theo BA §7
- [ ] **Không tạo API/entity mới — chỉ Vue hoá UI với mock data**
- [ ] Nút "Mở cấu hình chi tiết" navigate đúng route `fn-cf-101` thật (khác các màn SYS khác — đích đã tồn tại)
- [ ] **Không** tự gộp 2 mục menu SYS/CF (gap IA đã biết, ngoài phạm vi Phase 2 này)

---

## 6. Case regression theo loại thay đổi

| Sửa ở | Test bắt buộc | TM (test-matrix §2) |
|-------|---------------|----------------------|
| Đổi dropdown TK mặc định | TM-01-01, TM-01-02 | render + validate chọn TK tồn tại |
| Đổi link mở cấu hình | TM-02-01 | navigate đúng route |

---

## 7. Ma trận test theo thao tác

| OP | Thao tác | Bug dự đoán chính | TM đại diện |
|----|----------|---------------------|-------------|
| OP-01 | Lưu | Chọn TK không có trong list | TM-01-01 |
| OP-02 | Mở cấu hình chi tiết | Link chết/sai route | TM-02-01 |

---

## 8. Lỗi tiềm ẩn — ưu tiên

| Mức | ID | Mô tả |
|-----|-----|-------|
| 🟠 | E-SYS103-01 | Chưa có TK nào (mock rỗng) → *"Chưa có tài khoản — [Cấu hình CF]"* |
| 🟡 | E-SYS103-02 | Nút "Mở cấu hình chi tiết" không phản hồi |

---

*Cập nhật khi phát hiện bug mới — thêm Case + TM tương ứng.*

---

## Kiến thức cần trước khi phát triển BE thật

- (a) API contract: `GET /settings/cf/accounts` (đọc danh sách TK) + `PUT /settings/sys/bank-default` (lưu 1 ID tham chiếu) — vì màn đã MERGE CRUD sang `fn-cf-101`, cần chốt SYS-103 gọi chung API đọc với CF-101 hay có API riêng chỉ để lưu lựa chọn mặc định.
- (c) Nguồn dữ liệu thật: danh sách TK ngân hàng phải lấy từ đúng entity thật của `SET-CF-01`/`fn-cf-101` — khi build BE cần đảm bảo 2 màn dùng chung 1 nguồn, tránh tạo 2 API độc lập gây lệch dữ liệu (mock hiện tại cố ý tách riêng, KHÔNG phản ánh kiến trúc BE mong muốn).
