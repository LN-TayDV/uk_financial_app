# fn-apar-003 — FE map (View → ScreenModel → mock data)

> **Coder FE** đọc cùng `workflow-coder-map.md`. Chưa có BE — không có mục "→ BE" thật ở đây.
> Component catalog: [`vue-ui-components/README.md`](../../../../../fn-sceen/vue-ui-components/README.md)

---

## 1. Cấu trúc FE

| Thành phần | Path |
|------------|------|
| View (shell) | `uk.fn/fn.web/nts.uk.fn.web/src/main/webapp/view/apar/003/a/index.vue` |
| ScreenModel (VM) | `uk.fn/fn.web/nts.uk.fn.web/src/main/webapp/view/apar/003/a/apar003.a.vm.ts` |
| Component dùng chung | `uk.vue/src/main/webapp/vue-ui/src/vue/**` |
| Mock data | Hard-code trong VM, 2 kỳ thật khớp `view/data/002/a/data002.a.vm.ts` (sau khi thêm field) |

## 2. Layout / component dự kiến tái dùng (tra catalog trước khi code)

| Vùng UI | Component/layout dự kiến |
|---------|---------------------------|
| Khung màn + toolbar kỳ | `app-dashboard-layout` (header slot), `nts-date-picker` hoặc period-selector giống `data002` tab kỳ |
| KPI strip (Tồn kho/Vòng quay/DIO/ΔQoQ) | `app-metric-strip-layout` + `app-metric-card` — **giống hệt bố cục `apar001` §KPI strip**, không phải thiết kế mới |
| Bảng xu hướng 8 quý | bảng HTML thuần + cột Δ QoQ, badge "Minh hoạ" cho 6 dòng đầu (giống `apar001.a` cột Δ MoM/YoY pattern) |
| Chart xu hướng | `nts-chart` (option ECharts) — line kép Tồn kho (trục trái) + DIO (trục phải), giống `apar001.a` DSO chart |
| Action buttons | `nts-button`/`nts-button-link` theo catalog |

## 3. Luồng theo thao tác (OP)

### OP-01 — Load màn

```mermaid
flowchart LR
  P[index.vue] --> V["apar003.a.vm.ts"]
  V --> M["Mock Tồn kho/GVHB 8 quý (2 thật khớp data002) + tính Turnover/DIO"]
```

| Bước | File | Method (dự kiến) | Ghi chú |
|------|------|---------------------|---------|
| 1 | `index.vue` | `getModel('APAR003_A')` | Khởi tạo VM |
| 2 | `apar003.a.vm.ts` | `mount()` | Set mock data, tính Turnover/DIO live |

---

## 4. Header PG & config đặc biệt

N/A — chưa có API thật.

## 5. Ghi chú điều hướng liên màn

- "Mở nguồn dữ liệu" → `fn-data-002` (đã bootstrap thật) — `navigateToScreenId('DATA002_A')`.
- "→ Xem CCC ở APAR-01" → `fn-apar-001` (đã bootstrap thật) — `navigateToScreenId('APAR001_A')`.

## 6. Message & redirect

| Case | FE behavior |
|------|-------------|
| Empty state (BA §2.6) | Hiện copy theo business-analysis.md §2.6 |
| GVHB = 0 | Hiện "—" cho Vòng quay/DIO, không lỗi/Infinity |
| Điều hướng sang màn khác | `router.push`/`navigateToScreenId` thật vì DATA-02/APAR-01 đã bootstrap |
