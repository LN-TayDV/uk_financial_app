# 10 — Fill-width layout (bảng không co / khoảng trắng phải)

> **PHASE:** `FILL_WIDTH_FE`  
> **Conflict:** `00` thắng hành vi shell · `09` thắng chọn tag · **file này thắng chiều rộng page/grid**  
> **GOLD_BUG:** `DAT/005/a/a` — `max-width=1080` + `nts-grid-list` không `width` → shrink cột  
> **SSOT code:** `AppPageLayout.vue` · `uk-app-components.scss` (`.uk-app-page` max-width) · `NtsGridList.vue` · `gtt-shell-size.ts`  
> **Skill:** `fn-screen-shell` + `fn-component-selection` · Rule: `.claude/rules/fn-fill-width.mdc`

---

## 0. Nguyên nhân (A)+(B)

| # | Nguyên nhân | Evidence |
|---|-------------|---------|
| A | `app-page-layout` `:max-width` ≤1080–1400 trên màn grid | `--uk-app-page-max-width`; default prop **960** |
| B | `nts-grid-list` / grid không `width` → shell = **tổng width cột** (shrink) | `NtsGridList` `gridListWidth` khi `props.width == null` |
| B′ | `width="100%"` cũ bị `parseInt` → **100px** | Fixed: `isRelativeCssSize` + ResizeObserver measure |

---

## 1. Decision (family → max-width)

```
Màn có grid chính / table-chart / master-detail list rộng / dashboard có grid?
├─ YES → align="start" + :max-width="2400"   (R-fill-01)
└─ NO  (form SYS / setting thuần)
       → 560–960 OK — không nới 2400
```

Grid body: luôn `width="100%"` (R-fill-02). Wrapper panel: `width:100%; min-width:0; overflow:auto`.

---

## 2. Rules R-fill-*

### R-fill-01 — Page family
- `table` | `table-chart` | master-detail list rộng | dashboard có grid → `align="start"` + `:max-width="2400"`.
- Form setting thuần (SYS / field form không grid) → 560–960 OK (ADR nếu lệch).
- **Cấm** max-width `< 1800` trên màn có grid chính (trừ ADR form-only nhầm gắn grid phụ nhỏ).

### R-fill-02 — Grid fill
- Mọi `nts-grid-list` / `nts-grid` / `nts-t-grid` trên body: `width="100%"` (hoặc `options.width: '100%'`).
- Wrapper: `width:100%; min-width:0; overflow:auto` (class `*-a-panel` / `*-a-table-fill`).
- Platform: `%` không parse px; measure `clientWidth` để cột cuối stretch.

### R-fill-03 — Column
- Không để mọi cột width cố định nhỏ → tổng << container; ít nhất 1 cột flex / last stretch (GridList fill) hoặc chia `%`.
- Số/tiền: `formatter` + `fmt*`.

### R-fill-04 — Height
- Grid chính: fill pane (`flex`/`min-height`) — **không** chỉ `height="260"` nếu còn nửa màn trống dọc (trừ preview phụ / chart phụ).

### R-fill-05 — HTML table
- Prefer `nts-grid` / `nts-t-grid` (09). Nếu tạm `<table>` (ADR): `width:100%` + `fmt*`.

---

## 3. Anti-patterns

| ID | Anti |
|----|------|
| AP-fill-01 | `max-width` 1080/1200 trên màn grid (vd DATA-005) |
| AP-fill-02 | `nts-grid-list` không `width` → shrink |
| AP-fill-03 | Cột sum cố định << pane |
| AP-fill-04 | `height="260"` cứng trên grid chính còn trống dọc |
| AP-fill-05 | `<table>` nghiệp vụ không `width:100%` |
| AP-fill-06 | Nới max-width form SYS không có grid |

---

## 4. Mẫu copy-paste

```vue
<app-page-layout align="start" :max-width="2400" class="data005-a-page" …>
  <div class="data005-a-panel">
    <nts-grid-list
      width="100%"
      :columns="…"
      :data-source="…"
      primary-key="id"
    />
  </div>
</app-page-layout>
```

```css
.data005-a-page { display:flex; flex-direction:column; gap:12px; width:100%; min-width:0; }
.data005-a-panel { width:100%; min-width:0; overflow:auto; flex:1 1 auto; min-height:280px; }
```

---

## 5. Checklist coder

- [ ] Family đúng R-fill-01 (grid→2400; form SYS giữ hẹp)
- [ ] Mọi grid body có `width="100%"`
- [ ] Panel fill CSS
- [ ] Grid chính không `height` cứng nhỏ nếu còn trống dọc
- [ ] Table tạm: `width:100%`
- [ ] Không phá `#actions` / tabs / `#alert`

---

## 6. Verify

```bash
# thiếu width trên nts-grid-list trong view
rg -n "nts-grid-list" uk.fn/**/view -g "*.vue" -A6 | rg -v "width"
# max-width hẹp trên màn grid — xem audit_fill_width.py
```
