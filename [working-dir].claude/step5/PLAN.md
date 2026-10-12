# Plan: step-5 Full Redo — Upgrade ALL 79 HTML Stubs to Tier 1

## Context

The user wants a **complete step-5 redo** for ALL 79 HTML stubs in `.claude/screens/`. Currently:
- **17 Tier 1** (canonical — acc-001, apa-001, + 14 existing Tier 1-like files)
- **9 Tier 2** (good CSS `--uk-app-*`, no JS/i18n — SYS/101-107, SET/001a/b/c/d)
- **53 Tier 3** (legacy CSS `--primary`, hardcoded text, no architecture)

The goal: upgrade ALL 62 Tier 2/3 files to Tier 1 canonical standard.

---

## Tier 1 Canonical Standard

### 1. CSS Variable Block
```css
:root {
    --uk-app-primary:        #2563eb;
    --uk-app-primary-hover:  #1d4ed8;
    --uk-app-success:        #16a34a;
    --uk-app-success-bg:     #dcfce7;
    --uk-app-danger:         #dc2626;
    --uk-app-danger-bg:      #fee2e2;
    --uk-app-warning:        #d97706;
    --uk-app-warning-bg:     #fef3c7;
    --uk-app-info:           #3b82f6;
    --uk-app-info-bg:        #dbeafe;
    --uk-app-canvas:         #f8fafc;
    --uk-app-surface:        #ffffff;
    --uk-app-surface-sunken: #f8fafc;
    --uk-app-border:         #e2e8f0;
    --uk-app-border-hover:   #cbd5e1;
    --uk-app-text:          #1e293b;
    --uk-app-text-muted:    #64748b;
    --uk-app-text-lv3:      #94a3b8;
    --uk-app-radius-lg:      10px;
    --uk-app-radius-sm:      6px;
    --uk-app-shadow-sm:      0 1px 3px rgba(0,0,0,0.1);
    --uk-app-gap-xs:         8px;
    --uk-app-gap-sm:        12px;
    --uk-app-gap:           15px;
    --uk-app-gap-lg:        24px;
    --uk-app-action-height:  36px;
    --uk-app-card-pad:       16px;
}
```

### 2. Domain Trace Comment Block (at top of `<style>`)
```css
/*
 * {SCREEN_CODE} — {Description}
 * Screen Type: {Type}
 * Pattern: {SDL Pattern}
 * Density: {D1/D2}
 * Anchor: {anchorId} (primary)
 *
 * Domain trace:
 *   ALGO-{CODE}-001: {algo name} -> {UI element}
 *   ...
 */
```

### 3. HTML: `data-i18n` on ALL text
```html
<title data-i18n="SCREEN_1">Chi tiết</title>
<h1 data-i18n="SCREEN_2">Tiêu đề</h1>
<button data-i18n="SCREEN_3">Lưu</button>
<span data-i18n-placeholder="SCREEN_4">Tìm kiếm...</span>
```

### 4. i18n Bundle
```javascript
var i18nData = {
    vi: { "SCREEN_1": "...", "SCREEN_2": "...", ... },
    en: { "SCREEN_1": "...", "SCREEN_2": "...", ... }
};
var currentLang = 'vi';
function i18nGetText(key) { return (i18nData[currentLang] && i18nData[currentLang][key]) ? i18nData[currentLang][key] : key; }
function i18nApplyAll() { /* scan data-i18n, data-i18n-title, data-i18n-aria */ }
```

### 5. 5-Layer JS
```javascript
// Layer 2: DomainDataSource
var DomainDataSource = { /* mock ALGO-aligned data */ };

// Layer 3: DialogService
var DialogService = { showToast(), navigateTo(), explain() };

// Layer 4: MockService
var MockService = { loadData() { setTimeout(cb, 500); } };

// Layer 5: ComponentFactory
var ComponentFactory = { showLoading(), renderTable() };

// → ScreenController
var ScreenController = {
    state: 'INITIAL', // INITIAL→LOADING→LOADED→DIRTY→SAVING→SAVED/ERROR
    init() {}, _bindEvents() {}, _loadData() {}
};
document.addEventListener('DOMContentLoaded', function() { ScreenController.init(); });
```

---

## Migration Work Breakdown

### Tier 3 (53 files) — Full Rewrite
**CSS changes:**
| Old | New |
|-----|-----|
| `--primary` | `--uk-app-primary` |
| `--primary-dark` | `--uk-app-primary-hover` |
| `--success` | `--uk-app-success` |
| `--success-bg` | `--uk-app-success-bg` |
| `--danger` | `--uk-app-danger` |
| `--danger-bg` | `--uk-app-danger-bg` |
| `--warning` | `--uk-app-warning` |
| `--warning-bg` | `--uk-app-warning-bg` |
| `--info` | `--uk-app-info` |
| `--info-bg` | `--uk-app-info-bg` |
| `--bg` | `--uk-app-canvas` |
| `--card-bg` | `--uk-app-surface` |
| `--text` | `--uk-app-text` |
| `--text-light` | `--uk-app-text-muted` |
| `--border` | `--uk-app-border` |
| `--radius-lg` | `--uk-app-radius-lg` |
| `--radius-md` | `--uk-app-radius-sm` |
| `--shadow-sm` | `--uk-app-shadow-sm` |

**JS changes:**
- Add full i18n bundle with all visible text
- Add DomainDataSource (extract mock data)
- Add DialogService, MockService, ComponentFactory
- Add ScreenController with state machine
- Add domain trace header

### Tier 2 (9 files) — JS Only
**CSS:** Already uses `--uk-app-*` ✅

**JS changes needed:**
- Add i18n bundle + `i18nGetText` + `i18nApplyAll`
- Add `data-i18n` attributes to all hardcoded text
- Add 5-layer JS architecture
- Add domain trace header comment

---

## Implementation Plan

### Phase 1: Create Master Upgrade Script
One Python script `upgrade_tier3.py` that handles:
1. CSS variable replacement (bulk rename)
2. Text extraction → i18n keys
3. `data-i18n` injection
4. JS layer injection (i18n + DomainDataSource + DialogService + MockService + ComponentFactory + ScreenController)
5. Domain trace header injection

### Phase 2: Run Parallel Agents (3 agents × ~20 files each)

| Agent | Files | Scope |
|-------|-------|-------|
| Agent 1 | 20 Tier 3 files | Full rewrite (CSS + JS) |
| Agent 2 | 20 Tier 3 files | Full rewrite (CSS + JS) |
| Agent 3 | 13 Tier 3 + 9 Tier 2 files | Full rewrite + JS addition |

### Phase 3: Verification
- Count CSS variables used (should be only `--uk-app-*`)
- Count `data-i18n` attributes
- Verify i18n bundle has both `vi` and `en`
- Verify 5-layer JS structure exists

---

## File List

### Tier 3 (53 files) — Full Tier 1 rewrite
```
ACC/002/a, ACC/002/b, ACC/002/c, ACC/005/a
APA/002/a, APA/003/a, APA/101/a
ANL/001/a, ANL/002/a
CAS/001/a, CAS/002/a, CAS/003/a, CAS/101/a, CAS/102/a
CFN/001/a, CFN/002/a, CFN/003/a, CFN/004/a, CFN/101/a, CFN/102/a
DAT/001/a, DAT/002/a, DAT/003/a, DAT/004/a, DAT/005/a, DAT/006/a, DAT/101/a, DAT/102/a, DAT/103/a
FRM/001/a, FRM/002/a, FRM/101/a, FRM/102/a
GOV/001/a
HOM/001/a
ORD/001/a, ORD/002/a, ORD/002/b
PFL/001/a, PFL/002/a
SEC/001/a, SEC/002/a
TAX/001/a, TAX/002/a
TSX/001/a, TSX/002/a, TSX/003/a, TSX/101/a, TSX/102/a
UID/001/a, UID/002/a
```

### Tier 2 (9 files) — JS + i18n only
```
SYS/101/a, SYS/102/a, SYS/103/a, SYS/104/a, SYS/105/a, SYS/107/a
SET/001/a, SET/001/b, SET/001/c, SET/001/d
```
