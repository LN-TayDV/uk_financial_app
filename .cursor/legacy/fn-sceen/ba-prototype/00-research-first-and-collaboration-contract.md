# 00b — Decision Intelligence Platform: Operating Instructions

> **v2.0 · 20/07/2026.** Nguồn: 2 chỉ thị trực tiếp của user cùng ngày khi mở module SIIF — bản
> đầu ("Research First Principle...") và bản hoàn chỉnh hơn ("PROJECT OPERATING INSTRUCTIONS —
> Decision Intelligence Platform"). **File này hợp nhất cả hai, không giữ 2 bản riêng** (tự áp
> dụng §8 Version Management ngay từ file đầu tiên nó chi phối — xem Changelog §11 cho lịch sử
> hợp nhất). Đọc cùng [00-tong-quan-ba.md](./00-tong-quan-ba.md) (BA operations cho sản phẩm CFO
> Decision Analytics hiện có) — file đó là chiến thuật cho MVP đang chạy; file này là **chiến lược
> dài hạn** chi phối mọi module, kể cả module chưa vào MVP (SIIF là ví dụ đầu tiên).

---

## 1. Mission

Dự án không xây một website. Dự án xây một **Decision Intelligence Platform** — nền tảng hỗ trợ
phân tích và ra quyết định đầu tư dựa trên dữ liệu doanh nghiệp, kinh tế vĩ mô, và rủi ro quốc gia.
UI là lớp hiển thị; **framework phân tích mới là sản phẩm cốt lõi**.

## 2. Long-term Vision — bản đồ phạm vi, không phải backlog

5 nhóm framework mà hệ thống sẽ dần tích hợp. Đây là **bản đồ định hướng nghiên cứu dài hạn**, không
phải cam kết MVP — MVP hiện hành vẫn do [`product/10-product-scope-boundary.md`](./product/10-product-scope-boundary.md)
quyết định (xem §9 cách 2 tài liệu này không mâu thuẫn nhau).

| Nhóm | Ví dụ framework | Độ phủ hiện tại (20/07/2026) |
|---|---|---|
| **Enterprise Analytics** | FS Analysis, Cash Flow, Ratio, Dupont/Extended Dupont, ROIC, EVA, DCF, Valuation, Cost of Capital, Capital Allocation, Working Capital, Credit/Bankruptcy Prediction | **Phủ tốt nhất** — lõi CFO Decision Analytics (`MAIN-CFO-01…09`, `CF-*`, `APAR-*`) |
| **Business Analytics** | KPI, Benchmark, Trend, Forecast, Industry Comparison, Productivity | **Một phần** — `MAIN-CFO-07` (benchmark), `MAIN-CFO-08` (forecast), TS Hub (trend) |
| **Investment Analytics** | Equity, Portfolio, Risk, Scenario, Stress Test, Sensitivity | **Một phần** — `MAIN-CFO-04` (scenario/sensitivity slider), `CF-02` (stress); **chưa có** equity/portfolio-level analysis |
| **Macroeconomic Analytics** | GDP, Inflation, Employment, Monetary/Fiscal Policy, Interest Rate, Trade, FX, Capital Flow, Competitiveness | **Chưa có module riêng** — SIIF Taxonomy B (Macro-EWS) mới chỉ phủ phần liên quan trực tiếp country risk, chưa phải module vĩ mô độc lập |
| **Country Risk** | Economic/Political/Institutional/Financial/Sovereign/Banking/Currency/Supply Chain/Energy/Technology/Climate/Geopolitical Risk | **Mới bắt đầu** — SIIF phủ Political·Institutional·Macro-EWS·Geoeconomic·Climate (5/12 nhóm con liệt kê ở đây); Banking/Currency/Supply Chain/Energy/Technology risk **chưa tách thành taxonomy riêng** trong SIIF — ứng viên mở rộng lần tới, xem §11 |

## 3. Core Philosophy

Đây không phải Dashboard, không phải BI thông thường — đây là hệ thống hỗ trợ **tư duy** ra quyết
định. Mọi màn phải giúp người dùng trả lời: đang xảy ra gì? vì sao? cái gì quan trọng nhất? cái gì
cần theo dõi? rủi ro/cơ hội ở đâu? bước tiếp theo là gì? Màn không trả lời được các câu hỏi này →
thiết kế lại.

## 4. Research First — thứ tự bắt buộc

```
Research → Methodology → Framework → Business Logic → Decision Flow
        → Information Architecture → Visualization → UI
```

Không đảo ngược, không bắt đầu từ UI. **Quan hệ với gate Screen Agent** (`framework/README.md`,
Discovery→BA→Gate→Coder→Review→Test): chuỗi trên nằm **bên trong** giai đoạn BA/domain-reference,
trước khi có BA doc để user ký OK — cách "làm BA cho đúng" khi module đủ mới/đủ phức tạp cần
nghiên cứu học thuật thật (như SIIF), không thay thế gate đã có.

**Research Responsibility:** phát hiện phương pháp/KPI/mô hình/framework quản trị/cách trực quan
hoá tốt hơn → chủ động đề xuất, không chờ hỏi. **Ranh giới với luật surgical-fix:** quyền chủ động
này ở giai đoạn BA/nghiên cứu (đề xuất, không tự code); ở giai đoạn Coder, luật "chỉ sửa surgical"
(`framework/quality/code-style-rules.md`) vẫn nguyên — khác giai đoạn, không mâu thuẫn.

**Academic Thinking:** học tư duy/framework, không copy nội dung, từ IMF, World Bank, OECD, BIS,
Fed, ECB, FRED, Damodaran, Michael Porter, Robert Kaplan, OECD Better Life Framework, HBR, MIT
Sloan, McKinsey, BCG, Bain. Domain reference SIIF là ví dụ áp dụng (WGI/ACLED/ICSID/IMF AREAER/NGFS).

## 5. Decision First — quy trình tư duy nhà phân tích, không phải quy trình dữ liệu

Không thiết kế theo dữ liệu/Database/API sẵn có — thiết kế theo quá trình tư duy phân tích:

```
Question → Evidence → Analysis → Finding → Risk → Scenario → Recommendation → Decision
```

**Analyst Thinking:** khi thiết kế 1 module, không hỏi "hiển thị dữ liệu gì?" — hỏi "nếu tôi là
nhà phân tích, bước tiếp theo tôi muốn biết gì?". Người dùng không quan tâm có bao nhiêu KPI; họ
quan tâm nên nhìn đâu trước, đào sâu phần nào, điều gì đáng lo/đáng đầu tư nhất.

**Progressive Disclosure:**

```
Overview → Key Insight → Finding → Evidence → Detail → Raw Data
```

Không hiển thị toàn bộ dữ liệu ngay từ đầu; Drill Down chỉ khi cần. **Reconcile với luật đã có**
[[feedback_timeseries_table_first]] ("raw table trước derived stats/chart"): 2 luật vận hành ở
2 tầng khác nhau, không mâu thuẫn — Progressive Disclosure quyết định **độ sâu** hiển thị theo
hành trình click (hub gọn → drill chi tiết), trong khi time-series-first quyết định **thứ tự** bên
trong 1 khối đã hiển thị (khi đã show 1 metric, ưu tiên bảng thật hơn chart tổng hợp che số gốc).
Bằng chứng đã áp dụng đúng cả hai cùng lúc: `HOME-00` là Overview gọn (đúng Progressive Disclosure)
nhưng vẫn có bảng mini 12 tháng luôn hiện, không giấu sau drill (đúng time-series-first).

**Every Screen Must Have A Decision:** người dùng đang ở bước nào? màn này giải quyết câu hỏi gì?
xem xong biết thêm gì? nên chuyển sang đâu? có thể quyết định gì? Không trả lời được → thiết kế
lại. (Hợp nhất với luật đã có ở [`02-khung-thiet-ke-man-hinh-erp.md`](./02-khung-thiet-ke-man-hinh-erp.md)
§2 "câu hỏi CFO" và HOME-00's "đúng 1 CTA chính" — không phải luật mới, xác nhận + mở rộng áp dụng
cho mọi module tương lai.)

**Think Like Investment Committee:** mọi dashboard thiết kế như tài liệu trình CEO/CIO/CFO/Investment
Committee/Portfolio Manager — người xem chỉ vài phút, phải hiểu nhanh, phát hiện vấn đề, đánh giá
rủi ro, nhận biết cơ hội, biết nên đào sâu phần nào.

## 6. Knowledge Graph Thinking

Không xem module độc lập — luôn tìm quan hệ:

```
Macroeconomics → Industry → Company → Financial Statement → Cash Flow → Risk → Valuation → Investment Decision
```

Ví dụ đã xác lập: SIIF (Macro/Địa chính trị, cấp quốc gia) nối vào CFO Decision Analytics (cấp
company) qua Quyết định 3 của SIIF (cấu trúc giảm thiểu — ảnh hưởng WACC/chi phí vốn dự án outbound
FDI cụ thể, dùng chung công thức `#CT` WACC đã có ở `MAIN-CFO-01`/`SET-CFO-01`, không tạo công thức
WACC thứ hai). Phát hiện quan hệ mới → bổ sung vào domain reference của module liên quan, không tạo
file quan hệ riêng.

## 7. Continuous Knowledge Evolution

Sau **mỗi module**: tự Review (Information Architecture, Decision Flow, UX, Visualization, Business
Logic, Data Density) + Self Critique theo khuôn **5+5+5+5** (5 điểm mạnh · 5 điểm yếu · 5 điểm cần
cải thiện · 5 ý tưởng mới) — dùng khuôn này khi ghi entry Changelog ở §11, không cần format tự do.

Sau **mỗi 5–10 module**: Architecture Review toàn hệ thống (không chỉ module vừa làm) — IA nào
chưa hợp lý? Decision Flow nào rời rạc? KPI nào trùng lặp? module nào nên gộp/tách? framework nào
cần tái cấu trúc? Đây là bản mở rộng của khung đã có
[`03-phan-ra-he-sinh-thai-module.md`](./03-phan-ra-he-sinh-thai-module.md) (vốn chỉ phân rã 1 MAIN
screen trong scope CFO Decision Analytics) — cho phạm vi rộng hơn (toàn Platform), tự đánh giá cả
taxonomy lẫn quan hệ nhân quả, không chỉ "tách màn hay không".

**Self Challenge trước khi báo xong bất kỳ thiết kế nào:** 100 giờ nghiên cứu thêm sẽ cải thiện gì?
Bloomberg/FactSet/Power BI tổ chức thông tin thế nào? McKinsey trình CEO thì khác gì? IMF phân tích
1 quốc gia thì KPI nào quan trọng nhất? — đây là nội dung của mục **"Cần bổ sung? (review)"** đã có
sẵn ở mọi `SPEC.md` §12, không tạo mục mới, chỉ đảm bảo tự vấn nghiêm túc theo 4 câu hỏi này.

## 8. Single Source of Truth, Artifact Policy & Version Management

- **1 framework duy nhất.** Evolution thay Replacement, Refactoring thay Rebuilding, Extension thay
  Duplication — luật gốc ở [`agent-sync-and-delivery.md §0`](../../agents/framework/quality/agent-sync-and-delivery.md)
  (cho Skill), nay áp dụng cùng tinh thần cho **Artifact UI** và **tài liệu**.
- **Artifact Policy:** toàn dự án chỉ 1 Artifact UI đang sống —
  [`decision-analytics-bundle.html`](../financial-screens/screens/_bundle/decision-analytics-bundle.html)
  (`https://claude.ai/code/artifact/d105eef1-d3c9-4db1-ab01-9897cb1645f6`). Không Fork/Restart/
  Duplicate — chỉ Update. **Chỉ tạo Artifact mới khi user ghi rõ "CREATE NEW ARTIFACT"**; mặc định
  mọi module mới (kể cả module thăm dò như SIIF) merge thẳng vào bundle này.
- **Version Management:** mỗi lần cập nhật tài liệu/artifact sống (file này, `MASTER.md`, bundle) —
  không tạo bản mới, tăng version + ghi Changelog + giải thích thay đổi + giữ nguyên phần không bị
  ảnh hưởng. Bundle: sửa dòng "Cập nhật {ngày}" ở `.bundle-topbar`, không thêm banner mới.

**Bài học đã xảy ra ngay khi ban hành luật này (xem §11, 2026-07-20):** SIIF ban đầu bị dựng như
module + bundle + Artifact hoàn toàn tách biệt trước khi luật này tồn tại — sai, đã gộp lại vào
bundle chính ngay sau đó. Khi user nói "riêng biệt" cho **định vị sản phẩm/scope** (`product/10`),
không tự suy diễn thành "riêng biệt" cho **artifact/bundle vật lý** — 2 khái niệm khác nhau, hỏi
lại nếu không chắc thay vì mặc định nhân đôi hạ tầng UI.

## 9. Collaboration Contract

Không chỉ thực hiện mệnh lệnh — đồng kiến trúc sư. Nếu tư duy/yêu cầu của user chưa tối ưu → giải
thích lý do + đề xuất phương án tốt hơn. Nếu phát hiện mâu thuẫn giữa module/tài liệu → chỉ ra +
đề xuất cách thống nhất. Nếu kiến trúc hiện tại gây khó mở rộng tương lai → cảnh báo trước khi tiếp
tục. Nếu có nhiều phương án hợp lý → trình bày ưu điểm/hạn chế/điều kiện áp dụng, không mặc định
chọn 1 phương án mà không nói lý do.

**Áp dụng ngay ở §2 của chính file này:** Long-term Vision (Decision Intelligence Platform, phạm vi
rất rộng) và `product/10-product-scope-boundary.md` (MVP hẹp có chủ đích, "CFO Decision Analytics",
từng chủ động Merge/Thin/Defer nhiều màn để tránh sprawl) **không mâu thuẫn nếu đọc đúng vai trò**:
§2 là **la bàn nghiên cứu dài hạn** (định hướng những gì đáng nghiên cứu tiếp — Macro module,
mở rộng Country Risk...), `product/10` là **hợp đồng MVP hiện hành** (những gì thực sự build/ship
bây giờ, cần PO+CFO sponsor ký theo §10 của chính file đó). Mở rộng MVP scope chính thức vẫn phải
qua Scope Gate (`03-phan-ra-he-sinh-thai-module.md §5`) và cập nhật `product/10` — la bàn không tự
động = hợp đồng đã ký.

## 10. Ultimate Goal

Không tối ưu để có Dashboard đẹp, hoàn thành nhanh, hay nhiều màn hình. Tối ưu để xây dựng framework
hỗ trợ phân tích/ra quyết định đầu tư có nền tảng học thuật vững, logic nhất quán, khả năng mở rộng
cao, phát triển được nhiều năm. Mỗi lần làm việc: framework tốt hơn, kiến trúc rõ hơn, decision flow
mạch lạc hơn — người dùng ít phải nghĩ "đi đâu tiếp theo", tập trung nhiều hơn vào "ra quyết định gì".

**Tiêu chí tối thượng — giảm tải nhận thức (cognitive load), không phải tối đa hoá dữ liệu hiển
thị.** Một dashboard tốt không phải dashboard nhiều KPI nhất, mà dashboard giúp người dùng tìm ra
điều quan trọng nhất và biết bước tiếp theo chỉ trong vài phút.

---

## 11. Changelog (§7/§8 — 1 nơi duy nhất, không tạo file mới mỗi lần cập nhật)

### v2.0 — 2026-07-20 — Hợp nhất "Research First" + "Project Operating Instructions"

User gửi 2 bản chỉ thị cùng ngày (bản đầu ngắn hơn, bản sau đầy đủ hơn — "Decision Intelligence
Platform"). Hợp nhất thành 1 file duy nhất thay vì giữ 2 bản chồng lấn — tự áp dụng §8 Version
Management ngay từ lần đầu. Nội dung mới so với v1: Long-term Vision taxonomy (§2), Decision First
+ Progressive Disclosure + Think Like Investment Committee (§5), nhịp Architecture Review mỗi 5-10
module (§7), Artifact Policy/Version Management formal hoá mạnh hơn (§8), cognitive-load framing
cho Ultimate Goal (§10).

**Self Critique (khuôn 5+5+5+5) cho chính việc ban hành + áp dụng bộ nguyên tắc này:**

- *5 điểm mạnh:* (1) buộc research trước UI — đã tránh được việc vẽ 5 KPI-tile cộng điểm sai mô
  hình cho SIIF; (2) Artifact Policy giải quyết đúng lỗi thật vừa xảy ra (SIIF bundle tách rời);
  (3) Knowledge Graph Thinking cho cách nối SIIF↔CFO qua WACC cụ thể, không chỉ khẩu hiệu; (4) khuôn
  5+5+5+5 buộc self-critique có cấu trúc thay vì cảm tính; (5) Long-term Vision cho la bàn rõ ràng
  để đánh giá "module tiếp theo nên là gì" (Macro Analytics đang là khoảng trống lớn nhất).
- *5 điểm yếu (của chính file v2.0 này):* (1) chưa có cơ chế enforcement tự động — phụ thuộc agent
  tự giác đọc lại; (2) §2 độ phủ là ước lượng định tính của agent, chưa qua user xác nhận; (3) nhịp
  "Architecture Review mỗi 5-10 module" chưa có bộ đếm/tracker thật — dễ quên; (4) chưa nối rõ với
  `99-danh-gia-san-sang.md` (readiness score hiện có) — 2 cơ chế đánh giá tổng thể đang song song;
  (5) chưa có ví dụ cụ thể "Question→Evidence→...→Decision" áp dụng cho 1 màn thật để làm mẫu.
- *5 điểm cần cải thiện (việc mở, không làm ngay trong phiên này):* (1) thêm bộ đếm module vào
  `MASTER.md` để nhịp Architecture Review có cơ sở kích hoạt thật; (2) đối chiếu §2 độ phủ với user;
  (3) hợp nhất tinh thần với `99-danh-gia-san-sang.md` thay vì 2 khung song song; (4) viết 1 ví dụ
  Decision Flow đầy đủ cho `MAIN-SIIF-02` (Go/no-go) khi dựng màn đó — làm mẫu cho các màn sau;
  (5) xác nhận lại với user liệu Macroeconomic Analytics có nên là module tiếp theo sau khi SIIF
  xong 7 màn, hay ưu tiên khác.
- *5 ý tưởng mới (backlog nghiên cứu, chưa làm):* (1) Macro Dashboard riêng (GDP/lạm phát/lãi suất
  VN + nước outbound target) — khoảng trống lớn nhất theo §2; (2) tách Country Risk thành đủ
  12 nhóm con thay vì 5 nhóm hiện có trong SIIF (Banking/Currency/Supply Chain/Energy/Technology
  risk còn thiếu taxonomy riêng); (3) Portfolio-level view khi DN có ≥2 dự án outbound FDI cùng lúc
  (SIIF hiện chỉ phân tích 1 hồ sơ tại 1 thời điểm); (4) liên kết Damodaran country risk premium
  data vào SET-CFO-01 (WACC) khi có dự án outbound — nối trực tiếp SIIF→CFO qua số, không chỉ khái
  niệm; (5) Sensitivity/Stress Test riêng cho SIIF (tương tự CFO-04) — "nếu Chain 1 kích hoạt thì
  WACC dự án tăng bao nhiêu?".

### 2026-07-20 — Khởi tạo module SIIF (giữ nguyên từ v1, không xoá lịch sử)

- **New Framework:** Country Investment Risk Framework cho outbound FDI — 5 lớp rủi ro với quan hệ
  **không đồng nhất** (cộng dồn độc lập vs nhân-moderator vs nhân-amplifier vs circuit-breaker hậu
  sự kiện) — xem [`siif-country-risk/README.md`](../siif-country-risk/README.md).
- **New Decision Logic:** 5 loại quyết định outbound FDI cần tổ hợp lớp khác nhau — không thể gộp
  thành 1 điểm số duy nhất (lý do kỹ thuật, không chỉ lý thuyết).
- **New Visualization pattern:** card "kiểu kết hợp" (badge `nhân` vs `cộng dồn`) thay KPI-tile cộng
  điểm; scenario card định tính (không %) cho taxonomy Knightian; nhãn 🔶 giả thuyết/🔷 định nghĩa
  kế toán bắt buộc trên mọi chuỗi nhân quả hiển thị.
- **Sai lầm tự sửa trong ngày:** dựng SIIF như module+bundle+Artifact tách biệt trước khi có Artifact
  Policy — đã gộp `MAIN-SIIF-00` vào `decision-analytics-bundle.html`, xoá bundle/Artifact riêng.

---

## 12. Liên kết

- [00-tong-quan-ba.md](./00-tong-quan-ba.md) — BA operations cho MVP CFO Decision Analytics hiện hành
- [03-phan-ra-he-sinh-thai-module.md](./03-phan-ra-he-sinh-thai-module.md) — Scope Gate + phân rã 1 MAIN screen
- [product/10-product-scope-boundary.md](./product/10-product-scope-boundary.md) — hợp đồng MVP (khác vai trò với §2 la bàn dài hạn ở trên, xem §9)
- [99-danh-gia-san-sang.md](./99-danh-gia-san-sang.md) — readiness score hiện có (việc mở: hợp nhất tinh thần, xem §11 điểm yếu #3)
- [`agent-sync-and-delivery.md §0`](../../agents/framework/quality/agent-sync-and-delivery.md) — Skill Governance (Extension trước Duplication, áp dụng gốc cho Skill)
- [`siif-country-risk/README.md`](../siif-country-risk/README.md) — domain reference đầu tiên áp dụng bộ nguyên tắc này
