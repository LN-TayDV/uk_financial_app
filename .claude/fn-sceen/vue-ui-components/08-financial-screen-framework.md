# 08 — Financial screen framework: token/component đã port từ Kinjiro

> **Nguồn:** một số quy tắc bố trí "Kinjiro" (`.claude/skills/rules/06-visual-system/`,
> `07-screen-builder/`, `08-validation/`, R0–R26) đã được rà soát 2026-08-03 và port có chọn
> lọc vào `uk.vue`/`uk.fn` thật — chỉ phần thật sự lấp khoảng trống đã xác nhận trong code, bỏ
> phần gắn với runtime jQuery/vanilla-JS của mockup (`.claude/skills/fn-screen/spa/spa.html`,
> `build-spa.ps1`) vì không khớp Vue SFC. **Cây `.claude/skills/rules/`/`fn-screen/` vẫn giữ
> nguyên, không đồng bộ 2 chiều** — đó là sandbox tham khảo thiết kế riêng, không phải nguồn
> chạy thật của `uk.vue`/`uk.fn`.
>
> File này bổ sung, không thay thế: [01-screen-layouts.md](./01-screen-layouts.md) (chọn khung
> màn) và [07-financial-dashboard-visual-patterns.md](./07-financial-dashboard-visual-patterns.md)
> (KPI card/tone/chart-type). Xem thêm quy tắc nội dung màn insight (khác phạm vi — business
> rule, không phải component reuse):
> `.claude/fn-sceen/financial-screens/00-quy-tac-bang-time-series-da-ky.md`.

---

## 1. Spacing scale — `--uk-app-gap-*`

SSOT: `uk.vue/src/main/webapp/vue-ui/src/vue/style/theme/_uk-app-emit-preset.scss`.

| Token | Giá trị | Dùng khi |
|---|---|---|
| `--uk-app-gap-xs` | 8px | Khoảng cách trong 1 cụm sát nhau (icon↔text, field label↔badge) |
| `--uk-app-gap-sm` | 12px | Giữa các phần tử trong 1 toolbar/header row |
| `--uk-app-gap` | 16px | **Mặc định** — giữa section/panel/card (đã có sẵn từ trước) |
| `--uk-app-gap-lg` | 24px | Giữa khối lớn trong `main.content` (đã có sẵn từ trước) |
| `--uk-app-gap-table-inset` | 12px (alias `-sm`) | Inset 4 cạnh khi 1 bảng nằm trong panel có border |

**Không thêm bậc `-xl`** — Kinjiro dùng xl=24px nhưng giá trị đó đã trùng `--uk-app-gap-lg` hiện có; không tự đặt tên/giá trị mới khi chưa có nhu cầu thật.

**Trạng thái áp dụng thật (2026-08-04):** đã tokenize hàng loạt — 151 khai báo `gap:` khớp **chính xác** 8px/12px/16px trên 58 file `*.style.css` đã đổi sang `var(--uk-app-gap-xs, 8px)`/`var(--uk-app-gap-sm, 12px)`/`var(--uk-app-gap, 16px)` (giá trị render ra pixel không đổi — chỉ đổi literal→token, script kiểm tra `gap:` bare declaration, không đụng `margin`/`padding` compound shorthand). **Cố ý không đụng** các giá trị không khớp bậc nào hiện có (4px/6px/2px/10px/14px/20px, ~96 khai báo còn lại) — ép các số này vào bậc gần nhất sẽ đổi khoảng cách hiển thị thật (rủi ro thị giác), nằm ngoài phạm vi "chỉ đổi token, giữ nguyên pixel" của lần này; để lại làm việc riêng nếu có nhu cầu chuẩn hoá sâu hơn.

Lớp SCSS legacy `_hr-tokens-shared.scss` (biến `$hr-*`) **giữ nguyên, không mở rộng thêm** — lớp CSS runtime `--uk-app-*` là SSOT cho spacing đi tiếp từ đây.

---

## 2. `app-pair-layout` — cặp Table‖Chart 50/50 (R4)

Component: `uk.vue/src/main/webapp/screen-runtime/src/layout/AppPairLayout.vue`. Đăng ký trong `register-screen-layouts.ts`, có trong bảng chọn layout ở [01-screen-layouts.md](./01-screen-layouts.md) (mục "Table‖Chart pair").

**Quy tắc (R4):** 1 bảng + chart đi kèm, hoặc đúng 2 chart, cần "đọc như 1 khối so sánh" → dùng `app-pair-layout`, luôn **50/50 cố định** (không chia tỷ lệ tuỳ ý), tự động xếp dọc khi container hẹp hơn `stackBelow` (mặc định 960px).

```vue
<app-pair-layout>
  <template #primary>
    <nts-chart :option="vm.capexVsKhauHaoChartOption" height="260px"/>
  </template>
  <template #secondary>
    <nts-chart :option="vm.grossVsNetChartOption" height="260px"/>
  </template>
</app-pair-layout>
```

**Khác `app-compare-layout`** (đã có sẵn) — `app-compare-layout` dùng cho đối chiếu/reconciliation (tỷ lệ chỉnh được 0.2–0.8, có divider "⇄", pane header có tiêu đề) — semantics khác hẳn, **không dùng thay cho nhau**. `app-pair-layout` không có divider, không chỉnh tỷ lệ, không pane header — nhẹ hơn, đúng cho "2 thứ đọc như 1".

**Trạng thái áp dụng thật (2026-08-04):** đã migrate 5 màn — `CAS/001/a`, `cfo/007`, `cfo/010`, `APA/001/a`, `APA/002/a` (thay `{screen}-a-chart-row`/`-chart-grid` tay bằng `app-pair-layout`). Ứng viên đã kiểm tra nhưng **không migrate** vì không thật sự là cặp 50/50: `CAS/003/a` (2 chart xếp dọc, 1 chart có điều kiện theo view-mode, không phải "đọc như 1"), `CFN/002/a` (gauge nhỏ + chart chính khác vai trò/kích cỡ, không phải cặp cân xứng).

---

## 3. Tab-nav khi ≥2 khối bảng/chart (R21) + khoá kích thước modal (R19)

Không có component mới — `<nts-tab-panel>` (`04-dialog-feedback-layout.md`) đã đủ năng lực.

**Quy tắc R21:** màn hoặc modal có **≥2 khối** bảng/bảng‖chart/chart → bọc trong `<nts-tab-panel>`, **không** tự dựng tab bằng `v-if`/`v-else` + `nts-button` toggle.

**Trạng thái áp dụng thật (2026-08-04):** đã chuyển cả 4 màn vi phạm — `CFN/001/a` (2 tab), `CFN/002/a` (2 tab), `CFN/003/a` (4 tab), `CFN/004/a` (4 tab, không còn nút toolbar nào khác nên bỏ luôn header) — từ tab-toggle tay sang `<nts-tab-panel v-model="vm.activeTab" :data-source="vm.tabs" .../>`. Mỗi `.vm.ts` được thêm 1 `readonly tabs = computed(() => [{id, title}, ...])` theo đúng shape `TabModel` (`vue-ui/src/vue/controls/layout/NtsTabPanel.vue`) — nội dung từng tab (khối `v-if`/`v-else`/`template`) giữ nguyên, chỉ đổi phần chọn tab. Đã kiểm chứng bằng click thật (Playwright) — chuyển tab đúng nhãn, đúng nội dung, 0 lỗi console.

**Quy tắc R19 (cho `nts-dialog`/`nts-modal`):** khi modal có nhiều tab, kích thước modal nên đo 1 lần lúc mở (dựa trên tab cần nhiều chỗ nhất) rồi giữ cố định — không co giãn lại mỗi lần chuyển tab (gây giật layout). Hiện `NtsDialog`/`NtsModal` chưa có cơ chế này sẵn; nếu 1 màn thật cần, làm qua `width`/`height` prop cố định thay vì để tự động theo nội dung tab hiện tại.

---

## 4. Ngữ pháp 3 vùng modal — chú thích cho `NtsDialog`/`NtsModal` đã có

Không phải component mới — `nts-dialog`/`nts-modal` (`04-dialog-feedback-layout.md`) **đã có cấu trúc 3 phần**: title-bar → content → footer-button-bar. Đây là quy ước dùng slot đã có, không phải API mới:

| Vùng | Slot/prop có sẵn | Nội dung |
|---|---|---|
| **Tiêu đề** | prop `title` hoặc slot `title` | Modal là gì — không nhồi số/KPI/banner hướng dẫn |
| **Nút thực thi** | đặt ở đầu slot mặc định (content), hoặc dùng slot `footer` | Việc làm được — primary trước, secondary/Đóng sau, căn trái nếu ở top, căn giữa nếu ở footer |
| **Dữ liệu** | phần còn lại của slot mặc định | Bảng/form/filter — đọc/lọc/sửa số |

**Quy tắc 1 nút Đóng/modal** — không đặt đồng thời × trên title + nút Đóng toolbar + nút Đóng trong body.

---

## 5. `nts-screen-header` — toolbar đầu màn phân tích

Component: `uk.vue/src/main/webapp/vue-ui/src/vue/layout/NtsScreenHeader.vue`. Đăng ký trong `vue-ui/src/vue/components/registry.ts` (cùng cơ chế `nts-chart`).

Chuẩn hoá pattern đã lặp tay ở 16 màn (`CFN/001/a-005/010/011`, `APA/001/a-003`, `DAT/001/a-004/102`, `form/002`): period badge + nút Export + nút "?"-giải thích + link nguồn dữ liệu + deep-link chéo màn.

```vue
<nts-screen-header
    period-value="2026-Q2"
    export-text="Xuất Excel"
    explain-text="? Khấu hao"
    data-source-text="Mở nguồn dữ liệu (DATA-02)"
    deep-link-text="→ Thuê vs Mua tài sản mới (CFO-04)"
    @export="() => vm.exportExcel()"
    @toggle-explain="() => vm.toggleExplain()"
    @data-source="() => vm.goToDataSource()"
    @deep-link="() => vm.goToCfo004()"
/>
```

Props (đều optional — không truyền thì phần tương ứng không render): `periodLabel` (mặc định "Kỳ phân tích (asOf)"), `periodValue`, `exportText`, `explainText`, `dataSourceText`, `deepLinkText`.

Slot mở rộng (thêm 2026-08-04 khi migrate `APA/001/a`, `APA/002/a`, `DAT/003/a`, `DAT/004/a` — không phải màn nào cũng khớp thẳng vào 6 prop chuẩn):
- `#period` — thay hẳn khối period-badge mặc định, dùng khi 1 màn cần **control sống** (vd. `nts-date-picker` cho phép đổi ngày) thay vì badge chỉ đọc.
- `#badges` — render ngay sau period, trước `#fields` — dùng cho badge trạng thái phụ (vd. "Mode: RANGE 24M", badge "Đã chốt"/"Nháp").
- `#fields` (đã có từ đầu) — nút/control tuỳ biến xuất hiện **trước** 4 nút chuẩn (Export/Explain/DataSource/DeepLink).
- Slot mặc định (đã có từ đầu) — nút thêm xuất hiện **sau** deep-link, khi 1 màn cần >1 deep-link.

**Trạng thái áp dụng thật (2026-08-04):** đã migrate `CFN/001/a`, `CFN/002/a`, `CFN/003/a`, `cfo/010`, `cfo/011`, `APA/001/a`, `APA/002/a`, `apar/003`, `cfo/005`, `DAT/003/a`, `DAT/004/a` (11/16 màn — `CFN/001/a-003` chỉ dùng phần nút hành động, phần chọn tab tách sang `nts-tab-panel` ở mục 3). `CFN/004/a` bỏ hẳn header (không còn nút nào ngoài tab). 4 màn `DAT/001/a`, `DAT/002/a`, `DAT/102/a`, `form/002` không khớp pattern nào, giữ nguyên.

---

## 6. `formatMoneyCompact` — tiền rút gọn tỷ/triệu/nghìn

`uk.vue/src/main/webapp/vue-ui/src/number/format-money-compact.ts`, export từ `vue-ui/src/number/index.ts` cùng chỗ với `formatNumber` đã có.

```ts
// import public, đúng convention thật (xác nhận qua ts-config path "nts.uk.vue.web" → vue-ui/src/index.ts)
import {formatMoneyCompact} from 'nts.uk.vue.web';

formatMoneyCompact(1_234_000_000); // "1,2 tỷ ₫"
formatMoneyCompact(4_500_000);     // "4,5 triệu ₫"
formatMoneyCompact(12_000);        // "12 nghìn ₫"
formatMoneyCompact(999);           // "999 ₫"
formatMoneyCompact(2_000_000, {unit: ' USD'}); // đơn vị khác ₫ — override qua option
```

**Khi nào dùng cái nào:**

| Hàm | Dùng khi |
|---|---|
| `formatMoneyCompact` | KPI card, tiêu đề, nơi cần đọc nhanh 1 con số lớn (làm tròn theo bậc, mất độ chính xác) |
| `formatNumber` (đã có) / `toLocaleString('vi-VN')` | Ô bảng, nơi cần giá trị chính xác đầy đủ chữ số |

**Trạng thái áp dụng thật (2026-08-04):** đã áp `formatMoneyCompact` cho **toàn bộ giá trị KPI card tiền tệ** ở 13 màn: `CAS/001/a` (4 card), `cf/004` (1 card, unit USD), `CFN/001/a`, `CFN/003/a` (4 card), `cfo/006` (2 card), `cfo/008` (2 card), `cfo/009` (3 card), `cfo/010` (2 card), `APA/001/a`, `APA/002/a` (3 card), `apar/003`, `DAT/005/a` (3 card). Quy tắc đã áp nhất quán: **chỉ đổi giá trị `app-metric-card`**, giữ nguyên toàn bộ giá trị `<td>` trong bảng chi tiết (cần chính xác đầy đủ chữ số, không rút gọn).

**Cố ý bỏ qua** (không phải sót): tỷ giá/giá per-share (`cf/004` tỷ giá tham chiếu ₫/USD, `cfo/009` giá tham chiếu P0 ₫/CP — rate/đơn giá, rút gọn sẽ sai ngữ nghĩa); số liệu tuân thủ pháp lý ở `CFN/101/a` (trần lãi vay NĐ132 — cần chính xác tuyệt đối, không rút gọn); giá trị echo lại input vừa nhập (`cfo/008` S0). Các màn đã tự có helper compact riêng từ trước (`formatTy` ở `CFN/003/a`/`CFN/004/a`/`cfo/005`) **giữ nguyên, chưa hợp nhất** về `formatMoneyCompact` chung — cùng đạt mục tiêu "đọc nhanh" nhưng qua 2 con đường khác nhau; hợp nhất là việc dọn dẹp nhỏ, không phải bug, để lại cho lần sau.

---

## 7. Ghi rủi ro regression (thay cho `risk-matrix.md`)

`risk-matrix.md` trong repo này tồn tại **theo từng màn** (`.claude/projects/financial-app/screens/{screenId}/risk-matrix.md`), không có bản chung cho hạ tầng `vue-ui`/`screen-runtime`. Foundation (mục 1, 4, 6-hàm) là thuần cộng thêm — rủi ro 0. Track migrate thật (mục 2/3/5/6-áp dụng) đã đổi markup/`.vm.ts` của ~20 màn — đã xác minh từng màn qua dev server thật (không chỉ đọc code): tất cả 43 route main screen trả 200, 0 lỗi/cảnh báo console (Playwright, 2026-08-04), tab-switch thật hoạt động đúng (click thật, không chỉ đếm phần tử), chart 50/50 render đúng tỷ lệ, KPI card hiển thị đúng số rút gọn. Test 6/6 case `formatMoneyCompact` pass qua smoke script thủ công (esbuild bundle + node, không qua runner broken — xem dưới).

**Runner `run-ui-tests.cjs`/`number.test.ts` đang lỗi từ trước** (49/53 file `ERR_MODULE_NOT_FOUND`, xác nhận qua git-stash so sánh baseline — không phải do các thay đổi ở đây) — không dùng được làm gate tự động cho tới khi có task riêng sửa runner này. Test case cho `formatMoneyCompact` đã thêm vào `number.test.ts` (7 case) — sẽ chạy được ngay khi runner được sửa.

**Bonus fix ngoài phạm vi Kinjiro** (phát hiện khi kiểm chứng, cùng loại lỗi với `NtsChart` đã sửa trước đó): `NtsSlider.vue` tồn tại nhưng chưa từng đăng ký trong `registry.ts` — vỡ ở `CFN/003/a`/`CFN/004/a` (dùng `<nts-slider>`). Đã đăng ký theo đúng pattern hiện có; đã quét toàn bộ `vue-ui/src/vue/**/*.vue` đối chiếu `registry.ts`, xác nhận không còn component top-level nào khác bị thiếu (phần còn sót đều là sub-component nội bộ của `NtsTGrid`/`NtsComboBox`/`NtsTreeView`, không cần đăng ký global).

---

## 8. Việc chưa làm — không thuộc phạm vi lần port này

- Migrate phần còn lại của 55 màn (chưa dùng `nts-screen-header`/`app-pair-layout`/`formatMoneyCompact` vì không khớp pattern rõ, xem trạng thái áp dụng ở mục 2/5/6) — cần BA riêng nếu muốn ép vào, không nên ép cho đủ số.
- Bậc spacing lẻ (4/6/10/14/20px, ~96 khai báo `gap:`) chưa tokenize — xem lý do ở mục 1.
- Hợp nhất `formatTy` (helper compact cục bộ ở `CFN/003/a`/`CFN/004/a`/`cfo/005`) về `formatMoneyCompact` chung — dọn dẹp nhỏ, không phải bug.
- `NtsTGrid` chưa được dùng ở `CFN/001/a`, `cfo/010`, `apar/003` (đang viết `<table>` tay dù `NtsTGrid` đã hỗ trợ freeze/pin/subtotal) — không liên quan Kinjiro, cần audit riêng.
- Không có thang z-index nào trong app thật (toàn số rải rác: 10005, 120050, 90012...) — Kinjiro cũng không có SSOT để port, cần thiết kế mới từ đầu.
- Không có SSOT màu/theme cho `NtsChart`/ECharts — mỗi màn tự viết `EChartsOption` từ đầu, có đoạn boilerplate lặp lại (`grid:{left:64,...}`) — Kinjiro cũng không có theme SSOT (màu hardcode tay trong JS mockup) nên không có gì để port, đây sẽ là việc thiết kế mới.
- Hai lớp token song song (`$hr-*` SCSS cũ vs `--uk-app-*` CSS runtime) — patch này chỉ làm việc trong lớp runtime, không gộp 2 lớp.
