# MAIN-SIIF-00 — Hub Rủi ro Đầu tư Quốc gia

| | |
|--|--|
| **Loại** | Main (Hub) |
| **Phân hệ** | SIIF (module riêng biệt — không thuộc CFO Decision Analytics MVP, xem `registry.md` "Nền tri thức module tương lai") |
| **Parent** | [`../../../siif-country-risk/README.md`](../../../siif-country-risk/README.md) (domain reference — đọc trước khi sửa màn này) |
| **Menu** | Lối tắt phụ từ `HOME-00` (không phải CTA chính — SIIF chưa vào scope MVP) |
| **Persona chính** | CFO, HĐQT (quyết định outbound FDI) |
| **Priority** | P-Explore (module thăm dò, chưa MVP) |
| **Độ chín** | A (mock, chưa nối API — không có API thật, mọi số liệu minh hoạ) |

---

## 1. Mục đích (1–2 câu)

Điểm vào sau khi chọn **hồ sơ phân tích** (Quốc gia × Loại hình dự án × Khung thời gian đầu tư —
đơn vị phân tích theo domain reference §GĐ3) — hiển thị tổng quan **5 lớp rủi ro không cộng dồn
đều nhau** (đúng quan hệ moderator/amplifier đã xác lập ở GĐ6), biến số nút cổ chai theo dõi liên
tục, và 5 lối vào tương ứng 5 loại quyết định (GĐ2).

## 2. User story

> Là **CFO/HĐQT**, tôi muốn **chọn 1 hồ sơ (nước × loại dự án × kỳ hạn) và thấy ngay bức tranh rủi
> ro theo đúng 5 lớp, biết lớp nào đang "nhân" vào lớp nào**, để **đi đúng lối quyết định (sàng
> lọc / go-no-go / cấu trúc / thời điểm / giám sát) thay vì đọc 1 con số tổng hợp giả-chính-xác**.

## 3. Điều kiện vào / Deep-link

| Từ | Điều kiện | Đến tiếp |
|----|-----------|----------|
| HOME-00 | Lối tắt phụ "Rủi ro đầu tư quốc gia (thăm dò)" | MAIN-SIIF-00 |
| Đổi hồ sơ (3 dropdown) | — | Cập nhật tại chỗ (không điều hướng) |
| Card "Sàng lọc thị trường" | QĐ1 | MAIN-SIIF-01 |
| Card "Go/no-go dự án" | QĐ2 | MAIN-SIIF-02 |
| Card "Cấu trúc giảm thiểu" | QĐ3 | MAIN-SIIF-03 |
| Card "Thời điểm đầu tư" | QĐ4 | MAIN-SIIF-04 |
| Card "Giám sát/thoái vốn" | QĐ5 | MAIN-SIIF-05 |
| Nút "Cấu hình danh mục nước" | — | SET-SIIF-01 |
| Nhãn 🔶 trên chain | Hover/click | Tooltip "Giả thuyết — xem GĐ6 domain reference" |

## 4. Bố cục (wire)

```
┌ Header: Logo + Tên DN + badge "Prototype thăm dò — chưa MVP" ─────────────────────┐
├ Chọn hồ sơ phân tích: [Quốc gia ▾] × [Loại hình dự án ▾] × [Khung thời gian ▾] ───┤
├ Biến nút cổ chai (theo dõi liên tục, GĐ6): Dự trữ NH/tháng NK — chart 8 quý ──────┤
├ 5 lớp rủi ro — mỗi card ghi rõ KIỂU KẾT HỢP, không cộng thành 1 điểm ─────────────┤
│  [1 Thể chế · nhân-điều tiết] [2 Chính trị · cộng dồn] [3 Macro-EWS · cộng dồn]   │
│  [4 Địa kinh tế · nhân-khuếch đại, KHÔNG %] [5 Khí hậu · cộng dồn, 2 đường dẫn]   │
├ Chuỗi nhân quả đang active cho hồ sơ này (nhãn 🔶 giả thuyết bắt buộc) ───────────┤
├ 5 lối vào quyết định (card, không phải 1 CTA đơn — 5 câu hỏi khác nhau, GĐ2) ─────┤
└─────────────────────────────────────────────────────────────────────────────────┘
```

## 5. Trường & control

| Mã | Nhãn VN | Kiểu | BB | Nguồn / Ghi chú |
|----|---------|------|:--:|-----------------|
| `HoSoQuocGia` | Quốc gia đang xem | Select | ✓ | Danh mục SET-SIIF-01 |
| `HoSoLoaiDuAn` | Loại hình dự án | Select | ✓ | Taxonomy đề xuất — domain reference §GĐ3 (chưa chốt BA) |
| `HoSoKhungThoiGian` | Khung thời gian đầu tư | Select | ✓ | Ngắn (&lt;3N) / Trung (3-7N) / Dài (&gt;7N) |
| `BottleneckVar` | Dự trữ NH/tháng NK, 8 quý | Chart + số | | Biến nút cổ chai — GĐ6 |
| `Layer1..5` | 5 card lớp rủi ro | Object[] | | Mỗi card: `taxonomy`, `combineType` (cộng/nhân-*), `quantType` (số+CI / số+ước lượng / kịch bản-không-% / hybrid), `value`, `note` |
| `ActiveChains` | Chuỗi nhân quả đang active | Object[] | | `chainId`, `label`, `status` = luôn `🔶 Giả thuyết` (trừ Chain 5 = 🔷 định nghĩa kế toán) |
| `DecisionCards` | 5 lối vào quyết định | Object[] | | Theo GĐ2 — nhãn câu hỏi, không phải tên taxonomy |

## 6. Table · Chart · Đa kỳ

| | Giá trị |
|--|---------|
| AnalysisMode mặc định | Snapshot theo hồ sơ đã chọn + trend biến nút cổ chai |
| Grain · Horizon (bottleneck var) | Quý · 8 quý (Time Series First — lịch sử trước, không chỉ giá trị hiện tại) |
| TC-01…05 | Không áp dụng — đây là màn Hub thăm dò, chưa có API/BCTC thật |

## 7. Hành động

| Nút | Kết quả | Quyền |
|-----|---------|-------|
| Đổi 3 dropdown hồ sơ | Cập nhật toàn bộ card tại chỗ (JS thật, không giả) | CFO, HĐQT |
| 5 card quyết định | Navigate tới MAIN-SIIF-01…05 | CFO, HĐQT |
| Cấu hình danh mục nước | Navigate SET-SIIF-01 | QTV |

## 8. Quy tắc & validation (bắt buộc — kế thừa từ domain reference)

1. **Không** cộng 5 layer thành 1 điểm tổng hiển thị — mỗi card đứng độc lập, ghi rõ `combineType`.
2. **Không** hiện % cho Layer 4 (Địa kinh tế) — chỉ nhãn định tính (Cao/Trung bình/Thấp) + tên kịch bản.
3. Mọi chuỗi nhân quả hiển thị **phải** kèm nhãn trạng thái 🔶/🔷 — không vẽ mũi tên như sự thật đã chứng minh.
4. Layer 2 (Chính trị) dùng số nhưng ghi rõ "ước lượng chuyên gia" nếu nguồn là Delphi/khảo sát — không trộn với tần suất khách quan (ACLED/ICSID).
5. Đổi hồ sơ phải thật sự đổi số liệu hiển thị (không phải nút trang trí) — theo chuẩn Interactive Prototype của dự án.

## 9. API / dữ liệu

**Chưa có API thật** — màn Hub thăm dò (module `planned`, chưa qua Discovery/Phase 0). Toàn bộ dữ
liệu trong mock là minh hoạ, gắn `data-mock="true"` ở mức file, không dùng để demo cho khách hàng
như số liệu thật.

## 10. Empty / Error / Stale

| State | Copy VN |
|-------|---------|
| Chưa chọn đủ hồ sơ | *"Chọn quốc gia, loại hình dự án và khung thời gian để xem phân tích"* |
| Nước chưa có dữ liệu nguồn | *"Chưa đủ dữ liệu nguồn cho {nước} — [Xem danh mục nước hỗ trợ]"* |

## 11. UAT tối thiểu (mock — kiểm tra tương tác, không kiểm tra API)

| ID | Given | When | Then |
|----|-------|------|------|
| UAT-SIIF00-01 | Mở màn | Mặc định | Hồ sơ = Indonesia × Sản xuất/Nhà máy × Dài hạn |
| UAT-SIIF00-02 | Đổi Quốc gia → Serbia | Chọn dropdown | 5 card + chart + chain cập nhật theo Serbia, không reload trang |
| UAT-SIIF00-03 | Xem Layer 4 | Bất kỳ hồ sơ | Không có ký tự % nào trong card Layer 4 |
| UAT-SIIF00-04 | Xem 5 card layer | Bất kỳ | Không có ô "Điểm tổng" cộng dồn 5 layer |
| UAT-SIIF00-05 | Hover nhãn 🔶 | Bất kỳ chain | Tooltip giải thích "giả thuyết, chưa kiểm định" |

## 12. Cần bổ sung? (review)

| # | Thiếu | Mức | Đề xuất |
|---|-------|:---:|---------|
| 1 | Chỉ có 3 nước mock (Indonesia/Serbia/Mexico) | P-Explore | Mở rộng danh mục khi có SET-SIIF-01 thật |
| 2 | Taxonomy "Loại hình dự án" chưa chốt BA | Blocker trước MVP | Xem domain reference "Việc còn mở #5" |

## 13. Liên kết

- Domain reference: [`../../../siif-country-risk/README.md`](../../../siif-country-risk/README.md)
- Registry: [`agents/projects/financial-app/registry.md`](../../../../legacy/agents/projects/financial-app/registry.md) mục "Nền tri thức module tương lai"
- Module ecosystem khác: [`MAIN-SIIF-01..05`, `SET-SIIF-01`] (cùng thư mục `screens/`)
