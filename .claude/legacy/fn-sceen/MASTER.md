# MASTER — Tài liệu tổng hợp dự án financial-app (Phân tích & Ra quyết định Tài chính VN)

> **Đây là tài liệu tổng hợp duy nhất**, gộp từ `.claude/skills/agents/framework/` (quy trình Screen
> Agent, trước đây `.claude/` — đã merge + xoá `.claude/` ngày 15/07/2026) + khung pháp lý VN /
> catalog UI component cũ (nguồn gốc "BẢN FINAL" 71 màn, nay đã xoá — xem §13) + `.claude/skills/fn-sceen/`
> (bộ BA "Decision Analytics v3.2" — bộ mới nhất, ưu tiên làm xương sống). Viết theo yêu cầu: đọc
> cả hai nguồn, ưu tiên bản mới nhất (`fn-sceen`), dùng bản cũ (`legacy-fn-financial-analysis`)
> làm bổ sung — bản cũ vẫn **sống** vì là domain reference cho 32 màn `fn` thật đã code
> (`fov/frp/frs/fst/fse`), không phải chỉ để tham khảo lịch sử. Đây là sản phẩm nghiệp vụ BA
> (tổng hợp & phân tích tài liệu) — **không** đụng code/app source.
>
> **Ngày tổng hợp:** 15/07/2026, cập nhật 15/07/2026 (xem §13): đã xoá `.claude/docs/` (bản gốc
> 71 màn, nội dung hữu ích đã nằm đủ ở §6/§7 dưới đây). **Sửa 2026-07-21:** ngày 15/07 ở trên chỉ ghi
> lại **ý định** — `.claude/docs/` (148 file untracked) trên thực tế còn tồn tại đến 21/07/2026, khi
> mới được xác nhận nội dung (đặc biệt `ba-prototype/modules/`) đã gộp đủ vào `financial-screens/*/README.md`
> rồi xoá thật — xem §13 mục cập nhật 2026-07-21. `.claude/skills/fn-sceen/legacy-fn-financial-analysis/`
> và `.claude/skills/fn-sceen/vue-ui-components/` **giữ nguyên, không xoá** — cả hai vẫn đang được dùng
> sống (xem §13).
>
> **Đọc trước (20/07/2026):** [`ba-prototype/00-research-first-and-collaboration-contract.md`](./ba-prototype/00-research-first-and-collaboration-contract.md)
> — "Decision Intelligence Platform: Operating Instructions", la bàn nghiên cứu dài hạn chi phối
> mọi module (kể cả module thăm dò như SIIF, chưa nằm trong MVP §2 dưới đây).

---

## Mục lục

0. [Ghi chú nguồn & cách đọc tài liệu này](#0)
1. [Định vị sản phẩm](#1)
2. [Phạm vi (Scope) — In / Signal / Thin-out / Out](#2)
3. [Quy trình phát triển màn hình (Screen Agent) — tóm tắt](#3)
4. [Kiến trúc kỹ thuật](#4)
5. [Danh mục màn hình đầy đủ (42 màn) + đối chiếu bộ màn cũ](#5)
6. [Khung pháp lý Việt Nam hợp nhất](#6)
7. [Catalog công thức tài chính (510 công thức)](#7)
8. [Catalog UI component dùng chung](#8)
9. [Rule vàng — Table · Time-series · Đa kỳ](#9)
10. [Dữ liệu mẫu & schema import](#10)
11. [Trạng thái sẵn sàng & Gates](#11)
12. [Gaps / mâu thuẫn nội bộ đã phát hiện](#12)
13. [Việc cần làm tiếp & kế hoạch dọn file gốc](#13)

---

<a id="0"></a>
## 0. Ghi chú nguồn & cách đọc tài liệu này

Repo có (trước khi tổng hợp) **3 lớp tài liệu tách rời, không tham chiếu lẫn nhau**:

| Lớp | Vị trí gốc | Bản chất | Số file |
|---|---|---|---|
| A — Quy trình/tooling | `.claude/` (nay `.claude/skills/agents/framework/` — đã merge + xoá `.claude/` 15/07/2026) | Screen Agent framework (Discovery→BA→Coder→Review→Test), **không phải nghiệp vụ tài chính** | ~45 |
| B — Thiết kế "cũ" | `.claude/skills/fn-sceen/legacy-fn-financial-analysis/` + `vue-ui-components/` | Đặc tả 32 màn `fov/frp/frs/fst/fse` theo khung pháp lý 18 VB + catalog 510 công thức + component Vue — **thiết kế** đã bị Lớp C thay thế, nhưng **vẫn là domain reference sống** cho 32 màn FE thật đã code | ~16 |
| C — Thiết kế "mới nhất" | `.claude/skills/fn-sceen/` | Đặc tả **~40 màn "CFO Decision Analytics" v3.2** (`HOME/DATA/GOV/CFO/TS/CF/APAR/SET-SYS`) — BA pack hoàn chỉnh hơn (product scope đã ký tinh thần, domain model, API, NFR, UAT, mock schema, 42 SPEC.md + HTML thật) | ~140 |

**Phát hiện quan trọng:** Lớp B và Lớp C là **hai vòng thiết kế khác nhau cho cùng 1 sản phẩm** — khác hẳn tên màn, khác cách chia phân hệ, khác cả mức độ chi tiết. Lớp C mới hơn, đầy đủ hơn, đã có mock data + HTML + UAT — **được ưu tiên làm xương sống** theo đúng yêu cầu. Lớp B được giữ lại **chỉ ở phần nội dung Lớp C còn thiếu hoặc mỏng hơn**: cụ thể là khung pháp lý VN (18 văn bản, Lớp C chỉ có ~10 tham chiếu hẹp) và mức chi tiết đối chiếu công thức-luật (Lớp B đã làm rất kỹ phần "công thức nào cần bọc thêm lớp pháp lý VN trước khi gọi", Lớp C chưa làm tới mức này).

Tài liệu này là **entry point duy nhất** — không cần mở lại 3 lớp trên trừ khi cần đào sâu 1 màn cụ thể (xem link ở mỗi mục).

---

<a id="1"></a>
## 1. Định vị sản phẩm

> Nguồn: `ba-prototype/product/17-dinh-vi-decision-analytics.md`, `product/10-product-scope-boundary.md`.

**Một câu định vị:** Sản phẩm bán **khả năng phân tích và ra quyết định tài chính** cho CFO/Ban giám đốc — **không bán phần mềm làm sổ sách cho nhân viên kế toán**. Sản phẩm là **System of Insight (SoI)** tiêu thụ dữ liệu từ các **System of Record (SoR)** bên ngoài (phần mềm kế toán MISA/FAST/BRAVO/SAP B1, ngân hàng, ERP) — không thay thế các hệ thống đó.

| | Phần mềm kế toán vận hành (MISA/Fast/SAP FI…) | **Sản phẩm này** |
|---|---|---|
| User chính | Kế toán/Kế toán trưởng thao tác | **CFO/GĐ** ra quyết định + KTT phân tích |
| Công việc hàng ngày | Nhập chứng từ, đối chiếu, khóa sổ | Đọc insight, chạy kịch bản, quyết định |
| Giá trị cốt lõi | Tuân thủ & sổ sách đúng | **Quyết định đúng hơn, sớm hơn** |
| Nguồn số liệu | Tự tạo trong app | **Import/tích hợp** ưu tiên |
| Đối thủ tư duy | MISA/Fast/SAP FI | Cubeware/Board/Anaplan-ish + Ross localized VN |

**5 màn "đáng tiền" (giá trị lõi):** HOME (decision hub) · CFO Dupont/Z-Score/NPV/Command · FORM (#CT + WACC) · CF-02 (dự báo dòng tiền & thanh khoản) · APAR (aging & DSO/DPO insight).

**Không đầu tư công sức vào:** grid nhật ký kế toán, bank reconciliation 2 cột, OCR hóa đơn, CoA editor phức tạp — giữ mức "đủ để model có số" (import/stub), không xây lại workstation kế toán.

---

<a id="2"></a>
## 2. Phạm vi (Scope) — In / Signal / Thin-out / Out

> Nguồn: `ba-prototype/product/10-product-scope-boundary.md` (v1.3, đã ký tinh thần).

**4 lớp phạm vi:**

| Lớp | Gồm | Trạng thái |
|---|---|---|
| **Core (In)** | HOME · CFO (Dupont/Z/NPV/WACC/Command) · TS Hub (đa kỳ) · FORM (thư viện công thức) · CF (thanh khoản/dự báo) · APAR (công nợ insight) · SET-SYS (localization VN) | MVP Phase 1 |
| **Signal (In, nền tảng)** | DATA-01…06 (ma trận sẵn sàng, BCTC, NH, AR/AP, drivers, **bulk nhiều kỳ**), SET-DATA-01/02/03, GOV (chốt số kỳ) | MVP Phase 1, **phải làm trước CFO thật** |
| **Thin ops** | EXP (đề xuất chi), ACC workstation, HĐĐT, nhắc nợ APAR | **Đã cắt khỏi đặc tả UI v3.0** — chỉ mở lại nếu khách bắt buộc, phải ký lại scope tường minh |
| **Out (cố ý loại)** | GL/Journal, TSCĐ, Kho/COGS, CRM bán hàng, Core banking, PO/3-way match, consolidation | Ngoài định vị SoI vĩnh viễn (trừ khi đổi định vị sản phẩm) |

**Module đã loại và lý do** (đầy đủ, để không ai vô tình "mở lại" mà không biết đã có quyết định):

| Module bị loại | Lý do |
|---|---|
| EXP (đề xuất chi/duyệt ngân sách) | Không tối ưu công sức vào workflow duyệt chi vận hành |
| ACC (workstation kế toán, bank rec 2 cột, CoA editor) | Tránh "nhầm sản phẩm thành ERP kế toán VN" — rủi ro định vị lớn nhất đã ghi nhận |
| HĐĐT (hóa đơn điện tử) | TT78 đánh dấu Out tường minh |
| SET-APAR-02 (nhắc nợ vận hành) | APAR chỉ giữ insight (aging + DSO/DPO), không thao tác nhắc nợ |
| GL/Journal, TSCĐ, Kho/COGS, Consolidation | Điểm 0/5 thấu kính "Full ERP FI-CO" — Out có chủ đích |
| Budget/Plan vs Actual | **Chưa chốt dứt khoát** — "P1 hoặc Out vĩnh viễn", cần quyết định khi ký Scope chính thức |

**⚠️ Gap chưa đóng:** 3 file (`product/12-api-and-events.md`, `product/13-nfr-audit-security.md`, `product/15-r2r-bctc-and-phase2-modules.md`) vẫn còn nhắc tới `ExpenseRequest`/`JournalEntry`/`BankRecSession`/`BudgetCell`/`CoA` như thể còn trong scope — **chưa được rà soát đồng bộ** theo đúng rule `00-quy-tac-danh-gia-lai-ba.md` của chính bộ tài liệu này. Xem [§12](#12).

---

<a id="3"></a>
## 3. Quy trình phát triển màn hình (Screen Agent) — tóm tắt

Quy trình đầy đủ (Gate G1–G5, 5 phase, luật cứng, code style, testing philosophy, cấu trúc
portable) đã có sẵn, không lặp lại ở đây để tránh 2 nguồn cùng nội dung:

- **Điều kiện đủ, tra nhanh 1 trang:** [`PROCESS-FRAMEWORK.md`](./PROCESS-FRAMEWORK.md)
- **Bản gốc đầy đủ (SSOT):** [`.claude/skills/agents/framework/`](../agents/framework/) (trước đây
  `.claude/`, đã merge + xoá `.claude/` 15/07/2026) — skill `.claude/skills/*.md` nay tự chứa
  (self-contained), không còn phụ thuộc `.claude/`.

Chỉ giữ ở đây phần **không có** trong 2 nguồn trên — trạng thái registry cụ thể của dự án này:

**Registry hiện tại (financial-app):** chỉ 2 màn `ready`: `com-demo-001` (UI catalog + Finance Formula Calculator), `fn-func` (SSOT công thức #1–510). Màn `fn-fov-001` (dashboard 5 đèn) đã quét (`scan-report.md`) — kết luận: BE **hoàn toàn chưa tồn tại** (không có ctx module `fov`, không WebService), đây là **`new-logic` quy mô lớn**, agent đã dừng chờ user chốt hướng (3 phương án thu hẹp scope đã đề xuất). Ngoài registry này, **~40 màn thiết kế `financial-screens/`** ([§5](#5)) chưa màn nào qua Discovery/Bootstrap — xem cầu nối 2 hệ thống ở [`registry.md`](../agents/projects/financial-app/registry.md) và [`financial-screens/screens/README.md`](./financial-screens/screens/README.md).

---

<a id="4"></a>
## 4. Kiến trúc kỹ thuật

**⚠️ Link gãy đã phát hiện:** `CLAUDE.md` (root) tham chiếu `docs/ARCHITECTURE.md` nhưng **thư mục `docs/` không tồn tại** trong repo. File thật (606 dòng, đúng số dòng CLAUDE.md mô tả) nằm tại:

**`.claude/skills/fn-sceen/ARCHITECTURE.md`**

File này là SSOT kiến trúc UK monorepo (sơ đồ module `uk.core`/`uk.vue`/`uk.{fn,com,at}`, layer BE `dom→app→infra→ws`, luồng request, §6 hướng dẫn thêm webapp/màn mới, §10 cạm bẫy đã xác minh) — **không cần viết lại ở đây**, chỉ cần sửa lại đường dẫn tham chiếu trong `CLAUDE.md` (khuyến nghị, xem [§13](#13)).

---

<a id="5"></a>
## 5. Danh mục màn hình đầy đủ (42 màn) + đối chiếu bộ màn cũ

> Nguồn chính: `.claude/skills/fn-sceen/financial-screens/screens/*/SPEC.md` (42 file, có kèm `index.html` xem trực tiếp bằng trình duyệt tại `financial-screens/screens/index.html`). Đây là **danh mục màn hình chính thức, thay thế** danh mục 32 màn cũ (`fov/frp/frs/fst/fse`) trong `fn-financial-analysis`.

### 5.1 Sơ đồ phân hệ

```
HOME-00 ──┬── ★ Nguồn dữ liệu (DATA, 6 Main + 3 Setting) ← nền tảng bắt buộc làm trước
          ├── Quản trị số liệu (GOV + Explain)
          ├── Phân tích CFO (Dupont/Z-Score/NPV/Command)
          ├── Công thức (FORM, thư viện 510 CT)
          ├── Dòng tiền (CF)
          ├── Công nợ insight (APAR)
          └── Cài đặt hệ thống (SET-SYS)
```

> **Cập nhật kiến trúc (19/07/2026 — Refactor Time Series & Chart Architecture):** Phân hệ TS
> (MAIN-TS-01/02/03, SET-TS-01/02) đã **giải thể** — Time Series không còn là Module/Menu riêng mà
> là năng lực xuyên suốt (cross-cutting capability) tích hợp trực tiếp vào từng Main/Setting/Tab.
> Phần lớn nội dung theo-chỉ-tiêu (ROE/DSO/CCC/WACC...) đã được nhúng thẳng vào màn sở hữu chỉ tiêu
> đó (CFO-01, APAR-01, SET-CFO-01...) từ đợt Time Series First (cùng ngày). 3 công cụ xuyên-nhiều-
> chỉ-tiêu không có "chủ sở hữu" tự nhiên (ma trận heatmap 6 gói TS-02, overlay đa chuỗi TS-01, so
> sánh 2 kỳ bất kỳ TS-03) được chuyển vào HOME-00 làm 3 section mới (`#home00-matrix`,
> `#home00-multiseries`, `#home00-compare2`) thay vì xóa mất khả năng. Xem
> [`financial-screens/TS/README.md`](financial-screens/TS/README.md) (giữ lại làm hồ sơ lịch sử,
> đã đánh dấu deprecated) và bảng §5.2 bên dưới (5 dòng TS đã gạch ngang).

**README riêng từng phân hệ** (đã gộp doc BA + demo theo mục [§13](#13) điểm 7) — vd.
[`DATA/README.md`](financial-screens/DATA/README.md) (nguồn dữ liệu, 6 Main + 3 Setting) và
[`GOV/README.md`](financial-screens/GOV/README.md) (certify/Explain); các phân hệ còn lại theo
cùng mẫu `financial-screens/{module}/README.md` (`CF`, `APAR`, `CFO`, `FORM`, `SYS`, `HOME`).

**Thứ tự triển khai khuyến nghị:** SYS → DATA đầy đủ (+ bulk lịch sử DATA-06) → GOV certify → FORM+WACC → CFO (RANGE+Explain) → HOME-00 (ma trận/so sánh đa kỳ) → CF-02 lock → APAR 24M. *Không* triển khai CFO "thật" trước khi DATA-01/06 cấp được dải ≥8 quý.

### 5.2 Bảng đầy đủ 42 màn

| Mã màn | Tên màn | Phân hệ | Loại | Nội dung chính | Rule đặc biệt |
|---|---|---|---|---|---|
| HOME-00 | Trung tâm Ra quyết định Tài chính | HOME | Main | Hub insight, 1 CTA quyết định chính, KPI ngưỡng màu, cảnh báo CF đã khóa | RANGE 12M; alert CF chỉ phát khi scenario Đã khóa |
| MAIN-APAR-01 | Phân tích Phải thu & Tuổi nợ | APAR | Main | Aging 5-bucket + DSO 24M | RANGE 24M; Σ bucket = tổng ±1₫ |
| MAIN-APAR-02 | Phân tích Phải trả & Lịch đến hạn | APAR | Main | Lịch đến hạn tuần, DPO 24M, tiết kiệm CK sớm | Không tạo lệnh chi |
| MAIN-CF-01 | Bảng điều khiển Dòng tiền | CF | Main | Số dư thực tế theo TK NH + biến động thu/chi | Snapshot 30-90D |
| MAIN-CF-02 | Dự báo Dòng tiền | CF | Main | 13 tuần + Actual 12M; khóa phiên bản → alert HOME | Alert HOME chỉ khi LockStatus=Đã khóa |
| MAIN-CF-03 | Báo cáo Lưu chuyển Tiền tệ (B03) | CF | Main | Dual view RANGE_5Y (insight) / FILING_2COL (nộp) | PDF luôn FILING_2COL dù UI đang RANGE_5Y |
| MAIN-CFO-01 | Phân tích Dupont (ROE) | CFO | Main | ROE + 3 nhân tố Dupont đa kỳ + tab ROIC/Kinh tế | RANGE 8Q; bảng cột=kỳ + line/waterfall |
| MAIN-CFO-02 | Đánh giá Sức khỏe Tài chính (Z-Score) | CFO | Main | Altman Z dải quý + tab Covenant headroom | RANGE 12Q; trọng số điều chỉnh DN VN chưa niêm yết |
| MAIN-CFO-03 | Thẩm định Dự án Đầu tư | CFO | Main | NPV/IRR/hoàn vốn, chiết khấu từ WACC | NPV>0 & IRR>WACC → "Nên đầu tư" |
| MAIN-CFO-04 | Buồng Chỉ huy Chiến lược | CFO | Main | What-if WC (DSO/DPO/vay) + tab Cơ cấu vốn/APV | Slider giới hạn ±30 ngày so baseline |
| MAIN-CFO-07 | So sánh ngành & Benchmark đối thủ | CFO | Main | Percentile ROE/ROIC/Z/DSO vs ngành (P25/P50/P75) + radar + trend percentile 8Q | **Mới 2026-07-18** — từ đánh giá kiến trúc ERP của CFO-01; deep-link 2 chiều CFO-01/CFO-02/APAR-01 |
| MAIN-CFO-08 | Hoạch định tăng trưởng & Dự phóng | CFO | Main | EFN & Pro forma (tab1) + Dự phóng ROE/Dupont kỳ tới (tab2) | **Mới 2026-07-18** — Screen Ecosystem Design; đóng gap `fst001` "Không có màn tương đương"; deep-link CFO-01↔CFO-05 |
| MAIN-CFO-09 | Cổ tức, Mua lại cổ phần & Phát hành chứng khoán | CFO | Main | Cổ tức phần dư + so sánh mua lại vs cổ tức (VB-16, tab1) + checklist trái phiếu/IPO (VB-12/13, tab2) | **Mới 2026-07-18** — Screen Ecosystem Design; đóng phần còn lại của `frs002` |
| MAIN-DATA-01 | Trung tâm & Ma trận sẵn sàng dữ liệu | DATA | Main | Ma trận pack×nguồn (Đủ/Thiếu/Stale/Lỗi/Thiếu kỳ) | Pack thiếu bắt buộc → nút Chốt disable |
| MAIN-DATA-02 | Bộ BCTC (B01/B02/B03) | DATA | Main | Quản lý chỉ tiêu BCTC theo kỳ | Đổi TT → cảnh báo remap, không tự xóa số cũ |
| MAIN-DATA-03 | Tiền mặt & Sao kê ngân hàng | DATA | Main | Input thanh khoản thực, đối chiếu mềm với BCTC | Σ TK = totalAvailable |
| MAIN-DATA-04 | Công nợ mở (AR/AP) | DATA | Main | Open items cho aging/DSO-DPO/feed CF-02 | Snapshot EOM |
| MAIN-DATA-05 | Giả định vận hành phục vụ dự báo | DATA | Main | Lịch trả nợ vay + chi định kỳ | Preview calendar 13W |
| MAIN-DATA-06 | Nạp lịch sử đa kỳ (bulk) | DATA | Main | Import nhiều `periodId` cùng lúc — nền tảng CFO/TS RANGE | Trùng periodId đã CERT → chặn ghi đè |
| MAIN-FORM-01 | Thư viện Công thức | FORM | Main | Tra cứu 510+ công thức Ross | Chỉ công thức Hoạt động hiện trên CFO bind |
| MAIN-FORM-02 | Soạn thảo Công thức | FORM | Main | Tạo/sửa công thức tùy chỉnh | **THIN/DEFER P2** — MVP chỉ nhân bản+đổi nhãn |
| MAIN-GOV-01 | Chốt số kỳ phân tích | GOV | Main | Certify 1 kỳ/dải (wizard 3 bước) | Partial success không rollback |
| ~~MAIN-TS-01~~ | ~~Workspace Đa kỳ (bảng×chart)~~ | ~~TS~~ | ~~Main~~ | **Giải thể 19/07/2026** — overlay đa chuỗi chuyển vào HOME-00 `#home00-multiseries`; phần theo-chỉ-tiêu đã nhúng vào màn sở hữu | — |
| ~~MAIN-TS-02~~ | ~~Ma trận chỉ tiêu × kỳ (heatmap)~~ | ~~TS~~ | ~~Main~~ | **Giải thể 19/07/2026** — ma trận 6 gói chuyển vào HOME-00 `#home00-matrix` | — |
| ~~MAIN-TS-03~~ | ~~So sánh kỳ & YoY/TTM/CAGR~~ | ~~TS~~ | ~~Main~~ | **Giải thể 19/07/2026** — Compare2 chuyển vào HOME-00 `#home00-compare2`; YoY/TTM/CAGR đã trùng lặp với cột Δ%/CAGR/26Q3F nhúng sẵn ở từng màn sở hữu chỉ tiêu | — |
| SET-APAR-01 | Hạn mức tín dụng & kỳ hạn | APAR | Setting | Master hạn mức/số ngày nợ/%CK sớm | Bucket cutoffs cố định MVP |
| SET-CF-01 | Cấu hình Nguồn dữ liệu Dòng tiền | CF | Setting | Liên kết TK ngân hàng | Bắt buộc trước MAIN-CF-01 |
| SET-CF-02 | Kịch bản Dự báo Dòng tiền | CF | Setting | Kịch bản Cơ sở/Lạc quan/Thận trọng | Gap P0: cần grid+inline edit |
| SET-CFO-01 | Tham số WACC & CAPM | CFO | Setting | Rf/β/cơ cấu vốn → WACC, feed CFO-03/04 + panel Hamada relever Beta (2026-07-18) | Đổi sau CERT → banner reopen GOV |
| SET-CFO-02 | Cam kết Tín dụng (Covenant) | CFO | Setting | Ngưỡng covenant (ICR, Nợ/EBITDA, DSCR, LGD) + tham chiếu D/E≤3 VB-10 (2026-07-18) | ~~Gap P0: CRUD layout chưa thiết kế~~ Đã xong từ trước, xem SPEC fix-log |
| SET-CFO-04 | Ngưỡng tập trung kinh tế (VB-15) | CFO | Setting | Thị phần/Tổng TS/Tổng DT kết hợp + chi phí/độ trễ tuân thủ, feed CFO-06 | **Mới 2026-07-18** — Screen Ecosystem Design |
| SET-DATA-01 | Kết nối nguồn & lịch nạp | DATA | Setting | Kênh nạp (File/API/Email), lịch nhắc | Gap P0: layout CRUD chưa thiết kế |
| SET-DATA-02 | Mapping chỉ tiêu & quy tắc validate | DATA | Setting | Ánh xạ mã nội bộ ↔ cột file/mã dòng BCTC | Đổi TT không tự xóa map cũ |
| SET-DATA-03 | Ngưỡng stale & cảnh báo thiếu field | DATA | Setting | Số ngày stale theo loại nguồn | Thay đổi → re-evaluate ma trận DATA-01 |
| SET-FORM-01 | Quản lý Biến số Hệ thống | FORM | Setting | Định nghĩa biến `{DoanhThu}`... | Không xóa biến đang dùng công thức Hoạt động |
| SET-FORM-02 | Môi trường Kiểm thử Công thức | FORM | Setting | Chạy thử công thức, PASS/FAIL | **MERGE → FORM-01** (panel Tính thử) |
| SET-SYS-01 | Doanh nghiệp & chế độ BCTC | SYS | Setting | TT200/133/99 interpret BCTC | Đổi TT → modal nhắc SET-DATA-02 |
| SET-SYS-02 | Thuế suất mô hình (TNDN/VAT) | SYS | Setting | Thuế TNDN cho WACC (1−T) | Không build tờ khai thuế |
| SET-SYS-03 | Tài khoản ngân hàng | SYS | Setting | Điểm vào cấu hình thanh khoản | **MERGE → SET-CF-01**, SYS-03 = redirect stub |
| SET-SYS-04 | Phân quyền màn hình | SYS | Setting | Ma trận vai trò × màn | QTV luôn Full |
| SET-SYS-05 | Kỳ phân tích & báo cáo | SYS | Setting | Kỳ phân tích hiện tại | Gap: cần UI-PERIOD-BAR ở header global |
| SET-SYS-07 | Ngôn ngữ & định dạng | SYS | Setting | Locale VN cố định | MVP không cho đổi sang kiểu EN |
| ~~SET-TS-01~~ | ~~Bộ metric yêu thích & dải kỳ mặc định~~ | ~~TS~~ | ~~Setting~~ | **Giải thể 19/07/2026** — không còn workspace TS riêng để cấu hình preset | — |
| ~~SET-TS-02~~ | ~~Period spine & horizon hệ thống~~ | ~~TS~~ | ~~Setting~~ | **Giải thể 19/07/2026** — horizon hệ thống nay do MAIN-DATA-06 tự quản khi nạp lịch sử | — |
| UI-EXPLAIN | Panel Giải thích chỉ số (component) | GOV | Component | "Explain-the-number" cho mọi KPI | Nháp vẫn hiện lineage, không ẩn |
| UI-PERIOD-BAR | Thanh kỳ chung (component) | TS/Shared | Component | Grain·Từ kỳ·Đến kỳ·AnalysisMode — SSOT đa kỳ toàn app | Không nhúng action nghiệp vụ vào bar |

**Quyết định portfolio đã chốt (đóng gói lại số màn):** ~~MAIN-TS-03 merge vào TS-01~~ (2026-07-18: mock UI xây riêng, xem note ở bảng trên); SET-SYS-03 merge vào SET-CF-01; SET-FORM-02 merge vào FORM-01; MAIN-FORM-02 defer P2; MAIN-TS-02 thin/optional. → **~28 màn "thật"**, 7 màn thin/merge/defer trong tổng 42 (giảm 1 vì TS-03 không còn merge).

**Giải thể phân hệ TS (19/07/2026):** 5 màn TS ở trên (đã gạch ngang) đã bị xóa khỏi catalog thật —
`financial-screens/screens/` giảm từ 51 xuống 46 folder. Không phải "merge" như các dòng khác trong
mục này — đây là xóa hẳn module/menu, năng lực chuyển thành cross-cutting embedded trực tiếp vào
từng màn + 3 section mới trên HOME-00 (xem ghi chú §5.1 phía trên). Bảng §5.2 dưới đây **không**
renumber lại cho khớp — vẫn là snapshot cũ theo ghi chú kế tiếp, chỉ 5 dòng TS được đánh dấu.

**Ghi chú bảng này (2026-07-18):** bảng §5.2 ở trên vẫn là snapshot "42 màn gốc" + `MAIN-CFO-07/08/09` + `SET-CFO-04` mới thêm — `MAIN-CF-04`, `SET-CF-03` (backport 2026-07-16, xem §5.3) **đã tồn tại trong catalog thật** (`financial-screens/screens/README.md`, tổng 51 folder) nhưng chưa từng được thêm dòng riêng ở đúng bảng này — không phải do các màn CFO mới gây ra, đây là gap tài liệu có từ trước; nêu ra để người đọc bảng không tưởng catalog chỉ dừng ở CF-03/CFO-09.

**Screen Ecosystem Design cho Module CFO (2026-07-18):** rà soát nghiệp vụ toàn diện đối chiếu trực tiếp `legacy-fn-financial-analysis/03-04-06-*.md` + catalog công thức (không suy diễn UI) cho toàn bộ 7 MAIN-CFO + 3 SET-CFO hiện có. Thêm `MAIN-CFO-08`, `MAIN-CFO-09`, `SET-CFO-04`; thêm Tab3/Tab4 vào `MAIN-CFO-03` (Kịch bản&Hòa vốn, Cây quyết định); enhancement KPI/banner/panel trên CFO-02/04/05/06 và SET-CFO-01/02/03. Đóng nhiều gap từng ghi ở §5.3/§6.1/§12 bên dưới — xem ghi chú "Đã đóng 2026-07-18" tại từng mục liên quan.

### 5.3 Đối chiếu bộ màn cũ (`fov/frp/frs/fst/fse`, 32 màn) → bộ màn mới

Bộ màn cũ trong `fn-financial-analysis` **không tương ứng 1-1** với bộ mới — khác cách chia phân hệ. Bảng dưới là **ánh xạ nội dung tương đương gần nhất** (để không mất domain knowledge khi chuyển sang bộ màn mới):

| Màn cũ (fn-financial-analysis) | Nội dung | Màn mới tương ứng gần nhất |
|---|---|---|
| `fov001/a` Dashboard tổng quan | 5 đèn tín hiệu, trung tâm thông báo | `HOME-00` |
| `frp001/a` Báo cáo tài chính | B01/B02/B03/B09, chỉ số cơ bản, DuPont | `MAIN-DATA-02` (dữ liệu) + `MAIN-CFO-01` (Dupont) |
| `frp002/a` Dòng tiền | CFO/CFI/CFF, dự báo 13 tuần, Miller-Orr | `MAIN-CF-01/02/03` |
| `frp003/a` Vốn lưu động | CCC, DSO/DPO, EOQ, tồn kho an toàn | `MAIN-APAR-01/02` (DSO/DPO); **EOQ/tồn kho an toàn KHÔNG có màn tương ứng trong bộ mới** — mất domain nếu không giữ lại |
| `frs001/a` Đòn bẩy & Cấu trúc vốn | DFL/DCL, trần lãi vay NĐ132, APV | `SET-CFO-01` (WACC) + `MAIN-CFO-04` tab Cơ cấu vốn/APV; **trần lãi vay 30% EBITDA (VB-06) đã thêm — thẻ "Trần chi phí lãi vay (NĐ 132/2020)" trong `SET-CFO-01`, 2026-07-16** |
| `frs002/a` Huy động vốn & Cổ tức | Cổ tức phần dư, hạn mức TCTD theo NH, vay hợp vốn | `MAIN-CFO-05` + `SET-CFO-03` (2026-07-16, VB-11 Điều 136) + **vay hợp vốn trong CFO-05 và cổ tức phần dư/mua lại cổ phần trong `MAIN-CFO-09`, 2026-07-18** — chỉ còn định giá trái phiếu/IPO đầy đủ ngoài scope (MASTER §7) |
| `frs003/a` Phòng ngừa rủi ro tỷ giá | FX gap, thuê vs mua, phái sinh | **`MAIN-CF-04` + `SET-CF-03`, 2026-07-16** (VB-17) — thuê vs mua tài sản (VB-18) vẫn chưa cover ở đây, nhưng **đã cover riêng trong `MAIN-CFO-04` Tab3, 2026-07-16** (nhóm tài sản/vốn, không phải FX) |
| `frs004/a` Cảnh báo tài chính | Altman Z', nợ quá hạn >3 tháng (VB-14) | `MAIN-CFO-02` (Z-Score + Covenant headroom) — **"Lớp cảnh báo 2" đã thêm 2026-07-18** (card riêng, độc lập Z-Score, đọc dữ liệu quá hạn từ MAIN-CFO-05) |
| `fst001/a` Hoạch định tăng trưởng | Pro forma, EFN, g* | **`MAIN-CFO-08`, 2026-07-18** (Pro forma/EFN tab1 + Dự phóng ROE/Dupont tab2) — trước đây "Không có màn tương đương" |
| `fst002/a` Thẩm định đầu tư | NPV/IRR, kịch bản, Monte Carlo | `MAIN-CFO-03` (NPV/IRR/hoàn vốn + Monte Carlo Tab2, 2026-07-16) + **Kịch bản Best/Base/Worst/Hòa vốn (Tab3) và Cây quyết định/Quyền chọn thực (Tab4), 2026-07-18** |
| `fst003/a` Chi phí vốn & Định giá | WACC đầy đủ, CAPM/Hamada, định giá TP/CP | `SET-CFO-01` (WACC/CAPM) + **panel Hamada relever theo D/E, 2026-07-18** — định giá trái phiếu/cổ phiếu đầy đủ vẫn cố ý ngoài scope (MASTER §7), chỉ dùng Gordon hẹp làm tham chiếu giá trong `MAIN-CFO-09` |
| `fst004/a` M&A | DCF, Synergy, ngưỡng tập trung kinh tế (VB-15) | **`MAIN-CFO-06`, 2026-07-16** (VB-15) |
| `fse001/a,b` Hồ sơ DN, chế độ kế toán | Ngành/địa bàn → ưu đãi thuế, TT200/133 | `SET-SYS-01` |
| `fse002/a,b` Người dùng & Bảo mật | Phân quyền, 2FA, audit trail | `SET-SYS-04` (phân quyền); 2FA/audit trail không thấy trong SPEC mới |

**Kết luận đối chiếu (cập nhật 2026-07-18):** Bộ màn mới (`fn-sceen`) mạnh hơn hẳn ở lớp **DATA/GOV/TS Hub** (governance dữ liệu đa kỳ — bộ cũ hoàn toàn không có khái niệm này) và ở mức độ chín BA (đã ký scope, có UAT, domain model, API). **4 nhóm nghiệp vụ từng thiếu đã được bổ sung (2026-07-16)**: (1) huy động vốn & hạn mức tín dụng theo NH (VB-11) → `MAIN-CFO-05`/`SET-CFO-03`, (2) trần lãi vay 30% EBITDA (VB-06) → thẻ trong `SET-CFO-01`, (3) phòng ngừa rủi ro tỷ giá (VB-17) → `MAIN-CF-04`/`SET-CF-03`, (4) M&A (VB-15) → `MAIN-CFO-06`. **Screen Ecosystem Design cho Module CFO (2026-07-18) đóng gần hết phần domain còn hở còn lại**: cổ tức phần dư/mua lại cổ phần → `MAIN-CFO-09`; vay hợp vốn → `MAIN-CFO-05`; thuê vs mua tài sản (VB-18) → đã có từ 2026-07-16 ở `MAIN-CFO-04` Tab3 (bảng trước ghi sai); Pro forma/EFN/g* (`fst001`) → `MAIN-CFO-08`; Hamada relever → panel `SET-CFO-01`; VB-10 D/E≤3 → `SET-CFO-02`; VB-14 Lớp cảnh báo 2 → `MAIN-CFO-02`. Domain còn hở thật sự: **EOQ/tồn kho an toàn** (`frp003`, thuộc phân hệ APAR không phải CFO — ngoài phạm vi lượt rà soát này) và **định giá trái phiếu/cổ phiếu đầy đủ** (cố ý ngoài scope theo §7, chỉ dùng Gordon hẹp làm tham chiếu trong `MAIN-CFO-09`) — xem §12.

---

<a id="6"></a>
## 6. Khung pháp lý Việt Nam hợp nhất

Bộ cũ (`fn-financial-analysis/00-khung-phap-ly.md`) có **18 văn bản đầy đủ, có ngày hiệu lực, mã VB-xx**. Bộ mới (`ba-prototype/catalog/phap-ly-vn.md`) chỉ có **~10 tham chiếu hẹp, thiên về "hiển thị UI/feed dữ liệu"** (chọn chế độ kế toán, feed ngân hàng, aging). Trùng nhau **chỉ 3/18** (TT200, TT133, Luật thuế TNDN). Hợp nhất dưới đây **giữ đầy đủ 18 VB làm SSOT chính**, đánh dấu thêm 7 mục bộ mới có mà bộ cũ không liệt kê.

### 6.1 Bảng tra nhanh — 18 văn bản gốc (giữ nguyên từ bộ cũ, đây là SSOT)

| Mã | Văn bản | Cấp | Màn cũ chịu chi phối | Màn mới tương ứng (nếu có) |
|---|---|---|---|---|
| VB-01 | TT 200/2014/TT-BTC | Thông tư | frp001, fse001 | SET-SYS-01, SET-DATA-02 |
| VB-02 | TT 133/2016/TT-BTC | Thông tư | frp001, fse001 | SET-SYS-01, SET-DATA-02 |
| VB-03 | Luật Kế toán 2015 (88/2015/QH13) | Luật | fse001, fse002 | *(không thấy trong bộ mới)* |
| VB-04 | Luật Kiểm toán độc lập 2011 | Luật | fse002 | *(không thấy)* |
| VB-05 | Luật Thuế TNDN (hiện hành) | Luật | fst002/003, frs001 | SET-SYS-02, SET-CFO-01 |
| VB-06 | NĐ 132/2020 (sửa NĐ 20/2025) | Nghị định | frs001, fst002/003 | SET-CFO-01 (thẻ Trần lãi vay, 2026-07-16) |
| VB-07 | Luật Thuế GTGT (hiện hành) | Luật | frp002 | *(chỉ TT219 VAT meta trong bộ mới, khác cấp)* |
| VB-08 | Luật Thuế TNCN (109/2025/QH15) | Luật | (gián tiếp) | *(không thấy)* |
| VB-09 | Luật Quản lý thuế 2019 | Luật | fov001 | *(không thấy — HOME-00 SPEC không nhắc lịch tuân thủ thuế)* |
| VB-10 | QĐ 13/2018/QĐ-TTg | Quyết định | frs001 | SET-CFO-02 (dòng tham chiếu D/E≤3, 2026-07-18) |
| VB-11 | Luật Các TCTD 2024, Điều 136 | Luật | frs002 | MAIN-CFO-05, SET-CFO-03 (2026-07-16) |
| VB-12 | NĐ 65/2022 (sửa NĐ 153/2020) | Nghị định | frs002 | *(không thấy)* |
| VB-13 | Luật Chứng khoán 2019 | Luật | frs002 | *(không thấy)* |
| VB-14 | Luật Phá sản 2014 | Luật | frs004 | MAIN-CFO-02 Z-Score + Lớp cảnh báo 2 (quá hạn >3 tháng, 2026-07-18) |
| VB-15 | Luật Cạnh tranh 2018 | Luật | fst004 | MAIN-CFO-06 (2026-07-16) |
| VB-16 | Luật Doanh nghiệp 2020 | Luật | frs002 | *(không thấy)* |
| VB-17 | TT NHNN về phái sinh ngoại hối | Thông tư | frs003 | MAIN-CF-04, SET-CF-03 (2026-07-16) |
| VB-18 | Chuẩn mực kế toán VN về thuê tài sản (VAS) | Chuẩn mực | frs003 | MAIN-CFO-04 Tab3 "Thuê vs Mua tài sản" (2026-07-16) — bảng này từng ghi sai "không thấy", sửa lại 2026-07-18 |

### 6.1-chi-tiết Chi tiết đầy đủ từng văn bản (copy nguyên văn từ bản gốc trước khi xoá)

**NHÓM 1 — Kế toán & Báo cáo tài chính**

- **VB-01 · Thông tư 200/2014/TT-BTC** — Thông tư, Bộ Tài chính · ban hành 22/12/2014, hiệu lực **01/01/2015**. Chế độ kế toán DN quy mô lớn — biểu mẫu B01-DN (CĐKT), B02-DN (KQKD), B03-DN (LCTT), B09-DN (Thuyết minh). Quan hệ: **song song** với VB-02 (DN chọn 1 trong 2, không phải sửa đổi). Lịch sử: 01/01/2015 – nay, chưa thay thế toàn bộ. Ảnh hưởng công thức: quyết định **cấu trúc mã số dòng** của 4 báo cáo → mọi công thức tỷ số (thanh khoản, DuPont, đòn bẩy…) tham chiếu đúng mã số dòng mẫu này.
- **VB-02 · Thông tư 133/2016/TT-BTC** — Thông tư, Bộ Tài chính · 26/08/2016, hiệu lực **01/01/2017**. Chế độ kế toán rút gọn cho DN nhỏ & vừa — biểu mẫu B01a/B01b-DNN. Song song VB-01. Nếu DN chọn chế độ này, **mã số dòng khác VB-01** → phải map lại tại Setting trước khi tính tỷ số.
- **VB-03 · Luật Kế toán 2015 (88/2015/QH13)** — Luật, Quốc hội · 20/11/2015, hiệu lực **01/01/2017**. Nguyên tắc ghi sổ, chứng từ, lưu trữ, trách nhiệm người làm kế toán, kiểm soát nội bộ. Văn bản **nền**, được VB-01/02 hướng dẫn thi hành. Không vào công thức trực tiếp — quy định **tính hợp lệ dữ liệu đầu vào** (nhật ký phê duyệt, audit trail).
- **VB-04 · Luật Kiểm toán độc lập 2011 (67/2011/QH12)** — Luật, Quốc hội · 29/03/2011, hiệu lực 01/01/2012. Điều kiện/đối tượng bắt buộc kiểm toán độc lập, trách nhiệm cung cấp hồ sơ. Không vào công thức — yêu cầu **chuẩn bị hồ sơ** (audit trail).

**NHÓM 2 — Thuế**

- **VB-05 · Luật Thuế TNDN (hiện hành)** — Luật, Quốc hội. Thuế suất phổ thông **20% từ 2016** (lịch sử: 25% trước 2014 → 22% 2014–2015 → 20% từ 2016); ưu đãi theo ngành/địa bàn có thể 10–17%. Ảnh hưởng công thức: biến **`Tc`** trong WACC = (E/V)Re+(D/V)Rd(1−Tc); Hamada lever/unlever Beta; dòng tiền sau thuế NPV. **Không mặc định 20%** nếu DN có ưu đãi.
- **VB-06 · Nghị định 132/2020/NĐ-CP (sửa bởi NĐ 20/2025/NĐ-CP)** — Nghị định, Chính phủ · 05/11/2020, hiệu lực **20/12/2020** (bản gốc). **Trần chi phí lãi vay được trừ = 30% EBITDA** (DN có giao dịch liên kết); phần vượt chuyển tối đa **5 kỳ tính thuế** tiếp theo. Quan hệ: **sửa đổi một phần** bởi NĐ 20/2025 (điều chỉnh phạm vi & cách xác định EBITDA tính thuế) — không thay thế toàn bộ. Lịch sử: trước 20/12/2020 không có trần → từ đó có trần 30%. Ảnh hưởng: chỉ phần lãi vay ≤30% EBITDA được nhân (1−Tc) trong WACC, phần vượt tính nguyên Rd; đổi trực tiếp PV(lá chắn thuế) trong APV và điều kiện dòng tiền Monte Carlo (tính lại trần mỗi vòng lặp).
- **VB-07 · Luật Thuế GTGT (hiện hành)** — Luật, Quốc hội. Thuế suất 0%/5%/10%, khấu trừ đầu vào–đầu ra. Không vào công thức phân tích — ảnh hưởng **dòng tiền thực thu/chi (CFO)**.
- **VB-08 · Luật Thuế TNCN (109/2025/QH15)** — Luật, Quốc hội. Hiệu lực **từ kỳ tính thuế 2026**, thay thế toàn bộ luật cũ. Giảm trừ gia cảnh 15,5tr/6,2tr; biểu lũy tiến **7→5 bậc** (5–35%); không cư trú 20% cố định. Không vào công thức tài chính cấp cao — ảnh hưởng dòng tiền chi lương nếu gross-up (ngoài phạm vi lõi).
- **VB-09 · Luật Quản lý thuế 2019 (38/2019/QH14)** — Luật, Quốc hội · 13/06/2019, hiệu lực 01/07/2020. Nguyên tắc kê khai/nộp thuế, xử lý vi phạm, **thời hạn nộp báo cáo**. Không vào công thức — quy định lịch tuân thủ (nhắc hạn nộp).

**NHÓM 3 — Cấu trúc vốn, Tín dụng & Ngân hàng**

- **VB-10 · Quyết định 13/2018/QĐ-TTg** — Quyết định, Thủ tướng CP · 2018. Điều kiện TCTD xét cấp tín dụng vượt giới hạn — hệ số nợ phải trả **không quá 3 lần VCSH**. Hướng dẫn riêng, chưa sửa đổi. Ảnh hưởng: ngưỡng tham chiếu **D/E=3** — là điều kiện xét vượt hạn mức, không bắt buộc mọi DN.
- **VB-11 · Luật Các TCTD 2024 (32/2024/QH15), Điều 136** — Luật, Quốc hội · hiệu lực **01/07/2024**, thay thế Luật Các TCTD 2010. Giới hạn cấp tín dụng 1 TCTD/1 khách hàng: **giảm dần 14%→10% vốn tự có (đến 2029)**; nhóm liên quan 23%→15%. **Lộ trình nhiều mốc**, không phải 1 số cố định. Ràng buộc cứng: vay tối đa 1 NH = %(theo mốc)×vốn tự có NH đó.
- **VB-12 · Nghị định 65/2022/NĐ-CP (sửa NĐ 153/2020/NĐ-CP)** — Nghị định, Chính phủ · 16/09/2022. Điều kiện phát hành trái phiếu DN riêng lẻ — tài chính lành mạnh, xếp hạng tín nhiệm (một số trường hợp). Là **điều kiện tiên quyết** trước khi đề xuất phương án trái phiếu.

**NHÓM 4 — Chứng khoán, Phá sản, Cạnh tranh, Doanh nghiệp**

- **VB-13 · Luật Chứng khoán 2019 (54/2019/QH14)** — Luật, Quốc hội · 26/11/2019, hiệu lực 01/01/2021. Điều kiện IPO, chào bán riêng lẻ, nghĩa vụ công bố thông tin. **Điều kiện tiên quyết** — không vào công thức định giá.
- **VB-14 · Luật Phá sản 2014 (51/2014/QH13)** — Luật, Quốc hội · 19/06/2014, hiệu lực 01/01/2015. Định nghĩa **mất khả năng thanh toán** (không trả nợ trong **3 tháng** từ ngày đến hạn); thủ tục phá sản; **Điều 87** — thủ tục phục hồi hoạt động KD (thay thanh lý). Là định nghĩa pháp lý cứng làm **Lớp cảnh báo 2** (độc lập với Altman Z') — kích hoạt khi có khoản nợ quá hạn **>3 tháng**.
- **VB-15 · Luật Cạnh tranh 2018 (23/2018/QH14)** — Luật, Quốc hội · 12/06/2018, hiệu lực 01/07/2019. **Ngưỡng thông báo tập trung kinh tế** bắt buộc (thị phần kết hợp, tổng tài sản, tổng doanh thu) khi M&A. Nếu vượt ngưỡng → **cộng chi phí/độ trễ xin phép vào dòng tiền ra**, không chỉ ghi chú định tính.
- **VB-16 · Luật Doanh nghiệp 2020 (59/2020/QH14)** — Luật, Quốc hội · 17/06/2020, hiệu lực 01/01/2021. Điều kiện **mua lại cổ phần (cổ phiếu quỹ)**, nghĩa vụ báo cáo định kỳ. Điều kiện tiên quyết màn Mua lại CP vs Cổ tức tiền mặt.

**NHÓM 5 — Ngoại hối & Kế toán chuyên biệt**

- **VB-17 · Thông tư NHNN về giao dịch phái sinh ngoại hối** — Thông tư, NHNN. DN chỉ được giao dịch **kỳ hạn/hoán đổi ngoại tệ qua TCTD được NHNN cấp phép**. Không vào công thức định giá phái sinh — giới hạn đối tác giao dịch hợp lệ.
- **VB-18 · Chuẩn mực kế toán VN về thuê tài sản (VAS)** — Chuẩn mực, Bộ Tài chính. Phân loại **thuê tài chính** (vốn hóa thành tài sản+nợ) vs **thuê hoạt động** (hạch toán thẳng chi phí). Quyết định công thức nào áp dụng ở màn Thuê vs Mua — **rẽ nhánh hoàn toàn khác** về dòng tiền sau thuế.

**Bảng ổn định theo cấp văn bản** (nguyên tắc giám sát: cấp càng thấp càng đổi nhanh):

| Cấp | Số VB | Tần suất đổi | Hệ quả thiết kế |
|---|---|---|---|
| Luật | 10 (VB-03,04,05,07,08,09,11,13,14,15,16) | Thấp — trừ Luật TNCN đổi toàn bộ 2025→2026 | Tham số ít đổi, vẫn để field có ngày hiệu lực |
| Nghị định | 2 (VB-06, VB-12) | Trung bình–Cao — NĐ132 đã sửa 1 lần/5 năm | **Bắt buộc** Setting chọn phiên bản NĐ theo ngày hiệu lực |
| Quyết định/Thông tư/Chuẩn mực | 6 (VB-01,02,10,17,18…) | Thấp–Trung bình; Thông tư đổi nhanh nhất | Map biểu mẫu + tham số ở Setting, không hard-code |

### 6.2 7 tham chiếu pháp lý riêng của bộ mới (không có trong 18 VB — bổ sung, không thay thế)

| Văn bản | Ngữ cảnh dùng trong bộ mới | Màn |
|---|---|---|
| TT 99 | Chế độ kế toán thứ 3 (song song TT200/133) | SET-SYS-01 |
| VAS / mẫu B01–B03 | Mẫu báo cáo BCTC chuẩn | MAIN-DATA-01, MAIN-CF-03 |
| TT 219 (VAT) | Thuế GTGT — meta tham chiếu, không phục vụ nghiệp vụ | (meta) |
| TT 78 (HĐĐT) | Hóa đơn điện tử — **ghi rõ Out khỏi sản phẩm** | — |
| TT 47 (NHNN) | Feed/import sao kê ngân hàng | (import feed) |
| TT 202/2014 | Hạn mức/aging công nợ | APAR |
| NĐ 05/2019 | Phân quyền xem phân tích (kiểm toán nội bộ) | (phân quyền) |

**Khuyến nghị BA:** khi review scope tiếp theo của `fn-sceen`, đối chiếu bảng 6.1 để quyết định tường minh: 15 văn bản "không thấy trong bộ mới" — cái nào **thực sự Out** (vd VB-17 phái sinh ngoại hối, VB-13 Luật Chứng khoán — vì M&A/phái sinh đã Out theo scope hiện tại) vs cái nào **đáng lẽ phải có nhưng bị bỏ sót** (vd VB-11 hạn mức tín dụng theo NH, VB-06 trần lãi vay — đây là ràng buộc pháp lý cứng ảnh hưởng trực tiếp tới CF-02 dự báo dòng tiền và CFO-03 NPV, nên nhiều khả năng là **bỏ sót thật** chứ không phải quyết định Out có chủ đích).

---

<a id="7"></a>
## 7. Catalog công thức tài chính (510 công thức)

**Nguồn dữ liệu thật (code):** `uk.com/com.web/nts.uk.com.web/.../view/demo/001/a/pages/finance-formulas/data/finance-formula-catalog-data.ts` — hằng số `FORMULA_CATALOG_MAX = 510`. Định danh mỗi công thức = `num` (1–510) trong `data/finance-formula-full-catalog.ts` (auto-generated từ Java DOM `func...formulas`). Engine BE: `FormulaCatalog.java`, endpoint `ctx/func/formula/evaluate`.

**Trạng thái mapping (từ `ba-prototype/catalog/formulas-map.md` §8, review 15/07/2026):**

| | Số lượng |
|---|---|
| Tổng slot catalog | 510 |
| Reserved (không dùng làm CT demo thật) | 16 (#69–70, #151–159, #250–254) |
| Evaluate-ready | ~494 |
| **Đã gắn UI insight** (trước khi review) | **chỉ ~31–45** |
| Còn lại (chủ yếu FORM-only, chưa lên UI) | ~450+ |

**Kết luận của chính bộ mới:** *"Engine giàu — bề mặt Decision còn mỏng"*. Đề xuất P0/P1 tận dụng thêm đã ghi nhận: #97+98–100 (CCC/DSO/DPO) → HOME/APAR/CF; #234/#233/#141 (ROIC/Economic spread/EVA) → tab CFO-01 "ROIC/Kinh tế"; #128/#397/#399 (TIE/Debt-EBITDA/DSCR) → headroom HOME/CFO-02; #456–495 (cơ cấu vốn/APV) → tab CFO-04.

**Cố ý không đưa lên insight (Out công thức):** trái phiếu/YTM, options/Greeks, IFRS-16 đầy đủ, banking NIM, ESG carbon, Monte Carlo VaR, Markowitz #496–510, học thuật thuần #406–430, LBO/MOIC, merger accretion, journal/ops.

**Đối chiếu phase Ross (từ `ba-prototype/01-ross-va-kien-truc.md`):** Statements #1–10,165+ · Ratios #11–30 · TVM/Bond/Stock #31–61 · Capital budgeting #62–67 · Risk&Return #71–82 · Cost of capital #81/87/88 · Leverage #91–96,456+ · Working capital #17/19/97–100 · Valuation/credit #226–245,256+ · Tax #186–192 · Scenarios #456–510.

**Bổ sung từ bộ cũ (đối chiếu công thức ↔ luật VN chi tiết hơn — giá trị chính cần giữ lại trước khi xoá bộ cũ):** file gốc `fn-financial-analysis/06-doi-chieu-cong-thuc-catalog.md` có phần **§4-§6 cực kỳ giá trị** không thấy lặp lại ở bộ mới:
- Cảnh báo **không dùng nhầm Altman Z-score bản gốc #236** (cần giá thị trường CP, chỉ hợp DN niêm yết) **cho DN chưa niêm yết** — phải dùng bản #256/#257 (book-value based). *(Bộ mới `MAIN-CFO-02` ghi "trọng số điều chỉnh DN VN chưa niêm yết" — có vẻ đã áp dụng đúng, nhưng SPEC không nói rõ dùng #236 hay #256 — nên xác nhận lại khi review Coder.)*
- **6 công thức KHÔNG có trong catalog 510**, phải viết riêng cho VN (bảng đầy đủ ở §6 file gốc): Pro forma/EFN (Ch.4 Ross), trần lãi vay 30% EBITDA (VB-06), hạn mức tín dụng theo NH (VB-11), rẽ nhánh thuê TC/HĐ (VB-18), Lớp cảnh báo 2 nợ quá hạn >3 tháng (VB-14), tồn kho an toàn (safety stock). **Đây là 6 chỗ mà bất kỳ ai code Coder sau này chắc chắn sẽ cần** — nên giữ lại nguyên văn khi archive bộ cũ.
- 5 module catalog **cố ý không dùng** (đã trùng với danh sách Out ở §7 trên, xác nhận chéo 2 bộ tài liệu nhất quán): OPTIONS, BANKING_METRICS, STRUCTURED_PRODUCTS, ESG_CARBON, phần thuần học thuật ACADEMIC_FINANCE #406-430.

---

<a id="8"></a>
## 8. Catalog UI component dùng chung

> Nguồn: [`vue-ui-components/`](./vue-ui-components/README.md) (8 file, ~700 dòng) — catalog dùng chung, không trùng nội dung nào khác trong `fn-sceen`.

**Cấu trúc 2 tầng bắt buộc:** Tầng 1 Screen layout (`screen-runtime`, chọn đúng 1/16 layout: `app-page-layout` mặc định, `app-dashboard-layout`+`app-metric-strip-layout` cho dashboard, `app-form-layout`, `app-inquiry-layout`, `app-tabbed-detail-layout`, `app-master-detail-layout`, `app-report-layout`, `app-compare-layout`, `app-workspace-layout`...) → Tầng 2 UI component (`vue-ui`) bên trong content layout.

**Nhóm component chính:**
- **Form/Button:** `nts-date-picker`, `nts-number-editor` (mọi field tiền/%), `nts-text-editor`, `nts-combo-box`, `nts-checkbox`/`nts-radio-box`; nút `nts-button-link` (quy ước Lưu chính), `nts-link-button` (điều hướng), `nts-button` (action phụ).
- **Grid/Tree:** `nts-grid` mặc định (auto route `NtsGridList`/`NtsTGrid`), `nts-tree-view`/`nts-tree-grid-view`. Cấm tự viết `<table>+v-for` hay cây đệ quy tự chế.
- **Dialog/Feedback:** `nts-dialog`/`dialog-service` (cấm `confirm()`/`alert()` tự chế), `svg-icon` (tra `SVG_ICONS` trước khi thêm mới), `nts-wizard` (nhiều bước — dùng cho GOV-01 certify wizard).
- **Composable:** `useAjax` (SSOT gọi API, cấm `fetch` trực tiếp), `useI18nText`/`viLocale` (mọi chữ hiển thị, khớp yêu cầu "Người Việt trước tiên"), `useErrors`.

**Đăng ký màn vào menu (ProgramsManager) — bắt buộc để hiện trên menu, 4 file theo thứ tự:** `ProgramIdConsts.java` → `ProgramsManager.java` → `ProgramSubGroup.java` → `ProgramGroup.java` (+ `ProgramMaster.java` nếu Group mới). Lỗi thường gặp: quên thêm Group mới vào `ProgramMaster.FN.groups` — không lỗi compile nhưng màn "mồ côi" không hiện menu.

**Pattern trực quan hóa dashboard tài chính (đã áp dụng khi tôi dựng mockup HTML trong phiên làm việc trước):**
- Tone màu SSOT (từ `app-layout-patterns.scss`): `up`=xanh (tốt), `down`=đỏ (xấu), `warn`=vàng, `neutral`=xám. **Lưu ý ngược quy ước sàn CK VN** (đỏ=tăng/xanh=giảm) — dashboard sức khỏe DN dùng quy ước xanh=tốt/đỏ=xấu, nhất quán toàn `fn`.
- Chọn dạng chart theo câu chuyện dữ liệu: xu hướng thời gian → Line/Area; so sánh hạng mục (CFO/CFI/CFF) → Bar grouped; cơ cấu vốn → Stacked bar; cảnh báo ngưỡng (Z', D/E) → Gauge/threshold; kịch bản → Line đa chuỗi/bảng. Catalog chi tiết từng loại chart theo metric: [`ba-prototype/catalog/charts-timeseries.md`](ba-prototype/catalog/charts-timeseries.md).

---

<a id="9"></a>
## 9. Rule vàng — Table · Time-series · Đa kỳ

> Nguồn: `.claude/skills/fn-sceen/financial-screens/00-quy-tac-bang-time-series-da-ky.md` — **rule UI quan trọng nhất của toàn bộ tài liệu mới**, trích gần như nguyên văn vì mức độ quan trọng.

**3 trụ cột bắt buộc trên MỌI màn insight:** A. Bảng (table-first, kỳ là cột/hàng, xuất Excel) — B. Time-series (≥1 chart theo thời gian, cùng metric với bảng) — C. Đa kỳ (bộ lọc khoảng kỳ + so sánh, không khóa UI chỉ 1 kỳ).

Sơ đồ luồng chuẩn: `[Bộ lọc kỳ/grain/so sánh] → KPI cards (kỳ gốc + Δ) → [Bảng đa kỳ | Chart chuỗi] → Explain/CERT/drill → DATA version`.

**Period spine SSOT:** `periodId` = `YYYY-MM`/`YYYY-Qn`/`YYYY`, `grain` = M|Q|Y|W|D. **Cấm metric "treo" không gắn kỳ.** Dải tối thiểu: Tháng 60 (hiển thị 12/24/36) · Quý 20 (8/12) · Năm 10 (5/10) · Tuần 13–26 · Ngày 90–365.

**Analysis mode:** SINGLE · COMPARE_2 · RANGE (mặc định cho CFO/APAR, **không mặc định SINGLE**) · YOY · TTM · MATRIX_METRIC.

**Cột bảng chuẩn:** Giá trị kỳ t · Δ · Δ% · YoY/YoY% · CAGR (dải ≥3 kỳ) · TTM · CERT (Nháp/Chốt) · Nguồn.

**5 rule đồng bộ Table↔Chart (cứng):** TC-01 filter đổi → cả 2 reload cùng query · TC-02 click cột↔điểm chart sync · TC-03 export Excel = đúng số bảng (không lấy số làm tròn chart) · TC-04 Explain mở từ bảng hoặc chart phải cùng `period_id`+`#CT` · TC-05 kỳ thiếu → bảng hiện `—` (không nội suy im lặng), chart được interpolate có chú thích.

**Anti-pattern cấm:** màn CFO chỉ 1 số lớn không lịch sử; chart không kèm bảng; hard-code 4 quý; trộn Actual/Forecast không đánh dấu scenario; nội suy số trên bảng khi thiếu kỳ.

> **Ghi chú từ phiên làm việc trước của tôi (Claude):** rule này đúng chính xác những gì user đã yêu cầu tôi áp dụng khi dựng mockup HTML `fov/frp/frs/fst/fse` (table trước, sau đó mới thống kê/chart; mọi công thức phải có xu hướng nhiều kỳ, không đứng một mình) — tức là **user đã tự đúc kết đúng rule mà bộ tài liệu `fn-sceen` đã viết sẵn từ trước**, chỉ là 2 bên chưa được nối với nhau. Từ nay nên tham chiếu thẳng rule này thay vì lặp lại nguyên tắc bằng lời mỗi lần.

---

<a id="10"></a>
## 10. Dữ liệu mẫu & schema import

> Nguồn: `ba-prototype/mock/IMPORT-SCHEMAS.md` + `mock/samples/*.json` (6 file).

**Quy ước chung mọi file:** `schemaVersion` (1.0 đơn kỳ / 1.1 bulk đa kỳ), `orgTaxId`, `periodId`, `currency=VND`, `cheDoKeToan` (TT133|TT200|TT99), `sourceSystem`.

| File mẫu | Nội dung |
|---|---|
| `bctc_q2_2026.json` | 15 chỉ tiêu BCTC tối thiểu (DT, LNST, EBIT, TS, VCSH, NO, TS_NHANH, NO_NHANH, AR, AP, TIEN, LN_GIU_LAI, WC, B03_OCF, B03_FCF) |
| `bctc_history_q_2025_2026.json` | Bulk 6 quý (2025-Q1…2026-Q2), `periods[]`, rule B-01…B-05 (unique periodId, kỳ thiếu field → Failed riêng kỳ đó, không tự điền gap, max 60M/20Q/10Y) |
| `ar_open_items.json` / `ap_open_items.json` | Open items → derive aging 5 bucket (CURRENT/PD1_30/PD31_60/PD61_90/PD90P), Σbucket = Σopen ±1₫ |
| `bank_cash.json` | accounts[] + transactions[] |
| `cf_drivers.json` | loans[] + recurring[] — feed dự báo 13 tuần (MAIN-DATA-05) |

**Adapter đã chốt BA go-live #1:** `BctcBatchFeed` — In only, vendor MISA/FAST/BRAVO/SAP_B1/EXCEL_MANUAL, idempotency theo `(orgTaxId, periodId, sourceSystem, contentHash)`, sau import chỉ Publish nháp, không tự CERT.

---

<a id="11"></a>
## 11. Trạng thái sẵn sàng & Gates

> Nguồn: `ba-prototype/99-danh-gia-san-sang.md` (v1.17) + `99-review-erp-world-models.md` (v1.6).

| Thấu kính đánh giá | Điểm | Ý nghĩa |
|---|---|---|
| A — Full ERP FI-CO | 2,2/5 | **Cố ý thấp** — Out có chủ đích, không phải thiếu sót |
| B — Decision Analytics/SoI | 4,97/5 | Khớp tốt định vị sản phẩm |
| Per-screen deliverable | 4,92/5 | |
| Scope clarity | 4,9/5 | |
| Formula leverage | 4,7/5 | |
| Integration (hệ thống lớn, G11) | 4,6/5 | |

**Gates:** G0 Docs+mocks = Done · **G1 Scope signed = Pending** (đủ walkthrough, chưa ký chính thức) · G2 Walkthrough HTML = Ready · G3 Engineering = After Scope.

**Gap còn mở (ưu tiên P1):** G11-B `BankBalanceSnapshot`, E4–E6/E8 (DATA/SET-CFO/TS/FORM), G8 Tag `#n`, Budget/Plan vs Actual (chưa chốt In/Out), SET-MKT/IND chính thức hóa, MDM khách/NCC, soft close checklist trước CERT.

**Đối chiếu Screen Agent registry (`.claude/skills/agents/projects/financial-app/registry.md`):** chỉ `com-demo-001` và `fn-func` là `ready` để Coder động vào — **không màn nào trong 42 màn `fn-sceen` đã qua Discovery/Bootstrap của Screen Agent**. Nghĩa là toàn bộ 42 màn hiện tại chỉ ở dạng đặc tả BA + HTML mockup, chưa có screen nào được đăng ký vào quy trình Coder thật.

---

<a id="12"></a>
## 12. Gaps / mâu thuẫn nội bộ đã phát hiện

Trong quá trình đọc để tổng hợp, phát hiện các điểm **chưa tự nhất quán trong chính bộ `fn-sceen`** (nên xử lý theo đúng rule `00-quy-tac-danh-gia-lai-ba.md` của chính bộ này). Gap chi tiết theo **từng màn** (không phải gap tài liệu tổng hợp như dưới đây) xem [`financial-screens/screens/_GAP-REVIEW.md`](financial-screens/screens/_GAP-REVIEW.md):

1. **Entity đã cắt khỏi scope nhưng vẫn còn nhắc trong 3 file:** `product/12-api-and-events.md`, `product/13-nfr-audit-security.md`, `product/15-r2r-bctc-and-phase2-modules.md` vẫn còn `ExpenseRequest`, `JournalEntry`, `BankRecSession`, `BudgetCell`, `CoA`, mã lỗi `JE_UNBALANCED`/`SOD_VIOLATION`/`BUDGET_EXCEEDED`/`BANK_REC_DIFF` — dù `product/10` và `product/11` đã chính thức cắt EXP/ACC khỏi MVP. **Khuyến nghị:** rà lại 3 file này, xóa hoặc đánh dấu rõ "chỉ áp dụng nếu Thin ops được mở lại".
2. **`product/14-integrations.md`** sơ đồ tích hợp (mermaid) vẫn vẽ EXP và ACC nằm trong CORE — khả năng là hình cũ chưa cập nhật theo scope v3.0.
3. **Broken reference:** `CLAUDE.md` (root) trỏ `docs/ARCHITECTURE.md` — thư mục `docs/` không tồn tại, file thật ở `.claude/skills/fn-sceen/ARCHITECTURE.md` (xem [§4](#4)).
4. **Catalog pháp lý mỏng:** `catalog/phap-ly-vn.md` chỉ có 10 tham chiếu, thiếu 15/18 văn bản so với bộ cũ — đặc biệt thiếu VB-06 (trần lãi vay) và VB-11 (hạn mức TCTD) là 2 ràng buộc pháp lý cứng ảnh hưởng trực tiếp tới CF-02 và CFO-03/04 (xem [§6.2](#6)).
5. **4 nhóm nghiệp vụ của bộ cũ chưa có màn tương ứng trong bộ mới:** huy động vốn & hạn mức TCTD, trần lãi vay, phòng ngừa rủi ro tỷ giá, M&A (xem [§5.3](#5)).
6. **Chưa rõ bản Altman Z nào đang dùng:** `MAIN-CFO-02` SPEC nói "trọng số điều chỉnh DN VN chưa niêm yết" nhưng không xác nhận dùng #256/#257 (book-value, đúng cho DN chưa niêm yết) hay lỡ dùng #236 (cần giá thị trường, chỉ hợp DN niêm yết) — bộ cũ đã cảnh báo rõ lỗi này, nên xác nhận lại khi vào Coder.
7. **Mockup HTML tôi đã dựng trong phiên trước** (artifact `fn — UI mockup tham khảo`, theo scheme `fov/frp/frs/fst/fse`) **không khớp** bộ màn hình chính thức mới (`fn-sceen/financial-screens/screens/`, đã có HTML thật theo `HOME-00`/`MAIN-CFO-*`...). Nên coi mockup cũ của tôi là tài liệu tham khảo bổ sung 4 nhóm nghiệp vụ còn thiếu ở mục 5, **không phải** bản thay thế cho `fn-sceen/financial-screens/screens/`.

---

<a id="13"></a>
## 13. Việc cần làm tiếp & kế hoạch dọn file gốc

**Đã làm trong lần tổng hợp này (15/07/2026):**
- Đọc toàn bộ `.claude/` (~5.700 dòng, nay đã xoá), `.claude/skills/fn-sceen/` (~12.600 dòng), `.claude/docs/` bản gốc 71 màn (~630 dòng) — không bỏ sót file nào trong 3 lớp.
- Viết tài liệu này (`MASTER.md`) làm entry point duy nhất, gộp định vị sản phẩm, scope, quy trình, kiến trúc, danh mục 42 màn, khung pháp lý 18+7 VB, catalog 510 công thức, catalog UI component, rule vàng Table·TS·Đa kỳ, mock schema, trạng thái sẵn sàng, và toàn bộ gap/mâu thuẫn phát hiện được.

**Cập nhật 15/07/2026 (lần rà soát tài liệu general→per-screen):**
1. `.claude/` — merge toàn bộ nội dung sang `.claude/skills/agents/framework/` (+ `.claude/skills/*`
   tự chứa) rồi xoá, có git snapshot trước khi xoá. **Xong.**
2. `.claude/docs/` (bản gốc 71 màn "BẢN FINAL", thế hệ cũ nhất) — **đã xoá**, sau khi xác nhận
   `HE-THONG-PHAN-TICH-THU-GON.md` trùng y hệt `DAC-TA-CHI-TIET-TOAN-HE-THONG.md` và phần pháp lý
   (`module-phap-ly-tuan-thu.md`) đã nằm đủ ở [§6](#6). **Xong.**
3. `.claude/skills/fn-sceen/legacy-fn-financial-analysis/` (32 màn `fov/frp/frs/fst/fse`) — **KHÔNG xoá**.
   Rà soát lại phát hiện đây không đơn thuần là thiết kế cũ đã thay thế: nó là domain reference
   sống (18 VB đầy đủ + đối chiếu 510 công thức) mà `Skill(fn-financial-screens)` dùng cho 32 màn
   FE **thật đã code** dưới `uk.fn/.../view/{fov,frp,frs,fst,fse}/` (đăng ký menu, chờ nối API BE).
   Xoá sẽ mất tài liệu cần khi Coder nối API thật. Đã cập nhật README/MASTER của thư mục đó để
   phản ánh đúng vai trò "domain reference", không còn gọi là "bộ cũ chờ xoá".
4. `CLAUDE.md` root: link `.claude/skills/fn-sceen/ARCHITECTURE.md` đã đúng từ trước (không cần sửa).
   `AGENTS.md` root: đã sửa `docs/ARCHITECTURE.md` (broken link, thư mục `docs/` không tồn tại)
   → `.claude/skills/fn-sceen/ARCHITECTURE.md`. **Xong.**
5. `registry.md` ↔ `financial-screens/screens/` — hai hệ thống per-screen từng hoàn toàn tách rời
   (không cross-link), nay đã nối 2 chiều (xem registry.md và `screens/README.md`).

**Cập nhật thêm 15/07/2026 (2 đợt dọn tiếp theo):**
6. `.claude/agents/` + `.claude/fn-sceen/` (2 cây con song song với `.claude/skills/`) — đã
   `git mv` nguyên khối thành `.claude/skills/agents/` và `.claude/skills/fn-sceen/` — giờ
   `.claude/skills/` là folder duy nhất chứa mọi tài liệu, đúng yêu cầu "một folder skills,
   không trùng lặp". Toàn bộ path tham chiếu (root `CLAUDE.md`/`AGENTS.md`, 9 `SKILL.md`, 2 file
   `CLAUDE.md` trong `uk.vue`) đã cập nhật theo độ sâu mới.
7. `financial-screens/0X-*.md` (9 doc phân hệ) + `ba-prototype/modules/*.md` (8 ghi chú demo) —
   đã gộp thành **9 folder phân hệ** `financial-screens/{HOME,CF,APAR,DATA,CFO,FORM,SYS,GOV,TS}/README.md`,
   mỗi file gộp doc BA + ghi chú demo + bảng liệt kê đúng các màn (SPEC+mock) thuộc phân hệ đó.
   `screens/{ID}/` **không di chuyển** (tránh gãy ~1.300 link sidebar giữa 42 màn) — chỉ tầng
   doc phân hệ được tổ chức lại. Đã sửa toàn bộ `Parent` link trong 42 `SPEC.md` (~84 chỗ) +
   mọi cross-reference trong `ba-prototype/`, `financial_screens_design.md`, `financial-screens/README.md`.
   `00-nguyen-tac-chung.md` và `00-quy-tac-bang-time-series-da-ky.md` giữ nguyên ở gốc
   `financial-screens/` (đúng là tài liệu "chung", không thuộc riêng phân hệ nào).

**Cập nhật 2026-07-21 (hoàn tất thật sự việc §13 mục 2 từng báo nhầm là "đã xoá" 15/07):**
8. `.claude/docs/` (148 file untracked còn sót lại sau lần dọn 15/07 — mục 2 phía trên chỉ là ý định,
   chưa thực thi) — đã đọc đối chiếu toàn bộ 8 file `ba-prototype/modules/*.md` (mảnh còn nghi vấn
   duy nhất, do 5 link gãy trong `fn-sceen/ba-prototype/*.md` từng trỏ vào đó) với 8 file
   `financial-screens/{HOME,CF,APAR,DATA,CFO,FORM,SYS,GOV}/README.md` tương ứng: **xác nhận cả 8 đã
   được gộp nguyên văn** vào mục "Ghi chú BA prototype / demo" cuối mỗi README (đúng như mục 7 phía
   trên đã ghi) — không có nội dung nào bị mất, không cần migrate thêm. Đã sửa 6 chỗ link gãy trỏ
   `modules/` trong `ba-prototype/{README.md ×2, 00-tong-quan-ba.md, 01-ross-va-kien-truc.md,
   05-huong-dan-prototype.md ×2}` sang trỏ đúng `financial-screens/{module}/README.md`. Sau đó xoá
   toàn bộ `.claude/docs/` (`ARCHITECTURE.md`, `financial_screens_design.md`, `ba-prototype/` gồm
   `modules/`, `financial-screens/`, `uk-core-refactor/`) — grep cuối cùng trên toàn `.claude/` xác
   nhận không còn link chức năng nào trỏ vào `.claude/docs/` (chỉ còn vài dòng tường thuật lịch sử ở
   các file `_unified-skill-system/*.md` mô tả lại chính đợt dọn này). 3 file đã stage xoá từ trước
   (`DAC-TA-CHI-TIET-TOAN-HE-THONG.md`, `HE-THONG-PHAN-TICH-THU-GON.md`, `module-phap-ly-tuan-thu.md`)
   giữ nguyên trạng thái staged, không đụng vào. **Xong thật — không còn "đã xoá" trên giấy.**
9. **`fn-sceen/financial_screens_design.md` xoá hẳn (SKILL_REFACTOR_PLAN.md Priority 2, 2026-07-21):**
   file tự mô tả là "chỉ còn mục lục nhanh, đọc MASTER trước" — đối chiếu từng dòng bảng link của nó
   với MASTER: 7/11 link đã có sẵn ở đây, 4 link **chưa** có (`financial-screens/DATA/README.md`,
   `financial-screens/GOV/README.md`, `financial-screens/screens/_GAP-REVIEW.md`,
   `ba-prototype/catalog/charts-timeseries.md`) — đã fold vào [§5.1](#5), [§8](#8), [§12](#12) tương
   ứng phía trên trước khi xoá file gốc. Đã sửa link duy nhất còn trỏ vào nó
   (`financial-screens/README.md` "Mục lục tổng") sang trỏ thẳng `MASTER.md`.

**Còn mở, chưa làm (không thuộc phạm vi lần rà soát này):**
1. Nội dung 18 VB ở [§6.1](#6) vẫn là **bản rút gọn** — bản đầy đủ nằm ở
   `legacy-fn-financial-analysis/00-khung-phap-ly.md` (giữ nguyên, không xoá nên không cần copy thêm).
2. Rà soát & dọn 3 file `product/12/13/15` còn sót entity EXP/ACC đã cắt (mục [§12](#12) điểm 1-2) — đúng rule `00-quy-tac-danh-gia-lai-ba.md`, cần bump version `99-danh-gia-san-sang.md` sau khi sửa.
3. ~~Quyết định tường minh: 4 nhóm nghiệp vụ thiếu ở [§5.3](#5)~~ **Đã quyết định 2026-07-16: đưa cả 4 vào scope `fn-sceen`.** Đã thêm màn: `MAIN-CFO-05` (huy động vốn/hạn mức TCTD, VB-11), `SET-CFO-03` (tham số hạn mức), trần lãi vay NĐ132 (VB-06) gắn vào `SET-CFO-01` (không tách màn riêng), `MAIN-CF-04` + `SET-CF-03` (rủi ro tỷ giá, VB-17), `MAIN-CFO-06` (M&A, VB-15). Xem [CFO/README.md](./financial-screens/CFO/README.md) và [CF/README.md](./financial-screens/CF/README.md) mục ghi chú 2026-07-16.
4. `uk-core-refactor/` giữ nguyên trong `fn-sceen` theo yêu cầu (không phải nghiệp vụ tài chính, không cần hành động thêm).
5. Mapping màn cũ ↔ mới ở [§5.3](#5) hiện là prose — có thể nâng thành bảng tra cứu máy-đọc-được (screen key ↔ fov/frp/frs key ↔ MAIN-* key) nếu cần, chưa làm trong lần này.
