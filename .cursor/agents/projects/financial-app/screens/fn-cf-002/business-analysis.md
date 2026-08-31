# business-analysis — fn-cf-002 (MAIN-CF-02 — Dự báo Dòng tiền)

> SPEC nguồn: [`fn-screen/spa/MAIN-CF-02/SPEC.md`](../../../../../skills/fn-screen/spa/MAIN-CF-02/SPEC.md)
> **Ma trận test thao tác:** [test-matrix.md](./test-matrix.md)

---

## 1. Tổng quan nghiệp vụ

### 1.1 Màn hình làm gì

Dự phóng tiền vào/ra 13 tuần theo kịch bản (Cơ sở/Lạc quan/Thận trọng, cấu hình ở `fn-cf-102`), đối
chiếu cạnh Actual 12 tháng. CFO chạy dự báo, lưu phiên bản (snapshot immutable), khóa phiên bản để
kích hoạt cơ chế **E2**: khi đã khóa VÀ có ngày chạm ngưỡng (breach), HOME (module khác) nhận đúng
MỘT cảnh báo thiếu hụt thanh khoản. Có so sánh 2 phiên bản và panel "? Explain" giải thích lineage
closing balance từ AR/AP.

### 1.2 Luồng end-to-end (Phase 0 — mock, chưa BE)

```
Mở màn → mock kịch bản Cơ sở mặc định + weeklyRows 13W
       → user đổi kỳ/kịch bản → bấm Chạy dự báo → tính lại mock (client-side)
       → bấm Lưu phiên bản → push snapshot vào mock version list
       → bấm Khóa phiên bản → set lockStatus=LOCKED, publishToHome (CHỈ badge local trong màn)
       → bấm Mở khóa → tắt badge ngay
       → bấm So sánh 2 phiên bản → overlay mock
       → bấm ? Explain → panel lineage tĩnh
(Chưa có API thật — publish HOME thật thuộc new-logic, ngoài phạm vi Phase 0)
```

---

## 2. Phân tích theo Field/Control

| Mã field | Nhãn VN | Kiểu | Nguồn/công thức | Case hiển thị sai có thể xảy ra |
|----------|---------|------|-------------------|-----------------------------------|
| `KyDuBao` | Kỳ dự báo | Dropdown | 30/90/180 ngày | Mock thiếu option |
| `KichBan` | Kịch bản | Dropdown | Từ SET-CF-02 (chưa nối, mock local) | Danh sách trống nếu SET-CF-02 chưa mock đồng bộ |
| `SoDuDauKy` | Số dư đầu kỳ | Tiền | Từ CF-01 (mock riêng, không nối thật) | Số không khớp CF-01 vì 2 mock độc lập — cần ghi chú rõ trong UI là demo |
| `TongThuDuKien`/`TongChiDuKien` | Tổng thu/chi DK | Tiền | readonly | Định dạng số VN sai |
| `SoDuCuoiKyDuKien` | Số dư cuối DK | Tiền | tính từ đầu kỳ + thu − chi | **Rủi ro lặp bug đã ghi ở SPEC §12** (lệch hàng trăm tỷ ở 1 số dòng bản gốc) — Coder phải tự tính mock mới, không copy số liệu cũ |
| `NgayChamNguong` | Ngày chạm ngưỡng | Date | null nếu OK | Set sai điều kiện breach → alert giả |
| `TienThieuHutToiDa` | Thiếu hụt lớn nhất | Tiền | | Sai dấu (dương thay vì âm) |
| `Version`/`LockStatus` | Phiên bản/Khóa | Badge | | Badge không đổi khi lock/unlock |
| `PublishToHome` | Đẩy alert HOME | Flag | true khi khóa + breach | **Chỉ hiển thị local** — không publish thật |
| `CfarNinetyFive` | CFaR 95% | Tiền | `#178` (ẩn mã CT khỏi UI) | Hiện nhầm `#178` trần trụi cạnh KPI |

---

## 3. FE vs BE validation gap

**N/A — BE chưa tồn tại**, validation FE theo SPEC.md §8 (E2 chỉ khi `LockStatus=Đã khóa` VÀ
`NgayChamNguong≠null`; không trộn Actual 12M vào scenario Fwd).

---

## 4. Rủi ro Entity

**N/A — chưa có entity thật**, xem [risk-matrix.md](./risk-matrix.md).

---

## 5. Checklist Coder

- [ ] Đọc SPEC.md §5 + §8.2 (`HomeAlertPayload` contract) trước khi đặt tên field
- [ ] workflow-coder-map 🔒 (không tạo BE, không side-effect module HOME thật)
- [ ] test-matrix TM theo BA §9
- [ ] **Không tạo API/entity mới — chỉ Vue hoá UI với mock data**
- [ ] Tự tính số liệu mock 13W mới, không copy nguyên bug số học đã ghi ở SPEC §12

---

## 6. Case regression theo loại thay đổi

| Sửa ở | Test bắt buộc | TM (test-matrix §3) |
|-------|---------------|----------------------|
| Đổi mock forecast | TM-01-01, TM-02-01 | render + tính toán |
| Đổi lock/unlock | TM-04-* | badge E2 |
| Đổi so sánh version | TM-06-01 | overlay đúng |

---

## 7. Ma trận test theo thao tác

| OP | Thao tác | Bug dự đoán chính | TM đại diện |
|----|----------|---------------------|-------------|
| OP-01 | Load màn | Thiếu cột 13W/12M | TM-01-01 |
| OP-02 | Chạy dự báo | Công thức sai theo kịch bản | TM-02-01 |
| OP-04 | Khóa phiên bản | Side-effect cross-module (🔴) | TM-04-01 |
| OP-06 | So sánh version | Overlay sai | TM-06-01 |

---

## 8. Lỗi tiềm ẩn — ưu tiên

| Mức | ID | Mô tả |
|-----|-----|-------|
| 🔴 | E-CF002-01 | Coder viết code publish alert sang module HOME thật — vi phạm giới hạn cứng, phải chặn ở Review |
| 🟠 | E-CF002-02 | Thiếu AR/AP (mock rỗng) → dự báo thu/chi không đầy đủ — cần copy đúng SPEC §10 |
| 🟡 | E-CF002-03 | Chưa có kịch bản (SET-CF-02 mock rỗng) → block "Chưa có kịch bản — [Cài đặt]" |

---

*Cập nhật khi phát hiện bug mới — thêm Case + TM tương ứng.*

---

## Kiến thức cần trước khi phát triển BE thật

- (a) API contract:
  - API tính dự báo 13 tuần theo kịch bản — hiện `KyDuBao` (30/90/180) chỉ là dropdown UI, chuỗi
    tuần mock chưa co giãn theo giá trị này; cần chốt input/output khi số kỳ thay đổi thật.
  - API "Khóa phiên bản" + publish `HomeAlertPayload` sang module HOME — contract (payload, ai
    consume) chưa thiết kế, hiện out of scope Phase 0 (chỉ mock local).
  - API lưu/so sánh phiên bản (snapshot immutable) — cần schema versioning và response so sánh 2
    phiên bản.
  - Export báo cáo — hiện mock CSV client-side, cần chốt định dạng blob thật khi có BE.
- (b) Quy tắc nghiệp vụ/công thức cần xác nhận:
  - Công thức CFaR 95% (`#178`) — mock tĩnh 3.2, cần chốt phương pháp tính (value-at-risk) thật.
  - Hệ số kịch bản hard-code (Lạc quan thu×1.1/chi×0.95, Thận trọng thu×0.85/chi×1.08) — cần xác
    nhận đây là công thức nghiệp vụ thật hay chỉ số demo tạm.
  - Rule E2 (breach khi `LockStatus=LOCKED` và `NgayChamNguong≠null`) — logic phát hiện điểm chạm
    ngưỡng cần audit lại khi có dữ liệu thật (hiện dựa vào mảng mock tĩnh).
- (c) Nguồn dữ liệu thật:
  - `FeedFromApAr` — Thu lấy từ lịch AR, Chi từ AP + DATA-05 — các module AP/AR/DATA-05 chưa
    bootstrap thật, cần tích hợp khi có BE.
  - Đồng bộ `SoDuDauKy` với `cf-001` — hiện 2 mock độc lập, số liệu không khớp giữa 2 màn.
  - Publish cảnh báo sang module HOME thật — thuộc phạm vi new-logic, cần thiết kế riêng.
