# 11 — UK Spatial, Density & Visual Rhythm Contract

> **PHASE:** `FOUNDATION_SPATIAL_DENSITY`  
> **Scope:** `uk.vue` shared UI + mọi màn `uk.fn/**/view/**`  
> **Evidence:** uk.fe contract [00](./00-uks-fe-layout-interaction-contract.md) · component selection [09](./15-component-selection-matrix.md) · fill width [10](./10-fill-width-layout.md)  
> **External method references:** IBM Carbon layout tokens · GitHub Primer primitives · Adobe Spectrum density/layout · Material Design token model.  
> **Rule:** học cách quản trị token; giá trị runtime do UK desktop ERP quyết định. Không thay UK bằng visual language bên ngoài.

---

## 0. Thứ tự ưu tiên khi xung đột

1. `00-uks-fe-layout-interaction-contract.md` thắng về shell, hành vi, Area, dialog, status và scroll.
2. `15-component-selection-matrix.md` thắng về chọn component.
3. `10-fill-width-layout.md` thắng về page/grid width.
4. **File 11 này thắng về spacing scale, L0 control heights, typography role, composition nền và raw visual value.**  
   Chrome budget / KPI pack / page density cascade → [14-chrome-density-budget.md](./14-chrome-density-budget.md).
5. Screen CSS chỉ được chỉnh qua token/semantic utility; ngoại lệ phải có ADR cạnh rule bị phá.

---

## 1. Foundation scale

### R-space-01 — Lưới 4px, thang semantic UK

Mọi `margin`, `padding`, `gap`, `inset` phục vụ bố cục phải lấy từ token:

| Token | px | Vai trò |
|---|---:|---|
| `--uk-space-0` | 0 | reset |
| `--uk-space-1` | 2 | hairline / micro offset |
| `--uk-space-2` | 4 | icon–text chặt / badge nội bộ |
| `--uk-space-3` | 8 | row gap / list gap / compact padding |
| `--uk-space-4` | 12 | action gap / form column gap / pane gap compact |
| `--uk-space-5` | 16 | detail padding / group gap / standard page rhythm |
| `--uk-space-6` | 24 | section gap / large pane gap |
| `--uk-space-7` | 32 | macro padding / shell bottom |
| `--uk-space-8` | 40 | rail / exceptional macro rhythm |
| `--uk-space-9` | 48 | major section separation |
| `--uk-space-10` | 64 | reserved shell/chrome geometry |

**Cấm:** thêm raw spacing mới trong `view/**/*.css` nếu giá trị đã có token tương đương.  
**Ngoại lệ:** kích thước bắt buộc bởi control/asset hoặc phép tính viewport; phải dùng semantic token hoặc ghi `/* ADR-SPATIAL: ... */`.

### R-space-02 — Quan hệ khoảng cách

Khoảng cách thể hiện quan hệ:

| Quan hệ | Token |
|---|---|
| icon ↔ label, badge internals | `space-2` |
| các hàng trong cùng nhóm | `space-3` |
| field label ↔ control, button ↔ button | `space-4` |
| group ↔ group, detail padding | `space-5` |
| section/card ↔ section/card | `space-6` |
| vùng nghiệp vụ độc lập | `space-7` trở lên |

Không dùng khoảng trắng ngẫu nhiên để “làm đẹp”. Cùng cấp phải cùng gap; khác cấp phải khác gap.

---

## 2. Density contract

### R-density-01 — Profile mặc định

Financial-app là desktop ERP mật độ cao. **L0 locks (ADR bắt buộc nếu đổi):**

| Token | Compact mặc định | Ghi chú |
|---|---:|---|
| `--uk-control-height` | **30px** | Không “normalize” lên Carbon/Fluent sm 32 |
| `--uk-input-height` | **32px** | Khớp Carbon/Fluent/Primer/Spectrum medium field |
| `--uk-title-height` | 31px | uk.fe Mode S |
| `--uk-row-height` | **30px** | TGrid/GridList JS const phải khớp |
| `--uk-hit-target-min` | 30px | Desktop mouse; không ép Material 48 |
| `--uk-app-action-gap` | 12px | UK/Fluent first-class (không bắt buộc bội số 8 thuần) |

Không áp touch target 44/48px của mobile design systems lên màn desktop hiện tại. Density chỉ được đổi padding nội bộ; **không** đổi L0 heights.

### R-density-02 — Grid viewport

- Bảng chính phải nằm trong parent hữu hạn: `display:flex; flex-direction:column; min-height:0; overflow:hidden`. Host **không** `flex:1` — grid tự định cao nên host ôm sát (`flex:0 1 auto`).
- **Chiều cao = số hàng × 30px**, kẹp `[minRows, maxRows]` = `[10, 15]`: dữ liệu nhiều rơi vào nhịp 12…15 row, bảng ít dòng dừng ở sàn 10 row (300px).
- **Cấm khung tự kéo dài hết vùng cha**: engine không lấy `clientHeight` của parent làm chiều cao grid (chỉ đo bề ngang để chặn trần).
- Không khóa `height` theo số record trong từng màn — khai `minRows`/`maxRows`, để engine tính.
- Dialog/list phụ nhỏ mới được `fill-parent=false`.
- Scroll thuộc grid/pane quy định; cấm double scroll page + grid.

### R-density-03 — Component tier

| Nhu cầu | Component |
|---|---|
| Master/list chọn (catalog, master-detail) | `nts-t-grid` — `selectionMode: 'row'` + `@row-click` |
| Bảng nghiệp vụ / dữ liệu tabular | `nts-t-grid` (hoặc `nts-grid` → auto TGrid) |
| ≥5 cột, sort/filter/edit/summary/virtual/matrix | `nts-t-grid` |
| Bảng tĩnh sticky | `nts-fixed-table` |
| Chrome không tabular (tabs, KPI strip, prose) | layout/component shell — **không** TGrid |

Master catalog và bảng dữ liệu đều dùng TGrid; chỉ chrome không phải bảng mới giữ component khác.

### R-grid-viewport-01 — Anatomy + một owner scroll (mọi chỗ đặt)

Evidence phương pháp: [Primer DataTable](https://primer.style/product/components/data-table/guidelines) (scroll region riêng; title/actions ngoài vùng cuộn) · [GitLab Pajamas Table](https://design.gitlab.com/components/table/) (full width container; không ép co đến mất đọc) · Pajamas Layout (scrollable area có biên rõ). **Giá trị runtime = UK.**

```
[Context chrome]     ← page Area / modal title / tab bar / toolbar  (NGOÀI grid)
[Grid caption?]      ← tiêu đề bảng ngắn (tuỳ chọn)
.uk-app-grid-host    ← biên: min-width:0; min-height:0; overflow:hidden; flex:0 1 auto; width:100%
  └─ nts-t-grid      ← sở hữu scroll dọc (+ ngang nếu matrix)
       ├─ header cột
       ├─ body
       ├─ .mgrid-header-gutter / .mgrid-summary-gutter  (tô màu header/summary)
       ├─ .mgrid-scroll-corner                         (góc H∩V)
       └─ paging / summary (nếu có)
```

- **Một owner scroll:** page/modal/tab **hoặc** grid — không cả hai (double scroll = P0).
- Pane chứa host: `overflow: hidden` + `min-height: 0`. Pane chỉ form/prose: `overflow: auto` (R-fill-03).
- Caption / filter / `#actions` **không** nằm trong body cuộn của grid.

### R-grid-viewport-02 — Profile theo context (cùng engine, khác số)

| Chỗ xuất hiện | Profile | `minRows`–`maxRows` | `stretch` | Ghi chú |
|---|---|---|---|---|
| Page body / tab (bảng chính) | `main` | **10–15** | `content` (mặc định) | `uk-app-page--fill` |
| Split bảng ‖ chart / detail | `pane` | 10–15 | **`fill`** | R-compose-04 · R-table-07 |
| Master-detail (cột master) | `master` | 8–12 | `fill` hoặc `content` | TGrid `selectionMode:'row'` |
| Modal / dialog | `dialog` | 4–8 hoặc `fillParent:false` | `content` | Escape R-table-06 |
| Nested card / inquiry phụ | `embedded` | 6–10 | `content` | Card không `flex:1` kéo grid |

`createTGridOptions` mặc định FN: `fillParent:true`, `minRows:10`, `maxRows:15`. Dialog phải khai tường minh escape.

### R-grid-viewport-03 — Công thức vừa vặn + scrollbar chrome

**Cao** (R-table-06 / `gtt-shell-size` / `useTGridShellLayout`):

```
viewportRows = clamp(số_dòng, minRows, maxRows)
H_grid = headerH + viewportRows×rowH(30) + summary? + paging? + sheet? + gaps
```

Cấm lấy `clientHeight` thẻ cha làm chiều cao grid chính. Host `flex: 0 1 auto` ôm sát `H_grid`.

**Ngang** (R-table-07):

```
W_avail = W_host − scrollbar_v
stretch content → giữ Σ width cột
stretch fill    → distributeStretchWidths(W_avail)
stretch auto    → fill khi natural ≥ ~0.75×W_avail hoặc cột cắt chữ
```

**Scrollbar chrome (bắt buộc — engine, không CSS màn):**

| Vùng | Class / style | Màu |
|---|---|---|
| Trên thanh dọc | `.mgrid-header-gutter` | `--tg-header-bg` |
| Cạnh summary | `.mgrid-summary-gutter` | `--tg-summary-bg` |
| Góc H∩V | `.mgrid-scroll-corner` | `--tg-header-bg` |

Cấm để lộ nền trắng + border “ô trống” cạnh scrollbar.

**Audit:** `probe_grid_viewport.py` · `audit_spatial_density.py` (host / fillParent / stretch:fill trên table-chart).

---

## 3. Typography roles

### R-type-01 — Role scale

| Role | Size | Weight | Line height |
|---|---:|---:|---:|
| Page title (chrome only) | 16px | 500–600 | 1.3 |
| Detail/record title | 14px | 600 | 1.4 |
| Section caption | 13px | 600 | 1.4 |
| Body / grid / control | 13px | 400 | 1.45 |
| Meta / hint | 12px | 400 | 1.4 |
| Overline/code | 11px | 600 | 1.3 |
| KPI value | 18–20px | 600–700 | 1.2 |

**Compact desk (`density="compact"` trên strip/card/inquiry):** KPI value **16px**; card `min-height: 0`, padding `space-2`/`space-4`; strip = flex pack (không stretch 2–3 card full-bleed). Dùng inquiry/DATA/APAR/CF blotter. **Không** ép Pulse HOME sang compact.

- Font mặc định bám UK theme (`Segoe UI` + fallback `Noto Sans JP`).
- Không dùng `0.74rem`, `0.82rem`, `0.88rem` tùy màn.
- Page title do shell/registration dựng; cấm nhân bản bằng `h1/h2/h3` trong body.

### R-type-02 — Số và bảng

- Số dùng `font-variant-numeric: tabular-nums`.
- Cột số căn phải; label/text căn trái.
- Tiền/%/ngày format ở VM/options bằng `fmt*`, không format raw trong template.

---

## 4. Composition từ gốc đến lá

### R-compose-01 — Page skeleton

```
screen shell
  ├─ title/chrome (platform)
  ├─ actions (Area)
  ├─ compact status/alert
  └─ page body
      ├─ filters/meta
      ├─ tabs (nếu có)
      └─ một content family duy nhất
```

- Chrome giữ chiều cao ổn định.
- `v-if` thay đổi mode/tab phải nằm trong content pane hữu hạn, không làm shell nhảy chiều cao.
- Màn grid/chart dùng `max-width=2400`, `align=start`; form-only dùng width hẹp theo ADR.

### R-compose-02 — Detail hierarchy

Detail phải đọc **trên xuống dưới, trái sang phải**:

1. Record header: title + aggregate status.
2. Group caption.
3. Rows cùng grid columns.
4. Next group sau `space-5`.
5. Actions đúng Area/dialog footer, không chen giữa prose.

Token chuẩn:

| Vùng | Giá trị |
|---|---|
| detail padding | `space-5` |
| group gap | `space-5` |
| row gap | `space-3` |
| row horizontal gap | `space-4` |
| list indent | `space-5` |
| readable prose max width | 720px (`.uk-app-detail-stack`) |

**`.uk-app-detail-row` (key · status/value · link):** cột `label-width | auto | auto`, `width: max-content` — **cấm** `1fr` ở cột giữa (đẩy action sang mép phải trong khung 720). Field form rộng → `.uk-app-form-row`, không detail-row.

### R-compose-03 — Master-detail

- Master là list chọn tabular — **`nts-t-grid`** trong `.uk-app-grid-host`, `fillParent`, `@row-click`.
- Dòng chọn: cả dòng nền xanh + accent trái; khung active cell chỉ ở ô có control (12 R-ix-grid-01/02).
- Detail header và body dùng padding/token chung.
- Pane master/detail tự cuộn dọc; không cuộn ngang trừ dữ liệu matrix có chủ đích.

### R-compose-04 — Table ‖ chart

Cặp bảng–biểu đồ là **một pattern dùng chung**, không phải CSS riêng từng màn.

#### Khung chia

| Thành phần | Class SoT | Ghi chú |
|---|---|---|
| Khung chia | `.uk-app-split` | `--uk-app-split-min-height` để đặt sàn |
| Bảng ‖ chart | `.uk-app-split--table-chart` | 1fr / 1fr |
| Bảng ‖ detail | `.uk-app-split--table-detail` | `--uk-app-split-detail-width` |
| Pane | `.uk-app-split__pane` | `min-width:0; min-height:0` |
| Bảng | `.uk-app-grid-host` | TGrid `fillParent` sở hữu scroll |
| Chart | `.uk-app-chart-host` | canvas bám khung đo được |
| Caption + chart | `.uk-app-chart-block` | caption **ngoài** canvas |

Khung chia **luôn** khai `.uk-app-split--table-chart` cạnh `.uk-app-split` — đọc ra ngay hai nửa bằng nhau, không phụ thuộc mặc định của class gốc.

Screen CSS **không** khai lại `grid-template-columns` 50/50, `position: relative`, `overflow: hidden`, hay `> .nts-chart { position: absolute }`.

#### Chiều cao khớp (10-row desk)

Khi cặp table‖chart cần **cùng cao**:

- `--uk-row-height` (30px) · `--uk-grid-header-height` (40px)
- Viewport **N row**: `height = N × 30 + 40` → **10 row = 340px**
- Host bảng + `.uk-app-chart-host` cùng giá trị đó; `align` đỉnh–đáy trên cùng hàng grid.
- TGrid: `minRows`/`maxRows` = N; **không** `fillParent` kéo cao thừa lệch chart.

#### Hai nửa phải **đầy** như nhau

Chia đôi khung chưa đủ: chart tự bám host nên luôn kín nửa phải, còn bảng rộng đúng tổng width cột. Cột cộng lại hẹp hơn pane thì nửa trái chừa vùng chết và mắt đọc thành hai nửa lệch. Cặp bảng‖chart trong split khai **`stretch: 'fill'`** để cột lấp hết pane (R-table-07 · `distributeStretchWidths`) — đây là **opt-in**, mặc định `nts-t-grid` giữ bề ngang khai báo (`content`) để khung không tự kéo dài hết vùng cha.

#### Vì sao bắt buộc `.uk-app-chart-host`

`NtsChart` gán inline `height: 260px`. Khi element định vị tuyệt đối có cả `top` và `height`, trình duyệt **bỏ qua `bottom`** — canvas giữ nguyên 260px dù pane thấp hơn, phần thừa bị `overflow: hidden` cắt và **nhãn trục biến mất, không có thanh cuộn**. Host dùng chung ép `height/width: 100%` nên canvas luôn khớp khung.

Màn mới dùng `:fill="true"` trên `<nts-chart>` thay vì dựa vào override CSS.

#### Option ECharts

Bắt buộc đi qua factory — không viết `grid` bằng tay:

```ts
import {createChartOptions} from 'nts.uk.vue.web';

const option = createChartOptions({
    xAxis: {type: 'category', data, axisLabel: {rotate: 20}},
    yAxis: {type: 'value'},
    series: [...],
});
```

Factory bảo đảm:

| Hạng mục | Bảo đảm |
|---|---|
| `grid.containLabel` | luôn `true` |
| Nhãn trục xoay | tự cộng `rotate × 0.55` px vào `grid.bottom` |
| Legend đáy | tự cộng 22px |
| Font | axis 10px · legend 11px · theo type scale |
| Giá trị màn truyền vào | luôn thắng mặc định |

#### Sàn chiều cao

`--uk-app-chart-min-height` (mặc định 200px). Thấp hơn thì nhãn bị ép — đặt trên class màn, không dùng `min-height` thô.

#### Audit

`R-compose-04` là **P0**: chart không có `.uk-app-chart-host`, hoặc option không qua `createChartOptions`/`containLabel`.

### R-compose-05 — Status and badges

- Status là dữ liệu semantic: `up | warn | down | neutral`.
- Không tự tạo hex `*-badge--ok/draft/error` từng màn.
- Cùng trạng thái chỉ xuất hiện ở một kênh chính; không lặp alert + summary + badge.

---

## 5. Color, radius, elevation

### R-visual-01 — Semantic-only

Screen CSS dùng:

- `--uk-app-primary*`
- `--uk-app-text*`
- `--uk-app-surface*`
- `--uk-app-border*`
- semantic status tokens

Raw hex trong `view/**` bị cấm, trừ data visualization palette có catalog/ADR.

### R-visual-02 — Radius

| Role | Token |
|---|---|
| field | `--uk-app-radius-sm` |
| button/card compact | `--uk-app-radius` |
| panel/dialog | `--uk-app-radius-md/lg` |
| badge | `--uk-app-radius-pill` |

Không dùng nhiều radius khác nhau trong cùng một hierarchy.

### R-visual-03 — Elevation

- Screen page/pane mặc định không shadow.
- Overlay/dialog/menu mới dùng shadow semantic.
- Không dùng shadow để thay border/hierarchy.

---

## 6. Responsive & containment

### R-responsive-01

- Breakpoint chuẩn layout split: 900px (shared layer).
- Screen CSS không tự tạo breakpoint 640/768/1100 cho cùng pattern nếu shared layout đã xử lý.
- `min-width:0` bắt buộc trên mọi flex/grid child chứa table/chart/text dài.
- Horizontal scroll chỉ hợp lệ cho matrix nghiệp vụ không thể co; bảng thông thường phải fit parent.

### R-fill-03 — Pane fill phải sở hữu scroll

Trong shell `uk-app-page--fill`, mọi flex child có `min-height: 0` đều **co được xuống dưới nội dung**. Nếu pane không tự cuộn, phần tràn bị `overflow: hidden` của shell cắt mất và **không hiện thanh cuộn**.

| Loại pane | Contract |
|---|---|
| Chrome (banner / actions / head) | `flex: 0 0 auto` — không co |
| Pane chứa nội dung tự do (card, form, detail-stack) | `flex: 1 1 auto` + `min-height: 0` + **`overflow: auto`** |
| Pane chứa child tự cuộn (`.uk-app-grid-host`, chart host) | `overflow: hidden` — child sở hữu scroll |

Cấm: pane có `flex: 1 1 auto; min-height: 0` mà **không** khai báo `overflow` và cũng không có child tự cuộn.

**Xương do L1 lo (2026-08-02)** — màn không phải khai lại:

| Dải | L1 đảm bảo | Ở đâu |
|---|---|---|
| `#alert` · header · tab bar · footer actions | `flex: 0 0 auto` | `uk-app-components.scss` (alert) · `shims/frame-shim.scss` |
| Thân (`.uk-app-gallery` / `.uk-app-page-body`) | `flex: 1 1 auto; min-height: 0` | `shims/frame-shim.scss` |

Trước đó `#alert` khai `min-height: 0` mà không khóa shrink: khi thân cao hơn khung, dải bị nén về 0 và **chữ đè lên khối ngay dưới** (nhìn như banner chui vào hộp criteria). Thân cũng không giãn nên `flex: 1 1 auto` của inquiry/tab-host bên trong vô hiệu — phần tràn bị `overflow: hidden` cắt thay vì cuộn trong pane.

Regression test: `vue-ui/src/vue/style/test/page-fill-skeleton.test.ts`.

### R-fill-04 — Lề trái phải bằng nhau

`scrollbar-gutter: stable` chỉ đặt trên element **thực sự cuộn**. Trên element `overflow: hidden` nó vẫn chừa một dải trống bên phải cho thanh cuộn không bao giờ xuất hiện — lề phải rộng hơn lề trái.

Nguy hiểm hơn: `html` có `overflow: hidden` + `scrollbar-gutter: stable` thì content box hẹp hơn viewport, mà `body { width: 100vw }` lại tính **cả** dải đó, nên body tràn phải và bị `html` cắt. Hệ quả: **góc bo và viền phải của page card biến mất**, trong khi góc trái vẫn nguyên.

| Element | overflow | `scrollbar-gutter` | width |
|---|---|---|---|
| `html` | `hidden` | không đặt | — |
| `body` | `hidden` | không đặt | `100%` (không `100vw`) |
| `#contents-area` | `hidden` | `auto` | — |
| `.uk-app-page` (không fill) | `auto` | `stable` | `100%` |

Regression test: `vue-ui/src/vue/style/test/shell-viewport-symmetry.test.ts`.

---

## 7. Accessibility & interaction pixels

### R-a11y-01

- Focus visible dùng token primary/focus; không `outline:none` nếu không có thay thế.
- Màu status luôn kèm text/icon.
- Raw clickable `span/div` bị cấm; dùng button/link/component có keyboard semantics.
- Table action dùng TGrid cell component hoặc `nts-link-button`, không HTML trong formatter.

---

## 8. Audit gates

### P0

- Raw clickable element / raw form/table khi component SoT tồn tại.
- Double scroll / fixed screen height phá viewport.
- Pane fill nuốt nội dung tràn mà không có scroll (R-fill-03).
- Grid thiếu `.uk-app-grid-host` / thiếu fillParent (R-grid-viewport-01/02).
- Bảng ‖ chart thiếu `stretch: 'fill'` (R-grid-viewport-02 · R-compose-04).
- `nts-grid-list` còn sót (R-density-03).
- Raw status hex/badge nhân bản.

### P1

- Raw spacing ngoài token.
- Typography role tùy ý.
- Trùng title/caption.
- Group/detail không có hierarchy.
- Breakpoint screen-local trùng shared behavior.

### Required commands

```bash
npm run audit:screen-shell
npm run audit:spatial-density
npm run audit:chrome-density
```

Audit chỉ là guard; review mắt vẫn kiểm tra thứ tự đọc, hierarchy và density. Chrome KPI pack → [14](./14-chrome-density-budget.md).

---

## 9. External references

- IBM Carbon [`packages/layout`](https://github.com/carbon-design-system/carbon/tree/main/packages/layout) — spacing/token governance. Carbon `$spacing-01…10` = `2,4,8,12,16,24,32,40,48,64px`; đây là evidence trực tiếp cho `--uk-space-1…10`.
- GitHub Primer [`primer/primitives`](https://github.com/primer/primitives) — primitive JSON → generated semantic CSS variables; evidence cho pipeline token thay vì raw screen value.
- GitHub Primer [DataTable guidelines](https://primer.style/product/components/data-table/guidelines) — scroll region riêng, column grow/auto, anatomy title/actions ngoài cuộn → R-grid-viewport-01/03.
- GitLab Pajamas [Table](https://design.gitlab.com/components/table/) · [Layout](https://design.gitlab.com/product-foundations/layout) — full width container, không ép co mất đọc, scroll theo panel → R-grid-viewport-02.
- Adobe Spectrum [`spectrum-design-data`](https://github.com/adobe/spectrum-design-data/tree/main/packages/design-data/tokens) — canonical cascade tách layout, typography, color aliases và component tokens; evidence cho foundation → semantic → component hierarchy.
- Material Design 3 [spacing tokens](https://m3.material.io/styles/spacing/tokens) và [`material-foundation/material-tokens`](https://github.com/material-foundation/material-tokens) — evidence cho measurement scale + design-system package workflow.

Chỉ lấy phương pháp; runtime values trong §1–§5 là Source of Truth UK.

---

## 10. Migration order

1. Emit shared tokens.
2. Shared layout/component chrome.
3. Audit tooling ở report-only.
4. Refactor screen theo group: DATA → HOME → CF/APAR/CFO → GOV/FORM/FUNC → SET/SYS.
5. Bật fail gate sau khi P0=0.

