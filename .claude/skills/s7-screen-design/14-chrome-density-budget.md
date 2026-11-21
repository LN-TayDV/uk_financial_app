# 14 — Chrome density budget (world → UK pixel rules)

> **PHASE:** Seal 2026-08-02 — FIRDE Knowledge (Carbon · Primer · Pajamas · Spectrum · Fiori · desk) → Decision.  
> **Scope:** Chrome trước primary pane (Area · criteria · KPI strip · alert) trên màn `uk.fn/**/view/**`.  
> **Conflict:** `00` thắng shell/dialog · `11` thắng spacing scale & L0 heights · `13` thắng archetype · **file này thắng chrome budget + KPI pack + density cascade**.  
> **Không trùng:** không lặp bảng `--uk-space-*` / L0 30px / R-fin-L-* đầy đủ — chỉ pointer + rule mới.  
> **Component:** chỉ `app-page-layout` · `app-inquiry-layout` · `app-metric-strip-layout` · `app-metric-card` · `#actions` · host chart/split đã có.

---

## 0. Evidence (phương pháp — không port CSS)

| Hệ | Lấy gì | Cấm |
|----|--------|-----|
| Carbon Layout context | `density` cascade condensed→padding 8 vs 16 | Import Carbon |
| Primer stack/control density | condensed \| normal \| spacious theo vai trò | — |
| GitLab Pajamas | Proximity; 12px = control pad | — |
| Spectrum | density ≠ scale (desktop/mobile) | Material 48 touch lên desk |
| Fiori Dynamic Page | Header collapse · chrome co | Copy DynamicPage LESS |
| Stripe / Bloomberg | Strip KPI · context trước canvas | FAB · toolbar-2 · chrome đen |

UK scale đã khớp Carbon (`11` §1). Gap là **budget chiều cao chrome** + **pack KPI** + **cascade**.

---

## 1. R-chrome-* (bắt buộc)

### R-chrome-01 — Budget chiều cao chrome (blotter / inquiry / DATA tabbed)

Archetype **L-02 / L-04 / L-05 (DATA)** · **L-04 APAR/CF inquiry**: vùng trước primary pane (sau Area) nên gói trong **một** khối criteria (filter ± KPI), không xếp 2–3 card full-width độc lập.

| Thành phần | Mục tiêu px (token) |
|------------|---------------------|
| Criteria head | ~28–32 (`padding` 6–8) |
| Criteria body | pad `space-3` / `space-4` |
| KPI compact row | ~36–48 (không `min-height: 72`) |

Area/`#actions` thuộc shell `00` — không đếm vào “criteria card” nhưng không nhân bản CTA dưới grid.

### R-chrome-02 — ≤3 KPI → pack compact

- `app-metric-strip-layout density="compact"` (flex pack, không `columns=2|3` stretch).  
- Card: max-width ~260 · value **16px** · pad `space-2`/`space-4` · `min-height: 0`.  
- **Ưu tiên** đặt strip **trong** `#criteria` của inquiry compact.

### R-chrome-03 — 4–7 KPI → một strip wrap

- Một `app-metric-strip-layout density="compact"`.  
- **Cấm** hai strip xếp dọc (AP-chrome-02).

### R-chrome-04 — Pulse (L-01 HOME) = default

- `density="default"` (hoặc không truyền).  
- KPI value **18–20px** · card min-height **56–72**.  
- **Cấm** ép Pulse sang compact chỉ vì “cho đồng bộ”.

### R-chrome-05 — Chart phụ

- Host: `.uk-app-chart-host` · `--uk-app-chart-min-height` ≥ **200**.  
- Split: `--uk-app-split-min-height` ≥ **280** khi bảng‖chart.  
- Chart không thay filter SoT (R-fin-IX-07). SPEC “chart N/A trên DATA” → insight ở CF.

### R-chrome-06 — Một kênh trạng thái

Cùng sự kiện (stale / vượt ngưỡng): **một** trong {KPI delta · badge · `#alert`/notification}.  
Mở rộng `11` R-compose-05 — không nhân 3 nơi.

### R-chrome-07 — Criteria thưa = một khối

≤4 control filter: filter + KPI compact **cùng** `#criteria` · `app-inquiry-layout density="compact"`.  
Không: inquiry card rồi metric strip card full-bleed bên dưới.

### R-chrome-08 — Density cascade

1. `app-page-layout density="compact"` → class `uk-app-page--density-compact` cascade style strip/inquiry/card con (SCSS shared).  
2. Con vẫn được set `density="compact"` tường minh (Coder).  
3. HOME Pulse: **không** set page `density=compact`.  
4. L0 control heights (`11` R-density-01) **không** đổi theo density — chỉ padding/pack.

### R-chrome-09 — Primary pane: cao theo row, không nở theo cha

Chrome gọn chỉ có nghĩa khi pane chính cũng **đo được**:

- Grid: `rows × 30px`, `rows = clamp(số dòng, 10, 15)` — nhiều dữ liệu thì nhịp **12…15 row**, ít dòng dừng ở **sàn 10 row** (300px). Chi tiết: `00` R-table-06.
- **Cấm** khung grid lấy `clientHeight` thẻ cha làm chiều cao (khoảng trắng chết dưới hàng cuối) — host `.uk-app-grid-host` để `flex: 0 1 auto`.
- Giãn cột (`stretch: 'fill'`) là **opt-in**, chỉ cho cặp bảng‖chart trong split.

---

## 2. Archetype × density (bổ sung 13)

| Archetype | Page / inquiry density | Metric strip |
|-----------|------------------------|--------------|
| L-01 Pulse | `default` | `default` |
| L-02 Blotter | `compact` | `compact` nếu có KPI |
| L-03 Master–detail | `compact` nếu inquiry | — |
| L-04 Inquiry | `compact` | `compact` trong criteria |
| L-05 Tabbed DATA | `compact` | `compact` trong criteria |
| L-06 Analytical / CFO tab | `compact` strip trong tab | `compact` |
| L-07 Compare | theo BA | — |
| L-08 Report | toolbar gọn | — |
| L-09 Approval | `default` / thoáng | — |
| L-10 Settings | `default` | — |
| L-11 Workspace | hub | — |
| L-12 Wizard | wizard SoT | — |

---

## 3. AP-chrome (anti-pattern)

| ID | Sai | Đúng |
|----|-----|------|
| **AP-chrome-01** | `:columns="2\|3"` stretch full + card `min-height: 72` trên DATA/APAR | `density="compact"` pack |
| **AP-chrome-02** | Hai `app-metric-strip-layout` chồng dọc | Một strip wrap |
| **AP-chrome-03** | Banner + badge + KPI delta cùng 1 stale | Một kênh (R-chrome-06) |
| **AP-chrome-04** | HOME Pulse `density=compact` | `default` (R-chrome-04) |
| **AP-chrome-05** | Raw px spacing trùng token trong `view/**/*.css` | `--uk-space-*` (`11`) |
| **AP-chrome-06** | Bảng 4 dòng nhưng khung kéo dài hết vùng cha | `rows × 30`, sàn 10 row (R-chrome-09) |

---

## 4. Coder checklist (30 giây)

- [ ] Archetype 13 → density matrix §2 ở đây  
- [ ] ≤3 KPI → compact trong criteria  
- [ ] Không 2 strip dọc  
- [ ] Pulse không compact  
- [ ] Duyệt AP-chrome-01/02/06 thủ công (không còn script audit tự động — xem §5)

---

## 5. Audit

> **Công cụ audit đã loại bỏ (2026-10-27).** `npm run audit:chrome-density` và
> `python .claude/fn-sceen/vue-ui-components/_tools/audit_chrome_density.py` không còn tồn tại:
> `uk.vue` là project Gradle (không có `package.json`), và script `_tools/audit_chrome_density.py`
> đã biến mất khỏi checkout (trước đây thuộc `.claude/fn-sceen/`, nay đã xóa). Chạy thủ công:

Duyệt AP-chrome theo §3, ưu tiên:

- **P0** — AP-chrome-01 trên path `view/data/**`, `view/apar/**`: `app-metric-strip-layout` có
  `:columns=` mà thiếu `density="compact"`.
- **P1** — AP-chrome-02: hai `app-metric-strip-layout` mở liên tiếp trong cùng file template.

```text
# tìm nhanh (thủ công, thay script đã xóa)
grep -rn 'app-metric-strip-layout' uk.fn/**/view/data uk.fn/**/view/apar
grep -rn ':columns=' uk.fn/**/view/data uk.fn/**/view/apar
```

---

## 6. Liên kết

| Artifact | Path |
|----------|------|
| Spacing / L0 | [11](11-spatial-density-contract.md) |
| Archetype | [13](13-financial-layout-systems-library.md) |
| External GAP | [08](08-external-refs-gap-map.md) |
| Viz tone | [07](07-financial-dashboard-visual-patterns.md) |
| FIRDE | [`../ba-prototype/research/financial-layout-systems-firde.md`](../ba-prototype/research/financial-layout-systems-firde.md) |
| Skill | `Skill(fn-ui-stack)` |

---

## CHANGELOG

| Ngày | Thay đổi |
|------|----------|
| 2026-08-02 | **R-chrome-09 / AP-chrome-06** — khung grid cao theo row (sàn 10 · trần 15), bỏ nở đầy vùng cha; `stretch: 'fill'` thành opt-in |
| 2026-08-02 | **Seal v1** — R-chrome-01…08 · AP-chrome-01…05 · matrix density · cascade page · audit tool |
