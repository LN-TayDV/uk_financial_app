# fn-cfo-011 — FE map (View → ScreenModel → mock data)

> **Coder FE** đọc cùng `workflow-coder-map.md`. Chưa có BE — không có mục "→ BE" thật ở đây.
> Component catalog: [`vue-ui-components/README.md`](../../../../../fn-sceen/vue-ui-components/README.md)

---

## 1. Cấu trúc FE

| Thành phần | Path |
|------------|------|
| View (shell) | `uk.fn/fn.web/nts.uk.fn.web/src/main/webapp/view/cfo/011/a/index.vue` |
| ScreenModel (VM) | `uk.fn/fn.web/nts.uk.fn.web/src/main/webapp/view/cfo/011/a/cfo011.a.vm.ts` |
| Component dùng chung | `uk.vue/src/main/webapp/vue-ui/src/vue/**` |
| Mock data | Hard-code trong VM, copy nguyên từ business-analysis.md §2.2/§2.3 (EVIDENCED, không đọc file khác) |

## 2. Layout / component dự kiến tái dùng (tra catalog trước khi code)

| Vùng UI | Component/layout dự kiến |
|---------|---------------------------|
| Khung màn + banner cảnh báo USD/giả định | `app-dashboard-layout`, banner cố định trên đầu màn (giống cảnh báo VB-17 ở `fn-cf-004`) |
| KPI strip (4 card) | `app-metric-strip-layout` + `app-metric-card` |
| Bảng lịch sử gọi vốn (§2.2, 4 dòng) | bảng HTML thuần |
| Bảng Exit scenario + ROI (§2.3, 5 dòng) | bảng HTML thuần, dòng Tổng in đậm |
| Chart — pha loãng sở hữu qua từng vòng | `nts-chart` stacked area/bar (Founder1/Founder2/Investor1/Investor2 % qua Sáng lập→Vòng1→Vòng2) |
| Chart — định giá công ty qua từng vòng | `nts-chart` bar/line ($870,906 → $2,672,187 → $10,333,757 → $25,025,373 giả định) |
| Panel "? Phương pháp Build-up" | inline explain section, giống `apar003`'s "? DIO"/`cfo010`'s "? Khấu hao" pattern |
| Action buttons | `nts-button`/`nts-button-link` theo catalog |

## 3. Luồng theo thao tác (OP)

### OP-01 — Load màn

```mermaid
flowchart LR
  P[index.vue] --> V["cfo011.a.vm.ts"]
  V --> M["Mock 4 vòng gọi vốn + Exit scenario (100% EVIDENCED)"]
```

| Bước | File | Method (dự kiến) | Ghi chú |
|------|------|---------------------|---------|
| 1 | `index.vue` | `getModel('CFO011_A')` | Khởi tạo VM |
| 2 | `cfo011.a.vm.ts` | `mount()` | Set mock data |

---

## 4. Header PG & config đặc biệt

N/A — chưa có API thật.

## 5. Ghi chú điều hướng liên màn

- "→ Xem Cổ tức/Phát hành" → `fn-cfo-009` (đã bootstrap thật) — `navigateToScreenId('CFO009_A')`.
  **1 chiều — không sửa `cfo009`.**

## 6. Message & redirect

| Case | FE behavior |
|------|-------------|
| Empty state (BA §2.8) | Hiện copy theo business-analysis.md §2.8 |
| Banner ngữ cảnh USD/giả định | Cố định, luôn hiển thị (không phải empty-state — là cảnh báo thường trực) |
| Điều hướng sang màn khác | `router.push`/`navigateToScreenId` thật vì CFO-09 đã bootstrap |
