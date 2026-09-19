# fn-home-001 — FE map (View → ScreenModel → mock data)

> **Coder FE** đọc cùng `workflow-coder-map.md`. Chưa có BE — không có mục "→ BE" thật ở đây.
> Component catalog: [`vue-ui-components/README.md`](../../../../fn-sceen/vue-ui-components/README.md)

---

## 1. Cấu trúc FE

| Thành phần | Path |
|------------|------|
| View (shell) | `uk.fn/fn.web/nts.uk.fn.web/src/main/webapp/view/home/001/a/index.vue` |
| ScreenModel (VM) | `uk.fn/fn.web/nts.uk.fn.web/src/main/webapp/view/home/001/a/home001.a.vm.ts` |
| Style | `uk.fn/fn.web/nts.uk.fn.web/src/main/webapp/view/home/001/a/home001.a.style.css` |
| Component dùng chung | `uk.vue/src/main/webapp/screen-runtime/src/layout/{AppDashboardLayout,AppDashboardTile,AppMetricStripLayout,AppMetricCard}.vue` |
| Mock data | Hard-code trong VM, tái tạo từ 5 màn nguồn đã bootstrap (xem business-analysis.md §1.2) |

## 2. Layout / component tái dùng (tra catalog trước khi code)

| Vùng UI (SPEC HOME-00) | Component/layout dùng |
|-------------------------|---------------------------|
| Khung màn tổng thể | `app-dashboard-layout` (`financial-layout-guide.ts` id `summary`) — pattern `fov001/a/index.vue` |
| Header (kỳ hiện tại + trạng thái chốt số) | slot `#header` của `app-dashboard-layout` |
| Hero 3 việc ưu tiên | `app-dashboard-tile` (span 4) + card grid tự viết (đơn giản, không có sẵn component 3-card hero) |
| Operating Pulse (4 thẻ) | `app-dashboard-tile` + `app-metric-strip-layout` + `app-metric-card` (pattern `fov001/a/index.vue` mục "5 đèn tín hiệu") |
| Risk Radar R1–R4 | `app-dashboard-tile` + card grid tự viết (lamp tone `ok`/`warn`/`danger`, theo tone SSOT `07-financial-dashboard-visual-patterns.md`) |
| G0 teaser | `app-dashboard-tile` + block text đơn giản |
| Plan vs Actual mỏng | `app-dashboard-tile` + bảng HTML thường (`app-fin-table` pattern, không cần grid nặng vì chỉ 3 dòng minh hoạ) |
| Input Hub readiness | `app-dashboard-tile` + button list (pattern `hub-pack` cũ của SPA, viết lại bằng `<button>` HTML, không dùng thẻ `<a href="#...">`) |

## 3. Luồng theo thao tác (OP)

### OP-01 — Load màn

```mermaid
flowchart LR
  P[index.vue] --> V[home001.a.vm.ts]
  V --> M[Mock priorities/pulseCards/riskRadar/planVsActual/inputHubPacks]
```

| Bước | File | Method | Ghi chú |
|------|------|---------------------|---------|
| 1 | `index.vue` | `getModel('HOME001_A')` | Khởi tạo VM |
| 2 | `home001.a.vm.ts` | class field init (`priorities`, `pulseCards`, …) | Set mock data tái tạo, không gọi API |

### OP-02/03/04 — Điều hướng (thẻ Pulse / nút Hero-Radar / pack Input Hub)

| Bước | File | Method | Ghi chú |
|------|------|---------------------|---------|
| 1 | `index.vue` | `@click="() => vm.goTo(item.targetScreenId)"` | Dùng chung 1 method cho cả 3 khu vực |
| 2 | `home001.a.vm.ts` | `goTo(screenId)` | Guard `undefined` → no-op; có giá trị → `navigateToScreenId` thật |

---

## 4. Header PG & config đặc biệt

N/A — chưa có API thật.

## 5. Download / Blob

N/A — màn này không có action xuất file.

## 6. Message & redirect

| Case | FE behavior |
|------|-------------|
| R4 (APAR)/G0 (macro) chưa bootstrap | Nút `disabled`, `title="Module chưa bootstrap — no-op"`, KHÔNG gọi `navigateToScreenId` |
| Bấm thẻ/nút có `targetScreenId` hợp lệ | `navigateToScreenId('CFO001_A' \| 'CFO002_A' \| 'CF002_A' \| 'DATA001_A' \| 'GOV001_A')` thật |
