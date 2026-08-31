# fn-siif-001 — Ma trận test theo thao tác màn hình

> **BA + Coder dùng chung** — vì chưa có backend riêng cho SIIF, mọi test ở đây là **FE-only**:
> render đúng field/layout theo SPEC.md VÀ đối chiếu đúng số liệu port từ `index.html` (không phải
> test tính đúng nghiệp vụ SIIF thật — chưa có logic thật ở tầng SIIF, module `new-logic`).
> Matching: [business-analysis.md](./business-analysis.md) · [risk-matrix.md](./risk-matrix.md) · [workflow.md](./workflow.md)

---

## 1. Danh mục thao tác (OP catalog)

| OP | Thao tác user | Method (dự kiến) | Pattern |
|----|---------------|-------------------|---------|
| OP-01 | Load màn | `mount()` (giá trị mặc định Indonesia × MFG × Dài hạn) | P-01 render mock |
| OP-02 | Đổi 1 trong 3 dropdown hồ sơ | `render()`/computed theo `hoSoQuocGia`/`hoSoLoaiDuAn`/`hoSoKhungThoiGian` | P-02 derive tại chỗ |
| OP-03 | Xem 5 card layer | computed `layers` | P-02 derive |
| OP-04 | Bấm 5 card quyết định + nút cấu hình | `goTo(screenId)` | P-03 no-op (chưa bootstrap) |
| OP-05 | Hover nhãn 🔶/🔷 trên chain | tooltip tĩnh | P-01 render mock |

---

## 2. Ma trận test chi tiết

### OP-01 — Load màn

| TM-ID | Điều kiện | Bước (When) | Kỳ vọng (Then) | Bug dự đoán | Mức | Test | Chạy khi |
|-------|-----------|-------------|----------------|-------------|-----|------|----------|
| TM-01-01 | Mở màn lần đầu | Mount | Hồ sơ mặc định = Indonesia × Sản xuất/Nhà máy (MFG) × Dài hạn (L) | Sai giá trị mặc định | 🔴 | FE render | sửa field init |
| TM-01-02 | Mở màn | Xem badge | "Prototype thăm dò — chưa MVP" hiển thị trên header | Thiếu badge (vi phạm SPEC §4) | 🟠 | FE render | sửa header |
| TM-01-03 | Mở màn | Xem bottleneck chart | 8 cột/điểm đúng dãy `COUNTRIES.ID.bottleneck` = [7.4,7.2,7.1,6.9,6.8,6.9,6.8,6.8] | Sai dữ liệu chart, hoặc chỉ hiện 1 giá trị hiện tại (vi phạm Time Series First) | 🔴 | FE render | sửa chart option |

### OP-02 — Đổi dropdown hồ sơ

| TM-ID | Điều kiện | Bước (When) | Kỳ vọng (Then) | Bug dự đoán | Mức | Test | Chạy khi |
|-------|-----------|-------------|----------------|-------------|-----|------|----------|
| TM-02-01 | Đổi Quốc gia → Serbia | Chọn dropdown | Bottleneck chart đổi thành [5.6,5.3,5.0,4.6,4.3,4.0,3.8,3.6]; 5 layer card + chain list đổi theo Serbia | Card không cập nhật (vi phạm rule 5) | 🔴 | FE render | sửa computed |
| TM-02-02 | Đổi Quốc gia → Mexico | Chọn dropdown | Chain active đổi thành `[c2, c4slow, c5]`, không còn `c1`/`c3` | Giữ nguyên chain của nước cũ | 🔴 | FE render | như trên |
| TM-02-03 | Đổi Loại hình dự án | Chọn dropdown | Ghi chú Layer 2 nối thêm đúng `PROJECT_EMPHASIS[loại]` | Ghi chú không đổi | 🟠 | FE render | sửa computed Layer 2 |
| TM-02-04 | Đổi Khung thời gian | Chọn dropdown | Ghi chú Layer 5 nối thêm đúng `HORIZON_EMPHASIS[khung]` | Ghi chú không đổi | 🟠 | FE render | sửa computed Layer 5 |

### OP-03 — Xem 5 card layer

| TM-ID | Điều kiện | Bước (When) | Kỳ vọng (Then) | Bug dự đoán | Mức | Test | Chạy khi |
|-------|-----------|-------------|----------------|-------------|-----|------|----------|
| TM-03-01 | Bất kỳ hồ sơ | Xem 5 card | Không có ô "Điểm tổng" cộng dồn 5 layer | Có ô tổng (vi phạm rule 1) | 🔴 | FE render | sửa layout |
| TM-03-02 | Xem Layer 4 (Địa kinh tế) | Bất kỳ hồ sơ | Không có ký tự `%` nào trong card Layer 4 | Xuất hiện `%` (vi phạm rule 2) | 🔴 | FE render | sửa template Layer 4 |
| TM-03-03 | Xem Layer 2 (Chính trị) | Bất kỳ hồ sơ | Ghi rõ "(ước lượng chuyên gia)" | Thiếu ghi chú nguồn (vi phạm rule 4) | 🟠 | FE render | sửa copy Layer 2 |

### OP-04 — Bấm 5 card quyết định + nút cấu hình

| TM-ID | Điều kiện | Bước (When) | Kỳ vọng (Then) | Bug dự đoán | Mức | Test | Chạy khi |
|-------|-----------|-------------|----------------|-------------|-----|------|----------|
| TM-04-01 | Card "Sàng lọc thị trường" (QĐ1) | Bấm | No-op — không throw lỗi runtime (SIIF001_A chưa tồn tại) | Gọi `navigateToScreenId` thật → lỗi | 🔴 | FE render | sửa `goTo` |
| TM-04-02 | Card QĐ2…QĐ5 | Bấm từng card | No-op tương tự | Như trên | 🔴 | FE render | như trên |
| TM-04-03 | Nút "Cấu hình danh mục nước" | Bấm | No-op (SIIFSET001_A chưa tồn tại) | Như trên | 🔴 | FE render | như trên |

### OP-05 — Hover nhãn 🔶/🔷

| TM-ID | Điều kiện | Bước (When) | Kỳ vọng (Then) | Bug dự đoán | Mức | Test | Chạy khi |
|-------|-----------|-------------|----------------|-------------|-----|------|----------|
| TM-05-01 | Bất kỳ chain trong danh sách active | Hover/xem | Icon 🔶 (giả thuyết) hoặc 🔷 (Chain 5 — định nghĩa kế toán) kèm tooltip | Thiếu icon hoặc icon sai (vi phạm rule 3) | 🟠 | FE render | sửa `activeChains` |

---

## 3. Bảng regression — fix task → TM bắt buộc

| Sửa scope | TM bắt buộc |
|-----------|-------------|
| Dữ liệu 3 nước (`COUNTRIES`) | TM-01-*, TM-02-* |
| Rule 1/2 (layout 5 layer card) | TM-03-01, TM-03-02 |
| Rule điều hướng (`goTo`) | TM-04-* |
| Chain/nhãn trạng thái | TM-05-01 |

---

## 4. Map TM ↔ manual

| TM-ID | Manual E2E |
|-------|------------|
| TM-01-* | Mở màn, quan sát giá trị mặc định + badge + chart, đối chiếu `index.html` |
| TM-02-* | Đổi từng dropdown, quan sát card/chart/chain cập nhật tại chỗ |
| TM-03-* | Xem 5 card layer, kiểm tra không có tổng cộng dồn, không có `%` ở Layer 4 |
| TM-04-* | Bấm từng card quyết định + nút cấu hình, xác nhận không lỗi runtime |
| TM-05-01 | Hover từng nhãn chain, xác nhận tooltip đúng nội dung |

---

## 5. Cách BA/Coder dùng khi task

**BA §9 thêm:**

```markdown
- OP liên quan: OP-0X
- TM regression: TM-xx, TM-yy
- Risk ID: R-SIIF001-xx
```

**Coder sau code:**

- [ ] Chạy TM BA liệt kê (manual — chưa có Gradle task riêng)
- [ ] Không TM 🔴 fail
