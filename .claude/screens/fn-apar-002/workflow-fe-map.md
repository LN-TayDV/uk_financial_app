# fn-apar-002 — FE map (View → ScreenModel → mock data)

> **Coder FE** đọc cùng `workflow-coder-map.md`. Chưa có BE — không có mục "→ BE" thật ở đây.
> Component catalog: [`vue-ui-components/README.md`](../../../../../fn-sceen/vue-ui-components/README.md)

---

## 1. Cấu trúc FE

| Thành phần | Path |
|------------|------|
| View (shell) | `uk.fn/fn.web/nts.uk.fn.web/src/main/webapp/view/apar/002/a/index.vue` |
| ScreenModel (VM) | `uk.fn/fn.web/nts.uk.fn.web/src/main/webapp/view/apar/002/a/apar002.a.vm.ts` |
| Component dùng chung | `uk.vue/src/main/webapp/vue-ui/src/vue/**` |
| Mock data | Hard-code trong VM, khớp `view/data/004/a/data004.a.vm.ts` (AP) và `view/apar/101/a/apar101.a.vm.ts` (%CK sớm) |

## 2. Layout / component dự kiến tái dùng (tra catalog trước khi code)

| Vùng UI (SPEC §4) | Component/layout dự kiến |
|-------------------|---------------------------|
| Khung màn + toolbar asOf/mode | `app-dashboard-layout` (header slot) |
| KPI strip (Tổng AP/DPO/Tiết kiệm CK/Đến hạn 7N) | `app-metric-strip-layout` + `app-metric-card` |
| Chip bucket filter | `nts-button` variant toggle |
| Lịch tuần (5 NCC/schedule) + Grid aging AP | bảng HTML thuần (giống `data004.a`) |
| Bảng DPO 24M | bảng HTML thuần + cột Δ/YoY/CAGR (giống `cfo001.a`) |
| Chart stacked bucket + line DPO | `nts-chart` (option ECharts) |
| Action buttons | `nts-button`/`nts-button-link` theo catalog |

## 3. Luồng theo thao tác (OP)

### OP-01 — Load màn

```mermaid
flowchart LR
  P[index.vue] --> V["apar002.a.vm.ts"]
  V --> M["Mock AP (khớp data004) + DPO 24M + %CK sớm (khớp apar101)"]
```

| Bước | File | Method (dự kiến) | Ghi chú |
|------|------|---------------------|---------|
| 1 | `index.vue` | `getModel('APAR002_A')` | Khởi tạo VM |
| 2 | `apar002.a.vm.ts` | `mount()` | Set mock data, tính dpd/bucket/lịch 7N live |

---

## 4. Header PG & config đặc biệt

N/A — chưa có API thật.

## 5. Ghi chú điều hướng liên màn

- "Mở DATA" → `fn-data-004` (đã bootstrap thật) — `navigateToScreenId('DATA004_A')`.
- "Đưa vào giả định CF-02" → `fn-cf-002` (đã bootstrap thật) — `navigateToScreenId('CF002_A')`.

## 6. Message & redirect

| Case | FE behavior |
|------|-------------|
| Empty state (BA §2.7) | Hiện copy theo SPEC §10 |
| Điều hướng sang màn khác | `navigateToScreenId` thật vì DATA-04/CF-02 đã bootstrap |
