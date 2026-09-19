# business-analysis — fn-sys-105 (SET-SYS-05 — Kỳ phân tích & báo cáo)

> SPEC nguồn: [`fn-screen/spa/SET-SYS-05/SPEC.md`](../../../../../../skills/fn-screen/spa/SET-SYS-05/SPEC.md)
> **Ma trận test thao tác:** [test-matrix.md](./test-matrix.md)

---

## 1. Tổng quan nghiệp vụ

### 1.1 Màn hình làm gì

Đặt kỳ phân tích hiện tại (tháng/quý) — mọi màn insight (HOME, CFO, ...) gắn theo snapshot của kỳ
này. Kèm badge trạng thái dữ liệu (readonly, nguồn `MAIN-DATA-01`) và nhắc lịch nộp BCTC (optional).

### 1.2 Luồng end-to-end (Phase 0 — mock, chưa BE)

```
Mở màn → mock KyHienTai hard-code (vd 2026-Q2) + badge trạng thái mock cố định
       → user đổi kỳ (dropdown tháng/quý)
       → user nhập HanNopBCTCNam (optional)
       → user Lưu → cập nhật mock state cục bộ (KHÔNG đẩy periodId sang HOME/CFO thật — chưa build)
       → user Hủy → khôi phục lựa chọn ban đầu
(Chưa có API /settings/sys/current-period thật — chỉ mock UI)
```

---

## 2. Phân tích theo Field/Control

| Mã field | Nhãn VN | Kiểu | Nguồn/công thức | Case hiển thị sai có thể xảy ra |
|----------|---------|------|-------------------|-----------------------------------|
| `KyHienTai` | Kỳ đang xem | Dropdown (BB) | Tháng/Quý | Chọn kỳ ngoài period spine (mock) |
| `TrangThaiDuLieuKy` | Trạng thái DL | Badge (readonly) | Mock cố định (nguồn thật `MAIN-DATA-01`, module DATA chưa xây) | Badge sai màu/label |
| `HanNopBCTCNam` | Nhắc lịch nộp | Date (optional) | Không nhập = nộp BH | Validate sai định dạng ngày |

---

## 3. FE vs BE validation gap

**N/A — BE chưa tồn tại**, validation FE theo SPEC §8: `KyHienTai` phải nằm trên "period spine"
mock (danh sách kỳ hợp lệ hard-code trong VM).

---

## 4. Rủi ro Entity

**N/A — chưa có entity thật**, xem [risk-matrix.md](./risk-matrix.md).

---

## 5. Checklist Coder

- [ ] Đọc SPEC.md §5 trước khi đặt tên field
- [ ] workflow-coder-map 🔒 (không tạo BE, không đụng topbar `UI-PERIOD-BAR`)
- [ ] test-matrix TM theo BA §7
- [ ] **Không tạo API/entity mới — chỉ Vue hoá UI với mock data**
- [ ] Badge `TrangThaiDuLieuKy` chỉ mock cố định, không gọi API `DATA` thật
- [ ] **Không sửa** `UI-PERIOD-BAR`/topbar toàn hệ thống ở task này (SPEC §12 mục 1)

---

## 6. Case regression theo loại thay đổi

| Sửa ở | Test bắt buộc | TM (test-matrix §2) |
|-------|---------------|----------------------|
| Đổi KyHienTai | TM-01-01, TM-01-02 | render + validate period spine |
| Đổi HanNopBCTCNam | TM-02-01 | validate ngày optional |

---

## 7. Ma trận test theo thao tác

| OP | Thao tác | Bug dự đoán chính | TM đại diện |
|----|----------|---------------------|-------------|
| OP-01 | Lưu | Chọn kỳ ngoài period spine | TM-01-01 |
| OP-02 | Xem badge | Sai màu/label | TM-01-02 |
| OP-03 | Nhập HanNopBCTCNam | Validate sai | TM-02-01 |

---

## 8. Lỗi tiềm ẩn — ưu tiên

| Mức | ID | Mô tả |
|-----|-----|-------|
| 🟠 | E-SYS105-01 | Kỳ chưa được khởi tạo trên spine → *"Kỳ chưa được khởi tạo — nạp DATA hoặc mở MAIN-DATA-06"* |
| 🟡 | E-SYS105-02 | Badge hiển thị sai khi kỳ thiếu BCTC (phải là *"Thiếu"*) |

---

*Cập nhật khi phát hiện bug mới — thêm Case + TM tương ứng.*

---

## Kiến thức cần trước khi phát triển BE thật

- (a) API contract: `GET /data/readiness/summary` (period spine + badge trạng thái) + `PUT /settings/sys/current-period` — khi lưu kỳ hiện tại, có cần broadcast/invalidate cache cho HOME/CFO thật không (một khi các module đó bootstrap và đọc `kyHienTai`).
- (b) Thuật toán xác định trạng thái dữ liệu kỳ (`DAY_DU`/`THIEU`/`STALE`) cần user xác nhận rule cụ thể (dựa trên BCTC đã import đủ hay chưa, ngưỡng ngày nào tính là stale) — hiện chỉ mock cố định.
- (c) Nguồn dữ liệu thật: period spine + badge phụ thuộc `MAIN-DATA-01` (module DATA chưa xây) — phải bootstrap DATA trước khi nối API thật.
- (d) Cần chốt có validate `HanNopBCTCNam` theo hạn luật định (thường 90 ngày sau kết thúc năm tài chính) hay để user tự nhập tự do như hiện tại.
