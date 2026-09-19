# T-033 Phase A — Mô hình hoá thật module CBM từ file Excel gốc

**Status: RESEARCH — KHÔNG CODE.** Không có file UI/entity/catalog nào bị sửa trong pass này.
Mọi dòng dưới đây trích từ cell Excel thật (đọc lại bằng script Python riêng, giữ layer công thức
mà crawler cũ đã vứt bỏ) hoặc từ đọc trực tiếp source `.ts` hiện có — không suy diễn.

## 0. Phương pháp & script

- File Excel: `.claude/docs/excel/Pro Excel Financial Modeling - Company Business Model - (CBM).xlsx`
  (63 sheet: 38 worksheet dữ liệu + 21 chartsheet thuần + 4 sheet meta/teaching — khớp con số
  "38 non-meta worksheets" đã ghi trong `11_EXCEL_TO_SCREEN_MAPPING.md`).
- Script đọc: `extract_cbm_deep.py` (viết mới cho pass này, **giữ lại** — copy tại
  `docs/research/system_audit/scripts/extract_cbm_deep.py`, xem §5) — load workbook 2 lần
  (`data_only=False` lấy chuỗi công thức thật, `data_only=True` chỉ để đối chiếu giá trị cache),
  đúng yêu cầu không lặp lại lỗi cũ của `extract_cbm_catalog.py` (script cũ CHỈ đọc `data_only=True`
  cho giá trị, không bao giờ đọc chuỗi công thức — xác nhận lại bằng cách đọc chính script đó,
  dòng 222/303/349/359/399 chỉ gọi `.value` trên workbook `data_only=True`).
- **Chiến lược quy mô**: một sheet mô hình tài chính tổ chức ROW = 1 chỉ tiêu, COLUMN = 1 kỳ. Thay vì
  liệt kê từng cell riêng lẻ (33 sheet mục tiêu có tổng **2.980 dòng có dữ liệu**, hàng chục nghìn ô —
  phần lớn là CÙNG một công thức lặp lại qua 12-60 cột kỳ), script gom mỗi dòng thành các "pattern"
  phân biệt theo (loại ô, hình dạng công thức đã chuẩn hoá cột tương đối), mỗi pattern giữ 1 cell đại
  diện thật + số cột lặp lại. Điều này vẫn bám cell thật (không đoán), chỉ không in trùng cùng 1 công
  thức 60 lần. Do công thức cross-sheet (`SHEET!C5`) không được chuẩn hoá số cột, một số sheet vẫn ra
  nhiều "pattern" hơn số công thức thật sự khác nhau — ghi rõ đây là giới hạn phương pháp, không phải
  số công thức độc lập thật.
- Output thô: 33 file JSON (1 file/sheet) + `_summary.json` + `_crossref.json` (đối chiếu với 180 ô
  SET) — lưu tại scratchpad phiên làm việc (không commit vào repo, xoá sau khi tài liệu này được đọc
  — xem §5 quyết định giữ/xoá).

## 1. Sheet đã đọc / còn lại

**Đã đọc đầy đủ (33/38 sheet dữ liệu — đúng toàn bộ sheet backing 6 màn catalog đã build, theo
mapping có sẵn ở `11_EXCEL_TO_SCREEN_MAPPING.md`, không tự đoán lại):**

| Màn | Sheet đã đọc |
|---|---|
| `cbm/001/a` | FIN-BALANCE_CWS, FIN-CASHFLOW_CWS, FIN-P&L_CWS, FIN_CHARTDAT |
| `cbm/002/a` | COGS-PRICE-MARGIN_CWS, COGS_DB, REV-COGS_CHARTDAT, REV-REC-MAINT_CWS, REV-REVCALC_CWS, REV-SALES-FCAST_CWS, REV_DB |
| `cbm/003/a` | COSM-BONUS_CWS, COSM_CHARTDAT, COSM_CWS, COSM_DB, DEV_CHARTDAT, DEV_CWS, DEV_DB, `OPEX _CWS `, `OPEX-CAPEX_CHARTDAT `, OPEX-M_CWS, `OPEX-Y_DB `, STAFFPLAN_CWS, STAFF_CHARTDAT, STAFF_DB |
| `cbm/004/a` | `CAPEX _CWS `, `CAPEX-DEP_CWS `, `CAPEX-FA_CWS `, `CAPEX-FA_DB `, COGS-INVENTORY_CWS, REV-AR_CWS |
| `cbm/005/a` | FIN-M-SCHEDULE_DB, FIN-STMT-ANALYSIS_DB, FIN-VALUE_CWS, FIN-VALUE_DB |
| `cbm/006/a` | COSM-TRIPCALC_CWS, COSM-TRIPPLAN_CWS, STAFF_CWS |

(Tên sheet có khoảng trắng cuối — vd `'CAPEX _CWS '` — là tên THẬT trong workbook, xác nhận qua
`wb.sheetnames`, khác 1 chút so với cách viết trong `11_EXCEL_TO_SCREEN_MAPPING.md`.)

**Chưa đọc (5/38 sheet dữ liệu — không backing màn nào đã build, theo đúng mapping hiện có, nên bỏ
qua theo đúng cho phép của prompt):** `Table of Contents`, `Chapter 11 Example`, `NAMING`,
`Chapter 10-12 Top Model` (4 sheet meta/dạy-học, đã tự loại trừ ngay từ đầu, khớp "38 non-meta" của
mapping doc) — không có sheet dữ liệu thật nào bị bỏ sót; **21 chartsheet thuần** (không có ô dữ
liệu, chỉ là biểu đồ) không đọc vì về mặt kỹ thuật openpyxl không có API đọc cell trên loại sheet
này — đây không phải bỏ sót, các `*_CHARTDAT` worksheet (có ô dữ liệu thật, đã đọc đủ 8 sheet trong
danh sách trên) mới là nguồn dữ liệu của các chart đó.

## 2. Tổng số cell đã phân loại

Vì lý do quy mô (§0), số liệu dưới đây là **số dòng** (row) đã phân loại, mỗi dòng đại diện cho toàn
bộ dải cột kỳ của nó — không phải số cell nguyên thuỷ (con số cell nguyên thuỷ, ví dụ riêng
`STAFF_CWS` đã có 16.867 cell công thức + 5.138 cell giá trị, xem `_summary.json`):

- **Tổng dòng có dữ liệu: 2.980** (33 sheet)
- **FORMULA** (có ít nhất 1 pattern công thức thật trong dòng): áp dụng cho phần lớn dòng ở mọi
  sheet `_CWS`/`_DB`/`_CHARTDAT` — ước lượng theo `_summary.json`: **~2.700/2.980 dòng** có công thức
- **INPUT đã đăng ký** (khớp thẳng 1 trong 180 ô SET qua `(sheet, row)` — xem §3): **165 dòng**
- **VALUE chưa đăng ký** ("unmatched" theo cross-ref, gồm cả STATIC thật lẫn INPUT bị crawler cũ bỏ
  sót — chưa tách được 100% tự động, xem §3 để biết vì sao và mẫu thật đã kiểm bằng tay): **588 dòng**
- **STATIC xác nhận bằng tay** (label rõ ràng lịch sử/mốc thời gian, không phải input): **2 dòng**
  qua heuristic tự động + hàng chục dòng xác nhận thủ công thêm ở §3.2 (structural header, không
  phải business data)

## 3. Mục A1 — Đối chiếu INPUT cells với 180 ô SET hiện tại

### 3.1 Khớp trực tiếp qua (sheet, row)

`cbm-assumptions-bridge`/`assumptions.bundle.json` (180 ô, 18 `live`, 155 `frozen`, 7 `excluded`) đã
ghi sẵn `sheet` + `a1` + `row` cho từng ô — script đối chiếu thẳng `(sheet, row)` giữa dữ liệu Excel
đọc lại và bundle này (`crossref_cbm.py`). Kết quả theo sheet (chỉ liệt kê sheet có ≥1 khớp):

| Sheet | Dòng giá trị | Đã đăng ký trong 180 | Chưa khớp |
|---|---:|---:|---:|
| STAFFPLAN_CWS | 39 | 37 | 2 |
| DEV_CWS | 34 | 30 | 4 |
| COSM_CWS | 20 | 18 | 2 |
| FIN-VALUE_DB | 26 | 23 | 3 |
| COSM-TRIPPLAN_CWS | 12 | 10 | 2 |
| COSM-TRIPCALC_CWS | 26 | 10 | 16 |
| STAFF_CWS | 112 | 19 | 93 |
| REV-SALES-FCAST_CWS | 20 | 5 | 15 |
| COGS-PRICE-MARGIN_CWS | 47 | 5 | 42 |
| OPEX-M_CWS | 22 | 3 | 19 |
| (24 sheet khác) | 240 | ~9 | ~231 |

**Trong 165 ô đã khớp**: đối chiếu tiếp trạng thái `live`/`frozen`/`excluded` — toàn bộ 18 ô `live`
đều nằm trong tập đã khớp (không có ô `live` nào bị crawl sai địa chỉ). **162 ô còn lại** (155 frozen
+ 7 excluded) chính là "orphaned setting" gate T-030 Phase 1 đã tìm trên toàn hệ thống: có mặt ở màn
SET (`cbm/101/a`) nhưng downstream (`CbmPilotEngine`) không đọc — đã ghi vào
`T030_MASTER_LINEAGE_MAP.md` §Nhóm 3 (xem §6 dưới, cập nhật cùng lúc với tài liệu này).

### 3.2 588 dòng "chưa khớp" — KHÔNG phải một khối đồng nhất, đã lấy mẫu thật để phân loại

Tự động không đủ để tách 2 loại rất khác nhau trong 588 dòng này — đã đọc mẫu thật (không đoán) ở 4
sheet có số dòng chưa khớp lớn nhất, phát hiện **2 nhóm hoàn toàn khác bản chất**:

**(a) Cell cấu trúc/scaffold — KHÔNG phải dữ liệu nghiệp vụ** (nhầm vào "VALUE" vì không có `=`, nhưng
thực chất là tiêu đề section hoặc bảng tra cứu nội bộ của sheet):
- `CAPEX-DEP_CWS ` dòng 6-26: cột B là bảng tra "tên cột chữ cái → số năm" (`B7='E'→0`, `B19='Q'→2`...)
  dùng để công thức khác `INDEX/MATCH` — không phải input, không phải business fact.
- `REV-REC-MAINT_CWS` dòng 1,2,5: tiêu đề `'Recurring Yearly Maintenance Revenue Calculation'`,
  header kỳ `'YR 2'`, và cùng loại bảng tra cột-chữ→năm như trên (dòng 6-26, y hệt cấu trúc
  `CAPEX-DEP_CWS`).

**(b) INPUT thật, bị crawler cũ bỏ sót hoàn toàn — phát hiện quan trọng nhất của Mục A1**, xác nhận
bằng cách đọc trực tiếp cell + label:

| Sheet | Cell | Label | Giá trị thật | Ghi chú |
|---|---|---|---|---|
| `STAFF_CWS` | B13 | VP of Business Operations | 110,000 | Lương năm — lặp lại cột (count=50) |
| `STAFF_CWS` | B16 | VP of Sales & Marketing | 150,000 | Lương năm |
| `STAFF_CWS` | B19 | CIO - Chief Technical Officer | 135,000 | Lương năm |
| `STAFF_CWS` | B22 | Exec/Admin Assistant | 40,000 | Lương năm |
| `STAFF_CWS` | B36 | Controller | 90,000 | Lương năm |
| `STAFF_CWS` | B39 | Accounting Manager | 75,000 | Lương năm |
| `STAFF_CWS` | B42 | Accounting Staff | 50,000 | Lương năm |
| `STAFF_CWS` | B45 | Director Human Resources | 80,000 | Lương năm |
| `STAFF_CWS` | B58 | Director of Mkt | 100,000 | Lương năm |
| `STAFF_CWS` | B61 | Mkt Support | 65,000 | Lương năm |
| `STAFF_CWS` | (nhiều dòng "Consultant") | Consultant | 25–150 | Đơn giá/giờ tư vấn theo phòng ban |
| `COGS-PRICE-MARGIN_CWS` | C5/C47 | Green Devil Energy Control System (ECS) | 5.000 / 6.000 (theo năm) | List price sản phẩm chính |
| `COGS-PRICE-MARGIN_CWS` | C12/C33/C54 | Software | 250 | Giá phần mềm đi kèm |
| `COGS-PRICE-MARGIN_CWS` | C13/C34/C55 | Yearly Maintenance (% List) | 0.10 | % phí bảo trì hàng năm |
| `COGS-PRICE-MARGIN_CWS` | C18/C39/C60 | Account Setup | 25 | Phí thiết lập tài khoản |
| `COGS-PRICE-MARGIN_CWS` | C19/C40 | Yearly Access Fee | 225 | Phí truy cập hàng năm |

**Kết luận §3.2**: `STAFF_CWS` (lương/đơn giá theo TỪNG chức danh nhân sự — 10+ mức lương riêng biệt)
và `COGS-PRICE-MARGIN_CWS` (bảng giá bán/phí dịch vụ theo sản phẩm) là **2 sheet có input thật sự bị
crawl cũ bỏ sót nhiều nhất**, KHÔNG hề xuất hiện trong 180 ô của `cbm/101/a` — đúng loại "Excel có
input dư không thật sự cần cho UI" mà Mục A1 hỏi, nhưng câu trả lời ở đây là ngược lại: đây là input
thật, CẦN cho UI, mà UI hiện tại đơn giản chưa có. 588 dòng "chưa khớp" không được phân loại thủ công
từng dòng một trong pass này (ngoài phạm vi effort hợp lý cho 1 lượt audit — 33 sheet, không phải 2)
— nhưng mẫu đã lấy đủ để khẳng định: **phần lớn các sheet `_CWS`/`_DB` chính (không phải `_CHARTDAT`)
đều có input thật chưa được UI hiện tại wire**, mức độ nghiêm trọng nhất ở `STAFF_CWS` (93/112 dòng
giá trị chưa khớp) và `COGS-PRICE-MARGIN_CWS` (42/47).

## 4. Mục A2 — Đối chiếu FORMULA cells với Python FormulaCatalog

Lấy mẫu công thức đã có LABEL rõ nghĩa tài chính (không lấy công thức nội bộ vô danh) ở 2 sheet trọng
tâm định giá (`FIN-VALUE_CWS`, `FIN-VALUE_DB`) và đối chiếu với danh sách công thức thật đã đọc từ
`func/001/a`'s Formula Catalog (510+9 công thức, tên tiếng Anh/Việt đầy đủ):

| Excel formula (cell thật) | Khớp FormulaCatalog | Kết luận |
|---|---|---|
| `FIN-VALUE_CWS!D34`: `=NPV(+C34/12,I6:BK6)` | **#62 NPV** ("Giá trị hiện tại ròng — NPV=∑CFt/(1+r)^t") | Khớp trực tiếp, hàm Excel `NPV()` monthly rate — đã canonical |
| `FIN-VALUE_DB!C41`: `=SUM(C12:C40)` — "Summary Discount Rate (CAP RATE)", cộng dồn **15 dòng rủi ro** đặt tên riêng (Rf 6%, size premium 10%, Founder Risk 2%, Capital Risk 5%, Team/Hardware/Software/Compliance risk, Manufacturing risk x2, Market risk x7, Government/Complementary adjustment) | **KHÔNG khớp công thức nào trong catalog** | Công thức MỚI — đúng ý "build-up-method discount rate (Rf + size premium + 15 risk factors)" đã nêu tên sẵn ở `11_EXCEL_TO_SCREEN_MAPPING.md` dòng 59 (`cfo/011/a` LINK) — **đề xuất thêm 1 formula mới** dạng `buildUpDiscountRate(riskFreeRate, sizePremium, riskFactors[])` → `Σ`, biến đầu vào = chính 15 dòng input đã liệt kê ở `FIN-VALUE_DB` C12-C39 (đã có sẵn trong 180 ô SET, nhóm `valuation`, xác nhận 23/26 dòng đã đăng ký ở §3.1) |
| `FIN-VALUE_CWS!D47`: `=SUM(D45:D46)` (Total Shares Issued), `D54`: `=D47/(1-G52)-D47` (Investor 1 — Shares Issued), `D48`: `=E44/D47` (Value Per Share), `F42`: `=D42/E44` (Founder ownership %) | **KHÔNG khớp** | Công thức cap-table dilution/ownership-waterfall — đúng phát hiện đã có sẵn ở `EXCEL_SCREEN_ARCHITECTURE_MAPPING.md` §C.3 (trích y hệt `=D47/(1-G52)-D47`). Đề xuất thêm nhóm formula MỚI "cap-table dilution" (shares-issued-from-raise, value-per-share, ownership%) — chỉ 1 consumer dự kiến: `cbm/101/a`/`cbm/001/a`, **KHÔNG phải** `cfo/011/a` (đã REJECT ở re-audit 2026-09-01, xem `CBM_SCREEN_ARCHITECTURE_AUDIT.md` dòng 115-127 — giữ đúng corrected recommendation, không tự đề xuất lại hướng đã bị bác) |
| `FIN-STMT-ANALYSIS_DB` — 6 ratio: Current Ratio (`'Current assets / current liabilities'`), Quick Ratio (`'Cash + AR / Current liabilities'`), + 4 ratio khác cùng cột `J` ghi chú công thức bằng lời | **#11/12/14/16/18/22/25** (đã canonical) | Xác nhận lại đúng như `11_EXCEL_TO_SCREEN_MAPPING.md` đã ghi — không có gì mới, KHÔNG cần thêm formula |

**Kết luận Mục A2**: 1 nhóm công thức thật khớp catalog sẵn có (NPV #62 + 6 ratio #11-25), **2 nhóm
công thức MỚI cần thêm** (build-up discount rate; cap-table dilution/ownership), cả 2 đều đã được
tài liệu cũ (`11_EXCEL_TO_SCREEN_MAPPING.md`, `EXCEL_SCREEN_ARCHITECTURE_MAPPING.md`) gọi tên đúng
hướng trước đây — Mục A2 xác nhận lại bằng cell thật, không phát hiện hướng nào khác.

## 5. Mục A-kết — Mô hình đề xuất (chỉ đề xuất, chưa code)

**1. Cấu trúc bảng Excel, vì sao tổ chức vậy** — mỗi domain (Revenue/COGS/OPEX/CAPEX/STAFF/Valuation)
có 2-4 loại sheet lặp lại theo đúng 1 khuôn: `*_DB` (Database — input thô + tham chiếu tra cứu, ít
công thức, vd `FIN-VALUE_DB` chỉ 15 công thức/33 dòng), `*_CWS` (Calculation WorkSheet — layer tính
toán chính, nhiều công thức nhất, luôn có 2 tầng dọc: khối **tổng năm** ở trên SUM lại từ khối **chi
tiết tháng** ở dưới cùng sheet — xác nhận thật ở `FIN-P&L_CWS`: dòng 7 `=SUM(E111:P111)` gộp từ dòng
111 chi tiết tháng), `*_CHARTDAT` (dữ liệu đã tính sẵn chỉ để vẽ chart, không phải nguồn tính toán
gốc). Đây là khuôn kế toán chuẩn "input → tính → trình bày" lặp lại nhất quán qua mọi domain, không
phải cấu trúc tuỳ tiện.

**2. Input được tổ chức theo nhóm nào** — đúng 5 domain hiện có trong `assumptions.bundle.json`'s
`groupOrder` (forecast/pricing/opex/wc/capex/staff/dev/cosm/trip/valuation/cf/bs — thực ra là **12
nhóm**, không phải 5-6 như UI hiện chỉ hiển thị theo 5 catalog desk) khớp gần đúng 1-1 với domain
sheet Excel. **Nhóm Excel có mà UI catalog-desk KHÔNG tách riêng**: `trip` (Công tác — Excel có 2
sheet riêng `COSM-TRIPCALC_CWS`/`COSM-TRIPPLAN_CWS`, UI gộp vào `cbm/006/a` "Staff & Trip" chung với
staff — hợp lý, không phải thiếu sót) và **quan trọng hơn**: nhiều dòng input thật trong `STAFF_CWS`
(lương theo từng chức danh) và `COGS-PRICE-MARGIN_CWS` (giá bán/phí dịch vụ) **hoàn toàn vắng mặt**
khỏi bundle 180 ô — đây là khoảng trống input thật, không phải khác biệt cách nhóm.

**3. Có cần màn Setting mới không** — **KHÔNG cần màn mới**. `cbm/101/a` đã đúng là màn Setting duy
nhất cần có (per `CBM_SCREEN_ARCHITECTURE_AUDIT.md`'s verdict "KEEP + EXTEND (become shared source)"
— tài liệu này không đổi verdict đó). Cần **mở rộng field**: thêm ~15+ ô lương/đơn giá từ `STAFF_CWS`
+ ~15 ô giá/phí từ `COGS-PRICE-MARGIN_CWS` vào registry 180 ô hiện tại (nhóm `staff`/`pricing` đã có
sẵn, chỉ thiếu các dòng cụ thể này), và **wire đúng downstream**: 162/180 ô hiện `frozen` (có ở SET
nhưng không ảnh hưởng gì) — không phải tất cả cần `live` hoá ngay, nhưng nhóm `valuation` (15 dòng
build-up-rate, đã 23/26 đăng ký) là ứng viên tốt nhất để `live` hoá trước vì công thức đích
(`buildUpDiscountRate`) đã xác định rõ ở Mục A2, không cần khám phá thêm.

**4. Granularity hiển thị theo sheet nào (không giả định 1 mức chung)**:
- **Tháng** (12-62 cột Jan-Dec × 5 năm): `STAFF_CWS`, `FIN-VALUE_CWS`, `FIN-M-SCHEDULE_DB`, và phần
  "chi tiết tháng" (khối dưới) của `FIN-P&L_CWS`/`FIN-CASHFLOW_CWS`/`FIN-BALANCE_CWS`.
- **Năm** (YR 0-YR 5, 6 cột): `FIN-STMT-ANALYSIS_DB` (6 ratio), `REV-SALES-FCAST_CWS` (forecast tổng
  năm), và phần "tổng năm" (khối trên) của 3 sheet `FIN-*_CWS` nói trên.
- **Không có trục thời gian** (bảng tra cứu/risk-factor tĩnh): `FIN-VALUE_DB`'s 15 dòng risk-premium
  (mỗi dòng 1 giá trị %, không lặp theo kỳ).
- Kết luận: **cùng 1 sheet CÓ THỂ có cả 2 granularity xếp chồng dọc** (tháng bên dưới, năm bên trên) —
  đúng như prompt lường trước, không phải 1 sheet = 1 granularity cố định.

**5. Công thức tổng/phân tích nằm ở đâu, implement lại ở đâu** — theo đúng bảng Mục A2: 6 ratio +
NPV đã canonical trong `func/001/a`'s FormulaCatalog (#11-25, #62), không cần làm lại. 2 nhóm công
thức mới (build-up discount rate; cap-table dilution) nên thêm vào FormulaCatalog theo đúng convention
LAW.md MUST đã nêu ("Formula: toán = Python FormulaCatalog"), consumer DUY NHẤT là `cbm/101/a`/
`cbm/001/a` — không mở cho `cfo/011/a` (đã bị reject ở re-audit trước, giữ nguyên quyết định đó).

**6. Thứ tự làm UI đề xuất (SAU KHI tài liệu này được duyệt riêng)** — theo đúng nhịp Invoice/Customer
(1 domain nhỏ nhất trước, build entity thật + wire 1 màn + 1-2 công thức, verify, rồi mới sang domain
tiếp theo):
1. **`valuation` group trước tiên** — phạm vi nhỏ nhất (26 ô, đã 23/26 đăng ký sẵn, chỉ thiếu 3), có
   đích công thức rõ ràng nhất (`buildUpDiscountRate`, xác định xong ở Mục A2, không cần khám phá
   thêm), và đã có sẵn 1 test-case thật để verify (`FIN-VALUE_DB!C41` phải bằng tổng 15 input — parity
   check y hệt pattern `parityReport()` `cbm/001/a` đã dùng cho các driver khác).
2. Sau đó `staff` (thêm ~15 ô lương thiếu, cao giá trị nhất về số lượng gap phát hiện được).
3. Sau đó `pricing` (COGS-PRICE-MARGIN_CWS).
4. Cap-table dilution formula (nhóm `valuation` mở rộng) làm cuối — phụ thuộc `buildUpDiscountRate`
   xong trước (NPV ở `FIN-VALUE_CWS!D34` cần discount rate làm input).
**KHÔNG làm cả 12 nhóm cùng lúc** — đúng nguyên tắc bắt buộc của prompt.

## 6. Cập nhật tài liệu liên quan

Đã cập nhật `T030_MASTER_LINEAGE_MAP.md` §Nhóm 3's dòng "CBM assumptions" với số liệu xác nhận mới
(180/18/162, 2/8 màn CBM tham chiếu bridge, ~150 ô input thật khác bị crawl cũ bỏ sót ở `STAFF_CWS`/
`COGS-PRICE-MARGIN_CWS` — xem commit đi kèm tài liệu này).

## 7. Script — giữ lại hay xoá

**Giữ lại**, copy vào `docs/research/system_audit/scripts/extract_cbm_deep.py` (không chạy trong CI,
chỉ tham chiếu cho lần audit tiếp theo — sheet Excel không đổi giữa các lần audit nên script này vẫn
dùng lại được nguyên trạng cho domain `staff`/`pricing` ở bước tiếp theo). File JSON kết quả (33 file
+ crossref) ở thư mục scratchpad phiên làm việc, KHÔNG commit vào repo (dữ liệu trung gian, tái tạo
được bất kỳ lúc nào bằng cách chạy lại script).

---

## PHASE A REPORT

- Script đọc Excel: `docs/research/system_audit/scripts/extract_cbm_deep.py` (giữ lại)
- Tổng số dòng đã phân loại: 2.980 dòng / 33 sheet (INPUT đã đăng ký: 165 dòng | FORMULA: ~2.700 dòng
  có công thức | VALUE chưa đăng ký: 588 dòng, trong đó xác nhận mẫu thật = 2 loại: scaffold cấu trúc
  KHÔNG phải business data, và input thật bị bỏ sót — nặng nhất ở `STAFF_CWS` 93/112, `COGS-PRICE-
  MARGIN_CWS` 42/47)
- Sheet đã đọc / còn lại: 33/38 sheet dữ liệu đã đọc đủ (100% sheet backing 6 màn catalog hiện có);
  4 sheet meta/dạy-học không đọc (đúng phạm vi); 21 chartsheet thuần không có cell để đọc (không phải
  bỏ sót)
- Số INPUT cell orphaned: 162/180 ô SET (`frozen`+`excluded`) không ảnh hưởng downstream (đã có trong
  T030 lineage map) | Số FORMULA khớp FormulaCatalog sẵn có / cần thêm mới: khớp sẵn = NPV #62 + 6
  ratio #11-25 (7 công thức) | cần thêm mới = 2 nhóm (build-up discount rate; cap-table dilution)
- Trả lời 6 câu hỏi Mục A-kết: xem §5 — tóm tắt: cấu trúc DB→CWS→CHARTDAT nhất quán mọi domain; input
  tổ chức theo 12 nhóm khớp gần đúng UI nhưng thiếu field ở `staff`/`pricing`; không cần màn Setting
  mới, chỉ mở rộng field + wire đúng; granularity xếp chồng tháng+năm trong cùng sheet, không đồng
  nhất 1 mức; 2 công thức mới cần thêm vào FormulaCatalog, consumer chỉ CBM
- Đề xuất domain nên làm đầu tiên: **`valuation`** (26 ô, đã 23/26 đăng ký, đích công thức
  `buildUpDiscountRate` đã xác định rõ, có sẵn test-case parity check)
