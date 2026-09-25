# Layout archetype & chrome budget

> Nguồn: `slash/fn-financial-layout.md` + `principles/audits/screen-type-map.md`.
> Canonical rule: [`../RULES.md`](../RULES.md) §2, §4.

> SoT: `.claude/archive/fn-screen/vue-ui-components/13-financial-layout-systems-library.md` · `14-chrome-density-budget.md`

---

## 1. Khi nào

- Màn mới / đại tu bố cục
- Không rõ dùng master-detail, tab, dashboard, hay inquiry
- Muốn lấy pattern ngoài (Bloomberg / FactSet / OpenBB / Stripe) mà không phá UK shell
- KPI strip / inquiry "tốn chiều cao" → densify theo chrome budget

---

## 2. Quy trình

1. Đọc SoT `13` §1.4 (P-fin) + §2 (R-fin-L-\*) + §2.1 density + §5.4 decision tree
2. Đọc `14` R-chrome (≤3 KPI pack · không 2 strip · Pulse default)
3. Chọn **đúng 1** archetype — ghi `/** R-fin-L-0x … */` đầu `index.vue`
4. `app-page-layout density` theo matrix · inquiry/strip `compact` khi blotter
5. Atom/molecule theo [`ui-stack.md`](./ui-stack.md) + interaction
6. Gap (saved view, 3-level tabs, column drawer…) → **ADR** — cấm port chrome

---

## 3. Archetype (R-fin-L)

| Mã | Archetype | Dùng khi | Density |
|-----|-----------|----------|---------|
| R-fin-L-01 | **Decision dashboard** | S1 — quyết định vị thế | D1–D2 |
| R-fin-L-02 | **Analytical dashboard** | S2 — khám phá quan hệ | D2 |
| R-fin-L-03 | **Operational** | S3 — chạy việc hằng ngày | D3 |
| R-fin-L-04 | **Table-first** | S4/S10 — tìm/so sánh/audit dòng | D4 |
| R-fin-L-05 | **Master-detail** | S6 — một object đào sâu | D3–D4 |
| R-fin-L-06 | **Compare** | S7 — so sánh phương án | D2 |
| R-fin-L-07 | **Scenario** | S8 — what-if | D2 |
| R-fin-L-08 | **Workflow / wizard** | S9 — nhiều bước | D3 |
| R-fin-L-09 | **Entry / form** | S5 — nhập hàng loạt | D3–D4 |
| R-fin-L-10 | **Config (set-modal)** | S11 | D3 |
| R-fin-L-11 | **Search-selection** | S12 — chọn 1/N | D4 |
| R-fin-L-12 | **Hub** | S1 — điểm vào có CTA | D1 |

> Chi tiết định nghĩa: SoT `13`. Số mã ở đây là **nhãn ổn định** — đối chiếu `13` khi dùng.

---

## 4. Chrome budget (`R-chrome`)

| ID | Rule | Cấp |
|----|------|-----|
| IMP-11 (M) | Chọn archetype layout trước khi chọn tag; ghi `/** R-fin-L-0x … */` đầu `index.vue` | M |
| R-chrome-01 | Strip phải `compact` — không phình theo số KPI | M |
| R-chrome-02 | **Cấm** 2 metric strip trên một màn | M |
| R-chrome-03 | Pulse dùng **default density** (ADR-FE-06) | M |
| R-chrome-04 | Khung grid **không** nở đầy vùng cha | M |
| R-chrome-05 | **Cấm** strip cột không `compact` | M |
| R-chrome-06 | Không panel border thừa (xem [`../design/visual-system.md`](../design/visual-system.md) §4) | M |
| R-chrome-09 | Grid `minRows: 10, maxRows: 15` — cao theo row, không theo cha | R |
| — | ≤3 decision KPI pack trên một fold | M |

---

## 5. Component/layout patterns

| ID | Pattern | Ghi chú |
|----|---------|---------|
| `app-page-layout` | Page shell + `#alert` + `#actions` | Mặc định |
| `app-master-detail-layout` | Master ↔ detail | `selectionMode:'row'` |
| `app-pair-layout` | table ‖ chart (2 pane) | Cấm XOR toggle |
| `app-compare-layout` | So sánh nhiều phương án | Filter dùng chung |
| `app-metric-strip-layout` | Hàng metric card | **Cấm** `meta-row` cho decision KPI |
| `app-metric-card` | 1 metric compact | padding ~6–10px, không delta rỗng |
| `uk-app-grid-host` | Host cho `nts-t-grid` | `fillParent` / `stretch:'fill'` |

**Cấm** tự dựng CSS grid trong `view/` khi đã có registered layout (`GRID-004`).

---

## 6. Precedence khi xung đột

```text
LAW.md
  > contract 00 / playbook 00b
  > 12 component-interaction
  > 13 archetype
  > 14 chrome budget
  > 15 component selection (tag)
  > 10 fill-width / 11 tokens
  > catalog names
```

---

## 7. Cấm

- `IMP-12` — Port Launchpad free-float / FAB / toolbar-2
- `IMP-13` — Trộn 2 archetype không có BA
- HTML `<table>` matrix (trừ ADR-FE-07)
- `@keydown` homemade trong `view/`
- `R-chrome-01…06`
- Chrome/Branding Kinjiro

---

## 8. Checklist nhanh

- [ ] `R-fin-L-*` + comment ở đầu `index.vue`
- [ ] Anatomy đúng (actions / alert / strip / panes)
- [ ] Density theo `14` + page/inquiry/strip
- [ ] Grid `minRows: 10, maxRows: 15`
- [ ] `R-fin-IX-*` + interaction rules
- [ ] Gap đã check → ADR nếu cần
- [ ] Đã chạy audit chrome density
