# AGENT — G2 DATA (group)

| | |
|--|--|
| **Group** | G2 DATA — DATA-001…006 · 101–103 |
| **Status** | **Wave FOUNDATION_SPATIAL_DENSITY** (2026-08-01) — SEALED P0 |
| **Cha hub** | DATA-001 (ma trận) · deep-link từ HOME |

## Audit (SoT uks.fe)

| Màn | Shell | Verdict G2-UX |
|-----|-------|---------------|
| DATA-001 | ✅ page · tabs · master-detail fill · metric-strip · chart lịch sử · 1 primary · ≤3 nav nạp | AP-20 link SoT; bỏ height 520px |
| DATA-002 | ✅ nts-tab-panel **vertical** · badge token · B02 split+chart · 1 primary | Bỏ sidebar raw button |
| DATA-003 | ✅ tabs · metric-strip · số dư chart · badge token | Summary → metric-card |
| DATA-004 | ✅ tabs · metric-strip · aging chart · bucket **plain text** | Bỏ HTML badge inject |
| DATA-005 | ✅ Preview 13W · chart-fill absolute · publish badge meta (không #alert) | AP-24 |
| DATA-006 | ✅ R-area-08 · spine chart ‖ matrix · caption nhỏ | Giữ filter SoT |
| DATA-101/102 | ✅ | Badge → `uk-app-status-badge` |
| DATA-103 | max-width 720 | **Nợ** — form SET (R-fill exception) · giữ hẹp |

## SEALED

- Wave SoT-P0: DATA-001 fill-parent grid · DATA-005 tab Preview · DATA-006 action groups
- **Wave G2-UX:** shared `.uk-app-status-badge` (token chung trong `uk-app-components.scss`) · DATA-001…006 P0 component + chart coverage tối thiểu · SET-101 badge token
- **Wave G2-UX/fill (2026-08-01):** xương cố định = modifier chung **`uk-app-page--fill`** (L1 `frame-shim.scss`, cạnh rule `.uk-app-page` `flex:0 1 auto`) — DATA-001…006 · 101 · 102 · HOME-001 gắn class; HOME bỏ khối override cục bộ → **một** định nghĩa fill toàn repo. Tab **ngang** lấy chiều cao còn lại ở L1 `tabpanel-shim` (đối xứng `.vertical` sẵn có, scope trong `.uk-app-page--fill`) → xóa `.data001-a-tab-host > .nts-tab-panel.horizontal`. **Cấm** `min-height` ở tầng page: `#contents-area`/`.one-panel` `overflow:hidden` nên phần dư bị cắt, không cuộn.
- **Wave G2-UX/rhythm (2026-08-01):** đọc trái→phải, trên→dưới với **một** nhịp dọc: `margin-block: 0` cho khối trực thuộc `.uk-app-gallery` / `.uk-app-page-body` trong `.uk-app-page--fill` (L1) → khoảng cách chỉ do `gap` 16px, hết cảnh mỗi dải một kiểu (gallery gap + `.uk-app-form-row` 10px + `margin-bottom` 4/8px của màn cộng dồn thành 20/24/30px). Thanh tab bỏ thụt lề: fill scope đặt `.horizontal > .tabs-list { padding: 0 0 6px }` + `.tabs-content { padding: 10px 0 0 }` (thay 15px/10px của shim) và `.vertical` dùng `padding` ngang 12px → mọi dải (alert · filter · metric · tab · nội dung) chung một mép trái.
- **Wave G2-GRID (2026-08-01):** SoT chọn component — list chọn/`≤4` cột = `nts-grid-list`; bảng chi tiết `≥5` cột / tiền / lỗi / matrix = **`nts-t-grid`** + `createTGridOptions` + `fmt*` (09 R-comp-01/03/04). Vùng chứa: `.uk-app-grid-host` (flex:1; min-height:0; overflow) trong pane fill; height TGrid = `40+12×30+19` (R-table-06 viewport ~12 row) — **cấm** `:rows="length"` / `height:520` container. DATA-002 flat+B02 · 003 accounts+txn · 004 AR/AP · 005 loans/recurring · 006 matrix → TGrid; 001/101/102 master + B01/B03/history giữ GridList.
- **Wave FOUNDATION_SPATIAL_DENSITY (2026-08-01):** file `11` + tokens `--uk-space-*` / status / type; DATA-001 master → `app-master-detail__list` + detail hierarchy; TGrid chuyển `fillParent:true minRows:12 maxRows:15` (engine ResizeObserver); CSS màn tokenized; spatial audit **P0=0** cho `view/data/**`.
- **⚠ Quy tắc fill vs readable (đừng lẫn):** `stretch="fill"` theo **vị trí**, không theo số cột. Grid nằm trong khung đã định bề ngang (`.uk-app-split__pane`, master pane của `app-master-detail-layout`) **phải fill pane** — gỡ fill ở đây tạo vùng chết ngang cạnh bảng (đã hồi quy 1 lần ở DATA-001 "Bảng 10 quý" + DATA-002 B02). Chỉ bảng chạy tự do trong body mới dùng `.uk-app-table--readable` + `stretch="content"`.
- **Wave G2-LAYOUT/split-even (2026-08-01):** hồi quy "vùng chết cạnh bảng" quay lại sau khi Wave G2-GRID chuyển các bảng sang `nts-t-grid` — TGrid không có prop `stretch` như GridList, `fillParent` chỉ fill **chiều cao** nên DATA-001 "Bảng 10 quý" (4 cột = 390px) hẹp hơn nửa split. Sửa ở engine, không vá CSS từng màn: `fillParent` fill cả bề ngang — `distributeStretchWidths` chia phần dư của pane theo tỉ lệ width gốc, `getBaseWidth` tách bề ngang khai báo khỏi phần giãn nên cột kéo tay vẫn thắng; `TGridPane`/`TGridSummaryPane` luôn đọc `getEffectiveWidth` (trước chỉ đọc khi bật feature Resizing → colgroup bỏ qua phần giãn). Escape: `stretch: 'content'`. Mọi cặp bảng‖chart khai `.uk-app-split--table-chart` (DATA-001/002/003/004/006 · CF-002/003 · APAR-001×2/002 · CFO-002 · HOME-001). R-table-07 + 11 R-compose-04 cập nhật; tgrid unit + DOM colgroup + VM 11/11 PASS · spatial P0=0 P1=0.
- **Wave G3-ROWBOX (2026-08-02) — ⚠ thay luật của hai wave dưới:** khung grid **cao theo số hàng**, `rows = clamp(số dòng, 10, 15)` × 30px (DATA-005 4 dòng vay không còn hộp trắng kéo tới đáy tab). Engine bỏ đọc `clientHeight` thẻ cha (`useTGridShellLayout.totalHeightPx`, `resolveGttShellHeightPx` ưu tiên `rows`); `.uk-app-grid-host` → `flex: 0 1 auto`. Giãn ngang thành **opt-in**: `nts-t-grid` mặc định `stretch: 'content'` — cặp bảng‖chart trong split muốn lấp pane thì khai `stretch: 'fill'` (đổi lại chấp nhận vùng chết ngang ở bảng hẹp, theo chỉ đạo user). Màn sweep `minRows: 12 → 10`. R-table-06/07 + 11 R-density-02 + 14 R-chrome-09/AP-chrome-06 cập nhật; tgrid + ui + component test PASS · spatial/chrome audit P0=0 P1=0.
- **Wave G3-FILLBONE (2026-08-02) — xương fill do L1 giữ:** `#alert` khai `min-height: 0` nhưng không khóa shrink, mà `.uk-app-page--fill` là flex column `overflow: hidden` → khi thân cao hơn khung, dải alert bị nén về 0 và chữ đè lên hộp criteria ngay dưới (thấy ở DATA-001 "Có kỳ trống trong dải lịch sử…"). Thân (`.uk-app-gallery` / `.uk-app-page-body`) cũng không giãn nên `flex: 1 1 auto` của `app-inquiry-layout` / tab-host bên trong vô hiệu — phần tràn bị cắt thay vì cuộn trong pane. Sửa ở L1 cho cả hạm đội, không vá CSS từng màn: chrome (`header` · `alert` · tab bar · footer actions) = `flex: 0 0 auto`, thân = `flex: 1 1 auto; min-height: 0` (`uk-app-components.scss` + `shims/frame-shim.scss`). 11 R-fill-03 cập nhật · regression `vue-ui/src/vue/style/test/page-fill-skeleton.test.ts` · ui/common build + style test + VM toàn hạm đội PASS · 3 audit (shell · spatial · chrome-density) **P0=0 P1=0**.
- **Wave G2-UX/table-width:** token L2 **`.uk-app-table--readable`** (`max-width: var(--uk-app-table-readable-width, 680px)`) cho bảng **2 cột** 指標‖金額 — DATA-002 B01 groups + B03, dùng **kèm** `stretch="content"` (chỉ một trong hai thì cột vẫn giãn). Nguyên nhân gốc bảng luôn tràn: `shouldStretchColumns` có lối tắt `hasOverflowingColumn` với `GRID_MAX_WIDTH_CHAR=15` (hiệu chỉnh chữ Nhật) → nhãn VN >15 ký tự luôn bật cờ → `auto` degenerate thành `fill`. Gỡ `stretch="fill"` ở DATA-001 (master + history) và DATA-002 B02; **giữ** ở DATA-003/004/006 (6–9 cột, giãn là đúng). Bỏ `length` cứng DATA-001 (Pack 18 + Trạng thái 10 = 460px > master 360px → chính là cuộn ngang + cắt chữ cột Trạng thái).

## NỢ

| Nợ | ĐK |
|----|-----|
| DATA-103 hẹp (max-width 720) | giữ form SET — không ép 2400 |
| APAR chips AP-23 trên DATA-004 nếu còn ở màn APAR | wave APAR |
| Nghiệp vụ BE publish thật | new-logic |
| Chart “museum” / densify filter DATA-006 | polish sau nếu UX còn cao |

## FRONTIER

- **G2-IX** seal — mọi đại tu màn tuân [12](../../../../fn-sceen/vue-ui-components/12-component-interaction-behavior.md) + `fn-component-interaction` ([migration report](../../../../fn-sceen/vue-ui-components/_tools/migration-component-interaction-report.md)).
- Keyboard Tabs/GridList = **ADR-FE-08 DONE** (vue-ui `NtsTabPanel`/`NtsGridList`) — không vá `@keydown` trong `view/data`.
- **G2-LAYOUT** — mọi màn mới/đại tu chọn archetype [13](../../../../fn-sceen/vue-ui-components/13-financial-layout-systems-library.md) + `fn-financial-layout` ([migration](../../../../fn-sceen/vue-ui-components/_tools/migration-financial-layout-report.md)).
- Tiếp theo nghiệp vụ: **C G5 CFO** (hoặc verify mắt DATA 001→006).

## Nhật ký

- 2026-08-01 Wave SoT-P0
- 2026-08-01 **Wave G2-UX** — badge token · AP-20 · metric-strip · nts-tab vertical DATA-002 · charts 001/002/003/004/006 · chart-fill 005
- 2026-08-01 **Wave G2-UX/fill + table-width** — `uk-app-page--fill` (L1) thay override từng màn · horizontal tabs fill ở tabpanel-shim · `.uk-app-table--readable` + `stretch="content"` cho bảng 2 cột · bỏ `length` cứng DATA-001 · VM tests pass · audit P0=0 Lot B P1=0
- 2026-08-01 **Wave G2-UX/rhythm** — nhịp dọc một `gap` (margin-block:0 khối trực thuộc) · tab bar hết thụt lề, chung mép trái · khôi phục `stretch="fill"` cho grid trong split/master pane (hết vùng chết ngang) · VM tests pass · audit P0=0
- 2026-08-01 **Wave G2-GRID** — phân loại TGrid vs GridList toàn nhóm DATA (map dưới) · `.uk-app-grid-host` + viewport `40+12×30+19` · VM tests pass
- 2026-08-01 **Wave G2-IX** — seal SoT `12` + rule/skill · verify DATA §3 · **ADR-FE-08 DONE** (TabPanel roving + GridList ↑↓)
- 2026-08-01 **Wave G2-LAYOUT** — seal 13 R-fin-L-* · annotate DATA 001–006/101–103 · skill `fn-financial-layout`
- 2026-08-01 **Wave G2-LAYOUT-refactor** — DATA-006 → `app-inquiry-layout` · guide code sync
- 2026-08-01 **Wave G2-LAYOUT-refactor lot** — inquiry: DATA-001…004/102 · CF-001…003 · APAR-001/002 (dialog ngoài)

## Map TGrid vs GridList (G2-GRID)

| Màn | Bảng | Tag |
|-----|------|-----|
| 001 | Master pack / lịch sử 10 quý | `nts-grid-list` |
| 002 | Flat 6–7 cột · B02 KQHĐ | **`nts-t-grid`** |
| 002 | B01 / B03 2 cột · history | `nts-grid-list` (+ readable) |
| 003 | Accounts · transactions | **`nts-t-grid`** |
| 003 | Import history | `nts-grid-list` |
| 004 | AR/AP dòng | **`nts-t-grid`** |
| 005 | Loans · recurring | **`nts-t-grid`** |
| 006 | Ma trận kỳ×field | **`nts-t-grid`** |
| 101/102 | Master chọn | `nts-grid-list` |
| 103 | Form SET | không grid |
