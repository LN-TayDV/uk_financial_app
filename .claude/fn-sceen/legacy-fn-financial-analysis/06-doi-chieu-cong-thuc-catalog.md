# PHẦN 2 (phụ lục) — Đối chiếu 510 công thức catalog `demo/001` với 32 màn `fn`

> Đọc [00-khung-phap-ly.md](./00-khung-phap-ly.md) (PHẦN 1) và file nhóm màn tương ứng (01–05) trước.
> File này **không lặp lại** thiết kế màn — chỉ bổ sung cột còn thiếu: **công thức nào trong catalog
> tính học thuật (demo) khớp với công thức đã mô tả bằng lời ở 01–05, dữ liệu lấy từ đâu (badge nguồn),
> và công thức nào KHÔNG có sẵn trong catalog (phải viết riêng cho luật VN).**

## 0. Nguồn & phạm vi

- **Catalog gốc:** `uk.com/com.web/nts.uk.com.web/.../view/demo/001/a/pages/finance-formulas/` — một
  trang **demo/tra cứu công thức tài chính học thuật** (Ross/RWJ + mở rộng định lượng), độc lập với
  module `fn`. Danh mục thật có **510 công thức** (`FORMULA_CATALOG_MAX = 510` tại
  `data/finance-formula-catalog-data.ts:12`), không phải 520 — số 520 trong yêu cầu là làm tròn.
- Định danh mỗi công thức = **`num` (1–510)** trong `data/finance-formula-full-catalog.ts` (auto-generated
  từ Java DOM `func...formulas`, script `scripts/generate-formula-catalog.mjs`).
- Nguồn dữ liệu mỗi tham số được taxonomy hoá sẵn tại `data/formula-data-source-taxonomy.ts` (9 loại —
  xem bảng §1). Đây là **badge dev dùng để biết "số này lấy ở đâu"**, tái dùng nguyên cho tài liệu này.
- **Quan hệ với `fn`:** catalog demo là **thư viện công thức dùng chung** (BE `ctx/func/formula/evaluate`,
  xem `FORMULA_API_ENDPOINTS`). Màn `fn` (frp/frs/fst) **gọi lại** các công thức này qua `formulaNumber`,
  **KHÔNG** viết lại công thức Java. Phần việc của tài liệu này là chỉ đúng `formulaNumber` nào cho tab
  nào, và cảnh báo những chỗ catalog gốc (học thuật, trung lập luật) **cần bọc thêm một lớp tham số VN**
  trước khi gọi (ví dụ trần lãi vay) — nếu không sẽ tính sai so với luật VN dù công thức không sai về
  toán học.

---

## 1. Chú giải nguồn dữ liệu (badge dùng trong bảng bên dưới)

| Badge | Ý nghĩa | Ví dụ |
|---|---|---|
| **BCTC** | Lấy từ báo cáo tài chính đã nhập/import (B01/B02/B03) | EBIT, Khấu hao, CA, CL, Lãi vay |
| **TT** | Dữ liệu thị trường (lãi suất, giá, tỷ giá, beta hồi quy) | Rf, Rm, giá TP/CP, tỷ giá |
| **TK** | Thống kê/xác suất — ước lượng từ chuỗi số liệu | σ, Cov, phân phối kịch bản |
| **GD** | Giả định/dự báo — user hoặc mô hình nhập, chưa có trên BCTC/TT | FCFF dự báo, g dài hạn |
| **TC** | Tham chiếu ngoài (benchmark ngành, Damodaran…) — không tính trong engine | Beta ngành, ERP Damodaran |
| **DÒNG** | Mảng dòng tiền/trọng số theo kỳ | FCFF[], Wi[], debtLevels[] |
| **TÍNH** | Evaluate công thức #N khác trước, copy kết quả làm tham số | Ke ← #87, β ← #89 |
| **CHUỖI** | Output bước trước trong cùng lộ trình (không nhập lại) | OCF → FCF trong cùng path |
| **OUT** | Kết quả cuối cùng của công thức đang xét | — |

Chi tiết đầy đủ + kịch bản dev: `formula-data-source-taxonomy.ts` (`DATA_SOURCE_SCENARIOS`).

---

## 2. `fov` — Tổng quan

Không có công thức riêng — Dashboard **chỉ đọc (CHUỖI)** kết quả & ngưỡng từ các nhóm khác
(nguyên tắc đã ghi ở [01-nhom-tong-quan.md](./01-nhom-tong-quan.md)). Không đối chiếu catalog ở đây.

---

## 3. `frp` — Báo cáo & Dòng tiền

### frp001/a — Báo cáo tài chính & chỉ số

| Công thức | Catalog # | Module | Nguồn | Dùng khi nào | VN law / ghi chú |
|---|---|---|---|---|---|
| DuPont 3 nhân tố (ROE = BLN×VQTS×ĐB) | **#30** | Financial Ratios | BCTC | Tab DuPont mở rộng, luôn hiển thị khi có B01/B02 | — |
| DuPont mở rộng 5 nhân tố | **#358** | Additional Core | BCTC | Cùng tab, khi cần tách gánh nặng thuế/lãi vay | — |
| Chỉ số thanh khoản/hiệu quả/sinh lời (Current, Quick, Cash, ITO, DSO #17, DPO #19...) | **#11–#30** (dải Financial Ratios) | Financial Ratios | BCTC | Tab "Chỉ số cơ bản", tính lại mỗi lần đổi kỳ | Mã số dòng phụ thuộc TT200/TT133 (VB-01/02) — xem `frp001/b` |

**Ghi chú mã số dòng:** catalog trung lập với biểu mẫu — không biết B01-DN hay B01a-DNN. Lớp mapping
mã số dòng → biến công thức (`CA`, `CL`, `EBIT`...) là trách nhiệm của `frp001/b` (Setting Chế độ kế
toán), **không nằm trong catalog demo**.

### frp002/a — Dòng tiền

| Công thức | Catalog # | Module | Nguồn | Dùng khi nào | Ghi chú |
|---|---|---|---|---|---|
| OCF (Ross ưu tiên) = EBIT(1−T) + Khấu hao | **#4** | Financial Statements | BCTC | Tab Dòng tiền thực tế | #3 (OCF cách cũ) đã `@deprecated` — không dùng |
| CFFA = OCF − NCS − ΔNWC | **#5** | Financial Statements | BCTC + TÍNH(#4) | Đối chiếu CFO/CFI/CFF | — |
| FCF = OCF − Capex − ΔNWC | **#10** | Financial Statements | BCTC + TÍNH(#4) | Tab FCF | VB-07 (GTGT) ảnh hưởng dòng tiền thực thu/chi đầu vào, không vào công thức |
| Miller-Orr: spread #180, điểm quay về #181, giới hạn trên #182 | **#180–#182** | Cash Flow Management | GD (chi phí giao dịch, σ, i) | Tab Số dư tiền mặt tối ưu | Tham số tại `frp002/b` |
| (dự phòng) Baumol C\* | **#105** | Working Capital | GD | Mô hình thay thế Miller-Orr nếu dòng tiền đều hơn — **chưa gán tab**, có thể bổ sung làm phương án 2 | — |

### frp003/a — Vốn lưu động

| Công thức | Catalog # | Module | Nguồn | Dùng khi nào |
|---|---|---|---|---|
| CCC = Kỳ tồn kho + Kỳ thu tiền − Kỳ trả tiền | **#97** | Working Capital | BCTC | Tab CCC |
| Kỳ tồn kho / Kỳ thu tiền / Kỳ trả tiền | **#98 / #99 / #100** | Working Capital | BCTC | Cùng tab (thành phần CCC) |
| NWC = CA − CL, Vòng quay VLĐ | **#101 / #102** | Working Capital | BCTC | Tab Công nợ |
| EOQ = √(2DS/H) | **#103** | Working Capital | GD (D, S, H từ Setting) | Tab EOQ |
| Điểm đặt hàng lại = Nhu cầu×Lead time | **#104** | Working Capital | GD + BCTC (nhu cầu bình quân) | Tab Tồn kho an toàn & ROP — **thiếu số hạng "tồn kho an toàn"** (service level), catalog chỉ có ROP trần; phần an toàn phải cộng thêm ở tầng fn (xem khoảng trống §6) |

> Nhóm này không ràng buộc pháp lý — khớp đúng như [02-nhom-bao-cao-dong-tien.md](./02-nhom-bao-cao-dong-tien.md) đã ghi.

---

## 4. `frs` — Rủi ro & Đòn bẩy (nhóm cần điều chỉnh luật VN nhiều nhất)

### frs001/a — Đòn bẩy & Cấu trúc vốn

| Công thức | Catalog # | Module | Nguồn | Dùng khi nào | VN law |
|---|---|---|---|---|---|
| DOL (%ΔEBIT/%ΔSales) / tại điểm (Contribution/EBIT) | **#91** / **#394,#485** | Capital Structure | BCTC | Tab DFL/DCL — dùng bản "tại điểm" (#394) khi chỉ có 1 kỳ dữ liệu, bản % (#91) khi có ≥2 kỳ so sánh | — |
| DFL (%ΔEPS/%ΔEBIT) / tại điểm EBIT/(EBIT−Lãi vay) | **#92** / **#395,#475** | Capital Structure | BCTC | Cùng tab — **#395 khớp đúng công thức đã ghi trong 03-nhom-rui-ro-don-bay.md** | Lãi vay dùng ở đây là lãi vay **kế toán thực tế**, không phải phần được trừ thuế (khác với #189 dùng cho lá chắn thuế) |
| DTL/DCL = DOL×DFL | **#93 / #403** | Capital Structure | TÍNH(#91,#92) | Cùng tab | — |
| D/E, Wd, We | **#456, #458, #459** | Capital Structure | BCTC | Tab Cơ cấu Nợ/VCSH | Ngưỡng D/E=3 (VB-10) so ở `frs001/b`, không sửa công thức |
| EBIT-EPS indifference | **#404, #465** | Capital Structure | BCTC + GD (2 phương án tài trợ) | Tab Hòa vốn EBIT-EPS | — |
| WACC sơ bộ (nợ+vốn CP) | **#461** | Capital Structure | BCTC (Wd/We) + TÍNH(Ke,Kd) | Tab Cơ cấu Nợ/VCSH (mục WACC sơ bộ) | Tc mặc định 20% chỉ là gợi ý — VB-05 |
| Debt/EBITDA, DSCR, Fixed charge coverage, TIE | **#397, #399, #400, #402/#128** | Capital Structure / Additional Core | BCTC | Thanh đo mức sử dụng trần (tab Trần lãi vay) | — |
| Lá chắn thuế lãi vay: đơn giản #95/#96; đầy đủ theo kỳ #189–#192, #200 | **#95, #96, #189–#192, #200** | Capital Structure / Corporate Tax | BCTC + TÍNH(Tc) | Nền cho APV | **⚠ VB-06 — xem §5, PHẢI cap Interest input trước khi gọi các công thức này** |
| APV = NPV(unlevered)+PV(lá chắn thuế)−PV(chi phí kiệt quệ); bản đầy đủ theo lịch trình | **#226** (rút gọn) / **#439–#441, #491–#495** (đầy đủ + sweep) | Valuation Models / Capital Structure | GD (UFCF dự báo) + TÍNH(lá chắn thuế đã cap) | Tab Định giá DN có đòn bẩy | **⚠ VB-06** |

### frs002/a — Huy động vốn & Cổ tức

| Công thức | Catalog # | Module | Nguồn | Dùng khi nào | VN law |
|---|---|---|---|---|---|
| Mua lại CP: số CP mua lại, EPS sau mua lại, %accretion/dilution | **#467, #468, #469** | Capital Structure | BCTC + GD (giá mua lại) | Tab Mua lại CP vs Cổ tức | **VB-16** điều kiện tiên quyết (không vào công thức) |
| Vay/nợ: lãi vay = Kd×Debt, NI sau lãi vay & cổ tức ưu đãi | **#463, #466** | Capital Structure | BCTC + GD | Tab Khoản vay & lịch trả nợ | Nguồn cho Lớp cảnh báo 2 (VB-14) ở `frs004` |
| Niên kim vay (PV/FV Annuity), lịch trả nợ đều kỳ | **#35–#38** | Time Value of Money | GD (số kỳ, lãi suất, PMT) | Tab Vay hợp vốn / Khoản vay | — |
| Cổ tức phần dư | *(không có trong catalog — xem §6)* | — | — | Tab Chính sách cổ tức phần dư | — |
| Định giá phát hành CP (Gordon P0=D1/(k−g)) | **#53–#58** | Stock Valuation | GD (g, k) + BCTC (D0) | Tab Phát hành chứng khoán | **VB-13** điều kiện tiên quyết |

**⚠ Không có trong catalog (phải tự viết ở tầng `fn`):** hạn mức tín dụng theo % vốn tự có NH theo lộ
trình Đ.136 (VB-11) — đây là **ràng buộc cứng đặc thù VN**, không phải công thức tài chính học thuật.

### frs003/a — Phòng ngừa rủi ro tỷ giá

| Công thức | Catalog # | Module | Nguồn | Ghi chú |
|---|---|---|---|---|
| Định giá hợp đồng kỳ hạn ngoại hối (interest rate parity) | *(không thấy công thức IRP tường minh trong catalog — kiểm tra `INTERNATIONAL` module nếu bổ sung sau)* | International | TT | Cần xác nhận lại nếu tab yêu cầu định giá kỳ hạn chính xác |
| Thuê tài chính IFRS 16: giá trị nợ thuê = PV(khoản thanh toán), ROU asset | **#246, #247, #248** | IFRS16 Lease | GD (lịch thanh toán) + TT (lãi suất chiết khấu) | Nhánh **thuê tài chính** (VB-18) |
| Thuê hoạt động: hạch toán thẳng chi phí — không có trong catalog IFRS16 (module này chỉ mô hình hoá thuê tài chính) | — | — | — | Nhánh **thuê hoạt động** là rẽ nhánh **không gọi công thức IFRS16** — chỉ ghi nhận chi phí thuê hàng kỳ. Không nhầm 2 nhánh dùng chung 1 hàm |

### frs004/a — Cảnh báo tài chính

| Công thức | Catalog # | Module | Nguồn | Dùng khi nào | VN law |
|---|---|---|---|---|---|
| Altman Z' (DN chưa niêm yết, sổ sách) | **#256** (Z″ private/non-manufacturing) | Credit Risk | BCTC | Tab Cảnh báo kiệt quệ — **dùng #256, KHÔNG dùng #236 (bản niêm yết sản xuất, cần giá thị trường CP)** vì đa số DN mục tiêu là SME/TNHH chưa niêm yết | Ngưỡng vùng ở `frs004/b` |
| Vùng cảnh báo Z < 1.81 | **#259** | Credit Risk | TÍNH(#256) | Cờ cảnh báo tự động | — |
| Lớp cảnh báo 2 (nợ quá hạn > 3 tháng) | *(không có trong catalog — logic ngày tháng thuần, không phải công thức tài chính)* | — | BCTC (lịch trả nợ từ frs002) | Kích hoạt độc lập với Z' | **VB-14** — định nghĩa mất khả năng thanh toán |

**Lưu ý quan trọng:** đừng nhầm dùng Altman Z-score bản gốc **#236** (yêu cầu giá thị trường vốn cổ
phần — X4 = Market Value Equity/Book Value Liabilities) cho DN TNHH/chưa niêm yết — sai input vì
không có giá thị trường. Bản **#256/#257** (book-value based, `private/emerging`) mới đúng đối tượng
SME Việt Nam đa số chưa niêm yết.

---

## 5. `fst` — Chiến lược

### fst001/a — Hoạch định tăng trưởng

| Công thức | Catalog # | Module | Nguồn | Ghi chú |
|---|---|---|---|---|
| Tăng trưởng bền vững g\* = ROE×b | **#59** (Stock Valuation, giả định không nợ mới) / **#146** (Additional Core, Ross — cố định D/E, không phát hành CP mới) | — | BCTC (ROE) + GD (b) | Dùng **#146** vì mô hình fn giữ D/E cố định (đúng giả định Ross gốc), không dùng #59 (giả định ngầm khác) |
| Pro forma % doanh thu (biến cân bằng "the Plug"), EFN | *(không có trong catalog 510 công thức)* | — | — | **Khoảng trống — xem §6**, phải viết logic riêng (Ch.4 Ross), không có sẵn Java class trong catalog demo |

### fst002/a — Thẩm định đầu tư

| Công thức | Catalog # | Module | Nguồn | Dùng khi nào | VN law |
|---|---|---|---|---|---|
| NPV | **#62** | Capital Budgeting | GD (CF dự báo) + TÍNH(r từ WACC) | Tab NPV/IRR chính | Dòng tiền dự án không trừ lãi vay (VB-05 note đã ghi ở 04) |
| IRR / MIRR | **#63 / #64** | Capital Budgeting | GD + TÍNH | Cùng tab | — |
| PI, Payback, Discounted Payback | **#65, #66, #67** | Capital Budgeting | GD | Cùng tab | — |
| So sánh phương án (Incremental CF) | **#68** | Capital Budgeting | GD | Tab So sánh phương án | — |
| Breakeven doanh thu (hòa vốn kế toán) | **#396** | Capital Structure | BCTC (FC, VC/Sales) | Tab Phân tích kịch bản | — |
| Monte Carlo: GBM giá/dòng tiền mô phỏng, VaR, CVaR, stress | **#266–#271** | Monte Carlo Simulation | TK (phân phối, σ) + GD (số vòng lặp) | Tab Mô phỏng Monte Carlo | **⚠ VB-06** — mỗi vòng lặp phải tính lại EBITDA ngẫu nhiên → tính lại trần 30% trước khi cap Interest (xem §5 dưới) |
| Cây quyết định / Real Option | **#240** (Real option — placeholder rút gọn, không phải BSM đầy đủ) | Valuation Models | GD | Tab Cây quyết định | Ch.23 Real Option đầy đủ (binomial) nằm ở module Options (#lớn hơn, ngoài phạm vi theo README §5) — **#240 chỉ là proxy đơn giản**, không thay thế cây quyết định backward-induction thật; phần backward induction phải viết riêng, catalog không có |

### fst003/a — Chi phí vốn & Định giá

| Công thức | Catalog # | Module | Nguồn | Dùng khi nào | VN law |
|---|---|---|---|---|---|
| Chi phí nợ sau thuế, Chi phí VCSH (CAPM) | **#81 hoặc #87** (trùng công thức, khác nhóm) + **#193** (after-tax Kd) | Risk & Return / Cost of Capital / Corporate Tax | TT (Rf, Rm, β) + BCTC (Tc) | Tab Chi phí vốn riêng lẻ | Tc theo VB-05 |
| WACC đầy đủ | **#88** hoặc **#414** (target-capital) hoặc **#462** (kèm Hamada relever) | Cost of Capital / Capital Structure | BCTC (Wd/We) + TÍNH(Ke,Kd,Tc) | Tab WACC đầy đủ — dùng **#462** nếu cần relever beta theo D/E mục tiêu cùng lúc | **VB-06**: nếu lãi vay vượt trần, Kd(1−Tc) chỉ áp cho phần ≤ 30% EBITDA — catalog không tự tách, phải truyền Kd hỗn hợp đã tính tay |
| Beta có/không đòn bẩy (Hamada) | **#89 (unlever), #90 (relever), #232 (Hamada equation)** | Cost of Capital / Valuation Models | TC (beta ngành) + BCTC (D/E, Tc) | Tab Beta & CAPM | Tc theo VB-05 |
| Định giá trái phiếu phát hành (giá, YTM) | **#368 khu vực Bond Valuation, YTM #48** | Bond Valuation | TT (coupon, kỳ hạn, YTM thị trường) | Tab Định giá TP & CP phát hành | — |
| Định giá cổ phiếu phát hành (Gordon, P/E, P/B hợp lý) | **#53–#58, #345–#347** | Stock Valuation | GD + TT | Cùng tab | — |

### fst004/a — M&A

| Công thức | Catalog # | Module | Nguồn | Dùng khi nào | VN law |
|---|---|---|---|---|---|
| Định giá M&A DCF (2 giai đoạn) | **#230** (Two-stage DCF) | Valuation Models | GD (FCFF dự báo hợp nhất) + TÍNH(WACC) | Tab Định giá M&A | — |
| Merger accretion/dilution | **#237** | Valuation Models | BCTC + GD (giá chào mua) | Cùng tab (bổ sung, chưa ghi ở 04) | — |
| Synergy NPV = PV(synergies) − Premium | **#238** | Valuation Models | GD | Tab Phân tích cộng hưởng — **catalog gộp 1 công thức tổng**, 4 nhóm synergy (DT/CP/thuế/vốn) của thiết kế `fn` phải **tính riêng từng PV rồi cộng vào tham số `synergies` trước khi gọi #238**, catalog không tách sẵn 4 nhóm | — |
| Cảnh báo hiệu ứng đồng bảo hiểm (co-insurance) | *(không có trong catalog)* | — | TÍNH (so sánh #256/#259 hai công ty trước/sau hợp nhất) | Tab Cảnh báo — dùng chênh lệch xác suất kiệt quệ (Altman #256 hoặc distress probability #442) **trước vs sau sáp nhập** làm proxy định lượng, catalog không có công thức "co-insurance" đặt tên riêng | — |
| Theo dõi ngưỡng tập trung kinh tế | *(không có trong catalog — thuần pháp lý)* | — | GD (thị phần, doanh thu, tài sản) | Kích hoạt cảnh báo | **VB-15** |

---

## 6. Công thức KHÔNG có trong catalog 510 — phải viết riêng cho `fn`

Các khoảng trống này **không phải lỗi thiếu sót của catalog demo** — catalog là thư viện tài chính học
thuật trung lập quốc gia (Ross/RWJ + mở rộng định lượng quốc tế); các mục dưới đây **đặc thù luật/thực
tiễn VN**, đúng như nguyên tắc "tham số pháp lý tách khỏi công thức" đã nêu ở CLAUDE.md:

| Cần cho màn | Nội dung | Vì sao không có sẵn |
|---|---|---|
| fst001/a | Pro forma % doanh thu + biến cân bằng (Plug), EFN = (A/S)ΔS−(L/S)ΔS−PM·S1(1−d) | Ch.4 Ross — không có Java class tương ứng trong 23 module hiện tại của catalog |
| frs001 | **Trần lãi vay = min(Lãi vay thực tế, 30%×EBITDA)**, chuyển phần vượt tối đa 5 kỳ | Đặc thù NĐ132/2020 (VB-06) — catalog chỉ có `Interest tax shield = Interest×T` trung lập, không biết khái niệm trần 30% EBITDA của luật thuế VN |
| frs002 | Hạn mức tín dụng 1 NH = %(mốc lộ trình 2024→2029)×vốn tự có NH | Đặc thù Điều 136 Luật TCTD 2024 (VB-11) |
| frs003 | Rẽ nhánh thuê tài chính/hoạt động theo VAS (đã có #246-248 cho thuê TC, thuê HĐ hạch toán thẳng — không cần công thức riêng nhưng logic rẽ nhánh phải tự viết) | VAS (VB-18) là chuẩn mực kế toán VN, không phải IFRS 16 gốc (dù công thức PV lease tương tự) |
| frs004 | Lớp cảnh báo 2: nợ quá hạn > 3 tháng (thuần điều kiện ngày tháng) | Định nghĩa mất khả năng thanh toán theo Luật Phá sản 2014 (VB-14), không phải công thức tài chính |
| frp003 | Tồn kho an toàn (safety stock theo service level z-score) cộng vào ROP | Catalog #104 chỉ có ROP trần (Demand×Lead time), thiếu số hạng an toàn — cần bổ sung `SafetyStock = z(service level) × σ(nhu cầu) × √(lead time)` (công thức chuẩn quản trị tồn kho, không có trong 510 catalog hiện tại) |
| fst004 | Ngưỡng thông báo tập trung kinh tế (thị phần/tài sản/doanh thu) | Luật Cạnh tranh 2018 (VB-15), thuần ngưỡng pháp lý |

---

## 7. Module catalog KHÔNG dùng trong phạm vi 32 màn hiện tại

Theo phạm vi đã chốt ở [README.md §5](./README.md) (loại trừ Ch.22 quyền chọn, Ch.24 chứng quyền/TP
chuyển đổi — ngoài phạm vi SME/TNHH VN), các module sau **có trong catalog demo nhưng không map vào
màn `fn` nào**, giữ làm năng lực dự phòng nếu mở rộng sau:

| Module | Range | Vì sao ngoài phạm vi |
|---|---|---|
| `OPTIONS` | Black-Scholes, Greeks, binomial CRR đầy đủ | Quyền chọn/chứng quyền — README §5 loại trừ tường minh |
| `BANKING_METRICS` | #276–285 | Chỉ số dành cho **chính ngân hàng** (NIM, LCR, NSFR, Tier 1) — không phải chỉ số cho DN vay vốn |
| `STRUCTURED_PRODUCTS` | #286–295 | Sản phẩm chứng khoán hoá (ABS/MBS) — ngoài đối tượng SME |
| `ESG_CARBON` | #296–305 | Chưa có màn ESG trong 71-màn bản Final |
| `ACADEMIC_FINANCE` (phần MM/Fisher/Fama-French thuần lý thuyết) | #406–430 | Chỉ dùng gián tiếp qua Hamada (#232) đã map ở fst003; phần còn lại (Fisher, Fama-French, binomial CRR) là tài liệu tham khảo học thuật, không gắn màn cụ thể |

---

*Hết phụ lục đối chiếu. Khi thêm/sửa công thức nào ở trên phải đồng bộ với 01–05 (nếu đổi mô tả màn)
và với `.claude/skills/fn-financial-screens/SKILL.md` (nếu đổi trạng thái triển khai).*
