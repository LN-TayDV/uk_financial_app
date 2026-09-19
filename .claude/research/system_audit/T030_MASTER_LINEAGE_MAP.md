# T-030 — Master Lineage Map: Setting → Dữ liệu → Phân tích

**Read-only audit. No code changed.** Gộp và RE-VERIFY (không copy nguyên) mọi category dữ liệu đã
biết từ T-024/T-026/T-027, đối chiếu với sửa đổi của T-029, cộng phát hiện thêm khi đọc lại toàn bộ
`view/` (66 màn, không chỉ 18 màn Setting). Mọi ô "downstream consumer" dưới đây đã grep xuyên suốt
`uk.fn/fn.web/nts.uk.fn.web/src/main/webapp/view/` và trích `file:dòng` thật — không có ô nào ghi
"có dùng" chỉ vì thấy comment `// TODO BE:` hay `// khớp CHÍNH XÁC`.

**Phát hiện tổng quát quan trọng nhất của Phase 1**: mọi comment dạng *"PHẢI khớp fn-X"* /
*"CANONICAL — đồng bộ với fn-X"* / *"khớp CHÍNH XÁC"* tìm thấy trong repo (hàng chục instance, trải
khắp cfo/cf/data/sys) đều là **kỷ luật đồng bộ bằng tay giữa người viết code, không phải kết nối code
thật** — không một trường hợp nào trong toàn bộ audit này có `import` thật giữa 2 file được cho là
"khớp nhau". Một số trường hợp đã **lệch nhau thật** (xem category #5 Chế độ kế toán) dù comment vẫn
khẳng định khớp.

## Mục A — Bảng lineage tổng hợp

### Nhóm 1 — Real backend, có consumer thật (2 category)

| Category | Field + Đơn vị | Canonical owner | Persistence | Mọi nơi xuất hiện | Downstream consumer đã VERIFY thật | Verdict |
|---|---|---|---|---|---|---|
| **Customer** | id·name·creditLimit(₫)·paymentTermDays(ngày)·earlyPaymentDiscountPercent(%)·alertThresholdPercent(%) | `apar/101/a` (KH rows), backend `func.app.customer` (T-025) | Real (Django JSON-file store) | `apar/101/a` (owner), `apar/001/a`, `data/004/a` (chỉ đọc `Invoice.customerName` chuỗi thô, KHÔNG join Customer.id) | **`apar/001/a/apar001.a.vm.ts:35,331`** — import `customerApi`, `fetchCustomers()` → `customersByName` → `buildArRows()` tính `hanMucTinDung`/`vuotNguongCanhBao`. Không tìm thêm consumer nào khác dù grep toàn `view/`. | Giữ — real, có consumer thật, nhưng `data/004/a` là gap còn lại (customerName chưa FK sang Customer) |
| **Invoice** | id·customerName·issueDate·dueDate·amount(₫)·currency·status | `apar/004/a` (+`/b`), backend `func.app.invoice` (T-020) | Real | `apar/004/a` (owner), `apar/001/a`, `data/004/a` | **`apar/001/a/apar001.a.vm.ts:34,330`** và **`data/004/a/data004.a.vm.ts:21,190`** — cả hai import `invoiceApi.fetchInvoices()` thật. Grep toàn `view/` xác nhận KHÔNG có consumer nào khác (`cf/002/a`, `home/001/a`, mọi `cfo/*` đều không import `invoice-api`). | Giữ — 1 trong 2 category có propagation thật xuyên nhiều màn trong toàn hệ thống |

### Nhóm 2 — Real backend, ORPHANED (5 category, backend thật nhưng 0 consumer ngoài owner)

| Category | Owner | Persistence | Verdict |
|---|---|---|---|
| **SbizStore Unit/Category** | `sbiz/003/a` | Real (`func.ws.sbiz`) | ORPHANED — 0 consumer ngoài `sbiz/*` |
| **SbizStore Material** | `sbiz/004/a` | Real | ORPHANED |
| **SbizStore Supplier/Channel** | `sbiz/005/a` | Real | ORPHANED |
| **SbizBusiness (hồ sơ DN)** | `sbiz/002/a` | Real | ORPHANED (0 consumer, kể cả `sys/101/a` không đọc) |
| **Model Run / Quantification** | `func/002/a` | Real (`econometrics-api`) | ORPHANED — kể cả `home/001/a` KHÔNG hiển thị kết quả model run |
| **Governance certification** | `gov/001/a` | Real (`governance-api` → `InsightService`) | **ORPHANED 100%** — xem ghi chú đặc biệt bên dưới |

**Ghi chú đặc biệt — Governance certification**: đây là phát hiện quan trọng nhất Nhóm 2. `home/001/a`
và MỌI màn `data/*` (001-004) đều có 1 field `certificationBadge`/`certStatus` TRÔNG NHƯ đang hiển thị
trạng thái chốt số thật — nhưng grep xác nhận cả 5 file này (`home/001/a`, `data/001-004/a`) đều
hard-code literal `'Nháp'`, KHÔNG import `governance-api.ts` hay `insight-api.ts`. Ngoài ra tồn tại
1 file chết hoàn toàn: `_shared/insight-api.ts` (client thứ 2, riêng biệt, cùng gọi
`ctx/func/insight/*`) — grep xác nhận **0 nơi import file này** trong toàn bộ `view/`, tự nhận trong
comment là "stub tầng App, chưa Dom/Infra".

### Nhóm 3 — localStorage, CÓ consumer thật (2 category — điểm sáng hiếm hoi)

| Category | Owner/bridge | Consumer thật | Verdict |
|---|---|---|---|
| **Product cost inputs** | `sbiz/sbiz-products.ts` (key `sbiz001.products.v1`), ghi bởi `sbiz/001/a` | **`sbiz/009/a/sbiz009.a.vm.ts:26,63,153`** — import thật `loadProducts` | Giữ, hoạt động đúng thiết kế. `sbiz/004/a` (Material) không đọc — hợp lý vì khác domain |
| **CBM assumptions** | `cbm/cbm-assumptions-bridge.ts` (key `cbm101.assumptions.v1`), ghi bởi `cbm/101/a` | **`cbm/001/a/cbm001.a.vm.ts:6`** — import thật `loadAssumptionValues`/`liveInputPatchFromAssumptions` | Giữ. Xác nhận `grep` lại (T-033 Phase A): đúng 2/8 màn CBM (`001`,`101`) tham chiếu bridge; 6 màn còn lại (`000`,`002-006`) import thẳng `cbm-catalog.ts` (JSON tĩnh), 0 tham chiếu bridge. Của 180 ô SET: 18 `live` (đều khớp đúng địa chỉ cell), 162 `frozen`/`excluded` = ORPHANED thật (có ở SET, downstream không đọc). **Phát hiện mới, nghiêm trọng hơn**: đọc lại trực tiếp Excel gốc (không dùng JSON đã crawl) cho thấy hàng chục cell INPUT thật (lương từng chức danh ở `STAFF_CWS`, giá bán/phí dịch vụ ở `COGS-PRICE-MARGIN_CWS`) **hoàn toàn vắng mặt** khỏi 180 ô — không phải "đã đăng ký nhưng chưa wire", mà là "chưa từng được crawl". Chi tiết: `T033_PHASE_A_CBM_EXCEL_MODEL.md` |

### Nhóm 4 — Real backend nhưng propagation "advisory" không đồng nhất (1 category, đính chính T-024)

| Category | Owner | Ghi chú |
|---|---|---|
| **Formula Catalog (Formula Evaluate #62-90)** | `func/001/a`, client `finance-formula-api.ts` | Tiêu thụ THẬT và RỘNG: `apar/001,002/a`, `cbm/005/a`, `cfo/001-009,101/a`, `home/001/a`, `sbiz/009/a` đều import+gọi `postFormulaEvaluate` thật. **Đính chính T-024**: nhận định "advisory only, luôn discard ngoài ±0.05pp" KHÔNG còn đúng toàn bộ — `cfo/002/a/cfo002.a.vm.ts:264-266` (Merton PD), `cbm/005/a/cbm005.a.vm.ts:54-57`, `apar/002/a/apar002.a.vm.ts:287-296` (DPO) đều nhận giá trị API **vô điều kiện**, không so ngưỡng đóng băng. Chỉ `cfo/007/a`, `home/001/a` còn giữ pattern tolerance-gate cũ. `cfo/003/a`, `cfo/007/a` không hề gọi formula #88 (WACC) dù có hằng số WACC riêng. |

### Nhóm 5 — Mock 100%, KHÔNG có consumer code thật (tất cả comment "khớp X" đều KHÔNG phải import)

| Category | Field/Đơn vị chính | Canonical owner đề xuất | Mọi nơi xuất hiện (đã re-verify) | Verdict |
|---|---|---|---|---|
| **NCC (Đối tác AP, apar-side)** | doiTac·hanMucTinDung(₫)·chietKhauThanhToanSom(%) | `apar/101/a` (`PARTNERS_NCC_MOCK`) | `apar/101/a` (owner) + `apar/002/a` (`AP_INVOICES`/`CK_SOM_PERCENT` — bản sao độc lập, comment "Khớp CHÍNH XÁC" nhưng KHÔNG import) | Cần quyết định gộp — 2 bản sao |
| **TCTD/Ngân hàng** | tenTCTD/tenNganHang + field mở rộng theo use-case | Chưa có, đề xuất `cf/101/a` (đã READY layout, T-029) | **11 màn độc lập** (mở rộng từ 5-6 đã biết): `cf/101/a`, `cf/103/a`, `cfo/102/a`, `cfo/103/a`, `cfo/005/a` (6 field, hình dạng thứ 6, KHÔNG khớp `cfo/103/a` dù comment nói "đồng bộ tuyệt đối"), `sys/103/a`, `cf/001/a` (`MOCK_ACCOUNTS` — TRÙNG TÊN biến với `cf/101/a` nhưng khác file/interface), `cf/004/a`, `cfo/002/a`, `data/003/a` (`ACCOUNTS`, comment "dùng LẠI đúng MOCK_ACCOUNTS của cf/001/a" — KHÔNG có import, chỉ có link thật duy nhất là 1 dòng `import {Cf001A} from '../../../cf/001/a/cf001.a.vm'` trong **file test** `data003.a.vm.test.ts:13` — không tính vì không phải production code), `data/005/a` | **Trùng lặp nặng nhất hệ thống** — 11 bảng mock độc lập, cần canonical hoá theo use-case, không phải 1 bảng phẳng |
| **Thuế suất mô hình (20%)** | thueSuatTNDN(%) | `sys/102/a` (`Sys102TaxYearRow[]`) | owner + `cfo/001/a`, `cfo/003/a`, `cfo/004/a` (đều `const THUE_SUAT_TNDN=20`), `cfo/006/a` (`taxRate:0.2` literal), `data/002/a` (2 chỗ hiển thị "20%" hard-code) | **6 bản sao độc lập**, tất cả tự nhận "khớp fn-sys-102" qua comment, 0 import thật |
| **Chế độ kế toán/BCTC (regime)** | cheDoKeToan | `sys/101/a` (`MOCK_COMPANY.cheDoKeToan='TT200'`) | owner + `cf/003/a` (`'TT200/2014/TT-BTC'`), `data/001/a`, `data/002/a`, `data/102/a` (3 màn này đều `'TT99/2025/TT-BTC'`) | **5 bản sao — VÀ LỆCH NHAU THẬT**: `cf/003/a` dùng TT200/2014 trong khi 3 màn data/* dùng TT99/2025, còn `sys/101/a` chính chủ lại dùng bare 'TT200' khác format cả hai — bằng chứng trực tiếp của drift do đồng bộ tay, ưu tiên cao để gộp |
| **Chỉ tiêu BCTC/biến công thức/mapping (field-code)** | DT·LNST·EBIT·TS·VCSH·... (20 mã ở data/002) | Đề xuất `data/002/a`'s `FLAT_META` (hiện KHÔNG export) | `data/002/a` (owner, local-only, 20 mã) + **`data/002/a/data002.a.matrix.ts`** (867 dòng, **EXPORT `FLAT_META`/`PERIOD_VALUES` riêng, trùng nội dung, nhưng 0 nơi import kể cả chính `data002.a.vm.ts` — dead code orphaned hoàn toàn**) + `form/101/a` (14 mã, quy ước đặt tên KHÁC — `{CA}`/`{Tien}` không khớp `TS_NHANH`/`TIEN`) + `data/102/a` (16/20 mã, cùng quy ước data002) + `apar/003/a` (8 quý tự tạo, chỉ 2/8 dòng tự nhận "khớp", 6 dòng còn lại tự nhận là filler minh hoạ) | 4 nơi độc lập + 1 file dead-code orphaned — cần dọn trước khi canonical hoá |
| **Kỳ phân tích/Period** | periodId (quý/năm, hình dạng khác nhau) | Chưa có "period spine" thật | **8 hình dạng độc lập** (tăng từ 5 đã biết): `sys/105/a` (quý+badge, tự nhận "KHÔNG đẩy periodId sang HOME/CFO"), `cfo/101/a` (quý, lịch sử CAPM), `cfo/103/a` (năm, roadmap), `sys/102/a` (năm ±2 quanh `new Date().getFullYear()` — dùng ngày hệ thống thật, khác hẳn `cfo/103/a`'s hardcode 2026), `data/001/a` (10 quý, spine gốc), `data/006/a` (copy tay y hệt data/001/a's spine, tự nhận "TÁI DÙNG"), `data/002/a`'s `data002.a.matrix.ts` (`SPINE_QUARTERS` + engine tính theo periodId riêng), **`gov/001/a`** (copy tay cùng spine data/001, NHƯNG là màn DUY NHẤT trong nhóm có backend thật — `governance-api.ts` gọi `InsightService` real) | 7/8 mock độc lập + 1 (`gov/001/a`) real backend riêng biệt — xung đột granularity, cần quyết định kiến trúc trước khi gộp |
| **Doanh nghiệp (khái niệm, không phải category kỹ thuật)** | — | `sys/101/a` (mock) vs `sbiz/002/a` (real) | Cả hai đều ORPHANED (0 consumer chéo) — xem Nhóm 2 | Không đề xuất gộp (khác domain, đã xác nhận qua T-026/T-027) |
| **Kênh nạp dữ liệu** | kenhNap | `data/101/a` | owner only | ORPHANED |
| **Vai trò/Phân quyền màn hình** | PermissionLevel × 8 module × 4 role | `sys/104/a` | owner only | **ORPHANED, xác nhận 0 enforcement ở BẤT KỲ đâu** — không route guard, không v-if theo role trong toàn bộ 66 màn |
| **Ngưỡng stale & cảnh báo** | soNgayStale* | `data/103/a` | owner only — `data/001/a`, `data/003/a` tự set literal `'Stale'` KHÔNG tính từ ngưỡng này | ORPHANED (as value-dependency) |
| **Ngưỡng tập trung kinh tế VB-15** | 5 field (%, ₫, ngày) | `cfo/104/a` | owner + `cfo/006/a` (5 const độc lập y hệt số, dùng thật cho `vuotThiPhan` v.v. tại `cfo006.a.vm.ts:107-110`, comment "PHẢI khớp" nhưng KHÔNG import) | 1 bản sao, giá trị đang khớp NHƯNG bằng convention không phải code |
| **Covenant tín dụng** | icrToiThieu·dscrToiThieu·noTrenEBITDAToiDa | `cfo/102/a` | owner + `cfo/002/a` (const độc lập, `ICR_TOI_THIEU=3.0` v.v., dùng thật trong màn đó) | 1 bản sao |
| **Kịch bản dự báo dòng tiền** | heSoGiamDoanhThu... | `cf/102/a` | owner + `cf/002/a` (**KHÔNG CẢ tên biến cũng không khớp** — tự tạo `SCENARIO_LABELS`/`SCENARIO_FACTORS` riêng, chỉ đồng bộ TÊN 3 kịch bản bằng tay) | ORPHANED cho mục đích dữ liệu — chỉ có link điều hướng UI (`goToForecast()`/`goToScenarioSettings()`), không đọc field nào |
| **WACC/CAPM tham số** | rf·rmRf·beta·dv·rdPreTax → WACC 11.15% | `cfo/101/a` (`buildDefaultForm()`) | owner (0 import từ bất kỳ đâu) + **5 bản sao độc lập giá trị WACC=11.15%**: `cfo/001/a`, `cfo/003/a`(11.1 làm tròn khác), `cfo/004/a`, `cfo/006/a`, `cfo/007/a` — trong đó `cfo/001/a`/`cfo/004/a`/`cfo/006/a` còn gọi formula-evaluate #88 thật để đối chiếu (không phải đọc từ cfo/101/a), `cfo/003/a`/`cfo/007/a` hoàn toàn không gọi API nào cho WACC | **Số bị trùng lặp nhiều nhất hệ thống (6 nơi)** — nhưng khác TCTD ở chỗ 3/6 nơi CÓ verify qua Formula API thật (không đọc trực tiếp từ nhau, nhưng ít nhất có 1 nguồn tính toán chung ở tầng backend) |
| **Ngôn ngữ & định dạng** | donViTienMacDinh | `sys/106/a` | owner only — mọi hàm `fmtMoney` trong `sbiz-format.ts`/`cbm-format.ts`/`finance-formula-api.ts` đều hard-code `'vi-VN'`/`₫` riêng | **ORPHANED, 100% cosmetic** — màn Setting này hiện không điều khiển bất kỳ định dạng số nào trong app |
| **TK ngân hàng mặc định (stub)** | taiKhoanMacDinh | `sys/103/a` | Xác nhận VẪN độc lập với `cf/101/a` sau T-029 (T-029 chỉ đổi layout, không đổi data) | Gap nhỏ nhất, dễ nối nhất trong category TCTD |

## Mục B — Đối chiếu 18 màn Setting: LAW.md + Downstream

*(Đọc `.claude/LAW.md` toàn bộ trước Mục này — SSOT sống duy nhất, thay thế mọi file constitution cũ.
Nguồn LAW.md compliance dưới đây từ 1 lượt đọc code trực tiếp riêng, không suy đoán.)*

### apar/101/a
- Input field cần có: KH (Customer) đã đủ theo entity thật; NCC field khớp category "NCC" ở Mục A.
- Đơn vị hiển thị: **KHÔNG đúng LAW.md** — 4 field số (`hanMucTinDung`, `soNgayChoNo`, `chietKhauThanhToanSom`, `canhBaoDatPhanTram`) trong form chi tiết đều thiếu `symbol-char`, đơn vị chỉ nằm trong text label (index.vue:193-211). Master grid header thì ĐÚNG (`'Hạn mức (₫)'` v.v., không nhét chuỗi cell).
- UK layout: `:max-width="1400"` ✓. `nts-tab-panel direction="horizontal"` — **KHÔNG nằm trong whitelist MD ngang của LAW.md** (chỉ CFO-003/CFO-006 được phép). Native `<input list>+<datalist>` cho "Đối tác" thay vì component `nts-*` — sát ranh giới "Invent Vue chrome".
- Sau khi Lưu, giá trị đi đâu: KH → `apar/001/a` (real, đã verify — Mục A Nhóm 1). NCC → ORPHANED (Mục A Nhóm 5).
- Vi phạm dư thừa: category NCC trùng với `apar/002/a`'s `AP_INVOICES`/`CK_SOM_PERCENT` (bản sao độc lập).

### cf/101/a
- Input field: TCTD/Bank category — đã đủ field cho "tài khoản vận hành".
- Đơn vị: N/A — không có field số/đơn vị trong form.
- UK layout: `:max-width="1400"` ✓, B2 grid đúng chuẩn (label trái/control phải qua CSS grid), không anti-pattern.
- Sau khi Lưu: ORPHANED (Mục A Nhóm 5, TCTD category) — không màn nào đọc `MOCK_ACCOUNTS` của màn này.
- Vi phạm dư thừa: TCTD/Bank trùng ở **11 màn** — mức trùng lặp nặng nhất hệ thống (xem Mục A).

### cf/102/a
- Input field: Kịch bản CF — đủ field.
- Đơn vị: **KHÔNG đúng LAW.md** — `heSoGiamDoanhThu`(%), `soNgayTreThu`(ngày), `bienDongLaiSuat`(%) thiếu `symbol-char` (unit chỉ ở label); NGƯỢC LẠI 3 field còn lại (`nguongTienMatAnToan`, `nguongGoiYMillerOrr`, `nguongGoiYBaumol`) ĐÃ dùng `symbol-char="VND"` đúng chuẩn — cùng màn nhưng không nhất quán.
- UK layout: `:max-width="1400"` ✓, B2 đúng chuẩn.
- Sau khi Lưu: ORPHANED — `cf/002/a` không đọc field nào, chỉ đồng bộ TÊN 3 kịch bản bằng tay.
- Vi phạm dư thừa: category Kịch bản CF không trùng nơi khác về DATA, nhưng tên bị hand-sync với cf/002/a.

### cf/103/a
- Input field: TCTD (dạng phái sinh FX) — đủ field.
- Đơn vị: `bienDoGiaoDich`(%) thiếu `symbol-char`.
- UK layout: `:max-width="1400"` ✓, B2 grid đúng. `nts-tab-panel direction="horizontal"` — cùng vi phạm whitelist tabs như apar/101/a.
- Sau khi Lưu: ORPHANED (TCTD category, 1 trong 11 bản sao).
- Vi phạm dư thừa: TCTD/Bank, xem cf/101/a.

### cfo/101/a
- Input field: WACC/CAPM — đủ field.
- Đơn vị: **KHÔNG đúng LAW.md ở mức nghiêm trọng nhất trong 18 màn** — CAPM table's `nts-number-editor` không có `symbol-char` (đơn vị chỉ ở nhãn hàng, bảng bị transpose nên không có header cột thật mang đơn vị); RIÊNG 4 field "Trần chi phí lãi vay" là **vi phạm trực tiếp "CẤM span đơn vị ngoài editor"**: `index.vue:101,105,109,113-115` — `<span class="cfo101-a-readonly-value">{{ ... }} ₫</span>`.
- UK layout: **THIẾU `:max-width` prop** — chỉ có CSS `max-width:1400px`, không phải prop tường minh (khác 12/18 màn khác đã dùng đúng prop). Card metric dùng `flex-wrap` tự chế thay vì công thức `calc((100% - 3*gap)/4)` của LAW.md.
- Sau khi Lưu: ORPHANED cho chính form CAPM (0 import), NHƯNG giá trị WACC=11.15% là **số bị trùng lặp nhiều nhất hệ thống** (5 bản sao ở cfo/001,003,004,006,007) dù không phải qua import.
- Vi phạm dư thừa: WACC/CAPM, xem Mục A.

### cfo/102/a
- Input field: Covenant — đủ field.
- Đơn vị: **KHÔNG đúng** — `icrToiThieu`/`noTrenEBITDAToiDa`/`dscrToiThieu`/`nguongCanhBao`/`tyLeTonThatVoNo` đều thiếu `symbol-char`. Card readonly "Ngưỡng pháp lý" cũng nhét đơn vị vào text (`≤ {{ }} lần`).
- UK layout: `:max-width="1400"` ✓, B2 đúng.
- Sau khi Lưu: ORPHANED cho form, nhưng giá trị bị `cfo/002/a` copy độc lập (Mục A).
- Vi phạm dư thừa: Covenant, 1 bản sao ở cfo/002/a.

### cfo/103/a
- Input field: TCTD (vốn+hạn mức) — đủ field.
- Đơn vị: **KHÔNG đúng, vi phạm rõ nhất "nhét chuỗi cell"** — cả roadmap table (`{{ row.tyLeHanMuc1KH }}%` trong span readonly) lẫn detail form (`vonTuCoNH` thiếu symbol-char, preview text nhét `₫` trực tiếp).
- UK layout: `:max-width="1400"` ✓, B2 đúng.
- Sau khi Lưu: ORPHANED (TCTD category).
- Vi phạm dư thừa: TCTD/Bank (11 nơi) + Kỳ phân tích (roadmap theo năm, 1 trong 8 hình dạng).

### cfo/104/a
- Input field: Ngưỡng VB-15 — đủ 5 field.
- Đơn vị: **KHÔNG đúng** — cả 5 `nts-number-editor` đều thiếu `symbol-char`.
- UK layout: **THIẾU `:max-width` prop** (cùng lỗi với cfo/101/a — chỉ CSS).
- Sau khi Lưu: ORPHANED cho form, giá trị bị `cfo/006/a` copy độc lập.
- Vi phạm dư thừa: Ngưỡng VB-15, 1 bản sao ở cfo/006/a.

### sys/101/a
- Input field: Company info + regime — đủ field, là canonical owner của category "Chế độ kế toán".
- Đơn vị: N/A thực chất (chỉ có field tháng, không phải đơn vị tiền/%).
- UK layout: `:max-width="720"` (đúng dải "Form SET hẹp" của fn-set, không phải 1400 — hợp lý vì đây không phải MD). B2 đúng chuẩn.
- Sau khi Lưu: ORPHANED cho chính field `cheDoKeToan` — nhưng giá trị **bị 4 màn khác copy độc lập VÀ LỆCH NHAU** (cf/003/a dùng TT200/2014, 3 màn data/* dùng TT99/2025, chính sys/101/a lại dùng bare 'TT200').
- Vi phạm dư thừa: Chế độ kế toán — ưu tiên CAO để gộp vì đã phát hiện lệch số liệu thật, không chỉ trùng lặp.

### sys/102/a
- Input field: Thuế suất — đủ field, canonical owner.
- Đơn vị: **KHÔNG đúng, vi phạm nặng** — bảng thuế suất theo năm không hề có ký hiệu % ở ĐÂU (kể cả header), cell readonly nhét `%` trực tiếp vào text.
- UK layout: `:max-width="900"` (dải hẹp phù hợp, không phải 1400).
- Sau khi Lưu: ORPHANED cho field chính nó, nhưng giá trị 20% bị 5 màn khác copy độc lập (cfo/001,003,004,006, data/002).
- Vi phạm dư thừa: Thuế suất (6 nơi tổng) — ưu tiên cao.

### sys/103/a
- Input field: stub chọn TK mặc định — đúng thiết kế, không thiếu/thừa.
- Đơn vị: N/A.
- UK layout: `:max-width="640"` phù hợp dải hẹp.
- Sau khi Lưu: giá trị chỉ dùng nội bộ màn này (stub), không có consumer khác — nhưng bản thân nó ĐÁNG LẼ nên đọc từ `cf/101/a` (chưa nối, xác nhận vẫn độc lập sau T-029).
- Vi phạm dư thừa: TCTD/Bank — đây là gap NHỎ NHẤT, dễ nối nhất trong toàn category 11 màn.

### sys/104/a
- Input field: ma trận quyền — đủ field.
- Đơn vị: N/A.
- UK layout: `:max-width="1000"` phù hợp cho ma trận.
- Sau khi Lưu: **ORPHANED, xác nhận 0 enforcement ở bất kỳ đâu trong 66 màn** — đây là phát hiện đáng chú ý nhất Mục B: 1 màn "phân quyền" hoàn chỉnh về UI nhưng không gate bất kỳ hành động nào trong toàn hệ thống.
- Vi phạm dư thừa: không có (category riêng, không trùng nơi khác).

### sys/105/a
- Input field: chọn kỳ hiện tại — đủ field.
- Đơn vị: N/A.
- UK layout: `:max-width="640"` phù hợp.
- Sau khi Lưu: ORPHANED — tự nhận trong code "KHÔNG đẩy periodId sang HOME/CFO thật".
- Vi phạm dư thừa: Kỳ phân tích (1 trong 8 hình dạng độc lập).

### sys/106/a
- Input field: ngôn ngữ/định dạng — đủ field (hầu hết readonly MVP-lock, chỉ 1 field sửa được).
- Đơn vị: N/A (field duy nhất sửa được là combo đơn vị tiền, không phải number+unit).
- UK layout: `:max-width="560"` phù hợp, hẹp nhất trong 18 màn.
- Sau khi Lưu: **ORPHANED, 100% cosmetic** — không hàm format nào trong toàn app đọc setting này.
- Vi phạm dư thừa: không trùng nơi khác, nhưng bản thân màn này vô nghĩa về mặt hệ thống (xem Mục C).

### form/101/a
- Input field: biến số công thức — đủ field.
- Đơn vị: N/A cho form (chỉ có 1 combo "Kiểu dữ liệu" liệt kê Tiền/% như metadata, không phải giá trị số thật cần đơn vị).
- UK layout: `:max-width="1400"` ✓, B2 đúng.
- Sau khi Lưu: ORPHANED — không import, chỉ đồng bộ TÊN mã biến bằng tay với `data/002/a` (quy ước đặt tên còn LỆCH: `{CA}` vs `TS_NHANH`).
- Vi phạm dư thừa: Chỉ tiêu BCTC/field-code — 1 trong 4 nơi độc lập + phát hiện thêm 1 file dead-code (`data002.a.matrix.ts`).

### data/101/a
- Input field: kênh nạp — đủ field.
- Đơn vị: N/A.
- UK layout: `:max-width="1400"` ✓, B2 đúng.
- Sau khi Lưu: ORPHANED.
- Vi phạm dư thừa: không có.

### data/102/a
- Input field: mapping chỉ tiêu — đủ field.
- Đơn vị: N/A (toàn field text/checkbox).
- UK layout: `:max-width="1400"` ✓. **Có B1 criteria strip đúng chuẩn** (`uk-app-criteria-strip`, `width:fit-content`) — 1 trong số ít màn Setting tuân thủ B1 rõ ràng. `nts-tab-panel direction="horizontal"` — vi phạm whitelist tabs như apar/101/a.
- Sau khi Lưu: ORPHANED cho mapping, nhưng field `cheDoKeToan` trong màn này là 1 trong 4 bản sao lệch nhau của category "Chế độ kế toán".
- Vi phạm dư thừa: Chỉ tiêu BCTC (mapping) + Chế độ kế toán, cả 2 category đều trùng lặp.

### data/103/a
- Input field: ngưỡng stale — đủ field.
- Đơn vị: **KHÔNG đúng** — cả 4 `nts-number-editor` thiếu `symbol-char`.
- UK layout: **THIẾU `:max-width` prop** (chỉ CSS, giống cfo/101/104). Phát hiện thêm: `data103.a.style.css:26-31` định nghĩa lại `.uk-app-value-cell` KHÔNG scope theo page class — rủi ro rò rỉ CSS sang màn khác, sát ranh giới MUST NOT của LAW.md.
- Sau khi Lưu: ORPHANED as value-dependency — `data/001/a`/`data/003/a` tự set "Stale" bằng literal, không đọc ngưỡng này.
- Vi phạm dư thừa: không có category trùng, nhưng chính nó không có tác dụng thật.

**Số màn Setting đã đối chiếu Mục B: 18/18.**

## Mục C — Ưu tiên lại (đề xuất thứ tự, KHÔNG code)

Xếp theo tiêu chí: downstream thật đã verify > real nhưng orphaned > mock nhiều nơi trùng > mock cô
lập 1 nơi.

1. **[Downstream thật] Customer/Invoice gap còn lại** — nối `data/004/a`'s `Invoice.customerName` sang
   FK thật với Customer.id. Rủi ro thấp, giá trị cao vì đây là 1 trong 2 category có propagation thật
   toàn hệ thống.
2. **[Mock trùng nặng nhất] TCTD/Ngân hàng — 11 màn**. Bắt đầu lát cắt nhỏ nhất đã có sẵn: xây
   `BankAccount` entity ở `cf/101/a` (đã READY layout) rồi nối `sys/103/a` (gap nhỏ nhất, tự nhận rõ
   trong code). KHÔNG cố gộp cả 11 màn cùng lúc — mỗi use-case (đối tác phái sinh, covenant, vốn/hạn
   mức, TK vận hành) cần field mở rộng riêng.
3. **[Mock trùng + LỆCH SỐ LIỆU THẬT] Chế độ kế toán/BCTC (regime)** — ưu tiên cao hơn các category
   mock khác vì đã phát hiện 2 GIÁ TRỊ KHÁC NHAU đang tồn tại song song (TT200/2014 vs TT99/2025) —
   đây không chỉ là trùng lặp, là rủi ro dữ liệu sai lệch thật nếu ai đó tin vào 1 trong 2 số.
4. **[Real nhưng orphaned, rủi ro cao] Governance certification** — không phải ưu tiên kỹ thuật đơn
   thuần: 5 màn (`home/001/a` + 4 màn `data/*`) đang HIỂN THỊ 1 badge trạng thái chốt số trông như
   thật (`certificationBadge`) nhưng luôn là `'Nháp'` cứng — rủi ro **gây hiểu nhầm cho người dùng
   cuối** rằng hệ thống đang theo dõi trạng thái chốt số thật khi thực chất không có kết nối nào.
   Đề xuất: hoặc nối thật vào `gov/001/a`'s `governance-api`, hoặc xoá badge để không gây hiểu nhầm.
5. **[Mock trùng, số bị nhân bản nhiều nhất] WACC/CAPM (6 nơi)** — độ ưu tiên trung bình vì đã có 3/6
   nơi verify qua Formula API thật (rủi ro drift thấp hơn TCTD/Chế độ kế toán).
6. **[Mock trùng] Thuế suất mô hình (6 nơi)** — cùng nhóm với Chế độ kế toán, nên gộp chung 1 gate vì
   cùng nguyên nhân gốc (CFO/DATA module chưa đọc SYS thật).
7. **[Mock trùng] Chỉ tiêu BCTC/field-code (4 nơi + 1 dead file)** — dọn file chết
   `data002.a.matrix.ts` trước (không cần quyết định gì, xoá an toàn), sau đó quyết định canonical
   owner cho field-code identity.
8. **[Mock trùng, xung đột kiến trúc]** Kỳ phân tích/Period (8 hình dạng) — độ ưu tiên THẤP dù trùng
   nhiều, vì cần quyết định kiến trúc (period spine chung) trước khi code, rủi ro làm sai hướng nếu
   vội — không nên là gate tiếp theo.
9. **[Mock cô lập, 1 nơi] "Đẹp nhưng vô nghĩa về mặt hệ thống"** — gắn nhãn rõ cho các màn sau, không
   tự loại khỏi backlog: **`sys/106/a`** (Ngôn ngữ & định dạng, 100% cosmetic, 0 hàm format nào đọc),
   **`sys/104/a`** (Phân quyền, 0 enforcement bất kỳ đâu), **`data/103/a`** (Ngưỡng stale, không màn
   nào tính stale dựa trên nó), **`data/101/a`** (Kênh nạp, 0 consumer), **`cf/102/a`** (Kịch bản CF,
   0 consumer kể cả tên biến).

## Mini-report tham chiếu nhanh
- Tổng số category trong bảng: **~23** (2 real+consumer, 5 real+orphaned, 2 localStorage+consumer,
  1 real+advisory-mixed, 13 mock-only — một vài category con như SbizStore gộp thành 1 dòng hiển thị)
- Category ORPHANED: **9** — SbizStore×4 (Unit/Category, Material, Supplier/Channel, Business), Model
  Run/Quantification, Governance certification, Kênh nạp dữ liệu, Vai trò/Phân quyền, Ngôn ngữ&định dạng
- Category còn dư thừa cần quyết định gộp: **9** — NCC(apar), TCTD/Bank(11 nơi), Thuế suất(6 nơi),
  Chế độ kế toán(5 nơi, LỆCH SỐ), Chỉ tiêu BCTC/mapping(4 nơi+1 dead file), Kỳ phân tích(8 hình dạng),
  Ngưỡng VB-15(2 nơi), Covenant(2 nơi), WACC/CAPM(6 nơi)
- Số màn Setting đã đối chiếu Mục B: **18/18**
