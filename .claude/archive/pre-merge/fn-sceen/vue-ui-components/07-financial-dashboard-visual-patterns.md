# 07 — Financial dashboard: pattern trực quan hóa

> **Nguồn:** không phải screenshot Figma thật — trang tìm kiếm Figma Community
> (`figma.com/community/search?query=Finance Dashboard`) chặn fetch tự động (403 Forbidden,
> xác nhận 2026-07-14). Tài liệu này đúc kết từ (a) quy ước UI *đã tồn tại trong code* —
> `AppMetricCard`/`app-layout-patterns.scss` — và (b) nguyên lý dashboard tài chính phổ biến
> (KPI card, đèn tín hiệu, phân cấp thị giác). Dùng làm baseline; **không thay thế** việc đọc
> [01-screen-layouts.md](./01-screen-layouts.md) để chọn layout thật.
>
> **Muốn nâng cấp tài liệu này bằng mockup Figma thật:** mở file cụ thể (không phải trang
> search) trong trình duyệt, gửi link file hoặc chụp màn hình — Claude đọc được ảnh, sẽ bổ
> sung pattern cụ thể vào đây.

---

## Khi nào đọc file này

Trước khi code UI cho màn có tính chất **dashboard/tổng quan/phân tích** (`fov*`, hoặc bất kỳ
`app-dashboard-layout` nào) — bổ sung cho bước tra `01-screen-layouts.md` chọn layout, không
thay thế.

---

## 1. Cấu trúc phân cấp thị giác (đã dùng ở `fov001/a`)

```
Header (bộ lọc: DN / kỳ báo cáo)
  ↓
Hàng KPI/đèn tín hiệu — app-metric-strip-layout + app-metric-card (span đầy width)
  ↓
Hàng biểu đồ / bảng chi tiết (nếu có) — app-dashboard-tile, chia cột theo tầm quan trọng
  ↓
Trung tâm thông báo / cảnh báo — list, ưu tiên danger > warn > info
```

Nguyên tắc: **số quan trọng nhất luôn ở trên-trái, to nhất** — mắt người đọc theo hình chữ Z.
Không xếp 5+ chart cùng kích thước ngang hàng (không có tiêu điểm).

## 2. KPI / Metric card

Dùng `app-metric-card` (đã có sẵn — không tạo mới). 3 phần bắt buộc:

| Phần | Nội dung | Ví dụ |
|---|---|---|
| `label` | Tên chỉ số, ngắn | "Thanh khoản" |
| `value` | Số đã format, đơn vị rõ | "2.50 lần", "ROE 20.0%" |
| `delta`/`tone` | So sánh kỳ trước hoặc đánh giá ngưỡng | "+0.3 so kỳ trước" |

**Không** nhồi số liệu phụ vào `value` — nếu cần thêm ngữ cảnh, dùng `delta` hoặc tooltip, giữ
`value` là con số duy nhất mắt cần bắt được trong 1 giây.

## 3. Tone / màu ngưỡng (SSOT thật — đọc trước khi tự chọn màu)

Màu đã định nghĩa ở `uk.vue/.../vue-ui/src/vue/style/app-layout-patterns.scss` — **dùng lại
tone `up`/`down`/`warn`/`neutral`, không tự viết mã màu mới trong `view/{screen}/`:**

| Tone | Ý nghĩa | Border-left | Chữ delta |
|---|---|---|---|
| `up` | Tốt / đạt ngưỡng an toàn | `var(--uk-app-primary, #007c58)` xanh lá | cùng màu |
| `down` | Xấu / vượt ngưỡng rủi ro | `#9b1c1c` đỏ | cùng màu |
| `warn` | Cảnh báo / cận ngưỡng | `#c9a227` vàng | `#7a5a00` |
| `neutral` | Chưa có dữ liệu / không áp dụng | mặc định (không border màu) | xám `--uk-app-text-muted` |

⚠️ **Lưu ý ngược quy ước sàn chứng khoán VN:** bảng giá CK Việt Nam dùng đỏ=tăng/xanh=giảm.
Dashboard tài chính doanh nghiệp ở đây theo quy ước **sức khỏe tài chính** (xanh=tốt/đỏ=xấu,
kiểu phương Tây) — **nhất quán trong toàn bộ `fn`**, không trộn 2 quy ước trong cùng màn.

**Không dựa 100% vào màu** — luôn kèm label/icon (đèn tín hiệu = tone + text, không phải chấm
màu trần) để đạt accessibility, đúng tinh thần `Skill(dataviz)`.

## 4. Chọn dạng biểu đồ theo câu chuyện dữ liệu

Tham khảo đầy đủ nguyên tắc màu/form/tương tác ở `Skill(dataviz)` trước khi code chart — không
lặp lại ở đây. Riêng cho ngữ cảnh tài chính doanh nghiệp:

| Câu chuyện | Dùng | Tránh |
|---|---|---|
| Xu hướng theo thời gian (dòng tiền, doanh thu) | Line/area chart | Pie theo thời gian |
| So sánh hạng mục (CFO/CFI/CFF, cơ cấu chi phí) | Bar chart (grouped/stacked) | 3D bar |
| Cơ cấu vốn (Nợ/VCSH) | Stacked bar hoặc 2 số cạnh nhau | Donut nếu chỉ 2 phần — bar rõ hơn |
| Cảnh báo ngưỡng (Altman Z', D/E) | Gauge/threshold marker trên số, không nhất thiết cần chart riêng | Chart phức tạp cho 1 con số |
| Kịch bản/so sánh phương án (NPV theo lãi suất) | Line đa chuỗi hoặc bảng | Radar chart (khó đọc số) |

## 5. Mật độ thông tin — màn tài chính VN

Người dùng đích (kế toán/CFO) quen đọc bảng số dày — **không cần tối giản hoá theo kiểu
consumer app**. Nhưng vẫn giữ:
- Mỗi `app-dashboard-tile` có tiêu đề rõ, không quá 1 khái niệm/tile.
- Số liệu tiền tệ luôn có đơn vị (VNĐ/triệu/tỷ) hiển thị ở header cột hoặc cạnh giá trị — không
  bắt user đoán.
- Bảng chi tiết đặt **dưới** KPI tổng quan, không thay thế KPI — KPI để quét nhanh, bảng để
  đào sâu khi cần.
