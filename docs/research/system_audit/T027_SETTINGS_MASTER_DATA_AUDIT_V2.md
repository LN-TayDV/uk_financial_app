# T-027 — Settings/CRUD Master-Data & UK Table-Detail Audit (v2)

**Read-only audit. No code, entity, or layout changed in this pass.**

This supersedes `T026_SETTINGS_MASTER_DATA_AUDIT.md` (v1). v1's Phase 0 category registry (data/
persistence findings) was built from fresh reads of all 18 `.vm.ts` files in the same investigative
session and is **carried forward unchanged** here — nothing in the v2 review found any error in v1's
*data* findings. What v2 fixes is a **layout-capture bug in v1's Phase 1**: v1 read `form/101/a`
narratively (prose-style) and caught `:max-width="1200"` on `<app-page-layout>` but missed
`:master-width="420"` on `<app-master-detail-layout>` a few lines below, in the **same file** — because
nothing forced a blind, exhaustive sweep of both properties across all 18 screens before writing any
verdict. v2 adds **Phase 0.5**, a mandatory grep sweep of `master-width`/`:max-width` across all 18
screens, run *before* any Phase 1 layout sentence is written. That sweep changed the numeric picture
meaningfully — including on the audit's own "gold reference" screen (see below).

---

## PHASE 0 — Master Data Category Registry (carried forward from v1, unchanged)

| # | Category | Field schema | Đang xuất hiện ở màn nào | Canonical owner đề xuất | Mức trùng lặp |
|---|---|---|---|---|---|
| 1 | Đối tác — Khách hàng (Customer) | `id·name·creditLimit·paymentTermDays·earlyPaymentDiscountPercent·alertThresholdPercent·updatedAt` | Real entity `func.app.customer` (T-025). `apar/101/a` (KH, khớp 100%), `apar/001/a` (`customersByName`, khớp 100%). `data/004/a` vẫn chỉ có `Invoice.customerName` chuỗi thô, không FK. | **Đã có** — `func.app.customer` | 0 mock trùng còn lại trong 18 màn (T-025 đã dọn). |
| 2 | Đối tác — NCC (apar-side, AP) | `id·doiTac·loaiDoiTac:'NCC'·hanMucTinDung·soNgayChoNo·chietKhauThanhToanSom·canhBaoDatPhanTram` | `apar/101/a` → `PARTNERS_NCC_MOCK` (4 dòng). | Chưa có entity (không có Payable/Supplier thật). | 1 bảng, không trùng nội bộ — **trùng TÊN, khác SCHEMA** với #12. |
| 3 | TCTD / Ngân hàng | Không có schema chung — 5 hình dạng độc lập | `cf/101/a, cf/103/a, cfo/102/a, cfo/103/a, sys/103/a` — lệch schema nhau hoàn toàn | Chưa có; đề xuất core `id·code·tenTCTD` tối thiểu + field mở rộng theo use-case | **5 bảng mock độc lập** trong 18 màn (`cfo/005/a` ngoài phạm vi — T-024 có nhắc, chưa re-verify lượt này). |
| 4 | Thuế suất mô hình | `year·thueSuatTNDN·readonly` | Owner `sys/102/a`. Duplicate: `cfo/101/a`'s `THUE_SUAT_TNDN=20` hằng số riêng. | **Đã có chỗ đúng** — `sys/102/a` | 1 bảng trùng. |
| 5 | Chế độ kế toán/BCTC | `cheDoKeToan:'TT200'|'TT133'|'TT99'` | Owner `sys/101/a`. Duplicate: `data/102/a`'s `cheDoKeToan='TT99/2025/TT-BTC'` riêng. | **Đã có chỗ đúng** — `sys/101/a` | 1 bảng trùng. |
| 6 | Chỉ tiêu BCTC/biến công thức | Field-code (`DT,LNST,EBIT,...`) + nhãn + kiểu + nguồn cột | `form/101/a` (13 biến), `data/102/a` (15-16 dòng mapping), `data/002/a` (ngoài 18 màn, chưa re-đọc — chỉ trích comment của 2 màn kia) | Chưa xác định — cần đọc `data/002/a` trước khi chọn owner | 3 nơi giữ field-code độc lập, đồng bộ tay qua comment. |
| 7 | Kỳ phân tích/Period | Không có schema chung — 3 granularity khác nhau | `sys/105/a` (quý+badge chất lượng), `cfo/101/a` (quý lịch sử), `cfo/103/a` (năm roadmap) | Chưa có "period spine" thật (`sys/105/a` tự nhận "MAIN-DATA-01 chưa xây") | Không phải trùng lặp thật — XUNG ĐỘT granularity, không tự gộp. |
| 8 | Đơn vị đo & Danh mục | `SbizUnit`, `SbizCategory` | Chỉ `sbiz/003/a` — real backend | Đã có, đã thật | 0 trùng — cô lập khỏi 18 màn Setting. |
| 9 | Nguyên liệu | `SbizMaterial` | Chỉ `sbiz/004/a` — real backend | Đã có, đã thật | 0 trùng. |
| 10 | NCC SBIZ + Kênh bán hàng | `SbizSupplier`, `SbizChannel` | Chỉ `sbiz/005/a` — real backend | Đã có, đã thật | 0 trùng nội bộ — trùng TÊN với #2. |
| 11 | Doanh nghiệp/Company | `Sys101CompanyInfo` vs `SbizBusiness` | `sys/101/a` (mock, FN) vs `sbiz/002/a` (real, SBIZ) | Không đề xuất gộp — khác mục đích | Không tính là trùng lặp cần canonical hoá. |
| 12 | Kênh nạp dữ liệu | `Data101Channel` | Chỉ `data/101/a` | `data/101/a` | 0 trùng. |
| 13 | Vai trò/Phân quyền | `Sys104MatrixRow` | Chỉ `sys/104/a` | `sys/104/a` | 0 trùng. |
| 14 | Ngưỡng stale & thiếu field | `Data103Thresholds` | Chỉ `data/103/a` | `data/103/a` | 0 trùng. |
| 15 | Ngưỡng tập trung kinh tế | `Cfo104Thresholds` | Chỉ `cfo/104/a` | `cfo/104/a` | 0 trùng. |
| 16 | Covenant tín dụng | `Cfo102Covenant` | Chỉ `cfo/102/a` (sub-field `tenNganHangVay` thuộc #3) | `cfo/102/a` | 0 trùng phần covenant. |
| 17 | Kịch bản dự báo dòng tiền | `Cf102Scenario` | Chỉ `cf/102/a` | `cf/102/a` | 0 trùng. |
| 18 | WACC/CAPM | `Cfo101CapmForm` | Chỉ `cfo/101/a` | `cfo/101/a` | 0 trùng. |
| 19 | Ngôn ngữ & định dạng | 3 hằng số lock + `donViTienMacDinh` | Chỉ `sys/106/a` | `sys/106/a` | 0 trùng. |
| 20 | TK ngân hàng mặc định (stub) | Không phải category riêng | `sys/103/a` (chọn 1 id từ #3's `cf/101/a`) | Nên đọc thẳng `cf/101/a` khi #3 có entity thật | Xem #3. |

Xung đột cần người quyết định (không tự gộp): "NCC/Supplier" (#2 vs #10), "TCTD/Ngân hàng" (#3, 5 mục
đích khác nhau), "Kỳ phân tích" (#7, 3 granularity), "Doanh nghiệp" (#11, 2 module khác nhau).

---

## PHASE 0.5 — Numeric layout property sweep (mới ở v2, kết quả thật)

Lệnh chạy thật (không đọc theo mạch văn — grep mù toàn bộ trước khi viết bất kỳ câu verdict nào):

```
grep -rn "master-width|:max-width" view/**/index.vue    (toàn repo, lọc lại 18 màn)
grep -rn "<app-page-layout"          view/**/index.vue    (toàn repo, lọc lại 18 màn — bắt cả trường
                                                             hợp KHÔNG có :max-width, tức "" rỗng)
```

Kết quả thật, từng dòng, cho đúng 18 màn (chuẩn `fn-set`: `master-width="360"` cho MD, page
`max-width="1400"` cho MD SET):

| Màn | `master-width` (nếu có) | `:max-width` trên `app-page-layout` | `align` | Ghi chú |
|---|---|---|---|---|
| `apar/101/a` | **`"620"`** ← MỚI PHÁT HIỆN, v1 không bắt được | *(không có prop — CSS class `.apar101-a-page{max-width:1400px}` xử lý bằng CSS, không phải prop)* | `start` | **Lệch NẶNG NHẤT trong 18 màn** — 620 so với chuẩn 360, lệch 260px, gấp đôi mức lệch của `data/102/a`/`form/101/a` (420). |
| `cf/101/a` | `"360"` ✓ | *(không có prop)* | `start` | Đúng chuẩn master-width. Màn duy nhất Status READY. |
| `cf/102/a` | `"360"` ✓ | *(không có prop)* | `start` | Đúng chuẩn. |
| `cf/103/a` | `"360"` ✓ (tab 'tctd') | *(không có prop)* | `start` | Đúng chuẩn. |
| `cfo/101/a` | — (không MD) | *(không có prop)* | `start` | Không áp dụng master-width. |
| `cfo/102/a` | `"380"` ✗ | *(không có prop)* | `start` | Lệch 20px. |
| `cfo/103/a` | `"380"` ✗ | *(không có prop)* | *(không có prop `align` luôn)* | Lệch 20px; cũng thiếu `align`. |
| `cfo/104/a` | — (không MD) | *(không có prop)* | `start` | Không áp dụng. |
| `sys/101/a` | — (không MD) | `"720"` | `center` | Đúng dải "Form SET hẹp" (560-960). |
| `sys/102/a` | — (không MD) | `"900"` | `center` | Đúng dải. |
| `sys/103/a` | — (không MD) | `"640"` | `center` | Đúng dải. |
| `sys/104/a` | — (không MD) | `"1000"` | `center` | Đúng dải (matrix, rộng hơn form thường nhưng hợp lý). |
| `sys/105/a` | — (không MD) | `"640"` | `center` | Đúng dải. |
| `sys/106/a` | — (không MD) | `"560"` | `center` | Đúng dải. |
| `form/101/a` | **`"420"`** ✗ (đồng hạng tệ nhì) | **`"1200"`** ✗ | `center` | **2 vi phạm trong CÙNG 1 file** — đúng lỗi v1 đã bỏ sót. |
| `data/101/a` | `"380"` ✗ | *(không có prop)* | *(không có prop `align`)* | Lệch 20px. |
| `data/102/a` | **`"420"`** ✗ (đồng hạng tệ nhì với form/101) | *(không có prop)* | *(không có prop `align`)* | v1 gọi đây là "worst offender duy nhất" — SAI, hoà với `form/101/a`, và cả hai đều thấp hơn `apar/101/a`. |
| `data/103/a` | — (không MD) | *(không có prop)* | `start` | Không áp dụng (single form, không grid). |

**Kết luận số học (thay thế hoàn toàn kết luận của v1):**

- **6 màn** lệch `master-width` (không phải 4 như v1 báo): `apar/101/a`(620), `form/101/a`(420),
  `data/102/a`(420), `cfo/102/a`(380), `cfo/103/a`(380), `data/101/a`(380).
- **Màn lệch nặng nhất là `apar/101/a` (620)**, không phải `data/102/a` — v1 chưa từng đọc
  `apar/101/a`'s `index.vue` cho property này trong lượt trước (chỉ suy từ CSS convention), nay grep
  trực tiếp phát hiện. Đáng chú ý: đây chính là màn được dùng làm **REFERENCE pattern** cho toàn bộ
  audit (mục "Ngữ cảnh bắt buộc" #3) — nó đúng về pattern DỮ LIỆU (real Customer CRUD) nhưng SAI nặng
  nhất về con số layout `fn-set`. Hai trục "đúng chuẩn data" và "đúng chuẩn layout number" độc lập
  nhau — không nên dùng 1 màn làm reference cho cả hai nếu chưa tự kiểm tra riêng từng trục.
- **`form/101/a` và `data/102/a` đồng hạng nhì** (420 = 420), không phải `data/102/a` một mình.
- Chỉ `form/101/a` lệch **cả 2** property trong cùng 1 màn (master-width VÀ page max-width).
- **Phát hiện thêm ngoài yêu cầu gốc**: không màn MD nào trong 9 màn MD (`apar/101, cf/101-103,
  cfo/102-103, form/101, data/101-102`) thực sự truyền prop `:max-width="1400"` — 8/9 màn KHÔNG có
  prop này trên `<app-page-layout>` (dựa vào CSS class riêng của từng màn để giới hạn 1400px về mặt
  hiển thị, hoặc không giới hạn gì — chưa xác nhận CSS của tất cả 8 màn trong lượt này); chỉ
  `form/101/a` truyền prop nhưng SAI giá trị (1200). Không rõ liệu việc thiếu prop có gây lệch giữa độ
  rộng mà logic JS của `app-page-layout`/`nts-t-grid`'s `fillParent` tính toán (có thể default 2400,
  theo `fn-screen-shell`'s R-fill-01 cho màn grid chính) và độ rộng CSS thực tế hiển thị (1400, nếu có
  class) hay không — đây CHÍNH LÀ loại lỗi mà mọi `uk-viewport-review.md` của 9 màn MD này đã tự ghi
  P0 "tGrid fillParent/stretch full pane needs runtime verify after engine fix" — có thể cùng nguyên
  nhân gốc, nhưng cần verify runtime (DOM/MCP), KHÔNG suy đoán thêm ở đây — flag làm RISK, không kết
  luận là bug xác nhận.
- Không màn nào trong 9 màn single-form (`cfo/101, cfo/104, sys/101-106, data/103`) lệch — page
  max-width của chúng nằm trong dải 560-1000, đúng archetype "Form SET hẹp" theo `uk-viewport-review`.

---

## PHASE 1 — Audit từng màn (18 màn, đối chiếu Phase 0.5)

### apar/101/a (SET-APAR-01)
- Category dữ liệu chính: #1 Customer (real, T-025) + #2 NCC (mock)
- Field hiện tại: `Apar101Partner{id, doiTac, loaiDoiTac:'KH'|'NCC', hanMucTinDung, soNgayChoNo, chietKhauThanhToanSom, canhBaoDatPhanTram}` — KH mapped từ `Customer` real; NCC từ `PARTNERS_NCC_MOCK` (4 dòng).
- Field còn thiếu: không.
- Field thừa/riêng: không.
- Persistence hiện tại: **KH = real** (`customerApi`, T-025). **NCC = mock**, không TODO BE (đã ghi rõ lý do trong header: không có Payable/Supplier entity thật).
- Layout hiện tại: `app-page-layout align="start"` (KHÔNG có prop `:max-width` — dựa CSS class `.apar101-a-page{max-width:1400px}`) > `app-master-detail-layout :master-width="620"` (grep xác nhận, dòng 135 `index.vue`).
- Có phù hợp UK table-detail theo `fn-set`: **KHÔNG** trên trục con số — `master-width=620` lệch chuẩn 360 nặng nhất trong toàn bộ 18 màn (gấp ~1.7 lần chuẩn). `uk-viewport-review` Status = DRAFT, gap P0 "tGrid fillParent/stretch cần verify runtime" — nay có bằng chứng số cụ thể để đóng gap đó. Đúng chuẩn trên trục DATA (KH real).
- Đề xuất: (1) P1 layout ƯU TIÊN CAO (đã có bằng chứng số, dễ sửa, không đụng data) — sửa `master-width` 620→360. (2) Không dùng màn này làm ví dụ layout mẫu cho tới khi sửa xong — chỉ dùng làm ví dụ pattern DATA.

### cf/101/a (SET-CF-01)
- Category dữ liệu chính: #3 TCTD/Ngân hàng (dạng "tài khoản vận hành")
- Field hiện tại: `Cf101Account{id, code, tenNganHang, soTaiKhoan, tenChuTK, maAPI, taiKhoanKeToan, trangThaiKetNoi:'Hoạt động'|'Lỗi', lanDongBoCuoi}`.
- Field còn thiếu/thừa: không.
- Persistence hiện tại: mock `ref`, TODO BE verbatim: `// TODO BE: tên DN thật lấy từ SET-SYS-01 khi có API`, `// TODO BE: gọi API kiểm tra kết nối Open Banking thật`.
- Layout hiện tại: `app-page-layout align="start"` (không có `:max-width` prop) > `app-master-detail-layout :master-width="360"` (grep xác nhận — đúng chuẩn).
- Có phù hợp UK table-detail theo `fn-set`: Status review = **READY** (duy nhất trong 18 màn). Master-width đúng 360. Gap còn lại chỉ P1/P2 (visual polish) + P0 chung hệ thống (tGrid runtime verify, không riêng màn này).
- Đề xuất: Ứng viên tốt nhất làm canonical owner category #3 (xem khuyến nghị cuối). Ưu tiên CAO.

### cf/102/a (SET-CF-02)
- Category dữ liệu chính: #17 Kịch bản dự báo dòng tiền (riêng)
- Field hiện tại: `Cf102Scenario{id, code, tenKichBan, heSoGiamDoanhThu, soNgayTreThu, bienDongLaiSuat, nguongTienMatAnToan, nguongGoiYMillerOrr, nguongGoiYBaumol, macDinh:boolean}`.
- Field còn thiếu/thừa: không.
- Persistence hiện tại: mock `ref`, **không có `// TODO BE:`** (đúng T-024 §3.4, vẫn còn).
- Layout hiện tại: `app-page-layout align="start"` (không `:max-width`) > `app-master-detail-layout :master-width="360"` (đúng chuẩn).
- Có phù hợp UK table-detail theo `fn-set`: Status = DRAFT, master-width đúng 360, gap P0 chung (anatomy/search/tGrid runtime).
- Đề xuất: (1) P1 — thêm disclosure "chưa có BE" còn thiếu. (2) Không cần entity mới.

### cf/103/a (SET-CF-03)
- Category dữ liệu chính: #3 TCTD (dạng "đối tác phái sinh FX")
- Field hiện tại: `Cf103Counterparty{id, code, tenTCTD, loaiHinhDuocPhep: LoaiHinhPhaiSinh[], ghiChu}` + tab 2 settings đơn (`nguonTyGiaTrungTam`, `bienDoGiaoDich`).
- Field còn thiếu/thừa: `loaiHinhDuocPhep[]` đặc thù, hợp lý giữ.
- Persistence hiện tại: mock `ref`, **không có `// TODO BE:`** (đúng T-024 §3.4).
- Layout hiện tại: `nts-tab-panel` > tab 'tctd' = `app-master-detail-layout :master-width="360"` (đúng chuẩn, grep xác nhận), tab 'biendo' = form đơn; wrapper `app-page-layout align="start"` (không `:max-width`).
- Có phù hợp UK table-detail theo `fn-set`: Status = DRAFT, master-width đúng 360, gap P0 chung.
- Đề xuất: (1) P1 — thêm disclosure "chưa có BE". (2) Nếu category #3 canonical hoá quanh `cf/101/a`, `loaiHinhDuocPhep`/`ghiChu` là field mở rộng riêng của use-case phái sinh.

### cfo/101/a (SET-CFO-01)
- Category dữ liệu chính: #18 WACC/CAPM (riêng) + đọc chéo #4 Thuế suất (duplicate)
- Field hiện tại: `Cfo101CapmForm{rf, rmRf, beta, dv, rdPreTax}`; readonly `Cfo101HistoricalCapm`, `Cfo101HistoricalResult`.
- Field thừa: `THUE_SUAT_TNDN=20` — bản sao category #4, nên đọc từ sys/102.
- Persistence hiện tại: mock, TODO BE verbatim (x3, xem sys-tax-model/BCTC/wacc); 1 lời gọi API thật (`postFormulaEvaluate`) chỉ advisory.
- Layout hiện tại: `app-page-layout align="start"` (không `:max-width` prop) — single form nhiều `<section>`, HTML `<table>` cho lịch sử kỳ (ADR-FE-07 matrix, theo review).
- Có phù hợp UK table-detail theo `fn-set`: Không áp dụng trực tiếp (archetype "C-Matrix", không phải MD SET) — HTML `<table>` có ADR che, đúng R-comp-02. Status = DRAFT.
- Đề xuất: nối `THUE_SUAT_TNDN` sang đọc thật từ sys/102 khi category #4 canonical hoá. Ưu tiên TRUNG BÌNH.

### cfo/102/a (SET-CFO-02)
- Category dữ liệu chính: #16 Covenant + sub-field #3 TCTD
- Field hiện tại: `Cfo102Covenant{id, tenNganHangVay, icrToiThieu, noTrenEBITDAToiDa, dscrToiThieu, nguongCanhBao, tyLeTonThatVoNo}` + `NGUONG_PHAP_LY_DE=3.0` + `NGAN_HANG_OPTIONS` (6 bank).
- Field thừa: không — mọi field covenant-specific hợp lý, trừ `tenNganHangVay` nên trỏ category #3.
- Persistence hiện tại: mock, TODO BE verbatim: `PUT /settings/cfo/covenants thật`.
- Layout hiện tại: `app-page-layout align="start"` (không `:max-width`) > `app-master-detail-layout :master-width="380"` (grep xác nhận — **LỆCH 20px so chuẩn 360**).
- Có phù hợp UK table-detail theo `fn-set`: Status = DRAFT, master-width sai 380 (đã xác nhận số cụ thể qua Phase 0.5, không chỉ mô tả chung chung).
- Đề xuất: (1) P1 layout — sửa 380→360. (2) P3 data — `tenNganHangVay` → FK khi category #3 có canonical.

### cfo/103/a (SET-CFO-03)
- Category dữ liệu chính: #3 TCTD (dạng "vốn tự có + hạn mức roadmap")
- Field hiện tại: `Cfo103RoadmapRow{year, tyLeHanMuc1KH, tyLeHanMucNhomLienQuan, readonly}` (6 dòng) + `Cfo103Tctd{id, tenTCTD, vonTuCoNH, ghiChu}` (4 dòng).
- Field thừa: `vonTuCoNH` — đặc thù tính hạn mức, không thuộc core Bank entity tối thiểu.
- Persistence hiện tại: mock, TODO BE verbatim (x2): `PUT /settings/cfo/credit-limit-params thật`.
- Layout hiện tại: `app-page-layout` **KHÔNG có `align` prop lẫn `:max-width`** (khác mọi màn khác — grep xác nhận dòng 91, chỉ `class="cfo103-a-page"`) — HTML `<table>` roadmap (ADR) + `app-master-detail-layout :master-width="380"` (**LỆCH 20px**).
- Có phù hợp UK table-detail theo `fn-set`: Status = DRAFT, master-width sai 380. **Phát hiện thêm**: đây là màn DUY NHẤT trong 18 màn thiếu cả `align` lẫn `:max-width` trên `app-page-layout` — không tự suy đoán lý do, chỉ ghi nhận.
- Đề xuất: (1) P1 layout — sửa master-width 380→360, thêm `align="start"` cho nhất quán với 17 màn còn lại. (2) P3 data — khi category #3 canonical hoá, `Cfo103Tctd` là field mở rộng "vốn tự có".

### cfo/104/a (SET-CFO-04)
- Category dữ liệu chính: #15 Ngưỡng tập trung kinh tế (riêng)
- Field hiện tại: `Cfo104Thresholds{nguongThiPhanKetHop, nguongTongTaiSanKetHop, nguongTongDoanhThuKetHop, doTreXinPhepUocTinh, chiPhiTuanThuUocTinh}` — object đơn.
- Field thừa/thiếu: không.
- Persistence hiện tại: mock snapshot, TODO BE verbatim: `PUT /settings/cfo/concentration-thresholds thật`.
- Layout hiện tại: `app-page-layout align="start"` (không `:max-width` prop, grep xác nhận dòng 6) — single form 2 `<section>`, không grid/MD.
- Có phù hợp UK table-detail theo `fn-set`: Không áp dụng (không MD, không có list nên "business list nên là nts-t-grid" không áp dụng). Status = DRAFT, gap chỉ P2.
- Đề xuất: không cần entity mới, không cần đổi layout.

### sys/101/a (SET-SYS-01)
- Category dữ liệu chính: #11 Doanh nghiệp + #5 Chế độ kế toán (canonical owner)
- Field hiện tại: `Sys101CompanyInfo{tenDoanhNghiep, maSoThue, diaChiTruSo, nganhNghe, loaiHinhDN, cheDoKeToan, namTaiChinhBatDau}`.
- Field thừa/thiếu: không — canonical owner tự nhiên category #5.
- Persistence hiện tại: mock snapshot, TODO BE verbatim (x2): `GET/PUT /settings/sys/company`.
- Layout hiện tại: `app-page-layout :max-width="720" align="center"` (grep xác nhận) > `app-form-layout`, single form ("Pattern D DETAIL FORM").
- Có phù hợp UK table-detail theo `fn-set`: Không áp dụng (không MD) — 720px đúng dải "Form SET hẹp (560-960)" theo review. Status = DRAFT, gap chỉ P2.
- Đề xuất: ưu tiên TRUNG BÌNH-CAO — canonical owner tự nhiên `cheDoKeToan`; `data/102/a` nên đọc từ đây khi có backend thật.

### sys/102/a (SET-SYS-02)
- Category dữ liệu chính: #4 Thuế suất mô hình (canonical owner)
- Field hiện tại: `Sys102TaxYearRow{year, thueSuatTNDN, readonly}` (5 dòng) + `phuongPhapVAT` + `kyKeKhaiVAT`.
- Field thừa: `phuongPhapVAT`, `kyKeKhaiVAT` — hợp lý, đặc thù VAT.
- Persistence hiện tại: mock snapshot, TODO BE verbatim (x2) tương tự sys/101.
- Layout hiện tại: `app-page-layout :max-width="900" align="center"` (grep xác nhận) — HTML `<table>` (ADR-FE-07 matrix) + form VAT, không MD.
- Có phù hợp UK table-detail theo `fn-set`: Không áp dụng (matrix, không MD). 900px đúng dải "Form SET hẹp". Status = DRAFT, archetype "C-Matrix", gap P2 (ADR-FE-07 giữ tạm).
- Đề xuất: ưu tiên TRUNG BÌNH-CAO — canonical owner category #4; `cfo/101/a` nên đọc từ đây.

### sys/103/a (SET-SYS-03, merge-stub)
- Category dữ liệu chính: #20 (stub của #3 TCTD)
- Field hiện tại: `Sys103BankAccountOption{id, label}` (2 dòng).
- Field thừa/thiếu: không — stub cố ý.
- Persistence hiện tại: mock, TODO BE verbatim: `GET /settings/cf/accounts — hiện mock độc lập, không liên kết state thật với fn-cf-101`, `PUT /settings/sys/bank-default thật`.
- Layout hiện tại: `app-page-layout :max-width="640" align="center"` (grep xác nhận) > `app-form-layout` — 1 combo-box + link `openCf101()`. Xác nhận: không CRUD, merge-stub thật.
- Có phù hợp UK table-detail theo `fn-set`: Không áp dụng (không MD, không list). 640px đúng dải "Form SET hẹp". Status = DRAFT, gap chỉ P2.
- Đề xuất: **Ưu tiên CAO NHẤT** — gap nhỏ nhất, đã tự nhận rõ trong comment, chỉ cần `cf/101/a` có entity thật là màn này đổi nguồn ngay. Xem khuyến nghị cuối.

### sys/104/a (SET-SYS-04)
- Category dữ liệu chính: #13 Vai trò/Phân quyền (riêng)
- Field hiện tại: `Sys104MatrixRow{module, label, ktt, cfo, gd, qtv}` (8 dòng).
- Field thừa/thiếu: không.
- Persistence hiện tại: mock snapshot, TODO BE verbatim (x2) tương tự các màn sys khác.
- Layout hiện tại: `app-page-layout :max-width="1000" align="center"` (grep xác nhận) — HTML `<table>` trong `.uk-app-grid-host` (ADR-FE-07, "Pattern K MATRIX"), không MD.
- Có phù hợp UK table-detail theo `fn-set`: Không áp dụng (matrix). 1000px hợp lý cho ma trận 8×4. Status = DRAFT, gap P2 (ADR-FE-07 giữ tạm).
- Đề xuất: không cần entity mới, không đổi layout khỏi matrix pattern.

### sys/105/a (SET-SYS-05)
- Category dữ liệu chính: #7 Kỳ phân tích/Period (1 trong 3 hình dạng xung đột)
- Field hiện tại: `Sys105PeriodOption{id, label, trangThai:'DAY_DU'|'THIEU'|'STALE'}` (4 dòng) + `BADGE_LABEL`.
- Field thừa: `trangThai` — đặc thù màn này, không có ở 2 hình dạng Period khác.
- Persistence hiện tại: mock, TODO BE verbatim (x2): `period spine từ GET /data/readiness/summary`, `PUT /settings/sys/current-period thật`.
- Layout hiện tại: `app-page-layout :max-width="640" align="center"` (grep xác nhận) > `app-form-layout`, single form.
- Có phù hợp UK table-detail theo `fn-set`: Không áp dụng (không MD). 640px đúng dải. Status = DRAFT, gap chỉ P2.
- Đề xuất: ứng viên tự nhiên cho "period spine" canonical (category #7) nếu xây sau — KHÔNG đề xuất làm ngay (rủi ro lớn hơn 1 gate).

### sys/106/a (SET-SYS-07)
- Category dữ liệu chính: #19 Ngôn ngữ & định dạng (riêng)
- Field hiện tại: 3 hằng số MVP-lock + `donViTienMacDinh: ref('VND')` (duy nhất sửa được).
- Field thừa: 3 hằng số lock — cố ý không làm input (SPEC §8 mục 1), không phải thiếu sót.
- Persistence hiện tại: mock, TODO BE verbatim: `PUT /settings/sys/locale thật`.
- Layout hiện tại: `app-page-layout :max-width="560" align="center"` (grep xác nhận) > `app-form-layout`, single form.
- Có phù hợp UK table-detail theo `fn-set`: Không áp dụng. 560px đúng dải hẹp nhất. Status = DRAFT, gap P2.
- Đề xuất: không cần entity mới — 1 field, giữ nguyên form đơn giản.

### form/101/a (SET-FORM-01)
- Category dữ liệu chính: #6 Chỉ tiêu BCTC/biến công thức (1 trong 3 nơi)
- Field hiện tại: `Form101Variable{maBien, tenBien, kieuDuLieu, nguonDuLieu, duongDanBCTC, moTa, dungBoiCongThuc: number[]}` (13 dòng).
- Field thừa: `dungBoiCongThuc[]` — hợp lý, chặn xoá biến đang dùng.
- Persistence hiện tại: mock `ref`, TODO BE verbatim: `GET /settings/form/variables thật`.
- Layout hiện tại: `app-page-layout :max-width="1200" align="center"` (grep xác nhận dòng 79 — **LỆCH chuẩn 1400**) > `app-master-detail-layout :master-width="420"` (grep xác nhận dòng 105 — **LỆCH chuẩn 360, đây chính là lỗi v1 bỏ sót**), master = `nts-t-grid`.
- Có phù hợp UK table-detail theo `fn-set`: **KHÔNG, 2 vi phạm cùng lúc** — page max-width 1200≠1400 VÀ master-width 420≠360, cả hai đã xác nhận bằng grep trực tiếp cùng 1 lượt quét. Status = DRAFT, gap P0 chung MD.
- Đề xuất: (1) P1 layout ƯU TIÊN CAO — sửa cả 2 giá trị (1200→1400, 420→360) cùng lúc vì cùng 1 file. (2) P3 data — field-code identity nên hợp nhất với `data/102/a` khi category #6 được xây.

### data/101/a (SET-DATA-01)
- Category dữ liệu chính: #12 Kênh nạp dữ liệu (riêng)
- Field hiện tại: `Data101Channel{id, kenhNap, lichNhac, ownerKTT, allowedSourceSystems: string[], trangThai}` (2 dòng) + `SOURCE_SYSTEM_OPTIONS`.
- Field thừa/thiếu: không.
- Persistence hiện tại: mock `ref`, TODO BE verbatim (x2): `GET /settings/data/intake`, `POST .../test-connection thật`.
- Layout hiện tại: `app-page-layout` **KHÔNG có `align` lẫn `:max-width`** (grep xác nhận dòng 89, chỉ `class="data101-a-page"`) > `app-master-detail-layout :master-width="380"` (**LỆCH 20px**).
- Có phù hợp UK table-detail theo `fn-set`: Status = DRAFT, master-width sai 380 (xác nhận số). Cùng `cfo/103/a`, thiếu cả `align` lẫn `:max-width` prop.
- Đề xuất: (1) P1 layout — sửa master-width 380→360, thêm `align="start"`. (2) Không cần entity mới cho category #12.

### data/102/a (SET-DATA-02)
- Category dữ liệu chính: #6 Chỉ tiêu BCTC/mapping + đọc chéo #5 Chế độ kế toán (duplicate)
- Field hiện tại: `Data102MapRow{id, maNoiBo, nhan, cotFile, maDongTT, batBuocPack: string[]}` (15-16 dòng) + `cheDoKeToan='TT99/2025/TT-BTC'` (bản sao category #5).
- Field thừa: `cheDoKeToan` — bản sao category #5, không phải field riêng hợp lý.
- Persistence hiện tại: mock `ref`, TODO BE verbatim (x3, mapping+import) + `cheDoKeToan`'s riêng: `readonly từ SET-SYS-01 khi có API`.
- Layout hiện tại: `app-page-layout` **KHÔNG có `align` lẫn `:max-width`** (grep xác nhận dòng 112) > tab 'map' = `app-master-detail-layout :master-width="420"` (**LỆCH chuẩn — đồng hạng nhì với `form/101/a`, KHÔNG PHẢI "duy nhất" như v1 từng viết**), tab 'rules' = `nts-t-grid` trần.
- Có phù hợp UK table-detail theo `fn-set`: Status = DRAFT, master-width sai 420 — v1's "worst offender duy nhất" cần đính chính: đồng hạng với `form/101/a` (cả hai 420), và cả hai đều thấp hơn `apar/101/a` (620).
- Đề xuất: (1) P1 layout — sửa master-width 420→360, thêm `align="start"`. (2) P2 data — nối `cheDoKeToan` sang sys/101 khi category #5 canonical hoá. (3) P3 — field-code identity hợp nhất với form/101/a khi category #6 được xây.

### data/103/a (SET-DATA-03)
- Category dữ liệu chính: #14 Ngưỡng stale & cảnh báo (riêng)
- Field hiện tại: `Data103Thresholds{soNgayStaleBctc, soNgayStaleBank, soNgayStaleArAp, nguongLechTienBctcNh, emailCanhBao}`.
- Field thừa/thiếu: không.
- Persistence hiện tại: mock snapshot, TODO BE verbatim (x3): stale-thresholds GET/PUT, email thử.
- Layout hiện tại: `app-page-layout align="start"` (không `:max-width` prop, grep xác nhận dòng 6) > `app-form-layout`, single form, không grid.
- Có phù hợp UK table-detail theo `fn-set`: Không áp dụng (không MD). Status = DRAFT, gap chỉ P2, "Form SET max-width hẹp OK" theo twin.
- Đề xuất: không cần entity mới, không đổi layout.

---

## Ghi chú phụ — sbiz/002-005/a (TGrid inline-edit vs master-detail)

Không đổi so với v1: `sbiz/002/a` = single form (real backend); `sbiz/003-005/a` = TGrid inline-edit
(real backend). Trade-off giữ nguyên: TGrid inline hợp danh sách nhiều dòng đồng nhất
(Unit/Category/Material/Supplier/Channel); master-detail hợp record ít field cần validate chéo. Không
đề xuất đổi.

---

## SYSTEM VERDICT

Phase 0.5's grep sweep (mù, toàn bộ 18 màn, chạy trước khi viết bất kỳ câu Phase 1 nào) thay đổi đáng
kể bức tranh số học so với v1: **6 màn lệch `master-width`** (không phải 4), và màn lệch nặng nhất là
**`apar/101/a` (620, gấp ~1.7 lần chuẩn 360)** — chính là màn được audit này dùng làm REFERENCE pattern
— chứ không phải `data/102/a` (420) như v1 kết luận. `data/102/a` và `form/101/a` đồng hạng nhì (cả
hai 420), không phải một mình `data/102/a`. Ngoài ra, phát hiện thêm 1 điều v1 không hỏi tới: 8/9 màn
MD không hề truyền prop `:max-width="1400"` trên `app-page-layout` (dựa CSS class hoặc không giới hạn
gì) — chỉ dựa vào class CSS riêng từng màn, khác với việc dùng đúng prop theo `fn-set`'s checklist —
cần verify runtime để biết có gây lệch giữa kích thước JS tính toán (`fillParent`) và kích thước CSS
hiển thị hay không (đã có sẵn trong gap P0 của mọi `uk-viewport-review.md` các màn MD, nhưng lượt này
là lần đầu truy được khả năng nguyên nhân gốc cụ thể). Phase 0's category registry (data/persistence)
không đổi so với v1 — chỉ Phase 1's layout numbers được sửa.

## TOP 5 CATEGORY CẦN CANONICAL HOÁ TRƯỚC (không đổi thứ tự so với v1 — lỗi v2 sửa chỉ ảnh hưởng layout, không ảnh hưởng category ranking)

1. **TCTD/Ngân hàng** (#3) — 5 màn trong 18, 5 schema khác nhau, cần thiết kế theo use-case.
2. **Chỉ tiêu BCTC/biến công thức/field-code** (#6) — 3 nơi đồng bộ tay, rủi ro cao nhất (đầu vào cho
   toàn bộ pipeline phân tích).
3. **Đối tác NCC/Supplier** (#2 vs #10) — xung đột TÊN giữa 2 khái niệm khác nhau, cần quyết định đặt
   tên trước khi ai đó gộp nhầm.
4. **Thuế suất + Chế độ kế toán** (#4 + #5) — 2 duplication nhỏ, cùng nguyên nhân (CFO/DATA chưa đọc
   SYS thật), sửa rẻ.
5. **Kỳ phân tích/Period** (#7) — 3 granularity khác nhau, cần quyết định kiến trúc trước khi build.

## MÀN HÌNH NÊN LÀM TIẾP THEO

**`cf/101/a` → xây `BankAccount` entity thật (`func/app/bankaccount/` + `func/ws/bankaccount/`, mirror
Invoice/Customer), sau đó nối `sys/103/a` đọc từ entity đó thay `MOCK_ACCOUNT_OPTIONS`.**

Không đổi so với v1 — phát hiện layout mới ở v2 không ảnh hưởng khuyến nghị này: `cf/101/a` vẫn là
màn MD duy nhất Status READY + master-width đúng chuẩn (360, xác nhận lại qua Phase 0.5), và
`sys/103/a` vẫn là gap nhỏ nhất, rõ ràng nhất trong category #3. Lý do đầy đủ: xem v1.

## RISKS

- **6 màn lệch `master-width`** (không phải 4) là việc layout thuần, có thể sửa độc lập, KHÔNG nằm
  trong lượt audit này (read-only) — cần 1 gate riêng nếu muốn dọn trước khi làm entity mới. Ưu tiên
  sửa `apar/101/a` (620, lệch nặng nhất) và `form/101/a` (2 vi phạm cùng file) trước.
- 8/9 màn MD không truyền prop `:max-width="1400"` — chưa xác nhận runtime liệu điều này có gây lệch
  giữa kích thước JS-computed (`fillParent`/`stretch`) và CSS-rendered hay không; đây là suy đoán có
  căn cứ (khớp với gap P0 sẵn có trong mọi uk-viewport-review của các màn MD) nhưng KHÔNG được coi là
  đã xác nhận — cần đọc `AppPageLayout`/`nts-t-grid` source hoặc test runtime trước khi kết luận.
- Category #6 (field-code BCTC) chưa đọc trực tiếp `data/002/a` trong lượt này (ngoài phạm vi 18 màn)
  — mọi nhận định dựa trên comment trích dẫn từ `form/101`/`data/102`, cần đọc trực tiếp trước khi
  chọn canonical owner.
- `cfo/005/a` (ngoài 18 màn) được T-024 ghi nhận cũng giữ dữ liệu TCTD — chưa re-verify trong lượt
  này, số 5 màn trùng lặp ở category #3 có thể còn cao hơn.
- Lượt v1→v2 tự nó là bằng chứng: một audit "đọc hết code, không suy đoán" vẫn có thể bỏ sót property
  cụ thể nếu không grep mù toàn bộ trước khi viết verdict — bài học này nên áp dụng cho MỌI audit số
  học tương lai trong repo này (không riêng master-width/max-width), không chỉ dừng ở phạm vi 2
  property đã sửa lượt này (vd: label alignment S-UK-005, field width tiers 110/300/340 — CHƯA được
  sweep độc lập trong lượt này, chỉ 2 property được yêu cầu ở Phase 0.5).

## READY FOR IMPLEMENTATION: NO
