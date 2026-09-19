# fn-apar-001 — FE map (View → ScreenModel → mock data)

> **Coder FE** đọc cùng `workflow-coder-map.md`. Chưa có BE — không có mục "→ BE" thật ở đây.
> Component catalog: [`vue-ui-components/README.md`](../../../../../fn-sceen/vue-ui-components/README.md)

---

## 1. Cấu trúc FE

| Thành phần | Path |
|------------|------|
| View (shell) | `uk.fn/fn.web/nts.uk.fn.web/src/main/webapp/view/apar/001/a/index.vue` |
| ScreenModel (VM) | `uk.fn/fn.web/nts.uk.fn.web/src/main/webapp/view/apar/001/a/apar001.a.vm.ts` |
| Component dùng chung | `uk.vue/src/main/webapp/vue-ui/src/vue/**` |
| Mock data | Hard-code trong VM, khớp `view/data/004/a/data004.a.vm.ts` (AR) và `view/cfo/007/a/cfo007.a.vm.ts` (DSO kỳ hiện tại) |

## 2. Layout / component dự kiến tái dùng (tra catalog trước khi code)

| Vùng UI (SPEC §4) | Component/layout dự kiến |
|-------------------|---------------------------|
| Khung màn + toolbar asOf/mode | `app-dashboard-layout` (header slot) |
| KPI strip (Tổng PT/tỷ lệ quá hạn/DSO/CCC) | `app-metric-strip-layout` + `app-metric-card` |
| Chip bucket filter | `nts-button` variant toggle (giống `data004`/`data005` tab pattern) |
| Grid aging | bảng HTML thuần (giống `data004.a` — đã có sẵn cột dpd/bucket badge) |
| Bảng DSO 24M | bảng HTML thuần + cột Δ/YoY/CAGR (giống `cfo001.a` pattern) |
| Chart stacked bucket + line DSO | `nts-chart` (option ECharts, giống `data005`/`cfo001`) |
| Action buttons | `nts-button`/`nts-button-link` theo catalog |

## 3. Luồng theo thao tác (OP)

### OP-01 — Load màn

```mermaid
flowchart LR
  P[index.vue] --> V["apar001.a.vm.ts"]
  V --> M["Mock AR (khớp data004) + DSO 24M"]
```

| Bước | File | Method (dự kiến) | Ghi chú |
|------|------|---------------------|---------|
| 1 | `index.vue` | `getModel('APAR001_A')` | Khởi tạo VM |
| 2 | `apar001.a.vm.ts` | `mount()` | Set mock data, tính dpd/bucket live |

---

## 4. Header PG & config đặc biệt

N/A — chưa có API thật.

## 5. Ghi chú điều hướng liên màn

- "Mở nguồn dữ liệu" → `fn-data-004` (đã bootstrap thật) — `navigateToScreenId('DATA004_A')`.
- "→ CF-02 thu" → `fn-cf-002` (đã bootstrap thật) — `navigateToScreenId('CF002_A')`.

## 6. Message & redirect

| Case | FE behavior |
|------|-------------|
| Empty state (BA §2.6) | Hiện copy theo SPEC §10 |
| Điều hướng sang màn khác | `router.push`/`navigateToScreenId` thật vì DATA-04/CF-02 đã bootstrap |
