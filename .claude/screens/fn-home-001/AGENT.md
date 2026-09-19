# AGENT — fn-home-001 (HOME-00)

| | |
|--|--|
| **Screen key** | `fn-home-001` |
| **SPEC** | `.claude/fn-sceen/financial-screens/screens/HOME-00/SPEC.md` |
| **View** | `uk.fn/.../view/home/001/a/` |
| **Status** | **Wave FOUNDATION_SPATIAL_DENSITY** (2026-08-01) — decision-group migrated |
| **API** | `POST ctx/func/insight/home-pulse` · `explain` · `dupont` · `apar/aging` |

## SEALED

- E1 PrimaryDecision + E2 CfLiquidityAlert (chỉ khối CTA — không lặp list)
- KPI strip §4 ×6 + tone §8.2
- Banner · Làm mới · ? Explain (ưu tiên decisionLine hành động)
- Cảnh báo: covenant → data/cert (không trùng E2)
- **Wave B:** R4 → APAR-001; bớt CTA; Hub packs sync pulse
- **Wave C:** AP7→APAR-002; Current→CFO-001; tab VN; dòng độ tin cậy; badge Thu/chi từ công nợ
- **Wave D:** dual-series (ROE + tiền markLine ngưỡng + DSO); KPI spark; table‖chart ngang; empty state
- **Wave SoT-P0 (A):** `#actions` Làm mới = default (chỉ CTA body primary — AP-21); hub pack + `?` = `nts-link-button` (AP-20); child **APAR-002** DPO ‖ n-chart `uk-app-split` (R-body-11)
- **Wave G1-BA:** CCC SPEC = DATA-01 khi thiếu DIO · stale banner → DATA-01 · AP7 = Insight openItemsAp (18 tỷ khớp APAR-02) · Plan/G0 teaser trên tab priority
- **Wave G1-SoT:** KPI = `app-metric-card` + link `?`/`Chi tiết` (đóng ADR-FE-06) · E2 không clickable div
- **Wave G1-Child:** GOV `#actions` page-level · `navigateToScreenId(id, {periodId,certStatus})` + GOV `consumeScreenNavContext`
- **Wave G1-UX:** `#alert` gap→**DATA-006** / stale→**DATA-001** (`bannerKind`+`bannerTarget`); trust 1 dòng ngắn, ẩn khi pack đủ; hero+meta 1 hàng; CTA viền severity trái; grid series `length`+`stretch="fill"` (hết scroll ngang giả)
- **Wave layout-stable:** xương cố định — `.home001-a-page` ghi đè frame-shim `flex:0 1 auto` → `flex:1 1 auto; overflow:hidden`; `#alert`/meta/tab bar = chrome `flex:0 0 auto`; `.tab-host` (fill) → **mọi** nhánh L1 dùng `.l1-pane` → `.vtabs` (sidebar 190px) → `.sub-pane`; scroll nằm trong pane nên đổi tab không nhảy height. `#alert` là **slot giữ chỗ** (có/không banner đều 1 dòng). Việc & rủi ro tách tab dọc `viec-phu` | `radar` | `ke-hoach` (G0 + Plan teaser). Card Việc/Radar/Pack dùng **một** hệ `.card-grid` `auto-fill minmax(260px,1fr)` + `height:100%` + `min-height:132px`

  | Vùng | v-if cho phép | Ảnh hưởng height shell |
  |---|---|---|
  | Chrome (#actions · meta · #alert slot · tab L1) | Không ẩn khối lớn | Không |
  | `.l1-pane` / `.sub-pane` | Có (E2, empty chart, banner) | Chỉ đổi scroll nội bộ |
- **Wave G1-density:** HOME = hub, **không** fill như bảng quyết định chính — KPI tone ở viền `app-metric-card` (bỏ nền `kpi-*` cao), actions+spark 1 hàng sát value, strip `max-width 1020px`; alerts `max-width 640px` + `gap 12px` (bỏ `space-between` full-bleed); bảng kỳ `stretch="content"` + `:fill-parent="false"` (bỏ `min-rows`) → đúng số dòng, cột natural
- **Wave G1-IA:** Tổng quan tách **tab dọc L2** `nts-tab-panel direction="vertical"` (R-body-08b) — `uu-tien` (CTA E1+E2) · `suc-khoe` (KPI metric-card + spark) · `xu-huong` (**một** `uk-app-split` cảnh báo 2fr ‖ chart 3fr, bảng kỳ natural bên dưới). `#actions` vẫn cấp màn — không Area per vertical tab. Chuỗi fill page→gallery→tab L1→tab L2→pane; `.home001-a-block--fill` mới giãn
- **Wave Hub+chrome SoT (2026-08-01):** chrome = **một hàng đọc** — bỏ hero question (Appendix A: cấm prose title trong body); `#alert` chỉ nói khi có vấn đề (1 câu + 1 link, slot vẫn giữ chỗ nên không nhảy height); dòng độ tin cậy chỉ hiện khi `#alert` im lặng (hết **ba kênh** cùng báo lỗ dữ liệu). Hub = **family dashboard** (ADR-FE-06 · R-comp-43): pack → `app-dashboard-layout` + `app-metric-card` với tone token chung (`HUB_PACK_TONE` ok→up · warn→warn · bad→down · off→neutral, `statusText` = value, detail + "Mở nguồn" trong slot `#delta`); lối tắt → `app-dashboard-tile` **tên phân hệ + mục đích** (bỏ chuỗi mã CFO/CF/APAR — AP-20/R-area-08). Xóa `.home001-a-hub-pack` / `.home001-a-shortcuts` / `.home001-a-hero-question` / `.home001-a-alert-ok` (hết màu border tự định nghĩa trong CSS màn). Split bảng‖chart bỏ `grid-template-columns` — 1fr:1fr là mặc định `.uk-app-split` (hết AP-split-css). Audit `audit_screen_shell.py --lot A`: **P0=0**, còn 2× P1 `AP-dashboard-decision` = đúng phần ADR-FE-06 cho phép
- **Wave IA-gọn (2026-08-01):** bỏ nhãn trùng tên tab; tab `xu-huong` đổi title **"Xu hướng kỳ"**; cảnh báo quyết định chuyển về `uu-tien` (sau E2, caption nhỏ); `xu-huong` = **một** section card "ROE / DSO / tiền theo kỳ" + split **bảng ‖ chart 1fr:1fr**; cột lưới = `seriesGridColumns` (ẩn cột rỗng); chart dựng động (series/yAxis theo dữ liệu thật — không legend/trục/ngưỡng treo khi thiếu tiền·DSO); khung chart `overflow:hidden` + canvas absolute

## NỢ (còn chấp nhận)

| Nợ | Ghi chú | ĐK mở lại |
|----|---------|-----------|
| CCC số thật | Vẫn N/A thiếu DIO — deep-link DATA-01 đã chốt SPEC | khi có DIO → đổi target APAR-01 + tính CCC |
| G0 macro navigate | Teaser UI; không điều hướng | SIIF |
| Plan vs Actual | Teaser grid — chưa Plan module | Plan module |
| Gộp 3 tab → 1 trang | Đã giảm cuộn bằng tab dọc L2 trong Tổng quan; wire 1 trang vẫn là nợ | redesign IA |
| Spark tiền/PTQH | Một phần minh họa khi Insight thiếu history | Insight history |
| Chuẩn hóa chart fill | HOME đã vá khung+containLabel; CFO/APAR còn pattern cũ | wave shared helper |
| ~~`app-dashboard-layout` trên màn Decision~~ | **Đóng 2026-08-02** — ADR-FE-06 ghi lại thành **ACTIVE scope hẹp** (card tự chế đã bỏ, container nested vẫn là SoT tile density Pulse theo 08/09 R-comp-43); `audit_screen_shell.py` miễn `AP-dashboard-decision` khi file viện dẫn `ADR-FE-06` → Lot A **P1=0** | BA đổi family Pulse |

## FRONTIER

Spatial **P0=0 · P1=0**. Shell **P0=0 · P1=0** (nested `app-dashboard-layout` = ADR-FE-06 ACTIVE scope hẹp, audit đã miễn). CSS tokenized (`--uk-space-*` / status / type). Chờ visual QA runtime (chart/TGrid fill).

## Nhật ký

- 2026-07-31 TERMINATION
- 2026-08-01 Wave B · C · D · SoT-P0
- 2026-08-01 **Wave G1 BA + SoT + Child**
- 2026-08-01 **Wave G1-UX + G1-IA (tab dọc Tổng quan)**
- 2026-08-01 **Wave G1-density + layout-stable (xương cố định · chrome vs pane)**
- 2026-08-01 **Wave IA-gọn** — bỏ nhãn trùng · alerts→uu-tien · bảng‖chart 1fr:1fr · chart/cột theo dữ liệu thực · chart fill anti-scrollbar
- 2026-08-01 **Wave Hub+chrome SoT** — chrome 1 hàng · Hub = app-dashboard-* + app-metric-card tone token · lối tắt có ngữ cảnh · audit Lot A P0=0
- 2026-08-01 **Wave FOUNDATION_SPATIAL_DENSITY** — cùng wave decision (HOME+CF+APAR+CFO): TGrid fillParent · status badge · split/chart host · VM 17/17 + fleet 37/37 PASS · spatial P0=0
- 2026-08-01 **Wave P1 residual** — HOME/decision CSS tokenized · spatial fleet **P1=0** · VM 37/37 · vite:ui PASS
- 2026-08-01 **Wave G2-UX/fill** — xương cố định chuyển sang modifier chung `uk-app-page--fill` (L1 `frame-shim.scss`); xóa khối override `.uk-app-page.home001-a-page` trong `home001.a.style.css` (Wave layout-stable ở trên nay đọc qua modifier này). Một định nghĩa fill dùng chung với DATA-001…102
- 2026-08-01 **Wave G2-LAYOUT** — **R-fin-L-01** Pulse trên HOME-001 · SoT [13](../../../../fn-sceen/vue-ui-components/13-financial-layout-systems-library.md) + `fn-financial-layout`
- 2026-08-01 **Wave G2-LAYOUT/split-even** — split ROE/DSO khai `.uk-app-split--table-chart`; TGrid `fillParent` giãn cột cho đầy nửa trái (R-table-07 `distributeStretchWidths`). Chi tiết: [fn-data-group](../fn-data-group/AGENT.md)
