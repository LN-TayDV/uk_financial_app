# T-026 — Settings/CRUD Master-Data & UK Table-Detail Audit

**Read-only audit. No code, entity, or layout changed in this pass** — per the user's own prompt:
"Không sửa code, không tạo entity mới, không đổi layout màn nào trong lượt audit này."

Scope: the 18 named Setting/CRUD screens. Skills loaded before writing any layout verdict:
`fn-set`, `fn-screen-shell`, `fn-component-selection`, `vue-ui-components`, `uk-viewport-upgrade`.
Reference material re-read fresh this pass: `T024_GLOBAL_DATA_CONNECTIVITY_AUDIT.md`, `apar/101/a`
(`.vm.ts` + `.style.css`, self-authored T-025, verbatim), `apar/004/a/apar004.a.vm.ts` (list+dialog
CRUD reference pattern), `invoice-api.ts`/`customer-api.ts` (API-client convention), and — new for
this audit — the 18 existing `uk-viewport-review.md` files under
`.claude/projects/financial-app/screens/fn-<id>/`, which turned out to already exist for all 18
screens and are the authoritative per-screen "UK fit" verdict per the `uk-viewport-upgrade` skill.
All 18 `.vm.ts`/`index.vue` pairs were read fresh (via 3 parallel research passes) rather than reused
from T-024's prose summaries, per this audit's own "đọc hết `*.vm.ts`, không suy đoán" rule.

---

## PHASE 0 — Master Data Category Registry

### Registry table

| # | Category | Field schema (mã/tên/loại/…, chỉ field thật đang dùng) | Đang xuất hiện ở màn nào (khớp/lệch) | Canonical owner đề xuất | Mức trùng lặp (re-verified) |
|---|---|---|---|---|---|
| 1 | **Đối tác — Khách hàng (Customer)** | `id`(code) · `name`(tên) · `creditLimit`(₫) · `paymentTermDays`(số ngày) · `earlyPaymentDiscountPercent`(%) · `alertThresholdPercent`(%) · `updatedAt` | Real entity `func.app.customer` (T-025). Consumers: `apar/101/a` (KH rows, full CRUD, khớp 100%), `apar/001/a` (`customersByName` computed từ Customer, khớp 100%). `data/004/a`'s AR tab vẫn chỉ hiển thị `Invoice.customerName` (chuỗi thô) — **không** có FK sang Customer.id, dù Customer đã real từ T-025. | **Đã có** — `func.app.customer` (T-025) | **0 bảng mock KH trùng còn lại trong 18 màn** (T-025 đã dọn sạch). 1 gap còn lại: `data/004/a` chưa join sang Customer thật (ngoài phạm vi 18 màn, nêu để theo dõi). |
| 2 | **Đối tác — Nhà cung cấp AP (NCC, apar-side)** | `id` · `doiTac`(tên) · `loaiDoiTac:'NCC'` · `hanMucTinDung` · `soNgayChoNo` · `chietKhauThanhToanSom`(%) · `canhBaoDatPhanTram`(%) — cùng shape `Apar101Partner` với KH | Chỉ 1 màn: `apar/101/a` → `PARTNERS_NCC_MOCK` (4 dòng, cố định). | Chưa có entity thật — không có Payable/Supplier(AP) nào trong hệ thống (giữ nguyên giới hạn đã ghi nhận từ T-022/T-024). | 1 bảng mock, không trùng lặp (chỉ 1 màn giữ) — nhưng **trùng TÊN, khác SCHEMA** với category #12 (SbizSupplier) → xem cảnh báo xung đột bên dưới. |
| 3 | **TCTD / Ngân hàng** | Không có schema chung — 5 hình dạng độc lập, xem chi tiết dưới bảng | `cf/101/a`, `cf/103/a`, `cfo/102/a`, `cfo/103/a`, `sys/103/a` — **tất cả lệch schema nhau** (xem dưới) | Chưa có entity thật. Đề xuất: canonical "Bank/TCTD" tối thiểu = `id · code · tenTCTD`, mỗi màn giữ field mở rộng riêng (xem đề xuất Phase 1). | **5 bảng mock độc lập** trong 18 màn (re-verified — cao hơn số T-024 từng nêu vì T-024 chỉ nhắc `cf/103, cfo/005, cfo/103`; lần này phát hiện thêm `cf/101` và `sys/103` cũng giữ TCTD/bank data riêng). `cfo/005/a` (ngoài 18 màn) T-024 có nhắc cũng giữ TCTD — **chưa re-verify trong lượt này**, chỉ trích dẫn cũ. |
| 4 | **Thuế suất mô hình** | `year`(năm) · `thueSuatTNDN`(%) · `readonly`(bool) | Owner: `sys/102/a` (`Sys102TaxYearRow[]`, 5 năm). Duplicate: `cfo/101/a`'s `THUE_SUAT_TNDN = 20` (hằng số riêng, có `// TODO BE: đọc readonly từ GET /settings/sys/tax-model (fn-sys-102)`). | **Đã có chỗ đúng** — `sys/102/a` (SET-SYS-02) | 1 bảng trùng (`cfo/101/a`), đã tự nhận trong comment là cần đọc từ sys/102 nhưng chưa nối. |
| 5 | **Chế độ kế toán/BCTC (regime)** | `cheDoKeToan: 'TT200'\|'TT133'\|'TT99'` | Owner: `sys/101/a` (`Sys101CompanyInfo.cheDoKeToan`). Duplicate: `data/102/a`'s `cheDoKeToan = 'TT99/2025/TT-BTC'` (readonly riêng, `// TODO BE: readonly từ SET-SYS-01`). | **Đã có chỗ đúng** — `sys/101/a` (SET-SYS-01) | 1 bảng trùng (`data/102/a`), cùng nguyên nhân với #4 — module khác chưa đọc SYS thật. |
| 6 | **Chỉ tiêu BCTC / biến công thức / field-code identity** | Field-code (vd `DT`,`LNST`,`EBIT`,`TS`,`VCSH`,…) + nhãn + kiểu dữ liệu + nguồn cột file | Xuất hiện độc lập ở **3 nơi**: `form/101/a` (`Form101Variable[]`, 13 biến `{DoanhThu}` v.v., comment "map trực tiếp field phẳng BCTC của `view/data/002/a/data002.a.vm.ts`"), `data/102/a` (`Data102MapRow[]`, 15-16 dòng mapping, comment "đồng bộ field phẳng mới ở `data002.a.vm.ts`" — 2 lần, cho 2 đợt thêm field khác nhau), và `data/002/a` (**ngoài 18 màn** — `FLAT_META`/`PERIOD_VALUES`, chưa re-đọc lượt này, chỉ trích dẫn theo comment của 2 màn kia). | Đề xuất: `data/002/a`'s `FLAT_META` (chưa xác nhận trực tiếp) hoặc 1 entity field-catalog mới độc lập — cần đọc `data/002/a` trước khi quyết, KHÔNG tự chọn owner ở đây. | **3 nơi giữ field-code độc lập, đồng bộ bằng tay qua comment** — đúng pattern T-024 §3.1 đã cảnh báo, vẫn còn nguyên sau T-025. |
| 7 | **Kỳ phân tích / Period** | Không có schema chung — 3 hình dạng khác nhau | `sys/105/a` (`Sys105PeriodOption`: id/label/trangThai, quý, có data-quality badge), `cfo/101/a` (period: string trong `HISTORY_CAPM`/`HISTORY_RESULT`, quý), `cfo/103/a` (year: number, roadmap theo năm). | Chưa có "period spine" thật — `sys/105/a`'s comment tự nhận: `nguồn thật MAIN-DATA-01 chưa xây`. | **Không phải trùng lặp thật** (3 granularity khác nhau: quý-hiện-tại / quý-lịch-sử / năm-lộ-trình) — flag XUNG ĐỘT cần quyết định gộp hay giữ riêng, không tự gộp. |
| 8 | **Đơn vị đo & Danh mục (Unit/Category)** | `SbizUnit`(code/label/category/factorToBase/provenance), `SbizCategory`(code/label/provenance) | Chỉ `sbiz/003/a` — **real backend** (`SbizStore` qua `sbiz-api.ts`). | **Đã có, đã thật** — `sbiz/003/a` | 0 trùng lặp — nhưng 0 màn nào trong 18 màn Setting đọc lại nó (silo Tier B, đúng T-024 §1). |
| 9 | **Nguyên liệu (Material)** | `SbizMaterial`(name/unitCode/unitCost/supplier/provenance/active) | Chỉ `sbiz/004/a` — real backend. | Đã có, đã thật — `sbiz/004/a` | 0 trùng lặp, cũng cô lập khỏi 18 màn Setting. |
| 10 | **Nhà cung cấp SBIZ + Kênh bán hàng** | `SbizSupplier`(name/paymentTerms/leadTimeDays/provenance), `SbizChannel`(name/type/provenance) | Chỉ `sbiz/005/a` — real backend. | Đã có, đã thật — `sbiz/005/a` | 0 trùng lặp trong nội bộ — **nhưng trùng TÊN "Nhà cung cấp" với category #2** (`apar/101/a`'s NCC), schema hoàn toàn khác nhau (AP credit terms vs sourcing lead-time) → xung đột tên, không tự gộp. |
| 11 | **Doanh nghiệp / Company profile** | `Sys101CompanyInfo`(tenDoanhNghiep/maSoThue/diaChiTruSo/nganhNghe/loaiHinhDN/cheDoKeToan/namTaiChinhBatDau) vs `SbizBusiness`(name/type/currency/openedDate/provenance — ngoài phạm vi field verbatim của lượt này) | `sys/101/a` (mock, FN-side) và `sbiz/002/a` (real backend, SBIZ-side) — **2 khái niệm "doanh nghiệp" độc lập, 0 tham chiếu chéo.** | Không đề xuất gộp — 2 module khác mục đích (FN = BCTC doanh nghiệp lớn, SBIZ = hồ sơ hộ kinh doanh nhỏ); chỉ ghi nhận trùng khái niệm, không trùng schema. | Không tính là "trùng lặp" theo nghĩa cần canonical hoá — flag để biết, không xếp vào TOP 5. |
| 12 | **Kênh nạp dữ liệu (Data intake channel)** | `Data101Channel`(id/kenhNap/lichNhac/ownerKTT/allowedSourceSystems[]/trangThai) | Chỉ `data/101/a`. | `data/101/a` (đã là owner tự nhiên) | 0 trùng lặp. |
| 13 | **Vai trò / Phân quyền màn hình** | `Sys104MatrixRow`(module/label/ktt/cfo/gd/qtv: permission level) | Chỉ `sys/104/a`. | `sys/104/a` | 0 trùng lặp. |
| 14 | **Ngưỡng stale & cảnh báo thiếu field** | `Data103Thresholds`(soNgayStaleBctc/soNgayStaleBank/soNgayStaleArAp/nguongLechTienBctcNh/emailCanhBao) | Chỉ `data/103/a`. | `data/103/a` | 0 trùng lặp. |
| 15 | **Ngưỡng tập trung kinh tế (VB-15)** | `Cfo104Thresholds`(5 field ₫/%/ngày) | Chỉ `cfo/104/a`. | `cfo/104/a` | 0 trùng lặp. |
| 16 | **Covenant tín dụng** | `Cfo102Covenant`(icrToiThieu/noTrenEBITDAToiDa/dscrToiThieu/nguongCanhBao/tyLeTonThatVoNo) | Chỉ `cfo/102/a` — nhưng field `tenNganHangVay` thuộc category #3 (TCTD). | `cfo/102/a` (phần covenant); TCTD-name nên tham chiếu category #3 khi có canonical. | 0 trùng lặp phần covenant-terms; trùng ở sub-field TCTD-name. |
| 17 | **Kịch bản dự báo dòng tiền** | `Cf102Scenario`(heSoGiamDoanhThu/soNgayTreThu/bienDongLaiSuat/nguongTienMatAnToan/nguongGoiYMillerOrr/nguongGoiYBaumol/macDinh) | Chỉ `cf/102/a`. | `cf/102/a` | 0 trùng lặp. |
| 18 | **WACC/CAPM tham số** | `Cfo101CapmForm`(rf/rmRf/beta/dv/rdPreTax) | Chỉ `cfo/101/a`. | `cfo/101/a` | 0 trùng lặp. |
| 19 | **Ngôn ngữ & định dạng** | 3 hằng số MVP-lock + `donViTienMacDinh` (field duy nhất sửa được) | Chỉ `sys/106/a`. | `sys/106/a` | 0 trùng lặp. |
| 20 | **Tài khoản ngân hàng mặc định (stub)** | Không phải category riêng — `sys/103/a` chỉ chọn 1 id từ category #3's `cf/101/a` subset | `sys/103/a` (đã tự nhận trong comment: "độc lập với mock của fn-cf-101, KHÔNG chia sẻ state thật") | Nên đọc thẳng `cf/101/a` (category #3) khi #3 có entity thật — không phải category độc lập. | Xem #3. |

### Chi tiết category #3 (TCTD/Ngân hàng) — 5 schema lệch nhau, re-verified dòng-theo-dòng

| Màn | Kiểu record | Field | Số dòng mock | Mục đích |
|---|---|---|---|---|
| `cf/101/a` | `Cf101Account` | id/code/tenNganHang/soTaiKhoan/tenChuTK/maAPI/taiKhoanKeToan/trangThaiKetNoi/lanDongBoCuoi | 2 (Vietcombank, Techcombank) | Tài khoản ngân hàng vận hành (Open Banking) |
| `cf/103/a` | `Cf103Counterparty` | id/code/tenTCTD/loaiHinhDuocPhep[]/ghiChu | 3 (Vietcombank, Techcombank, BIDV) | TCTD được phép giao dịch phái sinh FX |
| `cfo/102/a` | `Cfo102Covenant` | id/tenNganHangVay/icrToiThieu/noTrenEBITDAToiDa/dscrToiThieu/nguongCanhBao/tyLeTonThatVoNo | 3 (Vietcombank, Techcombank, BIDV) + 6-bank dropdown riêng | Điều khoản covenant vay theo từng ngân hàng |
| `cfo/103/a` | `Cfo103Tctd` | id/tenTCTD/vonTuCoNH/ghiChu | 4 (Vietcombank, BIDV, VietinBank, Techcombank) | Vốn tự có TCTD, tính hạn mức tín dụng roadmap |
| `sys/103/a` | `Sys103BankAccountOption` | id/label (chuỗi ghép sẵn) | 2 (Vietcombank, Techcombank) | Stub chọn TK mặc định — tự nhận KHÔNG dùng chung state với `cf/101/a` |

Không có field nào chung tuyệt đối ngoài "tên TCTD" (biểu diễn khác nhau: `tenNganHang`/`tenTCTD`/`tenNganHangVay`/`label`) — đây là XUNG ĐỘT thật, không tự gộp. Đề xuất ở Phase 1 cho từng màn.

### Cảnh báo xung đột cần người quyết định (không tự gộp)

1. **"Nhà cung cấp/NCC"** = 2 khái niệm khác nhau: `apar/101/a` (AP, credit terms, mock) vs `sbiz/005/a` (sourcing, real backend). Nếu sau này build Payable/AP entity thật, PHẢI đặt tên khác `SbizSupplier` để tránh nhầm.
2. **"TCTD/Ngân hàng"** = 5 schema khác nhau phục vụ 5 mục đích khác nhau (tài khoản vận hành / đối tác phái sinh / covenant / vốn-hạn-mức / stub chọn mặc định) — canonical hoá cần thiết kế field mở rộng theo từng use-case, không phải 1 bảng phẳng.
3. **"Kỳ phân tích/Period"** = 3 granularity khác nhau (quý hiện tại có badge chất lượng / quý lịch sử / năm roadmap) — cần quyết định có nên có 1 "period spine" chung hay giữ 3 khái niệm riêng.
4. **"Doanh nghiệp"** = `sys/101/a` (FN) vs `sbiz/002/a` (SBIZ) — 2 hồ sơ độc lập, khác mục đích, không đề xuất gộp nhưng ghi nhận trùng khái niệm.

---

## PHASE 1 — Audit từng màn (18 màn)

### apar/101/a (SET-APAR-01)
- Category dữ liệu chính: #1 Customer (real, T-025) + #2 NCC (mock)
- Field hiện tại: `Apar101Partner{id, doiTac, loaiDoiTac:'KH'|'NCC', hanMucTinDung, soNgayChoNo, chietKhauThanhToanSom, canhBaoDatPhanTram}` — KH rows mapped từ `Customer` real qua `customerToPartner()`; NCC rows từ `PARTNERS_NCC_MOCK` (4 dòng cố định).
- Field còn thiếu: không.
- Field thừa/riêng: không — toàn bộ field đều dùng bởi form + validate.
- Persistence hiện tại: **KH = real** (`customerApi.fetchCustomers/saveCustomer/updateCustomer`, T-025). **NCC = mock `ref` cục bộ**, không TODO BE (đã ghi nhận rõ trong header: "NCC KHÔNG wire — không có Payable/Supplier entity thật").
- Layout hiện tại: `app-master-detail-layout` trong `app-page-layout` (page max-width 1400 theo CSS `.apar101-a-page`), 2 tab (`hanMuc`, `chuanAging` readonly).
- Có phù hợp UK table-detail theo `fn-set`: **Chưa xác nhận đầy đủ** — `uk-viewport-review` Status = **DRAFT**, gap P0: "Anatomy 1-viewport chưa so khớp UK twin", "Search+絞り込み+× trên master chưa chứng minh", "tGrid fillParent/stretch cần verify runtime sau khi engine fix"; gap P1: header màu/label (必須) chưa verify. Page max-width 1400 đúng chuẩn SET MD; master-width prop chưa re-đọc trực tiếp trong index.vue lượt này (chỉ suy từ CSS convention — không khẳng định).
- Đề xuất: giữ nguyên phần KH (đã real). Không cần entity mới cho màn này. Ưu tiên P1: chạy lại uk-viewport-review để đóng các gap P0 (search/絞り込み, tGrid fill) — đây là việc layout, không phải data.

### cf/101/a (SET-CF-01)
- Category dữ liệu chính: #3 TCTD/Ngân hàng (dạng "tài khoản vận hành")
- Field hiện tại: `Cf101Account{id, code, tenNganHang, soTaiKhoan, tenChuTK, maAPI, taiKhoanKeToan, trangThaiKetNoi:'Hoạt động'|'Lỗi', lanDongBoCuoi}`.
- Field còn thiếu: không (so với category #3's mục đích "tài khoản vận hành").
- Field thừa/riêng: `maAPI`, `taiKhoanKeToan` — hợp lý giữ, đặc thù tích hợp Open Banking + kế toán.
- Persistence hiện tại: mock `ref`, TODO BE verbatim: `// TODO BE: tên DN thật lấy từ SET-SYS-01 khi có API — hiện mock cố định`, `// TODO BE: gọi API kiểm tra kết nối Open Banking thật khi có backend`.
- Layout hiện tại: `app-page-layout` > `app-master-detail-layout` (`:master-width="360"` — **khớp chuẩn fn-set**), master = `nts-t-grid`.
- Có phù hợp UK table-detail theo `fn-set`: Status = **READY** (màn duy nhất trong 18 màn đạt READY, gọi là "GOLD MD" trong review, twin tham chiếu tương tự). Gap còn lại chỉ P1/P2 (visual polish: filter spacing, header màu, required-mark, empty-state copy) + 1 P0 chung toàn hệ thống (tGrid runtime verify sau engine fix, không riêng màn này). Master-width 360 đúng chuẩn.
- Đề xuất: **Ứng viên tốt nhất để làm canonical owner cho category #3** nếu xây TCTD/BankAccount entity — vừa có layout READY, vừa đã được `sys/103/a` tự nhận là nơi nên tham chiếu. Ưu tiên CAO.

### cf/102/a (SET-CF-02)
- Category dữ liệu chính: #17 Kịch bản dự báo dòng tiền (riêng, không trùng)
- Field hiện tại: `Cf102Scenario{id, code, tenKichBan, heSoGiamDoanhThu, soNgayTreThu, bienDongLaiSuat, nguongTienMatAnToan, nguongGoiYMillerOrr, nguongGoiYBaumol, macDinh:boolean}`.
- Field còn thiếu: không.
- Field thừa/riêng: toàn bộ field đặc thù kịch bản, không thuộc category chung nào khác.
- Persistence hiện tại: mock `ref` — **không có `// TODO BE:` comment nào trong file này** (1 trong 2 màn không tự khai mock, theo T-024 §3.4, vẫn đúng lượt re-verify này).
- Layout hiện tại: `app-page-layout` > `app-master-detail-layout` (`:master-width="360"` — khớp chuẩn), master = `nts-t-grid`.
- Có phù hợp UK table-detail theo `fn-set`: Status = **DRAFT**, gap P0 giống `cf/101/a` (anatomy/search/tGrid runtime) nhưng CHƯA đạt READY như cf/101. Master-width đúng 360.
- Đề xuất: (1) P1 — thêm dòng "Phase 0 — chưa có BE" disclosure còn thiếu (T-024 §3.4 vẫn đúng). (2) P2 — không cần entity mới, đây là kịch bản độc lập hợp lý giữ mock cho tới khi có nhu cầu thật.

### cf/103/a (SET-CF-03)
- Category dữ liệu chính: #3 TCTD/Ngân hàng (dạng "đối tác phái sinh FX")
- Field hiện tại: `Cf103Counterparty{id, code, tenTCTD, loaiHinhDuocPhep: LoaiHinhPhaiSinh[], ghiChu}` (+ tab 2: `nguonTyGiaTrungTam: string`, `bienDoGiaoDich: number` — cặp settings đơn lẻ, không phải record).
- Field còn thiếu: không so với mục đích riêng.
- Field thừa/riêng: `loaiHinhDuocPhep[]` (Forward/Swap/Option) — đặc thù phái sinh, không thuộc category chung.
- Persistence hiện tại: mock `ref` — **cũng không có `// TODO BE:` comment** (2 trong 2 màn thiếu disclosure theo T-024 §3.4).
- Layout hiện tại: `nts-tab-panel` (2 tab) — tab 'tctd' = `app-master-detail-layout` (`:master-width="360"` — đúng chuẩn), tab 'biendo' = form đơn giản không grid.
- Có phù hợp UK table-detail theo `fn-set`: Status = **DRAFT**, archetype "A-MD (tab+master-detail)", gap P0 giống cf/101/102 (anatomy/search/tGrid). Master-width đúng 360.
- Đề xuất: (1) P1 — thêm disclosure "chưa có BE" (T-024 §3.4). (2) P2 — nếu category #3 canonical hoá quanh `cf/101/a`, `loaiHinhDuocPhep`/`ghiChu` trở thành field mở rộng riêng của use-case phái sinh, không cần trong core Bank entity.

### cfo/101/a (SET-CFO-01)
- Category dữ liệu chính: #18 WACC/CAPM (riêng) + đọc chéo #4 Thuế suất (duplicate)
- Field hiện tại: `Cfo101CapmForm{rf, rmRf, beta, dv, rdPreTax}`; readonly: `Cfo101HistoricalCapm{period, rf, rmRf, beta, dv, rdPreTax}`, `Cfo101HistoricalResult{period, re, rdAfterTax, wacc}`.
- Field còn thiếu: không so với mục đích CAPM/WACC riêng.
- Field thừa/riêng: `THUE_SUAT_TNDN=20` — đây chính là bản sao của category #4 (sys/102's canonical), không phải field riêng hợp lý — nên thay bằng đọc từ sys/102.
- Persistence hiện tại: mock, TODO BE verbatim: `// TODO BE: đọc readonly từ GET /settings/sys/tax-model (fn-sys-102) khi có API cross-module thật`, `// TODO BE: nạp từ BCTC thật qua API khi có backend`, `// TODO BE: gọi API PUT /settings/cfo/wacc thật`. Có 1 lời gọi API thật (`postFormulaEvaluate`, formula #89/90) nhưng chỉ để advisory (Hamada beta), không phải persistence chính.
- Layout hiện tại: `app-page-layout` (single form, nhiều `<section>` card, không master-detail, không `nts-t-grid` — dùng HTML `<table>` cho lịch sử theo kỳ).
- Có phù hợp UK table-detail theo `fn-set`: **Không áp dụng trực tiếp** — đây là archetype "C-Matrix" (per uk-viewport-review), không phải MD SET nên fn-set's master-detail rules (360px, v.v.) không áp dụng. HTML `<table>` ở đây có ADR-FE-07 che (matrix table giữ tạm, theo review's gap P2 "ADR-FE-07 matrix table kept temporarily, needs separate conversion ticket") — đúng theo R-comp-02 (giữ `<table>` chỉ khi có ADR). Status review = **DRAFT**.
- Đề xuất: (1) Ưu tiên TRUNG BÌNH — nối `THUE_SUAT_TNDN` sang đọc thật từ sys/102 khi category #4 canonical hoá (dễ, đã tự nhận trong comment). (2) Không cần entity mới riêng cho CAPM/WACC.

### cfo/102/a (SET-CFO-02)
- Category dữ liệu chính: #16 Covenant (riêng) + sub-field #3 TCTD (tenNganHangVay)
- Field hiện tại: `Cfo102Covenant{id, tenNganHangVay, icrToiThieu, noTrenEBITDAToiDa, dscrToiThieu, nguongCanhBao, tyLeTonThatVoNo}` + readonly `NGUONG_PHAP_LY_DE=3.0` + `NGAN_HANG_OPTIONS` (6 bank dropdown, riêng, không dùng chung với category #3's dữ liệu khác).
- Field còn thiếu: không so với mục đích covenant riêng.
- Field thừa/riêng: không — mọi field đều covenant-specific hợp lý, trừ `tenNganHangVay` nên trỏ về category #3 khi có canonical.
- Persistence hiện tại: mock `ref`, TODO BE verbatim: `// TODO BE: gọi API PUT /settings/cfo/covenants thật thay vì lưu vào state cục bộ`.
- Layout hiện tại: `app-page-layout` > `app-master-detail-layout` (`:master-width="380"` — **LỆCH chuẩn fn-set 360px**), master = `nts-t-grid`, có `#master-header`/`#detail-header` slot cho card readonly ngưỡng pháp lý.
- Có phù hợp UK table-detail theo `fn-set`: Status review = **DRAFT**, archetype "A-MD", gap P0 giống các màn MD khác (anatomy/search/tGrid runtime). **Cộng thêm 1 phát hiện mới lượt này**: master-width=380 ≠ 360 chuẩn fn-set §checklist mục 2 — vi phạm cụ thể, có thể sửa độc lập với phần data.
- Đề xuất: (1) P1 layout — sửa `master-width` 380→360 (nhanh, không đụng data). (2) P3 data — khi category #3 canonical hoá, `tenNganHangVay` chuyển sang FK.

### cfo/103/a (SET-CFO-03)
- Category dữ liệu chính: #3 TCTD (dạng "vốn tự có + hạn mức roadmap")
- Field hiện tại: `Cfo103RoadmapRow{year, tyLeHanMuc1KH, tyLeHanMucNhomLienQuan, readonly}` (6 dòng, 2024-2029) + `Cfo103Tctd{id, tenTCTD, vonTuCoNH, ghiChu}` (4 dòng).
- Field còn thiếu: không so với mục đích riêng.
- Field thừa/riêng: `vonTuCoNH` (vốn tự có ngân hàng) — đặc thù tính hạn mức, không thuộc core Bank entity tối thiểu.
- Persistence hiện tại: mock `ref`, TODO BE verbatim (x2): `// TODO BE: gọi API PUT /settings/cfo/credit-limit-params thật`.
- Layout hiện tại: `app-page-layout` (không `align="start"`, khác các màn MD khác) — HTML `<table>` cho roadmap (ADR: "editable form matrix") + `app-master-detail-layout` (`:master-width="380"` — **LỆCH chuẩn 360**) cho TCTD list.
- Có phù hợp UK table-detail theo `fn-set`: Status review = **DRAFT**, archetype "A-MD (master-detail+ADR)", gap P0 chuẩn MD + P2 riêng "ADR-FE-07 matrix table kept temporarily". Cùng lỗi master-width 380 như cfo/102/a.
- Đề xuất: (1) P1 layout — sửa master-width 380→360, thêm `align="start"` cho nhất quán. (2) P3 data — khi category #3 canonical hoá, `Cfo103Tctd` là ứng viên field mở rộng "vốn tự có" của core Bank entity.

### cfo/104/a (SET-CFO-04)
- Category dữ liệu chính: #15 Ngưỡng tập trung kinh tế (riêng, không trùng)
- Field hiện tại: `Cfo104Thresholds{nguongThiPhanKetHop, nguongTongTaiSanKetHop, nguongTongDoanhThuKetHop, doTreXinPhepUocTinh, chiPhiTuanThuUocTinh}` — object đơn, không phải mảng.
- Field còn thiếu: không.
- Field thừa/riêng: toàn bộ đặc thù VB-15, hợp lý giữ riêng.
- Persistence hiện tại: mock snapshot, TODO BE verbatim: `// TODO BE: gọi API PUT /settings/cfo/concentration-thresholds thật khi có backend`.
- Layout hiện tại: `app-page-layout` (`align="start"`), single form 2 `<section>` card, không grid/master-detail.
- Có phù hợp UK table-detail theo `fn-set`: Không áp dụng (không phải MD). Status review = **DRAFT**, archetype "A-MD (page-form)" nhưng gap chỉ P2 (anatomy so sánh chưa xong, business list nên là nts-t-grid nếu có — không áp dụng vì màn này không có list).
- Đề xuất: không cần entity mới, không cần đổi layout — màn settings đơn giản, đúng hình dạng.

### sys/101/a (SET-SYS-01)
- Category dữ liệu chính: #11 Doanh nghiệp + #5 Chế độ kế toán (canonical owner)
- Field hiện tại: `Sys101CompanyInfo{tenDoanhNghiep, maSoThue, diaChiTruSo, nganhNghe, loaiHinhDN, cheDoKeToan:'TT200'|'TT133'|'TT99', namTaiChinhBatDau}`.
- Field còn thiếu: không.
- Field thừa/riêng: không — đây chính là canonical owner của category #5.
- Persistence hiện tại: mock snapshot, TODO BE verbatim (x2): `// TODO BE: nạp từ API GET /settings/sys/company khi có backend`, `// TODO BE: gọi API PUT /settings/sys/company thật`.
- Layout hiện tại: `app-page-layout` (`:max-width="720" align="center"`) > `app-form-layout`, single form ("Pattern D DETAIL FORM").
- Có phù hợp UK table-detail theo `fn-set`: Không áp dụng trực tiếp (không phải MD) — nhưng archetype "Form SET hẹp (560-960)" theo review khớp đúng 720px hiện tại. Status = **DRAFT**, gap chỉ P2.
- Đề xuất: ưu tiên TRUNG BÌNH-CAO — đây là canonical owner tự nhiên cho `cheDoKeToan` (category #5); khi có backend thật, `data/102/a` nên đọc từ đây thay vì hard-code riêng.

### sys/102/a (SET-SYS-02)
- Category dữ liệu chính: #4 Thuế suất mô hình (canonical owner)
- Field hiện tại: `Sys102TaxYearRow{year, thueSuatTNDN, readonly}` (5 dòng) + `phuongPhapVAT: 'KHAU_TRU'` + `kyKeKhaiVAT: 'QUY'` (2 field settings đơn lẻ, không thuộc `Sys102TaxYearRow`).
- Field còn thiếu: không.
- Field thừa/riêng: `phuongPhapVAT`, `kyKeKhaiVAT` — hợp lý giữ, đặc thù VAT không thuộc TaxYearRow.
- Persistence hiện tại: mock snapshot, TODO BE verbatim (x2): tương tự sys/101.
- Layout hiện tại: `app-page-layout` (`:max-width="900" align="center"`) — HTML `<table>` cho bảng năm (ADR-FE-07 matrix, theo review) + form VAT bên dưới, không master-detail.
- Có phù hợp UK table-detail theo `fn-set`: Không áp dụng (matrix archetype, không MD). Status = **DRAFT**, archetype "C-Matrix", gap P2 (ADR-FE-07 giữ tạm, cần ticket chuyển đổi riêng).
- Đề xuất: ưu tiên TRUNG BÌNH-CAO — canonical owner tự nhiên category #4; `cfo/101/a`'s `THUE_SUAT_TNDN` nên đọc từ đây.

### sys/103/a (SET-SYS-03, merge-stub)
- Category dữ liệu chính: #20 (stub của #3 TCTD)
- Field hiện tại: `Sys103BankAccountOption{id, label}` (2 dòng, chuỗi ghép sẵn "Ngân hàng — số TK").
- Field còn thiếu: không — đây là stub cố ý, không phải record đầy đủ.
- Field thừa/riêng: không.
- Persistence hiện tại: mock, TODO BE verbatim: `// TODO BE: nạp từ API GET /settings/cf/accounts khi có backend — hiện mock độc lập, không liên kết state thật với fn-cf-101`, `// TODO BE: gọi API PUT /settings/sys/bank-default thật`.
- Layout hiện tại: `app-page-layout` (`:max-width="640" align="center"`) > `app-form-layout` — 1 combo-box + link-button `openCf101()` sang `cf/101/a`. **Xác nhận: không CRUD** (đúng ghi nhận trước đó), là merge-stub thật.
- Có phù hợp UK table-detail theo `fn-set`: Không áp dụng (không phải MD, không phải list). Status review = **DRAFT**, archetype "A-MD (page-form)", gap P2 (anatomy chưa so, "business list nên là nts-t-grid" — không áp dụng vì màn này cố ý không có list).
- Đề xuất: **Ưu tiên CAO NHẤT trong 18 màn** — đây là gap nhỏ nhất, đã tự nhận rõ trong comment, chỉ cần `cf/101/a` có entity thật (BankAccount) là màn này đổi từ `MOCK_ACCOUNT_OPTIONS` sang gọi cùng API ngay, không cần thiết kế thêm gì mới. Xem khuyến nghị "MÀN HÌNH NÊN LÀM TIẾP THEO" bên dưới.

### sys/104/a (SET-SYS-04)
- Category dữ liệu chính: #13 Vai trò/Phân quyền (riêng)
- Field hiện tại: `Sys104MatrixRow{module: 'HOME'|'CFO'|'FORM'|'CF'|'APAR'|'DATA'|'GOV'|'SET', label, ktt, cfo, gd, qtv: 'khong'|'xem'|'cauhinh'}` (8 dòng).
- Field còn thiếu: không.
- Field thừa/riêng: không.
- Persistence hiện tại: mock snapshot, TODO BE verbatim (x2) tương tự sys/101/102.
- Layout hiện tại: `app-page-layout` (`:max-width="1000" align="center"`) — HTML `<table>` trong `.uk-app-grid-host` cho ma trận quyền (ADR-FE-07 matrix, "Pattern K MATRIX"), không master-detail.
- Có phù hợp UK table-detail theo `fn-set`: Không áp dụng (matrix, không MD). Status = **DRAFT**, archetype "C-Matrix", gap P2 (ADR-FE-07 giữ tạm).
- Đề xuất: không cần entity mới, không cần đổi layout khỏi matrix pattern — ma trận quyền vốn không hợp table-detail hình thức.

### sys/105/a (SET-SYS-05)
- Category dữ liệu chính: #7 Kỳ phân tích/Period (1 trong 3 hình dạng xung đột)
- Field hiện tại: `Sys105PeriodOption{id, label, trangThai: 'DAY_DU'|'THIEU'|'STALE'}` (4 dòng) + `BADGE_LABEL` map.
- Field còn thiếu: không so với mục đích riêng.
- Field thừa/riêng: `trangThai` (data-quality badge) — đặc thù màn này, không có ở 2 hình dạng Period khác (cfo/101, cfo/103).
- Persistence hiện tại: mock, TODO BE verbatim (x2): `// TODO BE: nạp "period spine" từ API GET /data/readiness/summary khi có backend — hiện mock cố định độc lập, badge KHÔNG gọi API DATA thật`, `// TODO BE: gọi API PUT /settings/sys/current-period thật — KHÔNG đẩy periodId sang HOME/CFO thật`.
- Layout hiện tại: `app-page-layout` (`:max-width="640" align="center"`) > `app-form-layout`, single form.
- Có phù hợp UK table-detail theo `fn-set`: Không áp dụng (không MD). Status = **DRAFT**, archetype "A-MD (page-form)", gap chỉ P2.
- Đề xuất: đây là ứng viên tự nhiên cho "period spine" canonical (category #7) nếu sau này được xây — nhưng KHÔNG đề xuất làm ngay (rủi ro: phải dung hoà 3 granularity khác nhau, lớn hơn 1 gate).

### sys/106/a (SET-SYS-07)
- Category dữ liệu chính: #19 Ngôn ngữ & định dạng (riêng)
- Field hiện tại: `NGON_NGU_MVP`, `DINH_DANG_NGAY_MVP`, `DINH_DANG_TIEN_MVP` (hằng số readonly, không phải field sửa được) + `donViTienMacDinh: ref('VND')` (field DUY NHẤT sửa được) + `donViTienOptions` (VND/USD/EUR).
- Field còn thiếu: không.
- Field thừa/riêng: 3 hằng số MVP-lock — theo comment file, đây là cố ý KHÔNG làm input (SPEC §8 mục 1), không phải thiếu sót.
- Persistence hiện tại: mock, TODO BE verbatim: `// TODO BE: gọi API PUT /settings/sys/locale thật thay vì lưu vào snapshot cục bộ`.
- Layout hiện tại: `app-page-layout` (`:max-width="560" align="center"`) > `app-form-layout`, single form.
- Có phù hợp UK table-detail theo `fn-set`: Không áp dụng (không MD, chỉ 1 field thật). Status = **DRAFT**, gap P2.
- Đề xuất: không cần entity mới — 1 field, đủ nhỏ để giữ nguyên form đơn giản.

### form/101/a (SET-FORM-01)
- Category dữ liệu chính: #6 Chỉ tiêu BCTC/biến công thức (1 trong 3 nơi giữ field-code)
- Field hiện tại: `Form101Variable{maBien, tenBien, kieuDuLieu:'Tiền'|'%'|'Số'|'Ngày', nguonDuLieu:'BCTC'|'Nhập tay'|'API', duongDanBCTC, moTa, dungBoiCongThuc: number[]}` (13 dòng: `{DoanhThu}`,`{LNST}`,`{EBIT}`,`{TS}`,`{VCSH}`,`{CA}`,`{CL}`,`{AR}`,`{AP}`,`{Tien}`,`{WC}`,`{OCF}`,`{FCF}`,`{ThueSuatTNDN}`).
- Field còn thiếu: không so với mục đích riêng.
- Field thừa/riêng: `dungBoiCongThuc[]` — hợp lý, dùng để chặn xoá biến đang được công thức tham chiếu.
- Persistence hiện tại: mock `ref`, TODO BE verbatim: `// TODO BE: nạp thật từ GET /settings/form/variables khi có backend`.
- Layout hiện tại: `app-master-detail-layout` trong `app-page-layout` (`:max-width="1200"` — **LỆCH chuẩn fn-set 1400 cho MD SET**), master = `nts-t-grid`.
- Có phù hợp UK table-detail theo `fn-set`: Status review = **DRAFT**, archetype "A-MD", gap P0 chuẩn MD (anatomy/search/tGrid). **Phát hiện mới**: page max-width=1200 ≠ 1400 chuẩn fn-set — cần sửa để nhất quán với `cf/101-103`, `apar/101`.
- Đề xuất: (1) P1 layout — sửa max-width 1200→1400. (2) P3 data — field-code identity (`{DoanhThu}` v.v.) nên đọc từ 1 nguồn canonical chung với `data/102/a` khi category #6 được xây, thay vì giữ 13 dòng độc lập.

### data/101/a (SET-DATA-01)
- Category dữ liệu chính: #12 Kênh nạp dữ liệu (riêng)
- Field hiện tại: `Data101Channel{id, kenhNap:'File'|'API'|'Email', lichNhac, ownerKTT, allowedSourceSystems: string[], trangThai:'Hoạt động'|'Lỗi'}` (2 dòng) + `SOURCE_SYSTEM_OPTIONS` (5 hệ thống).
- Field còn thiếu: không.
- Field thừa/riêng: không — category riêng, không trùng ai.
- Persistence hiện tại: mock `ref`, TODO BE verbatim (x2): `// TODO BE: nạp thật từ GET /settings/data/intake`, `// TODO BE: gọi POST /settings/data/intake/test-connection thật` (trong `testConnection()`, hiện là `setTimeout` giả lập).
- Layout hiện tại: `app-master-detail-layout` (`:master-width="380"` — **LỆCH chuẩn 360**) trong `app-page-layout`, master = `nts-t-grid`.
- Có phù hợp UK table-detail theo `fn-set`: Status review = **DRAFT**, archetype "A-MD", gap P0 chuẩn MD. Phát hiện mới: master-width 380 lệch chuẩn.
- Đề xuất: (1) P1 layout — sửa master-width 380→360. (2) không cần entity mới cho category #12, chỉ cần backend thật khi có nhu cầu.

### data/102/a (SET-DATA-02)
- Category dữ liệu chính: #6 Chỉ tiêu BCTC/mapping (1 trong 3 nơi) + đọc chéo #5 Chế độ kế toán (duplicate)
- Field hiện tại: `Data102MapRow{id, maNoiBo, nhan, cotFile, maDongTT, batBuocPack: string[]}` (15-16 dòng) + `Data102PackRule{packId, label, requiredFields: string[]}` (computed, không phải mock riêng) + `cheDoKeToan = 'TT99/2025/TT-BTC'` (bản sao category #5).
- Field còn thiếu: không so với mục đích riêng.
- Field thừa/riêng: `cheDoKeToan` — đây chính là bản sao category #5 (sys/101's canonical), không phải field riêng hợp lý.
- Persistence hiện tại: mock `ref`, TODO BE verbatim (x3): `GET /settings/data/mapping?regime=`, `PUT /settings/data/mapping?regime=`, `API import map template thật`; riêng `cheDoKeToan` có TODO BE verbatim: `// TODO BE: readonly từ SET-SYS-01 khi có API`.
- Layout hiện tại: `nts-tab-panel` (2 tab) — tab 'map' = `app-master-detail-layout` (`:master-width="420"` — **LỆCH chuẩn 360, lệch nhiều nhất trong 18 màn**), tab 'rules' = `nts-t-grid` trần không detail. Wrapper `app-page-layout`.
- Có phù hợp UK table-detail theo `fn-set`: Status review = **DRAFT**, archetype "A-MD (master-detail+subgrid)", gap P0 chuẩn MD. Phát hiện mới: master-width 420 là mức lệch chuẩn LỚN NHẤT trong toàn bộ 18 màn (chuẩn 360, lệch 60px, so với 380/380/420 ở 3 màn khác).
- Đề xuất: (1) P1 layout ƯU TIÊN CAO — sửa master-width 420→360 (lệch nhiều nhất, nên sửa sớm). (2) P2 data — nối `cheDoKeToan` sang đọc thật từ sys/101 khi category #5 canonical hoá. (3) P3 — field-code identity (`maNoiBo` v.v.) nên hợp nhất nguồn với form/101/a khi category #6 được xây.

### data/103/a (SET-DATA-03)
- Category dữ liệu chính: #14 Ngưỡng stale & cảnh báo (riêng)
- Field hiện tại: `Data103Thresholds{soNgayStaleBctc, soNgayStaleBank, soNgayStaleArAp, nguongLechTienBctcNh, emailCanhBao}` — object đơn.
- Field còn thiếu: không.
- Field thừa/riêng: không.
- Persistence hiện tại: mock snapshot, TODO BE verbatim (x3): `GET /settings/data/stale-thresholds`, `PUT /settings/data/stale-thresholds`, `API gửi email thử thật`.
- Layout hiện tại: `app-form-layout` trong `app-page-layout` (`align="start"`) — single form, không grid.
- Có phù hợp UK table-detail theo `fn-set`: Không áp dụng (không MD). Status review = **DRAFT**, archetype "A-MD (page-form)", gap chỉ P2, "Form SET max-width hẹp OK" theo twin.
- Đề xuất: không cần entity mới, không cần đổi layout — settings đơn giản, đúng hình dạng hiện tại.

---

## Ghi chú phụ — sbiz/002-005/a (TGrid inline-edit vs master-detail)

Cả 4 màn (`sbiz/002-005/a`) đã có backend thật (`SbizStore` qua `sbiz-api.ts`), khác hẳn 18 màn Setting
kể trên (100% mock). Layout: `sbiz/002/a` = single form (`app-form-layout`, hồ sơ 1-record, đúng vì
không phải danh sách); `sbiz/003/a`, `sbiz/004/a`, `sbiz/005/a` = **TGrid inline-edit** (edit trực tiếp
trên cell qua `ntsControl`/`onChange`, không có form chi tiết riêng, không master-detail).

Nhận xét (trade-off, không phải lỗi): TGrid inline phù hợp với các danh sách **nhiều dòng, field đồng
nhất, sửa nhanh từng ô** (Unit/Category/Material/Supplier/Channel đúng dạng này). Master-detail (kiểu
`fn-set`) phù hợp hơn khi 1 record có **nhiều field phức tạp cần validate chéo trước khi lưu** (như
Customer ở `apar/101/a` — hạn mức + kỳ hạn + % chiết khấu + % cảnh báo phải hợp lệ cùng lúc). Vì 4 màn
sbiz hiện tại đều là danh sách phẳng ít field/dòng, **không đề xuất đổi sang master-detail** — giữ
nguyên TGrid inline là lựa chọn đúng cho category #8/#9/#10.

---

## SYSTEM VERDICT

18/18 màn Setting đã được đọc trực tiếp (`.vm.ts` + `index.vue`) trong lượt này, không dựa vào tóm tắt
T-024 cũ. Kết quả: **1/18 màn (`apar/101/a`, phần KH) đã có dữ liệu thật** (T-025); **17/18 màn còn lại
100% mock `ref` cục bộ**, đa số tự khai `// TODO BE:` (ngoại lệ: `cf/102/a`, `cf/103/a` — vẫn thiếu
disclosure, đúng T-024 §3.4). Phát hiện mới so với T-024: (1) category TCTD/Ngân hàng lớn hơn đã biết —
5 màn trong 18 màn giữ mock riêng (không phải 3 như T-024 từng nêu); (2) 4 màn MD lệch chuẩn `fn-set`
master-width 360px (`cfo/102`=380, `cfo/103`=380, `data/101`=380, `data/102`=420 — lệch nặng nhất); (3)
`form/101/a` lệch chuẩn page max-width 1400 (đang 1200); (4) category "field-code BCTC" (#6) và "Nhà
cung cấp" (#2 vs #10) là 2 xung đột schema/tên chưa từng được gọi tên rõ trước đây. UK-viewport-review
đã tồn tại sẵn cho cả 18 màn (không cần tạo mới) — chỉ 1/18 (`cf/101/a`) đạt Status READY, còn lại DRAFT.

## TOP 5 CATEGORY CẦN CANONICAL HOÁ TRƯỚC (xếp theo mức trùng lặp × số màn phụ thuộc)

1. **TCTD/Ngân hàng** (category #3) — 5 màn trong 18 (+ ≥1 ngoài phạm vi, chưa re-verify) giữ mock độc
   lập, 5 schema khác nhau. Mức trùng lặp cao nhất, nhưng CẦN thiết kế field mở rộng theo use-case
   (không phải 1 bảng phẳng) — việc lớn, nên bắt đầu bằng lát cắt nhỏ nhất (xem mục dưới).
2. **Chỉ tiêu BCTC/biến công thức/field-code** (category #6) — 3 nơi (`form/101`, `data/102`, và
   `data/002/a` ngoài 18 màn) đồng bộ tay qua comment; rủi ro cao nhất nếu 1 field đổi mà quên đồng bộ
   vì đây là đầu vào cho toàn bộ pipeline phân tích downstream.
3. **Đối tác NCC/Supplier** (category #2 vs #10) — không phải trùng lặp kỹ thuật mà là XUNG ĐỘT TÊN
   giữa 2 khái niệm khác nhau (`apar/101/a` AP-side vs `sbiz/005/a` sourcing-side) — cần quyết định đặt
   tên trước khi ai đó vô tình gộp nhầm.
4. **Thuế suất + Chế độ kế toán** (category #4 + #5) — 2 duplication nhỏ nhưng cùng nguyên nhân gốc
   (CFO/DATA module chưa đọc SYS thật) — sửa rẻ, đã tự nhận trong comment cả 2 phía.
5. **Kỳ phân tích/Period** (category #7) — 3 granularity khác nhau, chưa chắc nên gộp — xếp cuối vì
   cần quyết định kiến trúc trước khi build, rủi ro làm sai hướng nếu vội.

## MÀN HÌNH NÊN LÀM TIẾP THEO

**`cf/101/a` → xây `BankAccount` entity thật (mirror pattern Invoice/Customer: `func/app/bankaccount/`
+ `func/ws/bankaccount/`), sau đó nối `sys/103/a` đọc từ entity đó thay cho `MOCK_ACCOUNT_OPTIONS`.**

Lý do chọn đúng 1 lát cắt nhỏ, theo đúng nhịp T-020→T-025 (1 entity + 1 màn Setting real + màn tiêu
thụ nó, không làm nhiều màn cùng lúc):
- `cf/101/a` đã là màn MD duy nhất đạt Status **READY** trong 18 màn (layout đã chuẩn, ít việc phụ).
- `sys/103/a` đã tự nhận rõ trong comment rằng nó NÊN đọc từ `cf/101/a` nhưng chưa làm — đây là gap
  nhỏ nhất, rõ ràng nhất, ít rủi ro nhất trong toàn bộ category #3.
- Không đụng tới 4 use-case phức tạp hơn của category #3 (`cf/103` phái sinh, `cfo/102` covenant,
  `cfo/103` vốn-hạn-mức) — những use-case đó cần thiết kế field mở rộng riêng, để lại cho gate sau.

## RISKS

- Category #3 (TCTD) nếu vội canonical hoá cả 5 use-case cùng lúc sẽ lặp lại đúng sai lầm mà audit này
  đang cảnh báo (ép nhiều nhu cầu khác nhau vào 1 schema) — PHẢI làm từng lát cắt (`cf/101`+`sys/103`
  trước, các màn còn lại sau, mỗi màn 1 gate riêng).
- 4 phát hiện lệch `master-width`/`max-width` (cfo/102, cfo/103, data/101, data/102, form/101) là việc
  **layout thuần**, không phụ thuộc entity nào — có thể sửa độc lập, nhưng KHÔNG nằm trong lượt audit
  này (đây là audit read-only) — cần 1 gate riêng (nhỏ, an toàn) nếu muốn dọn trước khi làm entity mới.
- Category #6 (field-code BCTC) chưa đọc trực tiếp `data/002/a` trong lượt này (ngoài phạm vi 18 màn) —
  mọi nhận định về category #6 dựa trên comment của `form/101`/`data/102` trích dẫn nó, cần đọc trực
  tiếp `data/002/a` trước khi quyết canonical owner, không suy đoán thêm.
- `cfo/005/a` (ngoài 18 màn) được T-024 ghi nhận cũng giữ dữ liệu TCTD — chưa re-verify trong lượt này,
  chỉ trích dẫn cũ; số 5 màn trùng lặp ở category #3 có thể còn cao hơn nếu tính cả `cfo/005/a`.

## READY FOR IMPLEMENTATION: NO
