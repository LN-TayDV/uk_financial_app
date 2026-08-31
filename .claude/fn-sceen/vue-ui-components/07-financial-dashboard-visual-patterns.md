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

> **Xem thêm:** [08-financial-screen-framework.md](./08-financial-screen-framework.md) — spacing
> token, cặp Table‖Chart 50/50 (`app-pair-layout`), toolbar đầu màn (`nts-screen-header`), tiền
> rút gọn (`formatMoneyCompact`). File này (07) không có khái niệm "zone" đánh số (Z0–Z9 kiểu
> Kinjiro) — cố tình không thêm, vì thuật ngữ đó gắn với hệ build mockup riêng; 08 chỉ port phần
> quy tắc bố trí thật sự cần, không port cả bộ từ vựng đánh số.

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

---

## Pixel-precise KPI/chart layout rules (nghiên cứu 2026-08-02)

> **Phương pháp:** không tìm được design system ngân hàng/fintech công khai nào công bố số đo
> pixel chính xác cho dashboard tài chính riêng (Stripe Dashboard, các ngân hàng — không public
> spec). Bảng dưới tổng hợp số liệu **có trích dẫn thật** từ (a) design system OSS lớn có spec
> công khai (Ant Design — dùng rộng rãi cho dashboard tài chính/ERP Trung Quốc, Material Design
> 2/3 — Google), (b) thư viện chart OSS phổ biến (Chart.js, Highcharts), (c) nghiên cứu UX có số
> liệu định lượng thật (Nielsen Norman Group — 2 nghiên cứu eye-tracking gốc), (d) 1 nguồn
> platform observability có bảng quy tắc format số (Chronosphere docs). Dòng nào **không tìm
> được số nguồn xác thực** thì ghi rõ "không có nguồn số — chỉ heuristic cộng đồng" thay vì bịa.
> Cột cuối mỗi bảng đối chiếu với giá trị **đang dùng thật trong repo** (`app-layout-patterns.scss`,
> `NtsChart.vue`) để biết khoảng cách giữa SSOT hiện tại và thông lệ ngành.

### 1. Kích thước KPI card

| Rule | Giá trị px | Áp dụng khi nào | Nguồn |
|---|---|---|---|
| Padding trong card | **16dp** nội dung, bottom **16dp** (có action/text phụ) hoặc **24dp** (không có) | Card độc lập kiểu Material (elevated/filled/outlined) | [Material Design 3 — Cards](https://m3.material.io/components/cards/guidelines) |
| Padding trong card (biến thể lớn) | **24px** (`token.paddingLG`, mặc định `Card` body) | Card dùng làm container tổng hợp nhiều số liệu (không phải KPI tile đơn) | [Ant Design — Card](https://ant.design/components/card), [source `card/style/index.ts`](https://github.com/ant-design/ant-design/blob/master/components/card/style/index.ts) |
| Gap giữa các card trong 1 hàng/strip | Khuyến nghị theo công thức **`(16 + 8n)px`** — giá trị chuẩn: 8/16/24/32/40/48px | Grid `Row`/`Col` hoặc bất kỳ strip KPI nào dùng gutter rời rạc | [Ant Design — Grid](https://ant.design/components/grid) |
| Min-width 1 card trước khi grid tự wrap | Không có số chuẩn ngành cố định — heuristic cộng đồng phổ biến: card KPI nên **≥ 200–240px** để số + label không bị bóp | Grid `auto-fit`/`minmax()` | Không có nguồn số chính thức — loại "heuristic cộng đồng", không phải spec |
| **Giá trị đang dùng trong repo** | `padding: 12px 14px`; `gap: 10px` giữa card trong strip; `gap: 12px` strip↔body; `min-height: 72px`; `minmax(140px, 1fr)` | `app-metric-card` / `app-metric-strip-layout__strip` | `uk.vue/.../vue-ui/src/vue/style/app-layout-patterns.scss` dòng 960–992 (đối chiếu, không phải nguồn nghiên cứu) |

⚠️ `minmax(140px, 1fr)` hiện tại trong repo **thấp hơn** ngưỡng 200–240px heuristic cộng đồng ở
trên — cân nhắc khi màn có nhiều KPI trên 1 hàng ở màn hình hẹp, nhưng đây **không phải lỗi bắt
buộc sửa** (không có spec cứng nào bị vi phạm) — chỉ ghi nhận để tham khảo, không tự ý đổi.

### 2. Số KPI card tối đa/hàng trước khi wrap

| Rule | Giá trị | Độ tin cậy nguồn | Nguồn |
|---|---|---|---|
| Pattern phổ biến 1 hàng KPI | **4 card/hàng** ở canvas dashboard chuẩn **1280×720**; > 6 card trên 1 hàng bị đánh giá "quá hẹp" | Blog thực hành (không phải design-system spec chính thức) | [12 Dashboard Layout Patterns That Actually Work — datawirefra.me](https://www.datawirefra.me/blog/dashboard-layout-patterns) |
| Số metric chính tối đa nên hiển thị cùng lúc | **5–7** (giới hạn tải nhận thức, gốc Miller's 7±2) | Nguyên lý cognitive-load, không phải rule layout px | Tổng hợp nhiều nguồn thứ cấp trích dẫn NN/g cognitive-load; **không tìm được bài gốc nngroup.com nêu đúng số 5–7 cho dashboard** — ghi nhận độ tin cậy trung bình |
| Số cột chuẩn theo 1920/1440/1366px riêng cho KPI strip | **Không tìm thấy nguồn số cụ thể** theo từng breakpoint 1920/1440/1366 | — | Không bịa — chỉ có breakpoint chung của Material Design (480/600/840/960/1280/1440/1600dp, xem mục 4) và Ant Design (xs<576…xxl≥1600px) có thể dùng làm điểm neo tính toán, không phải rule "N card/hàng" trực tiếp |

### 3. Kích thước chart chuẩn theo loại

| Rule | Giá trị | Áp dụng khi nào | Nguồn |
|---|---|---|---|
| Aspect ratio mặc định — line/bar | **`aspectRatio: 2`** (width = 2× height) khi `maintainAspectRatio: true` | Chart.js `line`/`bar`/hầu hết loại cartesian | [Chart.js — Responsive charts](https://www.chartjs.org/docs/latest/configuration/responsive.html) |
| Aspect ratio mặc định — donut/pie/radar/polar | **`aspectRatio: 1`** (hình vuông) | Chart.js `doughnut`/`pie`/`radar`/`polarArea` | [Chart.js — Responsive charts](https://www.chartjs.org/docs/latest/configuration/responsive.html) |
| Fallback height khi container không set height | **400px** | Highcharts, khi container height = 0 | [Highcharts API — chart.height](https://api.highcharts.com/highcharts/chart.height) |
| **Giá trị đang dùng trong repo** | `height: '260px'` (default prop) | `NtsChart.vue` — không phân biệt aspect ratio theo loại chart | `uk.vue/.../vue-ui/src/vue/charts/NtsChart.vue` dòng 15–41 (đối chiếu) |

### 4. Khoảng cách giữa section trong dashboard (KPI strip → chart → table)

| Rule | Giá trị px/dp | Áp dụng khi nào | Nguồn |
|---|---|---|---|
| Margin lề trang theo breakpoint | **16dp** (< 600dp, extra-small) → **32dp** (≥ 600dp, breakpoint "small") | Material Design responsive layout grid | [Material Design 2 — Responsive layout grid](https://m2.material.io/design/layout/responsive-layout-grid.html) |
| Gutter (khoảng cách cột/section) theo breakpoint | **16dp** (mobile, breakpoint 360dp) → **24dp** (tablet, breakpoint 600dp) | Material Design responsive layout grid | [Material Design 2 — Responsive layout grid](https://m2.material.io/design/layout/responsive-layout-grid.html) |
| Breakpoint chuẩn để tính lại layout | **480 / 600 / 840 / 960 / 1280 / 1440 / 1600dp** | Danh sách breakpoint tham chiếu (không phải riêng cho dashboard) | [Material Design 2 — Responsive UI](https://m2.material.io/design/layout/responsive-ui.html) |
| Breakpoint hệ thống grid 24 cột | **xs < 576px / sm ≥ 576px / md ≥ 768px / lg ≥ 992px / xl ≥ 1200px / xxl ≥ 1600px** | Ant Design `Row`/`Col`, dùng phổ biến trong dashboard ERP/tài chính | [Ant Design — Grid](https://ant.design/components/grid) |
| **Giá trị đang dùng trong repo** | `gap: 12px` giữa `__strip` và `__body`; `gap: 10px` trong `__strip` | `app-metric-strip-layout` | `app-layout-patterns.scss` dòng 960–971 (đối chiếu — thấp hơn cả mức 16dp mobile ở Material) |

### 5. Hiển thị số liệu tài chính lớn trong KPI card

| Rule | Giá trị | Áp dụng khi nào | Nguồn |
|---|---|---|---|
| Font-size số chính (value) | **24px** | Component `Statistic` — số liệu tổng hợp/KPI đơn | [Ant Design — Statistic](https://ant.design/components/statistic) (design token `contentFontSize`) |
| Font-size label/title | **14px** | Component `Statistic` | [Ant Design — Statistic](https://ant.design/components/statistic) (design token `titleFontSize`) |
| Số chữ số thập phân | **0–4**, mặc định "chỉ hiện khi cần" (không ép luôn 2 số) | Stat chart / panel số liệu lớn | [Chronosphere docs — Visualize large statistic numbers](https://docs.chronosphere.io/observe/dashboards/panels/stat-chart) |
| Rút gọn số lớn bằng đơn vị (K/M/B) | `1,000,000` → **"1M"**; `100,000,000` → **"100M"** (chỉ áp dụng cho unit Decimal/Bytes, **không** áp dụng cho Percent) | Khi số liệu lớn (doanh thu, tổng tài sản...) hiển thị trong 1 KPI card hẹp | [Chronosphere docs — Visualize large statistic numbers](https://docs.chronosphere.io/observe/dashboards/panels/stat-chart) |
| **Giá trị đang dùng trong repo** | `value: 20px` (nhỏ hơn 24px Ant Design); `label: 10px` (nhỏ hơn 14px Ant Design); đơn vị "tỷ"/"triệu"/"lần"/"%" viết trực tiếp trong chuỗi `value` (xem mục 2 phần cũ của file này) | `app-metric-card__value` / `__label` | `app-layout-patterns.scss` dòng 994–1008 (đối chiếu) |

### 6. Màu sắc/icon trend indicator (tăng/giảm)

| Rule | Giá trị | Áp dụng khi nào | Nguồn |
|---|---|---|---|
| % người dùng bị ảnh hưởng bởi mù màu đỏ-xanh (lý do không dựa 100% vào màu) | **~8% nam giới, ~0.5% nữ giới** (Bắc Mỹ) | Bất kỳ chart/indicator nào chỉ dùng màu đỏ/xanh để phân biệt | Trích qua bài tổng hợp thực hành dashboard (nguồn thứ cấp — không tìm được bài y khoa gốc trong lần tra cứu này) |
| Cấu trúc 1 trend indicator chuẩn | Số + mũi tên (↑/↓) + % thay đổi, có thể kèm sparkline | Stat card pattern phổ biến trên nhiều dashboard builder OSS (Budibase, Grafana Stat panel...) | Tổng hợp thực hành, không phải 1 spec đơn nhất |
| Phân bố chú ý mắt trái/phải màn hình | **69% thời gian nhìn nửa trái**, **30% nửa phải**, ~1% ngoài viewport | Đặt số quan trọng nhất/trend chính ở bên trái card hoặc bên trái màn | [NN/g — Horizontal Attention Leans Left](https://www.nngroup.com/articles/horizontal-attention-original-research/) (nghiên cứu eye-tracking gốc) |
| Phân bố chú ý trên/dưới màn hình (fold) | **57% thời gian above-the-fold**, **74% trong 2 màn hình đầu** (nghiên cứu 2018, màn 1920×1080, >130,000 lượt fixation); số cũ 2010 là **80%** above-the-fold (màn 1024×768 — đã lỗi thời) | Đặt KPI strip ở trên cùng, chart/bảng chi tiết bên dưới | [NN/g — Scrolling and Attention (Original Research)](https://www.nngroup.com/articles/scrolling-and-attention-original-research/) |
| Tone màu xanh=tốt/đỏ=xấu | Không tìm thấy 1 "chuẩn ngành" bằng số (không có mã màu hex chính thức chung) — mỗi design system tự định nghĩa token riêng | — | Không bịa; xem mục 3 (phần cũ file này) — SSOT màu thật của repo là `app-layout-patterns.scss`, không phải nguồn ngoài |

---

**Kết luận rút ra cho `fn`:** không có bằng chứng bắt buộc phải đổi số hiện tại trong
`app-metric-card`/`NtsChart.vue` — các giá trị repo (padding 12/14px, value 20px, chart
260px) đều **nhỏ hơn** mức phổ biến trong design system OSS (Ant Design 24px card padding,
24px value font, Chart.js/Highcharts chart lớn hơn), phù hợp mật độ thông tin cao theo mục 5
(phần cũ file này) — đây là lựa chọn **có chủ đích** (kế toán/CFO VN quen bảng số dày), không
phải thiếu sót. Bảng trên chỉ để tham chiếu khi có yêu cầu cụ thể nới KPI card/chart to hơn.
