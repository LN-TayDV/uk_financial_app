# 02 — Khung thiết kế 1 màn hình (vai BA + CFO + ERP Product Designer)

> **Rule cố định** (user 16/07/2026, rút gọn 18/07/2026): mọi lần thiết kế/rà soát lại **1 màn cụ
> thể** trong `financial-screens/screens/` — kể cả khi user chỉ gõ tên màn không kèm chi tiết —
> phải chạy đủ khung dưới đây, không rút gọn tuỳ tiện. Không tạo doc rời cho từng lần chạy — khung
> này dùng lặp lại, output là sửa trực tiếp `{screenId}/index.html` (+ `SPEC.md` nếu đổi field) rồi
> cho xem artifact, theo đúng nếp đã có ở `financial-screens/screens/README.md`.
>
> **Nguồn gốc bản rút gọn:** user từng đề xuất khung 14-phase độc lập (Business/Layout/
> Component/KPI/Formula/Time-series/Filter/Drill-down/Insight/Business Rule/UX-UI/Benchmark
> 9-hệ-thống/Optimization/Final-Score, mỗi phase = 1 "skill" tách context riêng rồi tổng hợp).
> Claude đã đánh giá và **user đồng ý rút gọn** — 8/14 phase gộp vào khung 1 lượt bên dưới, 3 phase
> sửa phạm vi, 1 phase bỏ (điều kiện), 1 phase rút gọn mạnh, mô hình "14 context tách biệt" bị bỏ vì
> không khả thi ở quy mô 47 màn. Lý do đầy đủ từng phase — xem lịch sử hội thoại 2026-07-18 hoặc
> memory tương ứng. **Chế độ audit sâu đầy đủ 14-phase vẫn có** — dùng cho màn flagship, xem §13.

---

## 0. Ba vai phải đội cùng lúc

| Vai | Việc trong khung này |
|-----|----------------------|
| **Senior BA** | Đối chiếu SPEC.md, catalog công thức (`#CT`), risk/nghiệp vụ VN — không bịa số liệu, không bịa luật |
| **CFO (end-user)** | Tự đặt câu hỏi thật sẽ hỏi khi mở màn — nếu màn hiện tại không trả lời được câu nào → gap |
| **ERP Product Designer** | So layout/component với SAP S/4HANA (Fiori Analytical List Page/Overview Page), Oracle ERP Cloud (Financial Reporting Studio, FCCS), MS Dynamics 365 Finance (Workspace) — **không copy nguyên UI của hãng nào**, chỉ mượn *pattern* (KPI tile row, insight card, drill-down, filter chip) rồi Việt hoá theo `00-nguyen-tac-chung.md` |

**Chưa có ý tưởng giao diện → tự đề xuất**, không hỏi ngược user "bạn muốn layout thế nào" — đó là việc của vai Designer ở đây.

---

## 1. Mục tiêu màn hình

1–2 câu: màn này giúp CFO **quyết định gì** hoặc **trả lời câu hỏi gì cho HĐQT** — không phải "hiển thị dữ liệu X".

## 2. Câu hỏi CFO tự hỏi khi mở màn (tối thiểu 5)

Viết dạng câu hỏi thật, ngôi thứ nhất — vd "Số này có đang tốt hơn kỳ trước không?", "Tôi có cần
hành động gì ngay không?", "Con số này tin được đến đâu (CERT/nguồn nào)?". Mỗi câu hỏi phải map
được tới ≥1 component ở mục 4 — câu nào không map được là **gap**, phải bổ sung component trả lời.

## 3. Layout hợp lý (thứ tự trên→dưới, trái→phải)

Áp Z-pattern đã chốt ở `[[feedback_no_formula_glanceable_hierarchy]]` +
`vue-ui-components/07-financial-dashboard-visual-patterns.md`:

```
Filter/period bar (đủ để trả lời "kỳ nào, DN nào, CERT hay chưa")
  ↓
KPI strip — số CFO cần thấy trong 5 giây, quan trọng nhất trên-trái, to nhất
  ↓
Bảng đa kỳ (SSOT dữ liệu — table trước, không phải chart trước)
  ↓
Chart (đọc kèm bảng, không thay bảng) + Cảnh báo/Insight (ưu tiên danger > warn > info)
  ↓
Drill-down / hành động tiếp theo (nút, link sang màn khác)
```

Không xếp ngang hàng >4 KPI cùng cỡ (không tiêu điểm) — không dashboard "tím-glow" chung chung
(xem thêm anti-pattern `05-huong-dan-prototype.md` §8).

## 4. Danh sách Component — bảng bắt buộc điền đủ cột

| Component | Ý nghĩa nghiệp vụ | Hiển thị (định dạng) | Trạng thái (empty/loading/error/stale) | Hành động khi click |
|---|---|---|---|---|

Component tối thiểu phải cân nhắc — **tự hỏi có cần không, không phải máy móc thêm hết**:
period-bar, KPI card (tối đa 4–6), bảng đa kỳ (`table.data`), chart đúng loại theo
`Skill(dataviz)` + `07-financial-dashboard-visual-patterns.md` §4, badge trạng thái (CERT/nguồn
BCTC/giả định), banner cảnh báo, nút hành động/drill-down, empty-state, stale-data indicator.

**Component có sẵn trong `vue-ui-components/` → dùng lại, không tự vẽ mới** (đây là mock HTML tĩnh
nên "dùng lại" = dùng đúng class CSS đã có trong `_shared/app-ui.css`, không phát minh style mới).

**Nếu màn có `.tabs` với N tab → bắt buộc kiểm tra cả N tab đều có nội dung riêng thật sự**, không
chỉ 1 tab có card/bảng còn tab khác bị gộp lười vào tab khác dưới dạng 1 dòng phụ trong bảng (đã
xảy ra thật ở `MAIN-CFO-01` — tab EVA bị mất, chỉ còn 1 dòng trong bảng ROIC/Kinh tế) — mỗi tab
label trong `.tabs` phải trỏ tới 1 block nội dung có tên rõ ("Tab N · ...") bên dưới.

## 5. KPI cần hiển thị

Mỗi KPI: nhãn VN ngắn, đơn vị rõ, ngưỡng tốt/xấu (tone `up`/`down`/`warn`/`neutral` theo
`07-financial-dashboard-visual-patterns.md` §3) — **không hiện chuỗi công thức** (`X = Y × Z`) và
**không hiện mã catalog `#CT`** (`#30`, `#234`...) cạnh KPI/tab/cột bảng, xem
`[[feedback_no_formula_glanceable_hierarchy]]`. Mã `#CT` vẫn phải ghi trong `SPEC.md` §5 (cột
Nguồn/Ghi chú) để BA tra được — chỉ ẩn khỏi màn CFO xem, không phải xoá khỏi tài liệu. Ngoại lệ:
màn công thức chuyên dụng (`MAIN-FORM-01`) hoặc panel giải thích (`UI-EXPLAIN`) — ở đó công
thức/mã là đúng nội dung màn, không phải noise. Tự hỏi thêm: KPI nào đang **dư thừa** (không map
được tới câu hỏi CFO ở mục 2) và KPI nào **còn thiếu** (có câu hỏi CFO chưa được trả lời) — cả hai
chiều đều phải xét, không chỉ thêm.

## 5b. Công thức & tính đúng nghiệp vụ

**Phạm vi chuẩn: Ross/RWJ (catalog `#1–510`) + VN GAAP (TT200/133/99)** — sản phẩm định vị là
"CFO Decision Analytics VN" (`ba-prototype/product/17-dinh-vi-decision-analytics.md`), **không**
đối chiếu IFRS/US-GAAP trừ khi user yêu cầu rõ; kéo công thức lệch sang IFRS có thể phá compliance
VN vốn là giá trị cốt lõi. Kiểm tra: công thức có đúng biến đầu vào theo catalog không (vd Altman
Z bản `#256`/`#257` book-value cho DN chưa niêm yết, **không** dùng `#236` cần giá thị trường —
xem cảnh báo ở `MASTER.md`); công thức có tái dùng được ở màn khác không (tránh định nghĩa trùng
2 nơi); có chỉ số nâng cao nào catalog đã có nhưng màn chưa dùng tới không (tra
`legacy-fn-financial-analysis/06-doi-chieu-cong-thuc-catalog.md`).

## 5c. Formula Intelligence — rà soát toàn thư viện công thức (bắt buộc, không chỉ dùng công thức đã có sẵn trên màn)

Chạy quy trình đầy đủ ở [`catalog/formulas-map.md §12`](./catalog/formulas-map.md#12-formula-coverage-check--quy-trình-tái-sử-dụng-bắt-buộc-mỗi-lần-thiết-kế-rà-soát-màn)
cho màn đang thiết kế/rà soát — không tóm tắt lại nội dung ở đây, chỉ nêu điểm bắt buộc:

- Xác định module (bảng §9.2 của `formulas-map.md`) rồi liệt kê **toàn bộ** `#CT` thuộc module đó,
  không dừng ở `#CT` đang hiển thị trên `index.html`/`SPEC.md` hiện tại.
- Mỗi `#CT`: áp dụng (đề xuất bổ sung, gắn nhãn ưu tiên theo §13 dưới) hay không áp dụng (**ghi rõ
  lý do** theo 1 trong 5 nhóm ở `formulas-map.md §12.1` bước 3) — không được im lặng bỏ qua.
- Vẽ/tra Formula Tree · KPI Tree · Decision Flow (`formulas-map.md §12.2`) nếu `#CT` đang xét là
  input của `#CT` khác, để biết đề xuất 1 công thức có kéo theo công thức/màn nào khác không.
- Chọn hình thức đề xuất đúng theo `formulas-map.md §12.3` (KPI/cột bảng/tab/panel Explain/metric
  TS Hub) — không tự thêm màn/dashboard mới chỉ vì catalog còn `#CT` chưa dùng (Scope Gate
  `03-phan-ra-he-sinh-thai-module.md §5` vẫn áp dụng nếu đề xuất đủ lớn để tách màn).
- Ghi **Formula Coverage summary** (module / N #CT tổng / áp dụng-đã-có / áp dụng-đề-xuất-thêm /
  không-áp-dụng-có-lý-do) vào output §13 — đây là điều kiện đóng vòng thiết kế, không phải bước
  tuỳ chọn.
- Với mỗi field áp dụng, phân loại **nguồn dữ liệu** theo `formulas-map.md §12.1` bước 4b (Import/
  Feed NH/Nhập tay tối thiểu/Tính tự động/Kế thừa màn khác/Nguồn ngoài trong scope/Out of scope
  nguồn) — field chỉ khả dụng từ hệ thống ngoài `product/10-product-scope-boundary.md §0` (Kho/Mua
  hàng/Bán hàng/CRM/HRM/MES/POS/IoT) thì **không thiết kế input**, ghi lý do thay vì âm thầm bỏ qua.
- Sau khi rà xong `#CT` catalog, chạy tiếp `formulas-map.md §12.1` bước 5b (**Financial Methods &
  Decision Models Check**) — không giới hạn phân tích ở catalog `#1–510`, rà thêm các khung phân tích
  quản trị phổ biến (DuPont/CVP/Leverage/EVA/ROIC/WACC/Balanced Scorecard-Financial/KPI-Driver Tree/
  Rolling Forecast...) áp dụng được cho module đang xét, ưu tiên gắn vào Tab/màn đã có.

## 6. Biểu đồ phù hợp

Chọn theo câu chuyện dữ liệu (xu hướng/so sánh/cơ cấu/ngưỡng) — bảng tra ở
`07-financial-dashboard-visual-patterns.md` §4 và `Skill(dataviz)` §"Pick the form". Không chọn
chart vì "đẹp" — chart phải trả lời được 1 câu hỏi ở mục 2. **Chart luôn có `.chart-legend`** nếu
≥2 series — không bao giờ để đường/màu không chú giải (bug đã gặp thật ở `HOME-00`).

## 6b. Time Series Analytics — đánh giá bắt buộc, áp dụng có chọn lọc

**Mọi KPI/màn Dashboard mặc định phải chạy qua bảng 16 kỹ thuật đầy đủ ở**
[`financial-screens/00-quy-tac-bang-time-series-da-ky.md §3.2`](../financial-screens/00-quy-tac-bang-time-series-da-ky.md#32-time-series-analytics--đánh-giá-bắt-buộc-mỗi-kpidashboard-không-phải-tính-năng-tuỳ-chọn)
— không chép lại bảng đó ở đây (tránh 2 nơi lệch nhau), chỉ nhắc nguyên tắc dùng khi chạy khung này:

- **Đánh giá là bắt buộc cho từng kỹ thuật; áp dụng thì có chọn lọc** — kỹ thuật nào không phục vụ
  câu hỏi CFO ở mục 2 của riêng màn này thì **không thêm vào UI**, nhưng vẫn phải ghi lý do không
  áp dụng theo đúng định dạng ở §3.2 (không được lặng lẽ bỏ qua, và không thêm đủ 16 mục cho mọi
  màn — đó là anti-pattern "dashboard tím-glow" đã cấm).
- Forecast/Seasonality/Anomaly Detection **chỉ thêm vào mock khi đã có trong SPEC.md** (là
  `new-logic`, không tự thêm) — xem cột "Áp dụng khi" tương ứng ở §3.2.
- AI Time Insight **không áp dụng** — cùng quyết định loại trừ AI Insight đã chốt 19/07/2026.

Nguyên tắc gốc vẫn là bảng-trước-chart-sau — xem
`[[feedback_timeseries_table_first]]` và `00-quy-tac-bang-time-series-da-ky.md §1`.

## 7. Bộ lọc cần có

Tối thiểu: dải kỳ (`Từ kỳ`/`Đến kỳ`), Grain (Quý/Tháng), chế độ (RANGE/SINGLE/COMPARE_2), Chỉ
CERT. Thêm filter khác **chỉ khi** có câu hỏi ở mục 2 cần nó — vd đối tác/ngân hàng/đơn vị con nếu
màn thật sự multi-entity; **Company/Branch/Department/Cost Center/Profit Center/Currency/Scenario/
Version kiểu tập đoàn đa công ty** chỉ thêm nếu `ba-prototype/product/10-product-scope-boundary.md`
xác nhận multi-entity trong scope — sản phẩm hiện là 1 DN/kỳ, thêm bộ lọc tập đoàn vào mọi màn là
bịa scope, không phải cải thiện.

## 8. Business Rules

Liệt kê rule ảnh hưởng số hiển thị (khoá kỳ CERT, trần lãi vay 30% EBITDA NĐ 132/2020, ngưỡng
covenant, v.v.) — đối chiếu SPEC.md §8 (Quy tắc & validation) của màn, không bịa rule mới ở đây.
Rule pháp lý VN thật → tra `legacy-fn-financial-analysis/` trước khi viết. Xét cả trạng thái
loading/empty/error/stale/quyền truy cập (SPEC.md §10 Empty/Error/Stale) — mock tĩnh chỉ cần thể
hiện **1 ví dụ** mỗi trạng thái quan trọng, không cần dựng đủ mọi permutation.

## 9. Cảnh báo & Insight

Không phải "hiển thị số" — phải **diễn giải bằng lời** (vd "Tăng trưởng DT đang vượt SGR — DN
không tự tài trợ được nếu giữ tỷ lệ cổ tức hiện tại"). Ưu tiên danger > warn > info, luôn kèm
label/icon (không chỉ màu, theo `Skill(dataviz)` accessibility). **AI-generated insight** (kiểu
"Tại sao ROE giảm?" tự động trả lời) **không phải scope đã duyệt** của sản phẩm này (đã kiểm tra
`ba-prototype/product/*.md` — không có cam kết AI feature nào) — không tự thêm khối "AI Insight"
vào mock trừ khi user xác nhận đây là tính năng thật sắp làm.

## 10. Điều hướng (Drill-down)

Từ KPI/dòng bảng/chart → màn nào? Vẽ **chuỗi drill-down** nếu KPI có nhiều tầng phân rã, không chỉ
1 đích đơn — vd `ROE → Biên LN ròng → Doanh thu thuần → MAIN-DATA-02 (dòng BCTC)`, không phải mọi
KPI đều cần chuỗi (số 1 tầng như "Số dư NH" → thẳng `MAIN-CF-01` là đủ). Liệt kê đích + điều kiện,
khớp với nav-item đã có trong sidebar màn đó. Chuỗi drill-down sâu nhất hiện có trong catalog là
qua `UI-EXPLAIN` (KPI → thành phần công thức → dòng BCTC nguồn) — tái dùng pattern đó, không tự
vẽ cơ chế drill-down mới mỗi màn.

## 11. UX/UI chuẩn ERP hiện đại — áp cho mock HTML tĩnh này

| Pattern ERP | Cách áp trong `_shared/app-ui.css` hiện có |
|---|---|
| Fiori Overview Page — KPI tile cụm theo nhóm, không rời rạc | `.kpis` grid, nhóm theo `card` nếu >6 KPI |
| Oracle FCCS insight card | `.banner-warn`/`.banner-ok`/`.law-note` — diễn giải bằng lời, không chỉ số |
| Dynamics 365 Workspace — action tối đa 3–4 nút chính | `.btn-row` cuối màn, ưu tiên 1 `.btn-primary` |
| Filter chip / period selector đồng nhất mọi màn | `.period-bar` — không tự chế filter bar mới mỗi màn |

Đây là mock HTML tĩnh nên **không đánh giá** responsive/dark mode/mobile thật — layout đã cố định
1 theme sáng, không mobile (xem freeze ở `[[feedback_no_unrequested_css_changes]]`).

## 11b. Interactive Prototype Standard (user 19/07/2026) — mọi thành phần phải hoạt động thật

**Đổi định vị:** từ nay `financial-screens/screens/` là **Interactive Prototype**, không còn dừng ở
"mock HTML tĩnh" — mục tiêu là mô phỏng trải nghiệm dùng thật của 1 hệ thống ERP, người dùng bấm và
điều hướng được toàn bộ luồng nghiệp vụ, không chỉ xem hình. Đây là **nâng cấp** của rule "mỗi Tab =
Sub Screen" (`[[feedback_tab_as_independent_subscreen]]`), không thay thế — nội dung từng Tab/Sub
Screen vẫn phải đầy đủ như cũ, **cộng thêm** yêu cầu cơ chế chuyển đổi phải là JS thật.

**Ràng buộc kỹ thuật (không đổi mà không hỏi user trước):** toàn bộ `financial-screens/screens/`
vẫn là HTML/CSS/JS thuần, không build step, không framework — như đã làm cho `.panel`/`.panel.show`
+ IIFE scoped theo id (xem `[[project_fn_sceen_bundle_workflow]]`). **Không tự thêm thư viện ngoài**
(Chart.js, D3, jQuery…) vào folder này — đó là đổi hạ tầng, phải hỏi user trước; ưu tiên vanilla JS
(`querySelectorAll`, `classList.toggle`, `<dialog>`/`hidden` attribute) cho mọi tương tác bên dưới.

| # | Nhóm | Bắt buộc thật sự hoạt động | Không bắt buộc / cách áp thực tế trong mock |
|---|------|------------------------------|-----------------------------------------------|
| 1 | Navigation (sidebar/menu/breadcrumb/tree/accordion) | Click đổi trạng thái active, expand/collapse thật | Điều hướng liên-màn vẫn là `<a href>` file-based (đúng kiến trúc bundle hash-route đã có), không cần SPA router |
| 2 | Tab / Sub Tab | JS chuyển panel thật (`.panel.show`), không chỉ nút — xem §4 rule cũ (không tab rỗng) | — |
| 3 | Drill-down | Chuỗi KPI→...→màn nguồn (§10) phải bấm được hết bằng link/anchor thật, không chỉ mô tả trong bảng | Nếu đích là 1 field cụ thể trong bảng màn khác — dùng `#anchor`/`?highlight=` nếu đã có pattern, không tự chế query param mới |
| 4 | Filter | Đổi filter phải cập nhật demo data hiển thị (JS đơn giản: show/hide row theo `data-*` attribute, hoặc đổi text theo `<select>`) | Nếu filter chỉ minh hoạ UI control (vd Company/Branch chưa có multi-entity thật — xem §7) → để filter **hoạt động visually** (mở dropdown, chọn được) nhưng ghi rõ trong comment/SPEC là chưa nối demo data, không giả vờ nó lọc |
| 5 | Chart | Hover/tooltip dùng SVG `<title>` native hoặc CSS `:hover`; Legend click để ẩn/hiện series nếu đã có ≥2 series | Zoom/pan **không bắt buộc** trừ khi SPEC ghi rõ — chart trong catalog này là minh hoạ xu hướng, không phải công cụ phân tích tương tác sâu |
| 6 | Table | Sort theo cột (JS so sánh text/số đơn giản) khi bảng >8 dòng và có ý nghĩa sort (số tiền, ngày); search/filter input nếu bảng >15 dòng | Pagination thật **không bắt buộc** cho mock (demo data thường <20 dòng) — badge "20 dòng/trang" giữ nguyên như minh hoạ, không cần trang 2 có data thật |
| 7 | Popup/Dialog/Drawer/Wizard | Mở/đóng bằng JS thật (`<dialog>.showModal()` hoặc class `.show`/`hidden`) — tái dùng pattern đã có ở `MAIN-GOV-01` (wizard) làm chuẩn, không tự vẽ cơ chế mới mỗi màn | — |
| 8 | State (loading/empty/error/warning/disabled) | Đã có rule "1 ví dụ mỗi trạng thái" ở §8 — nâng cấp: nút hành động (vd "Làm mới") nên **toggle thật** giữa state bình thường ↔ 1 state khác (vd disabled 1–2 giây) để demo cảm giác thật, không bắt buộc mọi nút | Không cần simulate network delay/loading spinner thật cho mọi API call — chỉ nơi SPEC.md nhấn mạnh trạng thái đó là điểm demo chính |

**Component chỉ mang tính trang trí (không click/hover được dù thiết kế cho phép) → coi là gap**, thêm
vào output §13 với nhãn theo mức ảnh hưởng (thường **High** nếu chặn 1 luồng demo chính, **Medium**
nếu chỉ 1 nút phụ).

**Definition of Done bổ sung cho 1 MAIN Screen** (cộng thêm, không thay checklist §13 cũ):

- [ ] Mọi Tab/Sub Tab chuyển bằng JS thật, không tab rỗng (đã có ở §4)
- [ ] Mọi chuỗi Drill-down bấm được hết, không dead-end
- [ ] Mọi Popup/Dialog/Drawer/Wizard trong màn mở/đóng được
- [ ] Mọi Filter có phản hồi UI thật (dropdown mở, input gõ được) — filter nào chưa nối demo data phải ghi rõ, không im lặng để trông như đã nối
- [ ] Table >8 dòng có ý nghĩa sort → sort được
- [ ] Không còn nút/link/icon chỉ để trang trí mà thiết kế ngụ ý là bấm được

**Enterprise benchmark (SAP S/4HANA, SAC, Oracle ERP Cloud/EPM, Dynamics 365 Finance, Workday, Cognos,
Anaplan, Tableau, Power BI):** đã có ở §0 (vai ERP Product Designer) và §11 — không lặp lại thành mục
riêng, nhưng khi audit interactivity, đối chiếu thêm **cách các hệ thống này xử lý tương tác** (Fiori
List Report sort/filter, Power BI cross-filter khi click chart) cho đúng pattern chuẩn, không tự nghĩ
ra cơ chế mới.

**Module Expansion:** nếu 1 Tab/KPI/Popup/AI Panel/Decision Pack/Workspace lộ ra đủ nghiệp vụ để
thành 1 màn riêng khi làm interactive (vd 1 popup Simulation cần nhiều bước/state hơn 1 dialog đơn
giản có thể chứa) → áp đúng `03-phan-ra-he-sinh-thai-module.md` (Scope Gate `product/10`), không tự ý
phình 1 màn thành nhiều luồng phụ không kiểm soát.

## 12. Tự bổ sung nếu thiếu

Nếu khung 11 mục trên vẫn còn thiếu (vd màn cần audit trail, versioning, comment thread) — tự đề
xuất, ghi rõ **lý do nghiệp vụ** (không thêm vì "ERP khác có") vào phần cảnh báo/note trên mock, và
cân nhắc có cần field mới trong SPEC.md §5 không.

**Nếu đang xử lý một MAIN screen** (không phải màn con/setting) — khung này chỉ lo nội dung *bên
trong* màn. Chạy tiếp
[`03-phan-ra-he-sinh-thai-module.md`](./03-phan-ra-he-sinh-thai-module.md) để đánh giá cả module
*xung quanh* màn (tab/workspace/drill-down/report/setting còn thiếu gì, qua Scope Gate `product/10`).

## 13. Output — ưu tiên hoá & chế độ audit sâu

**Output chuẩn (mọi lần chạy khung này) — 2 phần bắt buộc trước danh sách gap:**

1. **Formula Coverage summary** (§5c) — module, N `#CT` tổng, áp dụng-đã-có, áp dụng-đề-xuất-thêm,
   không-áp-dụng-có-lý-do. Thiếu phần này = chưa đóng được vòng thiết kế.
2. **Time-series evaluation record** (§6b) — với mỗi kỹ thuật trong bảng 16 mục ở
   `00-quy-tac-bang-time-series-da-ky.md §3.2`: áp dụng (đã có/đề xuất thêm) hoặc không áp dụng
   kèm lý do đúng định dạng đã quy định.

Sau đó mới tới danh sách gap tìm được, mỗi gap gắn 1 nhãn mức độ:

| Nhãn | Ý nghĩa | Xử lý |
|---|---|---|
| **Critical** | Rule nghiệp vụ/pháp lý SPEC ghi rõ nhưng UI hoàn toàn không thể hiện, hoặc bug HTML thật (vd lồng `<a>` sai) | Sửa ngay trong lượt này |
| **High** | Thiếu component/bảng mà câu hỏi CFO ở mục 2 cần để trả lời | Sửa ngay trong lượt này nếu rõ ràng, thấp rủi ro |
| **Medium** | Nhất quán (màu bucket, label, pattern) khác biệt giữa các màn cùng nhóm | Sửa nếu nhanh; nêu ra nếu cần đổi nhiều file |
| **Low** | Tính năng mới thật sự (`new-logic`) — persistence list, export nâng cao, tích hợp ngoài | **Không tự code** — liệt kê vào backlog, chờ user ưu tiên |

Không cần chấm điểm 0–100 cho từng mục con (business/KPI/formula/...) mỗi lần — tốn effort mà
không đổi quyết định. Chỉ đưa 1 nhận định tổng ngắn gọn nếu cần so sánh giữa các màn.

**Chế độ audit sâu (tuỳ chọn, không mặc định):** cho 1–2 màn flagship (vd `HOME-00`,
`MAIN-CFO-01`) hoặc khi user yêu cầu rõ "audit sâu"/"đủ 14 phase" — chạy thêm:
- Benchmark tham chiếu pattern cụ thể của **1–2 hệ thống liên quan nhất** tới màn đó (vd màn KPI
  tổng quan → so Fiori Overview Page + Power BI dashboard; màn thẩm định dự án → so Oracle EPM
  scenario planning) — không cần chấm điểm cả 9 hệ thống mỗi lần, chọn hệ thống có pattern liên
  quan nhất để tránh loãng.
- Chấm điểm 0–100 theo từng trục (Business/KPI/Formula/Time-series/Drill-down/UX-UI) nếu user
  muốn theo dõi tiến độ theo thời gian.

---

## Liên kết

- Anti-pattern & checklist gốc: [`05-huong-dan-prototype.md`](./05-huong-dan-prototype.md)
- **Formula Intelligence** (rà toàn catalog `#1–510`, coverage check, Formula Tree): [`catalog/formulas-map.md §12`](./catalog/formulas-map.md)
- Nguyên tắc chung UI VN: [`../financial-screens/00-nguyen-tac-chung.md`](../financial-screens/00-nguyen-tac-chung.md)
- Quy tắc bảng time-series đa kỳ: [`../financial-screens/00-quy-tac-bang-time-series-da-ky.md`](../financial-screens/00-quy-tac-bang-time-series-da-ky.md)
- Component dùng lại: [`Skill(vue-ui-components)`](../vue-ui-components/README.md) · [`07-financial-dashboard-visual-patterns.md`](../vue-ui-components/07-financial-dashboard-visual-patterns.md)
- Chart/màu: `Skill(dataviz)`
- Định vị sản phẩm (VN GAAP, không IFRS): [`product/17-dinh-vi-decision-analytics.md`](./product/17-dinh-vi-decision-analytics.md)
- Scope multi-entity/AI (kiểm tra trước khi thêm filter/feature mới): [`product/10-product-scope-boundary.md`](./product/10-product-scope-boundary.md)
