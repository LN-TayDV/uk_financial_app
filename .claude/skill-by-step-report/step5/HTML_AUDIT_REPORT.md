# HTML Mockup Stub — Quality Audit Report

> Date: 2026-01-14
> Scope: 62 existing HTML stubs in `.claude/screens/`
> Reference: `acc-001.html` (canonical gold standard)

---

## 1. Quality Tiers

### Tier 1 — Canonical (2 files)
- `ACC/001/a/acc-001.html`
- `APA/001/a/apa-001.html`

**Characteristics:**
- CSS: `--uk-app-*` design tokens (primary, success, danger, warning, canvas, surface, etc.)
- Domain trace comment block at top of `<style>`
- `data-i18n` + `data-i18n-title` + `data-i18n-aria` attributes on ALL text
- Layer 1: `i18nData = { vi: {...}, en: {...} }` + `i18nGetText()` + `i18nApplyAll()`
- Layer 2: `DomainDataSource` (mock ALGO outputs, research-aligned)
- Layer 3: `ScreenDialogService` (navigateTo, showTooltip, explain)
- Layer 4: `MockService` (thin wrappers, simulated async)
- Layer 5: `ComponentFactory` / `CF` (DOM building helpers)
- `ScreenController` with state machine: `INITIAL → LOADING → LOADED → ERROR`
- ECharts lazy loader with SVG fallback
- Pagination with mock data
- State attribute: `data-state='LOADING'` on app div
- ARIA: `role`, `aria-live`, `aria-label`, `aria-selected`
- Responsive breakpoints at 1024px and 640px

### Tier 2 — Good CSS, no JS architecture (8 files)
- `SYS/101/a/sys-101.html`
- `SYS/102/a/sys-102.html`
- `SYS/103/a/sys-103.html`
- `SYS/104/a/sys-104.html`
- `SYS/105/a/sys-105.html`
- `SYS/106/a/sys-106.html`
- `SYS/107/a/sys-107.html`
- `SET/001/b/set-001b.html`, `SET/001/c/set-001c.html`, `SET/001/d/set-001d.html`

**Characteristics:**
- CSS: `--uk-app-*` design tokens ✅
- Domain trace comment block ❌
- Hardcoded Vietnamese text ❌
- No i18n bundle ❌
- No state machine ❌
- No 5-layer architecture ❌

### Tier 3 — Legacy (52 files)
All remaining files including:
- `ACC/002/a`, `ACC/002/b`, `ACC/002/c`
- `ACC/005/a`
- `APA/002/a`, `APA/003/a`, `APA/101/a`
- `ANL/001/a`, `ANL/002/a`
- `CAS/001/a`, `CAS/002/a`, `CAS/003/a`, `CAS/101/a`, `CAS/102/a`
- `CFN/001/a`, `CFN/002/a`, `CFN/003/a`, `CFN/004/a`, `CFN/101/a`, `CFN/102/a`
- `DAT/001/a`..`DAT/103/a`
- `FRM/001/a`, `FRM/002/a`, `FRM/101/a`, `FRM/102/a`
- `GOV/001/a`
- `HOM/001/a`
- `ORD/001/a`, `ORD/002/a`, `ORD/002/b`
- `PFL/001/a`, `PFL/002/a`
- `SEC/001/a`, `SEC/002/a`
- `TAX/001/a`, `TAX/002/a`
- `TSX/001/a`, `TSX/002/a`, `TSX/003/a`, `TSX/101/a`, `TSX/102/a`
- `UID/001/a`, `UID/002/a`

**Characteristics:**
- CSS: `--primary`, `--bg`, `--text`, etc. (inconsistent naming)
- No domain trace comment ❌
- Hardcoded Vietnamese text everywhere ❌
- No `data-i18n` attributes ❌
- No i18n bundle ❌
- No state machine ❌
- No 5-layer architecture ❌
- Hardcoded data (no DomainDataSource) ❌

---

## 2. Required Fixes (Tier 2 → Tier 1)

### 2.1 CSS
- [ ] Rename `--bg` → `--uk-app-canvas`
- [ ] Rename `--card-bg` → `--uk-app-surface`
- [ ] Rename `--text` → `--uk-app-text`
- [ ] Rename `--text-light` → `--uk-app-text-muted`
- [ ] Add missing tokens: `--uk-app-border-hover`, `--uk-app-text-lv3`, `--uk-app-surface-sunken`
- [ ] Add domain trace comment block at top of `<style>`

### 2.2 HTML
- [ ] Replace all hardcoded Vietnamese text with `data-i18n="SCREEN_N"` attributes
- [ ] Replace all `<title>` hardcoded text with `data-i18n` attribute
- [ ] Add `aria-live="polite"` to app container
- [ ] Add `role` attributes to semantic sections
- [ ] Add `data-state` attribute to app div

### 2.3 JavaScript
- [ ] Add Layer 1: `i18nData = { vi: {}, en: {} }` + `i18nGetText()` + `i18nApplyAll()`
- [ ] Add Layer 2: `DomainDataSource` (extract hardcoded mock data)
- [ ] Add Layer 3: `ScreenDialogService`
- [ ] Add Layer 4: `MockService`
- [ ] Add Layer 5: `ComponentFactory`
- [ ] Add `ScreenController` with state machine

### 2.4 i18n Bundle
- [ ] Extract ALL text strings to keys: `SCREEN_N` format
- [ ] Create `vi` and `en` bundles with parity
- [ ] Add `i18nApplyAll()` call on DOMContentLoaded

---

## 3. Required Fixes (Tier 3 → Tier 1)

### 3.1 CSS (major refactor)
- [ ] Replace all `--primary` / `--success` / `--danger` / `--warning` / `--bg` / `--card-bg` / `--border` / `--text` / `--text-light` with `--uk-app-*` equivalents
- [ ] Add domain trace comment block
- [ ] Standardize spacing: `--uk-app-gap-xs` (8px), `--uk-app-gap-sm` (12px), `--uk-app-gap` (15px), `--uk-app-gap-lg` (24px)
- [ ] Standardize radius: `--uk-app-radius-lg` (10px), `--uk-app-radius-sm` (6px)
- [ ] Standardize shadow: `--uk-app-shadow-sm`
- [ ] Standardize action height: `--uk-app-action-height` (36px)
- [ ] Standardize card padding: `--uk-app-card-pad` (16px)

### 3.2 HTML (full text extraction)
- [ ] Replace ALL hardcoded Vietnamese text
- [ ] Add `data-i18n` attributes
- [ ] Standardize component class names (`.btn--outline`, `.btn--primary`, `.data-table`, etc.)
- [ ] Add ARIA attributes

### 3.3 JavaScript (full 5-layer rewrite)
- [ ] Extract all data to `DomainDataSource`
- [ ] Create full i18n bundle
- [ ] Implement `ScreenController` with state machine
- [ ] Implement `MockService` with simulated async
- [ ] Add ECharts where applicable

---

## 4. Checklist for New Screens

Every new HTML stub must include:

```
HTML:
  □ All text via data-i18n="SCREEN_N"
  □ aria-* attributes on interactive elements
  □ role="banner/toolbar/main" on semantic sections
  □ data-state="INITIAL" on app div
  □ data-i18n on <title>

CSS:
  □ --uk-app-* design tokens (not --primary/--bg)
  □ Domain trace comment block at top of <style>
  □ .btn--outline / .btn--primary / .btn--danger
  □ .data-table (no .results-table)
  □ .chip for filter toggles
  □ .badge variants: --success, --warning, --danger, --info
  □ .kpi-card with border-left status indicator
  □ .card / .card__header / .card__body
  □ .skeleton-line / .skeleton-kpi / .skeleton-chart
  □ .empty-state / .error-state
  □ Responsive breakpoints at 1024px + 640px

JS (5 layers):
  □ Layer 1: i18nData { vi: {}, en: {} } + i18nGetText() + i18nApplyAll()
  □ Layer 2: DomainDataSource (ALGO-aligned mock data)
  □ Layer 3: ScreenDialogService
  □ Layer 4: MockService (simulated async)
  □ Layer 5: ComponentFactory
  □ ScreenController with state machine (INITIAL/LOADING/LOADED/ERROR)
```

---

## 5. Priority

1. **HIGH** — Fix i18n: all text must be `data-i18n` with bundle
2. **HIGH** — Fix CSS: `--uk-app-*` tokens only
3. **MED** — Add state machine to all screens
4. **MED** — Add 5-layer JS architecture
5. **LOW** — Add domain trace comments (nice to have for documentation)

---

## 6. Files Needing Fixes

### Priority 1 (quick i18n fix — hardcoded text only)
- All 62 files have hardcoded Vietnamese text

### Priority 2 (CSS variable fix — Tier 3 → Tier 2)
52 files need CSS variable standardization

### Priority 3 (full rewrite — 52 Tier 3 files)
All Tier 3 files need complete Tier 1 transformation

---

*End of audit report.*
