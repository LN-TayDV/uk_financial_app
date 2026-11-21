# MASTER — Tài liệu tổng hợp dự án financial-app (Phân tích & Ra quyết định Tài chính VN)

> **Cập nhật 06/08/2026 — Router Round 2:** một SoT + năm lane (A–E).
> Entry: ~~[`.claude/CONSOLIDATION.md`](../../CONSOLIDATION.md)~~ (moved to `archive/history/CONSOLIDATION.md` 2026-09-25; not authoritative) · Router: [`../fn-router.md`](../../governance/fn-router.md) · Ops: ~~[`../skills/RULES.md`](../../skills/RULES.md)~~ (superseded by `governance/LAW.md` 2026-10-14; deleted).
> Vertical slice: ~~[`VERTICAL-SLICE.md`](VERTICAL-SLICE.md)~~ *(đã xóa khỏi checkout)* · Taxonomy: [`TAXONOMY-MAP.md`](TAXONOMY-MAP.md).
> UI runtime = Vue `home/data/gov/cfo/…` — **không** dùng `spa.html` / `fov|frp|…` làm SoT mới.
> Vue edit = Lane C: **U0** [`CHECKLIST-vue-edit.md`](CHECKLIST-vue-edit.md) *(trước đây nằm trong `vue-ui-components/`, đã di chuyển lên gốc skill 2026-10-27)* + **U1** `09-uk-fn-vue…`.
> Screen Agent status SoT: ~~[`../projects/financial-app/registry.md`](../projects/financial-app/registry.md)~~ *(đã xóa; registry thật = Python `uk.core/application/web/navigation/programs/programs_manager.py`)* (không dùng đoạn registry cũ trong §3 dưới đây làm SoT).
> Seal UI SoI: ~~[`vue-ui-components/_tools/MASTER-SEAL-REPORT.md`](./vue-ui-components/_tools/MASTER-SEAL-REPORT.md)~~ *(hạ tầng `_tools/` đã xóa khỏi checkout)* (**AP0**=0) — **SEAL spa ≠ SEAL sản phẩm**.
>
> **⚠️ 2026-10-27:** MASTER.md là tài liệu BA có ngày (snapshot); các tham chiếu
> `.claude/fn-sceen/`, `.claude/framework/`, `.claude/projects/` trong body đã chết — đọc như lịch sử.
>
> **Đây là tài liệu tổng hợp duy nhất**, gộp từ Screen Agent framework + docs pháp lý + bềEBA
> "Decision Analytics v3.2". Viết theo yêu cầu: ưu tiên bản mới nhất (`fn-sceen`), dùng bản cũ
> (`legacy-fn-financial-analysis`, đã đánh dấu ARCHIVE) làm bềEsung pháp lý/công thức VN.
> Đây là sản phẩm nghiệp vụ BA — **không** đụng code/app source trừ khi làm vertical slice.

---

## Mục lục

0. [Ghi chú nguồn & cách đọc tài liệu này](#0)
1. [Định vềEsản phẩm](#1)
2. [Phạm vi (Scope) — In / Signal / Thin-out / Out](#2)
3. [Quy trình phát triển màn hình (Screen Agent) — tóm tắt](#3)
4. [Kiến trúc kỹ thuật](#4)
5. [Danh mục màn hình đầy đủ (42 màn) + đối chiếu bềEmàn cũ](#5)
6. [Khung pháp lý Việt Nam hợp nhất](#6)
7. [Catalog công thức tài chính (510 công thức)](#7)
8. [Catalog UI component dùng chung](#8)
9. [Rule vàng — Table · Time-series · Đa kỳ](#9)
10. [Dữ liệu mẫu & schema import](#10)
11. [Trạng thái sẵn sàng & Gates](#11)
12. [Gaps / mâu thuẫn nội bềEđã phát hiện](#12)
13. [Việc cần làm tiếp & kế hoạch dọn file gốc](#13)

---

<a id="0"></a>
## 0. Ghi chú nguồn & cách đọc tài liệu này

Repo có (trước khi tổng hợp) **3 lớp tài liệu tách rời, không tham chiếu lẫn nhau**:

| Lớp | VềEtrí gốc | Bản chất | SềEfile |
|---|---|---|---|
| A — Quy trình/tooling | `.claude/` (nay `.claude/framework/` — đã merge + xoá `.claude/` 15/07/2026) | Screen Agent framework (Discovery→BA→Coder→Review→Test), **không phải nghiệp vụ tài chính** | ~45 |
| B — Thiết kế "cũ" | `.claude/docs/fn-financial-analysis/` + `vue-ui-components/` | Đặc tả 32 màn `fov/frp/frs/fst/fse` theo khung pháp lý 18 VB + catalog 510 công thức + component Vue | ~16 |
| C — Thiết kế "mới nhất" | `.claude/fn-sceen/` | Đặc tả **~40 màn "CFO Decision Analytics" v3.2** (`HOME/DATA/GOV/CFO/TS/CF/APAR/SET-SYS`) — BA pack hoàn chỉnh hơn (product scope đã ký tinh thần, domain model, API, NFR, UAT, mock schema, 42 SPEC.md + HTML thật) | ~140 |

**Phát hiện quan trọng:** Lớp B và Lớp C là **hai vòng thiết kế khác nhau cho cùng 1 sản phẩm** — khác hẳn tên màn, khác cách chia phân hềE khác cả mức đềEchi tiết. Lớp C mới hơn, đầy đủ hơn, đã có mock data + HTML + UAT — **được ưu tiên làm xương sống** theo đúng yêu cầu. Lớp B được giữ lại **chềEềEphần nội dung Lớp C còn thiếu hoặc mỏng hơn**: cụ thềElà khung pháp lý VN (18 văn bản, Lớp C chềEcó ~10 tham chiếu hẹp) và mức chi tiết đối chiếu công thức-luật (Lớp B đã làm rất kỹ phần "công thức nào cần bọc thêm lớp pháp lý VN trước khi gọi", Lớp C chưa làm tới mức này).

Tài liệu này là **entry point duy nhất** — không cần mềElại 3 lớp trên trừ khi cần đào sâu 1 màn cụ thềE(xem link ềEmỗi mục).

---

<a id="1"></a>
## 1. Định vềEsản phẩm

> Nguồn: `ba-prototype/product/17-dinh-vi-decision-analytics.md`, `product/10-product-scope-boundary.md`.

**Một câu định vềE** Sản phẩm bán **khả năng phân tích và ra quyết định tài chính** cho CFO/Ban giám đốc — **không bán phần mềm làm sềEsách cho nhân viên kế toán**. Sản phẩm là **System of Insight (SoI)** tiêu thụ dữ liệu từ các **System of Record (SoR)** bên ngoài (phần mềm kế toán MISA/FAST/BRAVO/SAP B1, ngân hàng, ERP) — không thay thế các hềEthống đó.

| | Phần mềm kế toán vận hành (MISA/Fast/SAP FI…) | **Sản phẩm này** |
|---|---|---|
| User chính | Kế toán/Kế toán trưởng thao tác | **CFO/GāE* ra quyết định + KTT phân tích |
| Công việc hàng ngày | Nhập chứng từ, đối chiếu, khóa sềE| Đọc insight, chạy kịch bản, quyết định |
| Giá trềEcốt lõi | Tuân thủ & sềEsách đúng | **Quyết định đúng hơn, sớm hơn** |
| Nguồn sềEliệu | Tự tạo trong app | **Import/tích hợp** ưu tiên |
| Đối thủ tư duy | MISA/Fast/SAP FI | Cubeware/Board/Anaplan-ish + Ross localized VN |

**5 màn "đáng tiền" (giá trềElõi):** HOME (decision hub) · CFO Dupont/Z-Score/NPV/Command · FORM (#CT + WACC) · CF-02 (dự báo dòng tiền & thanh khoản) · APAR (aging & DSO/DPO insight).

**Không đầu tư công sức vào:** grid nhật ký kế toán, bank reconciliation 2 cột, OCR hóa đơn, CoA editor phức tạp — giữ mức "đủ đềEmodel có sềE (import/stub), không xây lại workstation kế toán.

---

<a id="2"></a>
## 2. Phạm vi (Scope) — In / Signal / Thin-out / Out

> Nguồn: `ba-prototype/product/10-product-scope-boundary.md` (v1.3, đã ký tinh thần).

**4 lớp phạm vi:**

| Lớp | Gồm | Trạng thái |
|---|---|---|
| **Core (In)** | HOME · CFO (Dupont/Z/NPV/WACC/Command) · TS Hub (đa kỳ) · FORM (thư viện công thức) · CF (thanh khoản/dự báo) · APAR (công nợ insight) · SET-SYS (localization VN) | MVP Phase 1 |
| **Signal (In, nền tảng)** | DATA-01…06 (ma trận sẵn sàng, BCTC, NH, AR/AP, drivers, **bulk nhiều kỳ**), DAT-101/02/03, GOV (chốt sềEkỳ) | MVP Phase 1, **phải làm trước CFO thật** |
| **Thin ops** | EXP (đềExuất chi), ACC workstation, HĐĐT, nhắc nợ APAR | **Đã cắt khỏi đặc tả UI v3.0** — chềEmềElại nếu khách bắt buộc, phải ký lại scope tường minh |
| **Out (cềEý loại)** | GL/Journal, TSCāE Kho/COGS, CRM bán hàng, Core banking, PO/3-way match, consolidation | Ngoài định vềESoI vĩnh viềE (trừ khi đổi định vềEsản phẩm) |

**Module đã loại và lý do** (đầy đủ, đềEkhông ai vô tình "mềElại" mà không biết đã có quyết định):

| Module bềEloại | Lý do |
|---|---|
| EXP (đềExuất chi/duyệt ngân sách) | Không tối ưu công sức vào workflow duyệt chi vận hành |
| ACC (workstation kế toán, bank rec 2 cột, CoA editor) | Tránh "nhầm sản phẩm thành ERP kế toán VN" — rủi ro định vềElớn nhất đã ghi nhận |
| HĐĐT (hóa đơn điện tử) | TT78 đánh dấu Out tường minh |
| SET-APAR-02 (nhắc nợ vận hành) | APAR chềEgiữ insight (aging + DSO/DPO), không thao tác nhắc nợ |
| GL/Journal, TSCāE Kho/COGS, Consolidation | Điểm 0/5 thấu kính "Full ERP FI-CO" — Out có chủ đích |
| Budget/Plan vs Actual | **Chưa chốt dứt khoát** — "P1 hoặc Out vĩnh viềE", cần quyết định khi ký Scope chính thức |

**⚠�E�EGap chưa đóng:** 3 file (`product/12-api-and-events.md`, `product/13-nfr-audit-security.md`, `product/15-r2r-bctc-and-phase2-modules.md`) vẫn còn nhắc tới `ExpenseRequest`/`JournalEntry`/`BankRecSession`/`BudgetCell`/`CoA` như thềEcòn trong scope — **chưa được rà soát đồng bềE* theo đúng rule `00-quy-tac-danh-gia-lai-ba.md` của chính bềEtài liệu này. Xem [§12](#12).

---

<a id="3"></a>
## 3. Quy trình phát triển màn hình (Screen Agent) — tóm tắt

> Bản gốc đầy đủ nằm tại [`.claude/framework/`](../framework/) (trước đây `.claude/`,
> đã merge + xoá `.claude/` 15/07/2026) — các skill `.claude/skills/*.md` nay tự chứa (self-contained),
> không còn phụ thuộc `.claude/`. Đây chềElà bản tóm tắt tra cứu nhanh.

**Mục đích:** chống agent AI "nhảy cóc" vào code khi chưa hiểu nghiệp vụ/rủi ro — bắt buộc đi qua chuỗi
**Discovery →BA →⛁EGate user OK →Coder →Review →Test**, có tài liệu truy vết cho từng màn.

**Gate trước khi nhận task fix (G1–G5):** G1 Screen ID xác định · G2 `registry.md` status = `ready` (fail →bắt buộc Discovery/Bootstrap) · G3 tồn tại `screens/{screenId}/AGENT.md` · G4 đủ 8 file barem (workflow, fe-map, coder-map, risk-matrix, test-matrix, test-case-catalog, business-analysis, 4 skill override) · G5 Gradle task `test{ScreenId}` tồn tại.

| Phase | Nội dung | Skill |
|---|---|---|
| 0. Discovery/Bootstrap | ChềEkhi màn chưa `ready`. Quét bằng chứng FE/BE thật (không đoán), ghi `scan-report.md`, copy template, set registry →`ready`. Cấm sửa business code / viết test ềEphase này. | `screen-discovery` |
| 1. BA | Đọc workflow+risk-matrix+business-analysis; ra output 9 mục chuẩn; **dừng lại hỏi user OK**, không tự code. | `screen-ba` |
| ⛁EGATE | User phải trả lời OK/sửa/thiếu info. Agent không tự coi là OK. `new-logic` →dừng hẳn. | — |
| 2. Coder | ChềEsửa file trong BA §5, "hỏng ềEđâu sửa ềEđó", không rewrite, không đụng khối 🔒. | `screen-coder` |
| 3. Review | Checklist: diff ⊁EBA scope, không rewrite, không 🔒, DDD boundary OK. | `screen-review` |
| 4. Test | Map TM-ID, viết `*Test.java` tối thiểu, `./gradlew test{ScreenId}` phải PASS. Logic gate: phát hiện bất hợp lý →dừng, không patch lan. | `screen-unit-test` |

**Luật cứng quan trọng nhất:**
- Cấm code trước khi user xác nhận BA OK.
- ChềEsửa surgical — cấm rewrite/refactor màn chưa có bug.
- Không đụng khối 🔒 trong risk-matrix/workflow-coder-map.
- Không đổi I/O contract nếu BA không ghi rõ.
- **ChềEuser kết luận "giao hàng"/"xong"** — sau Phase 4 PASS chềEđược nói "chềEuser xác nhận giao hàng".
- Task `new-logic` →agent không tự code, chềEuser.
- Sửa rule/process trong `.claude/framework/` →phải đồng bềE**S1–S13** (xem `agent-sync-and-delivery.md`), cấm sửa 1 file rồi báo xong.

**Registry Screen Agent (SoT status):** [`../projects/financial-app/registry.md`](../projects/financial-app/registry.md) — gồm `com-demo-001`, `fn-func`, `fn-insight-slice`, `fn-home-001` (TERMINATION), và các màn wire stub CFO/DATA/GOV/CF/APAR. **Không** bootstrap Screen Agent trên taxonomy `fov/frp/…` (đã gỡ).  
**HTML walkthrough** trong `financial-screens/**/index.html` = lịch sử / intent xem — **không** SoT UI runtime (SoT = Vue `uk.fn/**/view/**`).  
**G2 “Walkthrough HTML = Ready — * (mục Gates dưới) = lịch sử BA, không mềElại spa/FIN*.

~~Đoạn cũ (stale): “chềE2 màn ready / fn-fov-001 —  — bềElàm SoT; fov legacy đã gỡ.~~

**Code style cốt lõi:** Java — package `nts.uk.ctx.{context}.{dom,app,infra,ws}`, WS mỏng không business logic. Vue/TS — `vue-ui` (shared, diff tối thiểu) vs `view/{module}/{screen}/a/` (riêng màn), **Người Việt trước tiên** (mọi chữ user thấy qua `locale/vi.ts`, không hard-code EN/JA).

**Testing philosophy:** 2 tầng test — **Baseline** (code đang chạy đúng) + **Predict** (bug tương lai, 10 pattern P-01…P-10). Phase 4 là **cổng logic** — phát hiện mâu thuẫn thì dừng, không patch lan, không sửa test cho dềEpass.

**Cấu trúc copy sang repo mới:** `.claude/skills/` + `.claude/framework/` (portable) + `AGENTS.md` root →tạo `.claude/projects/{newId}/` (instance riêng, không copy).

---

<a id="4"></a>
## 4. Kiến trúc kỹ thuật

**⚠�E�ELink gãy đã phát hiện:** `CLAUDE.md` (root) tham chiếu `docs/ARCHITECTURE.md` nhưng **thư mục `docs/` không tồn tại** trong repo. File thật (606 dòng, đúng sềEdòng CLAUDE.md mô tả) nằm tại:

**`.claude/fn-sceen/ARCHITECTURE.md`**

File này là SSOT kiến trúc UK monorepo (sơ đềEmodule `uk.core`/`uk.vue`/`uk.{fn,com,at}`, layer BE `dom→app→infra→ws`, luồng request, §6 hướng dẫn thêm webapp/màn mới, §10 cạm bẫy đã xác minh) — **không cần viết lại ềEđây**, chềEcần sửa lại đường dẫn tham chiếu trong `CLAUDE.md` (khuyến nghềE xem [§13](#13)).

---

<a id="5"></a>
## 5. Danh mục màn hình đầy đủ (42 màn) + đối chiếu bềEmàn cũ

> Nguồn chính: `.claude/fn-sceen/financial-screens/screens/*/SPEC.md` (42 file, có kèm `index.html` xem trực tiếp bằng trình duyệt tại `financial-screens/screens/index.html`). Đây là **danh mục màn hình chính thức, thay thế** danh mục 32 màn cũ (`fov/frp/frs/fst/fse`) trong `fn-financial-analysis`.

### 5.1 Sơ đềEphân hềE

```
HOM-001 ──┬── ☁ENguồn dữ liệu (DATA, 6 Main + 3 Setting) →nền tảng bắt buộc làm trước
          ├── Quản trềEsềEliệu (GOV + Explain)
          ├── Phân tích CFO (Dupont/Z-Score/NPV/Command)
          ├── ☁EPhân tích đa kỳ (TS Hub)
          ├── Công thức (FORM, thư viện 510 CT)
          ├── Dòng tiền (CF)
          ├── Công nợ insight (APAR)
          └── Cài đặt hềEthống (SET-SYS)
```

**Thứ tự triển khai khuyến nghềE** SYS →DATA đầy đủ (+ bulk lịch sử DATA-06) →GOV certify →FORM+WACC →CFO (RANGE+Explain) →TS Hub →CF-02 lock →APAR 24M →HOME. *Không* triển khai CFO "thật" trước khi DATA-01/06 cấp được dải ≥8 quý.

### 5.2 Bảng đầy đủ 42 màn

| Mã màn | Tên màn | Phân hềE| Loại | Nội dung chính | Rule đặc biệt |
|---|---|---|---|---|---|
| HOM-001 | Trung tâm Ra quyết định Tài chính | HOME | Main | Hub insight, 1 CTA quyết định chính, KPI ngưỡng màu, cảnh báo CF đã khóa | RANGE 12M; alert CF chềEphát khi scenario Đã khóa |
| APA-001 | Phân tích Phải thu & Tuổi nợ | APAR | Main | Aging 5-bucket + DSO 24M | RANGE 24M; Σ bucket = tổng ±1₫ |
| APA-002 | Phân tích Phải trả & Lịch đến hạn | APAR | Main | Lịch đến hạn tuần, DPO 24M, tiết kiệm CK sớm | Không tạo lệnh chi |
| CAS-001 | Bảng điều khiển Dòng tiền | CF | Main | SềEdư thực tế theo TK NH + biến động thu/chi | Snapshot 30-90D |
| CAS-002 | Dự báo Dòng tiền | CF | Main | 13 tuần + Actual 12M; khóa phiên bản →alert HOME | Alert HOME chềEkhi LockStatus=Đã khóa |
| CAS-003 | Báo cáo Lưu chuyển Tiền tềE(B03) | CF | Main | Dual view RANGE_5Y (insight) / FILING_2COL (nộp) | PDF luôn FILING_2COL dù UI đang RANGE_5Y |
| CFN-001 | Phân tích Dupont (ROE) | CFO | Main | ROE + 3 nhân tềEDupont đa kỳ + tab ROIC/Kinh tế | RANGE 8Q; bảng cột=kỳ + line/waterfall |
| CFN-002 | Đánh giá Sức khỏe Tài chính (Z-Score) | CFO | Main | Altman Z dải quý + tab Covenant headroom | RANGE 12Q; trọng sềEđiều chỉnh DN VN chưa niêm yết |
| CFN-003 | Thẩm định Dự án Đầu tư | CFO | Main | NPV/IRR/hoàn vốn, chiết khấu từ WACC | NPV>0 & IRR>WACC →"Nên đầu tư" |
| CFN-004 | Buồng ChềEhuy Chiến lược | CFO | Main | What-if WC (DSO/DPO/vay) + tab Cơ cấu vốn/APV | Slider giới hạn ±30 ngày so baseline |
| DAT-001 | Trung tâm & Ma trận sẵn sàng dữ liệu | DATA | Main | Ma trận pack×nguồn (Đủ/Thiếu/Stale/Lỗi/Thiếu kỳ) | Pack thiếu bắt buộc →nút Chốt disable |
| DAT-002 | BềEBCTC (B01/B02/B03) | DATA | Main | Quản lý chềEtiêu BCTC theo kỳ | Đổi TT →cảnh báo remap, không tự xóa sềEcũ |
| DAT-003 | Tiền mặt & Sao kê ngân hàng | DATA | Main | Input thanh khoản thực, đối chiếu mềm với BCTC | Σ TK = totalAvailable |
| DAT-004 | Công nợ mềE(AR/AP) | DATA | Main | Open items cho aging/DSO-DPO/feed CF-02 | Snapshot EOM |
| DAT-005 | Giả định vận hành phục vụ dự báo | DATA | Main | Lịch trả nợ vay + chi định kỳ | Preview calendar 13W |
| DAT-006 | Nạp lịch sử đa kỳ (bulk) | DATA | Main | Import nhiều `periodId` cùng lúc — nền tảng CFO/TS RANGE | Trùng periodId đã CERT →chặn ghi đè |
| FRM-001 | Thư viện Công thức | FORM | Main | Tra cứu 510+ công thức Ross | ChềEcông thức Hoạt động hiện trên CFO bind |
| FRM-002 | Soạn thảo Công thức | FORM | Main | Tạo/sửa công thức tùy chỉnh | **THIN/DEFER P2** — MVP chềEnhân bản+đổi nhãn |
| GOV-001 | Chốt sềEkỳ phân tích | GOV | Main | Certify 1 kỳ/dải (wizard 3 bước) | Partial success không rollback |
| TSX-001 | Workspace Đa kỳ (bảng×chart) | TS | Main | Chọn metric+dải kỳ — "trái tim" trải nghiệm TS | RANGE; max 8 series/chart |
| TSX-002 | Ma trận chềEtiêu ÁEkỳ (heatmap) | TS | Main | Bảng kiểu financial model, 12-60 kỳ | **THIN/optional tab** trên TS-01 |
| TSX-003 | So sánh kỳ & YoY/TTM/CAGR | TS | Main | COMPARE_2/YoY/TTM/CAGR | **MERGE →TSX-001** (không phát triển wire riêng) |
| APA-101 | Hạn mức tín dụng & kỳ hạn | APAR | Setting | Master hạn mức/sềEngày nợ/%CK sớm | Bucket cutoffs cềEđịnh MVP |
| CAS-101 | Cấu hình Nguồn dữ liệu Dòng tiền | CF | Setting | Liên kết TK ngân hàng | Bắt buộc trước CAS-001 |
| CAS-102 | Kịch bản Dự báo Dòng tiền | CF | Setting | Kịch bản Cơ sềELạc quan/Thận trọng | Gap P0: cần grid+inline edit |
| CFN-101 | Tham sềEWACC & CAPM | CFO | Setting | Rf/β/cơ cấu vốn →WACC, feed CFO-03/04 | Đổi sau CERT →banner reopen GOV |
| CFN-102 | Cam kết Tín dụng (Covenant) | CFO | Setting | Ngưỡng covenant (ICR, Nợ/EBITDA, Current) | Gap P0: CRUD layout chưa thiết kế |
| DAT-101 | Kết nối nguồn & lịch nạp | DATA | Setting | Kênh nạp (File/API/Email), lịch nhắc | Gap P0: layout CRUD chưa thiết kế |
| DAT-102 | Mapping chềEtiêu & quy tắc validate | DATA | Setting | Ánh xạ mã nội bềE→cột file/mã dòng BCTC | Đổi TT không tự xóa map cũ |
| DAT-103 | Ngưỡng stale & cảnh báo thiếu field | DATA | Setting | SềEngày stale theo loại nguồn | Thay đổi →re-evaluate ma trận DATA-01 |
| FRM-101 | Quản lý Biến sềEHềEthống | FORM | Setting | Định nghĩa biến `{DoanhThu}`... | Không xóa biến đang dùng công thức Hoạt động |
| FRM-102 | Môi trường Kiểm thử Công thức | FORM | Setting | Chạy thử công thức, PASS/FAIL | **MERGE →FORM-01** (panel Tính thử) |
| SYS-101 | Doanh nghiệp & chế đềEBCTC | SYS | Setting | TT200/133/99 interpret BCTC | Đổi TT →modal nhắc DAT-102 |
| SYS-102 | Thuế suất mô hình (TNDN/VAT) | SYS | Setting | Thuế TNDN cho WACC (1−T) | Không build tềEkhai thuế |
| SYS-103 | Tài khoản ngân hàng | SYS | Setting | Điểm vào cấu hình thanh khoản | **MERGE →CAS-101**, SYS-03 = redirect stub |
| SYS-104 | Phân quyền màn hình | SYS | Setting | Ma trận vai trò ÁEmàn | QTV luôn Full |
| SYS-105 | Kỳ phân tích & báo cáo | SYS | Setting | Kỳ phân tích hiện tại | Gap: cần UID-002 ềEheader global |
| SYS-107 | Ngôn ngữ & định dạng | SYS | Setting | Locale VN cềEđịnh | MVP không cho đổi sang kiểu EN |
| TSX-101 | BềEmetric yêu thích & dải kỳ mặc định | TS | Setting | Grain/horizon mặc định, preset pack | Horizon không vượt TSX-102 max |
| TSX-102 | Period spine & horizon hềEthống | TS | Setting | Giới hạn lịch sử (60M/20Q/10Y) | DATA-06 dùng dải max = TSX-102 |
| UID-001 | Panel Giải thích chềEsềE(component) | GOV | Component | "Explain-the-number" cho mọi KPI | Nháp vẫn hiện lineage, không ẩn |
| UID-002 | Thanh kỳ chung (component) | TS/Shared | Component | Grain·Từ kỳ·Đến kỳ·AnalysisMode — SSOT đa kỳ toàn app | Không nhúng action nghiệp vụ vào bar |

**Quyết định portfolio đã chốt (đóng gói lại sềEmàn):** TSX-003 merge vào TS-01; SYS-103 merge vào CAS-101; FRM-102 merge vào FORM-01; FRM-002 defer P2; TSX-002 thin/optional. →**~28 màn "thật"**, 8 màn thin/merge/defer trong tổng 42.

### 5.3 Đối chiếu bềEmàn cũ (`fov/frp/frs/fst/fse`, 32 màn) →bềEmàn mới

BềEmàn cũ trong `fn-financial-analysis` **không tương ứng 1-1** với bềEmới — khác cách chia phân hềE Bảng dưới là **ánh xạ nội dung tương đương gần nhất** (đềEkhông mất domain knowledge khi chuyển sang bềEmàn mới):

| Màn cũ (fn-financial-analysis) | Nội dung | Màn mới tương ứng gần nhất |
|---|---|---|
| `fov001/a` Dashboard tổng quan | 5 đèn tín hiệu, trung tâm thông báo | `HOM-001` |
| `frp001/a` Báo cáo tài chính | B01/B02/B03/B09, chềEsềEcơ bản, DuPont | `DAT-002` (dữ liệu) + `CFN-001` (Dupont) |
| `frp002/a` Dòng tiền | CFO/CFI/CFF, dự báo 13 tuần, Miller-Orr | `CAS-001/02/03` |
| `frp003/a` Vốn lưu động | CCC, DSO/DPO, EOQ, tồn kho an toàn | `APA-001/02` (DSO/DPO); **EOQ/tồn kho an toàn KHÔNG có màn tương ứng trong bềEmới** — mất domain nếu không giữ lại |
| `frs001/a` Đòn bẩy & Cấu trúc vốn | DFL/DCL, trần lãi vay NāE32, APV | `CFN-101` (WACC) + `CFN-004` tab Cơ cấu vốn/APV; **trần lãi vay 30% EBITDA (VB-06) KHÔNG thấy trong bềEmới** |
| `frs002/a` Huy động vốn & CềEtức | CềEtức phần dư, hạn mức TCTD theo NH, vay hợp vốn | Không có màn tương đương rõ ràng trong 42 màn mới — **gap domain đáng chú ý nhất** (xem dưới) |
| `frs003/a` Phòng ngừa rủi ro tỷ giá | FX gap, thuê vs mua, phái sinh | Không có màn tương đương — **Out/chưa cover trong bềEmới** |
| `frs004/a` Cảnh báo tài chính | Altman Z', nợ quá hạn >3 tháng (VB-14) | `CFN-002` (Z-Score + Covenant headroom) — **nhưng "Lớp cảnh báo 2" (nợ quá hạn >3 tháng theo Luật Phá sản) không thấy nhắc trong SPEC CFN-002** |
| `fst001/a` Hoạch định tăng trưởng | Pro forma, EFN, g* | Không có màn tương đương |
| `fst002/a` Thẩm định đầu tư | NPV/IRR, kịch bản, Monte Carlo | `CFN-003` (NPV/IRR/hoàn vốn) — **Monte Carlo và Cây quyết định không thấy trong SPEC** |
| `fst003/a` Chi phí vốn & Định giá | WACC đầy đủ, CAPM/Hamada, định giá TP/CP | `CFN-101` (WACC/CAPM) — **Hamada relever theo D/E, định giá trái phiếu/Gordon không thấy trong SPEC** |
| `fst004/a` M&A | DCF, Synergy, ngưỡng tập trung kinh tế (VB-15) | Không có màn tương đương |
| `fse001/a,b` HềEsơ DN, chế đềEkế toán | Ngành/địa bàn →ưu đãi thuế, TT200/133 | `SYS-101` |
| `fse002/a,b` Người dùng & Bảo mật | Phân quyền, 2FA, audit trail | `SYS-104` (phân quyền); 2FA/audit trail không thấy trong SPEC mới |

**Kết luận đối chiếu:** BềEmàn mới (`fn-sceen`) mạnh hơn hẳn ềElớp **DATA/GOV/TS Hub** (governance dữ liệu đa kỳ — bềEcũ hoàn toàn không có khái niệm này) và ềEmức đềEchín BA (đã ký scope, có UAT, domain model, API). Nhưng bềEmới **đang thiếu hẳn 4 nhóm nghiệp vụ** mà bềEcũ đã thiết kế chi tiết: (1) huy động vốn & hạn mức tín dụng theo NH (VB-11, Điều 136 Luật Các TCTD 2024), (2) trần lãi vay 30% EBITDA (VB-06, NāE32/NāE0-2025), (3) phòng ngừa rủi ro tỷ giá, (4) M&A. Đây là input quan trọng nhất nên đưa vào lần review scope tiếp theo của `fn-sceen` — xem [§13](#13).

---

<a id="6"></a>
## 6. Khung pháp lý Việt Nam hợp nhất

BềEcũ (`fn-financial-analysis/00-khung-phap-ly.md`) có **18 văn bản đầy đủ, có ngày hiệu lực, mã VB-xx**. BềEmới (`ba-prototype/catalog/phap-ly-vn.md`) chềEcó **~10 tham chiếu hẹp, thiên vềE"hiển thềEUI/feed dữ liệu"** (chọn chế đềEkế toán, feed ngân hàng, aging). Trùng nhau **chềE3/18** (TT200, TT133, Luật thuế TNDN). Hợp nhất dưới đây **giữ đầy đủ 18 VB làm SSOT chính**, đánh dấu thêm 7 mục bềEmới có mà bềEcũ không liệt kê.

### 6.1 Bảng tra nhanh — 18 văn bản gốc (giữ nguyên từ bềEcũ, đây là SSOT)

| Mã | Văn bản | Cấp | Màn cũ chịu chi phối | Màn mới tương ứng (nếu có) |
|---|---|---|---|---|
| VB-01 | TT 200/2014/TT-BTC | Thông tư | frp001, fse001 | SYS-101, DAT-102 |
| VB-02 | TT 133/2016/TT-BTC | Thông tư | frp001, fse001 | SYS-101, DAT-102 |
| VB-03 | Luật Kế toán 2015 (88/2015/QH13) | Luật | fse001, fse002 | *(không thấy trong bềEmới)* |
| VB-04 | Luật Kiểm toán độc lập 2011 | Luật | fse002 | *(không thấy)* |
| VB-05 | Luật Thuế TNDN (hiện hành) | Luật | fst002/003, frs001 | SYS-102, CFN-101 |
| VB-06 | NāE132/2020 (sửa NāE20/2025) | NghềEđịnh | frs001, fst002/003 | *(không thấy — gap)* |
| VB-07 | Luật Thuế GTGT (hiện hành) | Luật | frp002 | *(chềETT219 VAT meta trong bềEmới, khác cấp)* |
| VB-08 | Luật Thuế TNCN (109/2025/QH15) | Luật | (gián tiếp) | *(không thấy)* |
| VB-09 | Luật Quản lý thuế 2019 | Luật | fov001 | *(không thấy — HOM-001 SPEC không nhắc lịch tuân thủ thuế)* |
| VB-10 | QāE13/2018/QāETTg | Quyết định | frs001 | *(không thấy)* |
| VB-11 | Luật Các TCTD 2024, Điều 136 | Luật | frs002 | *(không thấy — gap quan trọng, xem §5.3)* |
| VB-12 | NāE65/2022 (sửa NāE153/2020) | NghềEđịnh | frs002 | *(không thấy)* |
| VB-13 | Luật Chứng khoán 2019 | Luật | frs002 | *(không thấy)* |
| VB-14 | Luật Phá sản 2014 | Luật | frs004 | Một phần — CFN-002 Z-Score, nhưng "Lớp cảnh báo 2" (quá hạn >3 tháng) không thấy |
| VB-15 | Luật Cạnh tranh 2018 | Luật | fst004 | *(không thấy — không có màn M&A trong bềEmới)* |
| VB-16 | Luật Doanh nghiệp 2020 | Luật | frs002 | *(không thấy)* |
| VB-17 | TT NHNN vềEphái sinh ngoại hối | Thông tư | frs003 | *(không thấy)* |
| VB-18 | Chuẩn mực kế toán VN vềEthuê tài sản (VAS) | Chuẩn mực | frs003 | *(không thấy)* |

### 6.1-chi-tiết Chi tiết đầy đủ từng văn bản (copy nguyên văn từ bản gốc trước khi xoá)

**NHÓM 1 — Kế toán & Báo cáo tài chính**

- **VB-01 · Thông tư 200/2014/TT-BTC** — Thông tư, BềETài chính · ban hành 22/12/2014, hiệu lực **01/01/2015**. Chế đềEkế toán DN quy mô lớn — biểu mẫu B01-DN (CĐKT), B02-DN (KQKD), B03-DN (LCTT), B09-DN (Thuyết minh). Quan hềE **song song** với VB-02 (DN chọn 1 trong 2, không phải sửa đổi). Lịch sử: 01/01/2015 — nay, chưa thay thế toàn bềE Ảnh hưởng công thức: quyết định **cấu trúc mã sềEdòng** của 4 báo cáo →mọi công thức tỷ sềE(thanh khoản, DuPont, đòn bẩy…) tham chiếu đúng mã sềEdòng mẫu này.
- **VB-02 · Thông tư 133/2016/TT-BTC** — Thông tư, BềETài chính · 26/08/2016, hiệu lực **01/01/2017**. Chế đềEkế toán rút gọn cho DN nhềE& vừa — biểu mẫu B01a/B01b-DNN. Song song VB-01. Nếu DN chọn chế đềEnày, **mã sềEdòng khác VB-01** →phải map lại tại Setting trước khi tính tỷ sềE
- **VB-03 · Luật Kế toán 2015 (88/2015/QH13)** — Luật, Quốc hội · 20/11/2015, hiệu lực **01/01/2017**. Nguyên tắc ghi sềE chứng từ, lưu trữ, trách nhiệm người làm kế toán, kiểm soát nội bềE Văn bản **nền**, được VB-01/02 hướng dẫn thi hành. Không vào công thức trực tiếp — quy định **tính hợp lềEdữ liệu đầu vào** (nhật ký phê duyệt, audit trail).
- **VB-04 · Luật Kiểm toán độc lập 2011 (67/2011/QH12)** — Luật, Quốc hội · 29/03/2011, hiệu lực 01/01/2012. Điều kiện/đối tượng bắt buộc kiểm toán độc lập, trách nhiệm cung cấp hềEsơ. Không vào công thức — yêu cầu **chuẩn bềEhềEsơ** (audit trail).

**NHÓM 2 — Thuế**

- **VB-05 · Luật Thuế TNDN (hiện hành)** — Luật, Quốc hội. Thuế suất phềEthông **20% từ 2016** (lịch sử: 25% trước 2014 →22% 2014–015 →20% từ 2016); ưu đãi theo ngành/địa bàn có thềE10–7%. Ảnh hưởng công thức: biến **`Tc`** trong WACC = (E/V)Re+(D/V)Rd(1−Tc); Hamada lever/unlever Beta; dòng tiền sau thuế NPV. **Không mặc định 20%** nếu DN có ưu đãi.
- **VB-06 · NghềEđịnh 132/2020/NāECP (sửa bởi NāE20/2025/NāECP)** — NghềEđịnh, Chính phủ · 05/11/2020, hiệu lực **20/12/2020** (bản gốc). **Trần chi phí lãi vay được trừ = 30% EBITDA** (DN có giao dịch liên kết); phần vượt chuyển tối đa **5 kỳ tính thuế** tiếp theo. Quan hềE **sửa đổi một phần** bởi NāE20/2025 (điều chỉnh phạm vi & cách xác định EBITDA tính thuế) — không thay thế toàn bềE Lịch sử: trước 20/12/2020 không có trần →từ đó có trần 30%. Ảnh hưởng: chềEphần lãi vay ≤30% EBITDA được nhân (1−Tc) trong WACC, phần vượt tính nguyên Rd; đổi trực tiếp PV(lá chắn thuế) trong APV và điều kiện dòng tiền Monte Carlo (tính lại trần mỗi vòng lặp).
- **VB-07 · Luật Thuế GTGT (hiện hành)** — Luật, Quốc hội. Thuế suất 0%/5%/10%, khấu trừ đầu vào–đầu ra. Không vào công thức phân tích — ảnh hưởng **dòng tiền thực thu/chi (CFO)**.
- **VB-08 · Luật Thuế TNCN (109/2025/QH15)** — Luật, Quốc hội. Hiệu lực **từ kỳ tính thuế 2026**, thay thế toàn bềEluật cũ. Giảm trừ gia cảnh 15,5tr/6,2tr; biểu lũy tiến **7→ bậc** (5–5%); không cư trú 20% cềEđịnh. Không vào công thức tài chính cấp cao — ảnh hưởng dòng tiền chi lương nếu gross-up (ngoài phạm vi lõi).
- **VB-09 · Luật Quản lý thuế 2019 (38/2019/QH14)** — Luật, Quốc hội · 13/06/2019, hiệu lực 01/07/2020. Nguyên tắc kê khai/nộp thuế, xử lý vi phạm, **thời hạn nộp báo cáo**. Không vào công thức — quy định lịch tuân thủ (nhắc hạn nộp).

**NHÓM 3 — Cấu trúc vốn, Tín dụng & Ngân hàng**

- **VB-10 · Quyết định 13/2018/QāETTg** — Quyết định, Thủ tướng CP · 2018. Điều kiện TCTD xét cấp tín dụng vượt giới hạn — hềEsềEnợ phải trả **không quá 3 lần VCSH**. Hướng dẫn riêng, chưa sửa đổi. Ảnh hưởng: ngưỡng tham chiếu **D/E=3** — là điều kiện xét vượt hạn mức, không bắt buộc mọi DN.
- **VB-11 · Luật Các TCTD 2024 (32/2024/QH15), Điều 136** — Luật, Quốc hội · hiệu lực **01/07/2024**, thay thế Luật Các TCTD 2010. Giới hạn cấp tín dụng 1 TCTD/1 khách hàng: **giảm dần 14%→0% vốn tự có (đến 2029)**; nhóm liên quan 23%→5%. **LềEtrình nhiều mốc**, không phải 1 sềEcềEđịnh. Ràng buộc cứng: vay tối đa 1 NH = %(theo mốc)×vốn tự có NH đó.
- **VB-12 · NghềEđịnh 65/2022/NāECP (sửa NāE153/2020/NāECP)** — NghềEđịnh, Chính phủ · 16/09/2022. Điều kiện phát hành trái phiếu DN riêng lẻ — tài chính lành mạnh, xếp hạng tín nhiệm (một sềEtrường hợp). Là **điều kiện tiên quyết** trước khi đềExuất phương án trái phiếu.

**NHÓM 4 — Chứng khoán, Phá sản, Cạnh tranh, Doanh nghiệp**

- **VB-13 · Luật Chứng khoán 2019 (54/2019/QH14)** — Luật, Quốc hội · 26/11/2019, hiệu lực 01/01/2021. Điều kiện IPO, chào bán riêng lẻ, nghĩa vụ công bềEthông tin. **Điều kiện tiên quyết** — không vào công thức định giá.
- **VB-14 · Luật Phá sản 2014 (51/2014/QH13)** — Luật, Quốc hội · 19/06/2014, hiệu lực 01/01/2015. Định nghĩa **mất khả năng thanh toán** (không trả nợ trong **3 tháng** từ ngày đến hạn); thủ tục phá sản; **Điều 87** — thủ tục phục hồi hoạt động KD (thay thanh lý). Là định nghĩa pháp lý cứng làm **Lớp cảnh báo 2** (độc lập với Altman Z') — kích hoạt khi có khoản nợ quá hạn **>3 tháng**.
- **VB-15 · Luật Cạnh tranh 2018 (23/2018/QH14)** — Luật, Quốc hội · 12/06/2018, hiệu lực 01/07/2019. **Ngưỡng thông báo tập trung kinh tế** bắt buộc (thềEphần kết hợp, tổng tài sản, tổng doanh thu) khi M&A. Nếu vượt ngưỡng →**cộng chi phí/đềEtrềExin phép vào dòng tiền ra**, không chềEghi chú định tính.
- **VB-16 · Luật Doanh nghiệp 2020 (59/2020/QH14)** — Luật, Quốc hội · 17/06/2020, hiệu lực 01/01/2021. Điều kiện **mua lại cềEphần (cềEphiếu quỹ)**, nghĩa vụ báo cáo định kỳ. Điều kiện tiên quyết màn Mua lại CP vs CềEtức tiền mặt.

**NHÓM 5 — Ngoại hối & Kế toán chuyên biệt**

- **VB-17 · Thông tư NHNN vềEgiao dịch phái sinh ngoại hối** — Thông tư, NHNN. DN chềEđược giao dịch **kỳ hạn/hoán đổi ngoại tềEqua TCTD được NHNN cấp phép**. Không vào công thức định giá phái sinh — giới hạn đối tác giao dịch hợp lềE
- **VB-18 · Chuẩn mực kế toán VN vềEthuê tài sản (VAS)** — Chuẩn mực, BềETài chính. Phân loại **thuê tài chính** (vốn hóa thành tài sản+nợ) vs **thuê hoạt động** (hạch toán thẳng chi phí). Quyết định công thức nào áp dụng ềEmàn Thuê vs Mua — **rẽ nhánh hoàn toàn khác** vềEdòng tiền sau thuế.

**Bảng ổn định theo cấp văn bản** (nguyên tắc giám sát: cấp càng thấp càng đổi nhanh):

| Cấp | SềEVB | Tần suất đổi | HềEquả thiết kế |
|---|---|---|---|
| Luật | 10 (VB-03,04,05,07,08,09,11,13,14,15,16) | Thấp — trừ Luật TNCN đổi toàn bềE2025→026 | Tham sềEít đổi, vẫn đềEfield có ngày hiệu lực |
| NghềEđịnh | 2 (VB-06, VB-12) | Trung bình–Cao — NāE32 đã sửa 1 lần/5 năm | **Bắt buộc** Setting chọn phiên bản NāEtheo ngày hiệu lực |
| Quyết định/Thông tư/Chuẩn mực | 6 (VB-01,02,10,17,18…) | Thấp–Trung bình; Thông tư đổi nhanh nhất | Map biểu mẫu + tham sềEềESetting, không hard-code |

### 6.2 7 tham chiếu pháp lý riêng của bềEmới (không có trong 18 VB — bềEsung, không thay thế)

| Văn bản | Ngữ cảnh dùng trong bềEmới | Màn |
|---|---|---|
| TT 99 | Chế đềEkế toán thứ 3 (song song TT200/133) | SYS-101 |
| VAS / mẫu B01–B03 | Mẫu báo cáo BCTC chuẩn | DAT-001, CAS-003 |
| TT 219 (VAT) | Thuế GTGT — meta tham chiếu, không phục vụ nghiệp vụ | (meta) |
| TT 78 (HĐĐT) | Hóa đơn điện tử — **ghi rõ Out khỏi sản phẩm** | — |
| TT 47 (NHNN) | Feed/import sao kê ngân hàng | (import feed) |
| TT 202/2014 | Hạn mức/aging công nợ | APAR |
| NāE05/2019 | Phân quyền xem phân tích (kiểm toán nội bềE | (phân quyền) |

**Khuyến nghềEBA:** khi review scope tiếp theo của `fn-sceen`, đối chiếu bảng 6.1 đềEquyết định tường minh: 15 văn bản "không thấy trong bềEmới" — cái nào **thực sự Out** (vd VB-17 phái sinh ngoại hối, VB-13 Luật Chứng khoán — vì M&A/phái sinh đã Out theo scope hiện tại) vs cái nào **đáng lẽ phải có nhưng bềEbềEsót** (vd VB-11 hạn mức tín dụng theo NH, VB-06 trần lãi vay — đây là ràng buộc pháp lý cứng ảnh hưởng trực tiếp tới CF-02 dự báo dòng tiền và CFO-03 NPV, nên nhiều khả năng là **bềEsót thật** chứ không phải quyết định Out có chủ đích).

---

<a id="7"></a>
## 7. Catalog công thức tài chính (510 công thức)

**Nguồn dữ liệu thật (code):** `uk.com/com.web/nts.uk.com.web/.../view/demo/001/a/pages/finance-formulas/data/finance-formula-catalog-data.ts` — hằng sềE`FORMULA_CATALOG_MAX = 510`. Định danh mỗi công thức = `num` (1–10) trong `data/finance-formula-full-catalog.ts` (auto-generated từ Java DOM `nts.uk.ctx.func...formulas`). Engine BE: `FormulaCatalog.java`, endpoint `ctx/func/formula/evaluate`.

**Trạng thái mapping (từ `ba-prototype/catalog/formulas-map.md` §8, review 15/07/2026):**

| | SềElượng |
|---|---|
| Tổng slot catalog | 510 |
| Reserved (không dùng làm CT demo thật) | 16 (#69–0, #151–59, #250–54) |
| Evaluate-ready | ~494 |
| **Đã gắn UI insight** (trước khi review) | **chềE~31–5** |
| Còn lại (chủ yếu FORM-only, chưa lên UI) | ~450+ |

**Kết luận của chính bềEmới:** *"Engine giàu — bềEmặt Decision còn mỏng"*. ĐềExuất P0/P1 tận dụng thêm đã ghi nhận: #97+98–00 (CCC/DSO/DPO) →HOME/APAR/CF; #234/#233/#141 (ROIC/Economic spread/EVA) →tab CFO-01 "ROIC/Kinh tế"; #128/#397/#399 (TIE/Debt-EBITDA/DSCR) →headroom HOME/CFO-02; #456–95 (cơ cấu vốn/APV) →tab CFO-04.

**CềEý không đưa lên insight (Out công thức):** trái phiếu/YTM, options/Greeks, IFRS-16 đầy đủ, banking NIM, ESG carbon, Monte Carlo VaR, Markowitz #496–10, học thuật thuần #406–30, LBO/MOIC, merger accretion, journal/ops.

**Đối chiếu phase Ross (từ `ba-prototype/01-ross-va-kien-truc.md`):** Statements #1–0,165+ · Ratios #11–0 · TVM/Bond/Stock #31–1 · Capital budgeting #62–7 · Risk&Return #71–2 · Cost of capital #81/87/88 · Leverage #91–6,456+ · Working capital #17/19/97–00 · Valuation/credit #226–45,256+ · Tax #186–92 · Scenarios #456–10.

**BềEsung từ bềEcũ (đối chiếu công thức →luật VN chi tiết hơn — giá trềEchính cần giữ lại trước khi xoá bềEcũ):** file gốc `fn-financial-analysis/06-doi-chieu-cong-thuc-catalog.md` có phần **§4-§6 cực kỳ giá trềE* không thấy lặp lại ềEbềEmới:
- Cảnh báo **không dùng nhầm Altman Z-score bản gốc #236** (cần giá thềEtrường CP, chềEhợp DN niêm yết) **cho DN chưa niêm yết** — phải dùng bản #256/#257 (book-value based). *(BềEmới `CFN-002` ghi "trọng sềEđiều chỉnh DN VN chưa niêm yết" — có vẻ đã áp dụng đúng, nhưng SPEC không nói rõ dùng #236 hay #256 — nên xác nhận lại khi review Coder.)*
- **6 công thức KHÔNG có trong catalog 510**, phải viết riêng cho VN (bảng đầy đủ ềE§6 file gốc): Pro forma/EFN (Ch.4 Ross), trần lãi vay 30% EBITDA (VB-06), hạn mức tín dụng theo NH (VB-11), rẽ nhánh thuê TC/HāE(VB-18), Lớp cảnh báo 2 nợ quá hạn >3 tháng (VB-14), tồn kho an toàn (safety stock). **Đây là 6 chềEmà bất kỳ ai code Coder sau này chắc chắn sẽ cần** — nên giữ lại nguyên văn khi archive bềEcũ.
- 5 module catalog **cềEý không dùng** (đã trùng với danh sách Out ềE§7 trên, xác nhận chéo 2 bềEtài liệu nhất quán): OPTIONS, BANKING_METRICS, STRUCTURED_PRODUCTS, ESG_CARBON, phần thuần học thuật ACADEMIC_FINANCE #406-430.

---

<a id="8"></a>
## 8. Catalog UI component dùng chung

> Nguồn: `.claude/docs/vue-ui-components/` (8 file, ~700 dòng) — **chưa có bản tương đương trong `fn-sceen`**, giữ nguyên giá trềEbềEsung 100%.

**Cấu trúc 2 tầng bắt buộc:** Tầng 1 Screen layout (`screen-runtime`, chọn đúng 1/16 layout: `app-page-layout` mặc định, `app-dashboard-layout`+`app-metric-strip-layout` cho dashboard, `app-form-layout`, `app-inquiry-layout`, `app-tabbed-detail-layout`, `app-master-detail-layout`, `app-report-layout`, `app-compare-layout`, `app-workspace-layout`...) →Tầng 2 UI component (`vue-ui`) bên trong content layout.

**Nhóm component chính:**
- **Form/Button:** `nts-date-picker`, `nts-number-editor` (mọi field tiền/%), `nts-text-editor`, `nts-combo-box`, `nts-checkbox`/`nts-radio-box`; nút `nts-button-link` (quy ước Lưu chính), `nts-link-button` (điều hướng), `nts-button` (action phụ).
- **Grid/Tree:** `nts-grid` mặc định (auto route `NtsGridList`/`NtsTGrid`), `nts-tree-view`/`nts-tree-grid-view`. Cấm tự viết `<table>+v-for` hay cây đềEquy tự chế.
- **Dialog/Feedback:** `nts-dialog`/`dialog-service` (cấm `confirm()`/`alert()` tự chế), `svg-icon` (tra `SVG_ICONS` trước khi thêm mới), `nts-wizard` (nhiều bước — dùng cho GOV-01 certify wizard).
- **Composable:** `useAjax` (SSOT gọi API, cấm `fetch` trực tiếp), `useI18nText`/`viLocale` (mọi chữ hiển thềE khớp yêu cầu "Người Việt trước tiên"), `useErrors`.

**Đăng ký màn vào menu (ProgramsManager) — bắt buộc đềEhiện trên menu, 4 file theo thứ tự:** `ProgramIdConsts.java` →`ProgramsManager.java` →`ProgramSubGroup.java` →`ProgramGroup.java` (+ `ProgramMaster.java` nếu Group mới). Lỗi thường gặp: quên thêm Group mới vào `ProgramMaster.FN.groups` — không lỗi compile nhưng màn "mềEcôi" không hiện menu.

**Pattern trực quan hóa dashboard tài chính (đã áp dụng khi tôi dựng mockup HTML trong phiên làm việc trước):**
- Tone màu SSOT (từ `app-layout-patterns.scss`): `up`=xanh (tốt), `down`=đềE(xấu), `warn`=vàng, `neutral`=xám. **Lưu ý ngược quy ước sàn CK VN** (đềEtăng/xanh=giảm) — dashboard sức khỏe DN dùng quy ước xanh=tốt/đềExấu, nhất quán toàn `fn`.
- Chọn dạng chart theo câu chuyện dữ liệu: xu hướng thời gian →Line/Area; so sánh hạng mục (CFO/CFI/CFF) →Bar grouped; cơ cấu vốn →Stacked bar; cảnh báo ngưỡng (Z', D/E) →Gauge/threshold; kịch bản →Line đa chuỗi/bảng.

---

<a id="9"></a>
## 9. Rule vàng — Table · Time-series · Đa kỳ

> Nguồn: `.claude/fn-sceen/financial-screens/00-quy-tac-bang-time-series-da-ky.md` — **rule UI quan trọng nhất của toàn bềEtài liệu mới**, trích gần như nguyên văn vì mức đềEquan trọng.

**3 trụ cột bắt buộc trên MỌI màn insight:** A. Bảng (table-first, kỳ là cột/hàng, xuất Excel) — B. Time-series (≥1 chart theo thời gian, cùng metric với bảng) — C. Đa kỳ (bềElọc khoảng kỳ + so sánh, không khóa UI chềE1 kỳ).

Sơ đềEluồng chuẩn: `[BềElọc kỳ/grain/so sánh] →KPI cards (kỳ gốc + ΁E →[Bảng đa kỳ | Chart chuỗi] →Explain/CERT/drill →DATA version`.

**Period spine SSOT:** `periodId` = `YYYY-MM`/`YYYY-Qn`/`YYYY`, `grain` = M|Q|Y|W|D. **Cấm metric "treo" không gắn kỳ.** Dải tối thiểu: Tháng 60 (hiển thềE12/24/36) · Quý 20 (8/12) · Năm 10 (5/10) · Tuần 13–6 · Ngày 90–65.

**Analysis mode:** SINGLE · COMPARE_2 · RANGE (mặc định cho CFO/APAR, **không mặc định SINGLE**) · YOY · TTM · MATRIX_METRIC.

**Cột bảng chuẩn:** Giá trềEkỳ t · ΁E· ΁E · YoY/YoY% · CAGR (dải ≥3 kỳ) · TTM · CERT (Nháp/Chốt) · Nguồn.

**5 rule đồng bềETable↔Chart (cứng):** TC-01 filter đổi →cả 2 reload cùng query · TC-02 click cột↔điểm chart sync · TC-03 export Excel = đúng sềEbảng (không lấy sềElàm tròn chart) · TC-04 Explain mềEtừ bảng hoặc chart phải cùng `period_id`+`#CT` · TC-05 kỳ thiếu →bảng hiện `—` (không nội suy im lặng), chart được interpolate có chú thích.

**Anti-pattern cấm:** màn CFO chềE1 sềElớn không lịch sử; chart không kèm bảng; hard-code 4 quý; trộn Actual/Forecast không đánh dấu scenario; nội suy sềEtrên bảng khi thiếu kỳ.

> **Ghi chú từ phiên làm việc trước của tôi (Claude):** rule này đúng chính xác những gì user đã yêu cầu tôi áp dụng khi dựng mockup HTML `fov/frp/frs/fst/fse` (table trước, sau đó mới thống kê/chart; mọi công thức phải có xu hướng nhiều kỳ, không đứng một mình) — tức là **user đã tự đúc kết đúng rule mà bềEtài liệu `fn-sceen` đã viết sẵn từ trước**, chềElà 2 bên chưa được nối với nhau. Từ nay nên tham chiếu thẳng rule này thay vì lặp lại nguyên tắc bằng lời mỗi lần.

---

<a id="10"></a>
## 10. Dữ liệu mẫu & schema import

> Nguồn: `ba-prototype/mock/IMPORT-SCHEMAS.md` + `mock/samples/*.json` (6 file).

**Quy ước chung mọi file:** `schemaVersion` (1.0 đơn kỳ / 1.1 bulk đa kỳ), `orgTaxId`, `periodId`, `currency=VND`, `cheDoKeToan` (TT133|TT200|TT99), `sourceSystem`.

| File mẫu | Nội dung |
|---|---|
| `bctc_q2_2026.json` | 15 chềEtiêu BCTC tối thiểu (DT, LNST, EBIT, TS, VCSH, NO, TS_NHANH, NO_NHANH, AR, AP, TIEN, LN_GIU_LAI, WC, B03_OCF, B03_FCF) |
| `bctc_history_q_2025_2026.json` | Bulk 6 quý (2025-Q1…2026-Q2), `periods[]`, rule B-01…B-05 (unique periodId, kỳ thiếu field →Failed riêng kỳ đó, không tự điền gap, max 60M/20Q/10Y) |
| `ar_open_items.json` / `ap_open_items.json` | Open items →derive aging 5 bucket (CURRENT/PD1_30/PD31_60/PD61_90/PD90P), Σbucket = Σopen ±1₫ |
| `bank_cash.json` | accounts[] + transactions[] |
| `cf_drivers.json` | loans[] + recurring[] — feed dự báo 13 tuần (DAT-005) |

**Adapter đã chốt BA go-live #1:** `BctcBatchFeed` — In only, vendor MISA/FAST/BRAVO/SAP_B1/EXCEL_MANUAL, idempotency theo `(orgTaxId, periodId, sourceSystem, contentHash)`, sau import chềEPublish nháp, không tự CERT.

---

<a id="11"></a>
## 11. Trạng thái sẵn sàng & Gates

> Nguồn: `ba-prototype/99-danh-gia-san-sang.md` (v1.17) + `99-review-erp-world-models.md` (v1.6).

| Thấu kính đánh giá | Điểm | ÁEnghĩa |
|---|---|---|
| A — Full ERP FI-CO | 2,2/5 | **CềEý thấp** — Out có chủ đích, không phải thiếu sót |
| B — Decision Analytics/SoI | 4,97/5 | Khớp tốt định vềEsản phẩm |
| Per-screen deliverable | 4,92/5 | |
| Scope clarity | 4,9/5 | |
| Formula leverage | 4,7/5 | |
| Integration (hềEthống lớn, G11) | 4,6/5 | |

**Gates:** G0 Docs+mocks = Done · **G1 Scope signed = Pending** (đủ walkthrough, chưa ký chính thức) · G2 Walkthrough HTML = Ready · G3 Engineering = After Scope.

**Gap còn mềE(ưu tiên P1):** G11-B `BankBalanceSnapshot`, E4–E6/E8 (DATA/SET-CFO/TS/FORM), G8 Tag `#n`, Budget/Plan vs Actual (chưa chốt In/Out), SET-MKT/IND chính thức hóa, MDM khách/NCC, soft close checklist trước CERT.

**Đối chiếu Screen Agent registry (`.claude/projects/financial-app/registry.md`):** chềE`com-demo-001` và `fn-func` là `ready` đềECoder động vào — **không màn nào trong 42 màn `fn-sceen` đã qua Discovery/Bootstrap của Screen Agent**. Nghĩa là toàn bềE42 màn hiện tại chềEềEdạng đặc tả BA + HTML mockup, chưa có screen nào được đăng ký vào quy trình Coder thật.

---

<a id="12"></a>
## 12. Gaps / mâu thuẫn nội bềEđã phát hiện

Trong quá trình đọc đềEtổng hợp, phát hiện các điểm **chưa tự nhất quán trong chính bềE`fn-sceen`** (nên xử lý theo đúng rule `00-quy-tac-danh-gia-lai-ba.md` của chính bềEnày):

1. **Entity đã cắt khỏi scope nhưng vẫn còn nhắc trong 3 file:** `product/12-api-and-events.md`, `product/13-nfr-audit-security.md`, `product/15-r2r-bctc-and-phase2-modules.md` vẫn còn `ExpenseRequest`, `JournalEntry`, `BankRecSession`, `BudgetCell`, `CoA`, mã lỗi `JE_UNBALANCED`/`SOD_VIOLATION`/`BUDGET_EXCEEDED`/`BANK_REC_DIFF` — dù `product/10` và `product/11` đã chính thức cắt EXP/ACC khỏi MVP. **Khuyến nghềE** rà lại 3 file này, xóa hoặc đánh dấu rõ "chềEáp dụng nếu Thin ops được mềElại".
2. **`product/14-integrations.md`** sơ đềEtích hợp (mermaid) vẫn vẽ EXP và ACC nằm trong CORE — khả năng là hình cũ chưa cập nhật theo scope v3.0.
3. **Broken reference:** `CLAUDE.md` (root) trềE`docs/ARCHITECTURE.md` — thư mục `docs/` không tồn tại, file thật ềE`.claude/fn-sceen/ARCHITECTURE.md` (xem [§4](#4)).
4. **Catalog pháp lý mỏng:** `catalog/phap-ly-vn.md` chềEcó 10 tham chiếu, thiếu 15/18 văn bản so với bềEcũ — đặc biệt thiếu VB-06 (trần lãi vay) và VB-11 (hạn mức TCTD) là 2 ràng buộc pháp lý cứng ảnh hưởng trực tiếp tới CF-02 và CFO-03/04 (xem [§6.2](#6)).
5. **4 nhóm nghiệp vụ của bềEcũ chưa có màn tương ứng trong bềEmới:** huy động vốn & hạn mức TCTD, trần lãi vay, phòng ngừa rủi ro tỷ giá, M&A (xem [§5.3](#5)).
6. **Chưa rõ bản Altman Z nào đang dùng:** `CFN-002` SPEC nói "trọng sềEđiều chỉnh DN VN chưa niêm yết" nhưng không xác nhận dùng #256/#257 (book-value, đúng cho DN chưa niêm yết) hay lỡ dùng #236 (cần giá thềEtrường, chềEhợp DN niêm yết) — bềEcũ đã cảnh báo rõ lỗi này, nên xác nhận lại khi vào Coder.
7. **Mockup HTML tôi đã dựng trong phiên trước** (artifact `fn — UI mockup tham khảo`, theo scheme `fov/frp/frs/fst/fse`) **không khớp** bềEmàn hình chính thức mới (`fn-sceen/financial-screens/screens/`, đã có HTML thật theo `HOM-001`/`MAIN-CFO-*`...). Nên coi mockup cũ của tôi là tài liệu tham khảo bềEsung 4 nhóm nghiệp vụ còn thiếu ềEmục 5, **không phải** bản thay thế cho `fn-sceen/financial-screens/screens/`.

---

<a id="13"></a>
## 13. Việc cần làm tiếp & kế hoạch dọn file gốc

**Đã làm trong lần tổng hợp này:**
- Đọc toàn bềE`.claude/` (~5.700 dòng), `.claude/fn-sceen/` (~12.600 dòng), `.claude/docs/fn-financial-analysis/` + `vue-ui-components/` (~2.000 dòng) — không bềEsót file nào trong 3 lớp.
- Viết tài liệu này (`MASTER.md`) làm entry point duy nhất, gộp định vềEsản phẩm, scope, quy trình, kiến trúc, danh mục 42 màn, khung pháp lý 18+7 VB, catalog 510 công thức, catalog UI component, rule vàng Table·TS·Đa kỳ, mock schema, trạng thái sẵn sàng, và toàn bềEgap/mâu thuẫn phát hiện được.

**Cập nhật 15/07/2026:** mục 1 phần `.claude/` đã xử lý riêng (task khác) — merge toàn bềEnội
dung sang `.claude/framework/` (+ `.claude/skills/*` tự chứa) rồi xoá `.claude/`, có git
snapshot trước khi xoá. `.claude/docs/fn-financial-analysis/` và `.claude/docs/vue-ui-components/`
**vẫn chưa xoá** — vẫn chềExác nhận riêng như mô tả dưới đây.

**Chưa làm (đềExuất, chềEuser xác nhận trước khi động vào):**
1. **Chưa xoá** `.claude/docs/fn-financial-analysis/`, `.claude/docs/vue-ui-components/` — theo đúng lựa chọn "xoá sau khi xác nhận". ĐềEnghềEbạn đọc `MASTER.md` này trước, xác nhận không thiếu gì quan trọng, rồi tôi mới xoá.
2. Nội dung 18 VB ềE[§6.1](#6) hiện là **bản rút gọn** (mã + tên + màn liên quan) — nếu xác nhận xoá bềEcũ, nên copy nguyên văn phần chi tiết (ngày ban hành/hiệu lực, ảnh hưởng công thức) của cả 18 VB từ `00-khung-phap-ly.md` vào đây trước, tránh mất chi tiết pháp lý.
3. Sửa `CLAUDE.md` (root, ngoài phạm vi `.claude/fn-sceen/`) — cập nhật link `docs/ARCHITECTURE.md` →`.claude/fn-sceen/ARCHITECTURE.md`.
4. Rà soát & dọn 3 file `product/12/13/15` còn sót entity EXP/ACC đã cắt (mục [§12](#12) điểm 1-2) — đúng rule `00-quy-tac-danh-gia-lai-ba.md`, cần bump version `99-danh-gia-san-sang.md` sau khi sửa.
5. Quyết định tường minh: 4 nhóm nghiệp vụ thiếu ềE[§5.3](#5) (huy động vốn/hạn mức TCTD, trần lãi vay, rủi ro tỷ giá, M&A) — có đưa vào scope `fn-sceen` (thêm màn mới) hay chính thức Out?
6. `uk-core-refactor/` giữ nguyên trong `fn-sceen` theo yêu cầu (không phải nghiệp vụ tài chính, không cần hành động thêm).

**Tôi chưa xoá gì và chưa sửa `CLAUDE.md`** — chềEbạn xác nhận ềEmục 1 và 3 trước khi thực hiện.
