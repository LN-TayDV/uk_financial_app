# fn-cfo-010 — FE map (View → ScreenModel → mock data)

> **Coder FE** đọc cùng `workflow-coder-map.md`. Chưa có BE — không có mục "→ BE" thật ở đây.
> Component catalog: [`vue-ui-components/README.md`](../../../../../fn-sceen/vue-ui-components/README.md)

---

## 1. Cấu trúc FE

| Thành phần | Path |
|------------|------|
| View (shell) | `uk.fn/fn.web/nts.uk.fn.web/src/main/webapp/view/cfo/010/a/index.vue` |
| ScreenModel (VM) | `uk.fn/fn.web/nts.uk.fn.web/src/main/webapp/view/cfo/010/a/cfo010.a.vm.ts` |
| Component dùng chung | `uk.vue/src/main/webapp/vue-ui/src/vue/**` |
| Mock data | Hard-code trong VM, 2 kỳ thật khớp `view/data/002/a/data002.a.vm.ts` (sau khi thêm field) |

## 2. Layout / component dự kiến tái dùng (tra catalog trước khi code)

| Vùng UI | Component/layout dự kiến |
|---------|---------------------------|
| Khung màn + toolbar kỳ | `app-dashboard-layout` (header slot), period-selector giống `data002` tab kỳ |
| KPI strip (CAPEX/Net PP&E/Hệ số tái đầu tư/ΔQoQ) | `app-metric-strip-layout` + `app-metric-card` — giống `apar003` §KPI strip |
| Bảng roll-forward 8 quý (9 cột) | bảng HTML thuần, cột rộng — giống `apar003.a` bảng xu hướng + badge "Minh hoạ"/"Thật" |
| Chart 1 — CAPEX vs Khấu hao | `nts-chart` bar+line combo (giống Excel `CAPEX_CHART` pattern, xem `09-chart-registry.md`) |
| Chart 2 — Gross vs Net PP&E | `nts-chart` area/line kép |
| Action buttons | `nts-button`/`nts-button-link` theo catalog |

## 3. Luồng theo thao tác (OP)

### OP-01 — Load màn

```mermaid
flowchart LR
  P[index.vue] --> V["cfo010.a.vm.ts"]
  V --> M["Mock roll-forward 8 quý (2 thật khớp data002) + tính KPI"]
```

| Bước | File | Method (dự kiến) | Ghi chú |
|------|------|---------------------|---------|
| 1 | `index.vue` | `getModel('CFO010_A')` | Khởi tạo VM |
| 2 | `cfo010.a.vm.ts` | `mount()` | Set mock data, verify roll-forward live |

---

## 4. Header PG & config đặc biệt

N/A — chưa có API thật.

## 5. Ghi chú điều hướng liên màn

- "Mở nguồn dữ liệu" → `fn-data-002` (đã bootstrap thật) — `navigateToScreenId('DATA002_A')`.
- "→ Thuê vs Mua tài sản mới" → `fn-cfo-004` Tab3 (đã bootstrap thật) — `navigateToScreenId('CFO004_A')`.
  **1 chiều — không sửa `cfo004`.**

## 6. Message & redirect

| Case | FE behavior |
|------|-------------|
| Empty state (BA §2.6) | Hiện copy theo business-analysis.md §2.6 |
| Nguyên giá = 0 | Hiện "—" cho % đã khấu hao, không lỗi/Infinity |
| Điều hướng sang màn khác | `router.push`/`navigateToScreenId` thật vì DATA-02/CFO-04 đã bootstrap |
