# fn-siif-001 — FE map (View → ScreenModel → mock data)

> **Coder FE** đọc cùng `workflow-coder-map.md`. Chưa có BE — không có mục "→ BE" thật ở đây.
> Component catalog: [`vue-ui-components/README.md`](../../../../fn-sceen/vue-ui-components/README.md)

---

## 1. Cấu trúc FE

| Thành phần | Path |
|------------|------|
| View (shell) | `uk.fn/fn.web/nts.uk.fn.web/src/main/webapp/view/siif/001/a/index.vue` |
| ScreenModel (VM) | `uk.fn/fn.web/nts.uk.fn.web/src/main/webapp/view/siif/001/a/siif001.a.vm.ts` |
| Style | `uk.fn/fn.web/nts.uk.fn.web/src/main/webapp/view/siif/001/a/siif001.a.style.css` |
| Component dùng chung | `uk.vue/src/main/webapp/screen-runtime/src/layout/{AppDashboardLayout,AppDashboardTile,AppMetricStripLayout,AppMetricCard}.vue`, `nts-combo-box`, `nts-chart` |
| Mock data | Hard-code trong VM, port nguyên văn từ `fn-screen/spa/MAIN-SIIF-00/index.html` |

## 2. Layout / component tái dùng (tra catalog trước khi code)

| Vùng UI (SPEC MAIN-SIIF-00) | Component/layout dùng |
|-------------------------|---------------------------|
| Khung màn tổng thể | `app-dashboard-layout` — pattern `gov001/a/index.vue`/`home001/a/index.vue` |
| Header (tên DN + badge Prototype thăm dò) | slot `#header` của `app-dashboard-layout` |
| Chọn hồ sơ phân tích (3 dropdown) | `nts-combo-box` × 3 (pattern `cf002/a/index.vue` toolbar) |
| Biến nút cổ chai (chart 8 quý) | `app-dashboard-tile` + `nts-chart` (pattern `cfo001/a/index.vue` `weekChartOption`) |
| 5 lớp rủi ro | `app-dashboard-tile` (span 4) + card grid tự viết (5 cột, mỗi card ghi `combineType` — không có sẵn component "layer card không cộng dồn") |
| Chuỗi nhân quả đang active | `app-dashboard-tile` + list tự viết, icon 🔶/🔷 dùng `title` attribute làm tooltip (giống pattern mock `index.html`) |
| 5 lối vào quyết định + nút cấu hình | `app-dashboard-tile` + button card grid (pattern `decision-card` trong mock `index.html`, viết lại bằng `<button>`) |

## 3. Luồng theo thao tác (OP)

### OP-01 — Load màn

```mermaid
flowchart LR
  P[index.vue] --> V[siif001.a.vm.ts]
  V --> M[Mock COUNTRIES_DATA/PROJECT_EMPHASIS/HORIZON_EMPHASIS/CHAIN_META]
```

| Bước | File | Method | Ghi chú |
|------|------|---------------------|---------|
| 1 | `index.vue` | `getModel('SIIF001_A')` | Khởi tạo VM |
| 2 | `siif001.a.vm.ts` | class field init (`hoSoQuocGia='ID'`, …) | Set mock data mặc định, không gọi API |

### OP-02 — Đổi dropdown hồ sơ

| Bước | File | Method | Ghi chú |
|------|------|---------------------|---------|
| 1 | `index.vue` | `v-model="vm.hoSoQuocGia"` (tương tự cho 2 dropdown còn lại) trên `nts-combo-box` | 2-way binding |
| 2 | `siif001.a.vm.ts` | `bottleneckSeries`/`layers`/`activeChains`/`bitNote` (computed) | Tự động re-derive khi ref đổi — **rule 5 bắt buộc**, không cần method riêng để "Apply" |

### OP-04 — Điều hướng (5 card quyết định + nút cấu hình)

| Bước | File | Method | Ghi chú |
|------|------|---------------------|---------|
| 1 | `index.vue` | `@click="() => vm.goTo('SIIF001_A')"` (…tương tự SIIF002_A…005_A, SIIFSET001_A) | Dùng chung 1 method |
| 2 | `siif001.a.vm.ts` | `goTo(screenId)` | Luôn no-op hiện tại — 6 màn đích chưa bootstrap |

---

## 4. Header PG & config đặc biệt

N/A — chưa có API thật.

## 5. Download / Blob

N/A — màn này không có action xuất file.

## 6. Message & redirect

| Case | FE behavior |
|------|-------------|
| Bấm 1 trong 5 card quyết định / nút cấu hình | No-op — toast ngắn "Màn … chưa dựng" (giống pattern `toast()` của mock `index.html`) hoặc disable tuỳ Coder chọn, miễn không throw lỗi runtime |
| Hover nhãn 🔶/🔷 | `title` attribute hiển thị tooltip giải thích trạng thái giả thuyết/định nghĩa kế toán |
