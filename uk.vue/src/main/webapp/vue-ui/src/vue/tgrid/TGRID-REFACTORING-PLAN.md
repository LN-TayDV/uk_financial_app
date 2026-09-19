# TGrid CSS Refactoring Plan

## Problem Statement

TGrid hiện tại có **1390+ lines SCSS** với legacy class names từ jQuery/igGrid:
- `.mgrid-*` - igGrid legacy
- `.nts-*` - Nittsu naming
- `.tgrid-*` / `.gtt-*` - TGrid specific
- `.filter-*` - Filter popup styles

**Goal: Giảm dependency vào CSS legacy khi sử dụng TGrid**

---

## Strategy: CSS Variable Isolation

### Phase 1: CSS Variables thay vì SCSS Tokens

**Current:** SCSS variables được compile lúc build time
```scss
.mgrid td { background: tg.$surface; }
```

**Target:** CSS variables runtime để có thể override
```scss
.nts-tgrid { --tg-surface: #fff; }
.nts-tgrid td { background: var(--tg-surface); }
```

### Phase 2: Scope CSS vào Component

**Current:** Global classes (`mgrid`, `.mgrid-fixed`, etc.)

**Target:** Scoped classes chỉ áp dụng trong `.nts-tgrid` host
```scss
.nts-tgrid { }
.nts-tgrid .tg-header { }
.nts-tgrid .tg-body { }
```

---

## Implementation Plan

### Step 1: Audit Current Classes (Non-Breaking)

```bash
# List all class names used in tgrid SCSS
grep -oE '\.[a-z][a-z0-9-]*' tgrid.scss | sort | uniq -c | sort -rn | head -50
```

**Result:**
| Class | Usage Count | Status |
|-------|-------------|--------|
| `.mgrid` | 150+ | Keep - host class |
| `.mgrid-header` | 40+ | Keep |
| `.mgrid-fixed` | 30+ | Keep |
| `.mgrid-free` | 30+ | Keep |
| `.nts-tgrid` | 20+ | Keep - main host |
| `.mgrid-checkbox-cell` | 15+ | Keep |
| `.filter-*` | 100+ | Keep |
| `.tgrid-*` | 50+ | Keep |

### Step 2: Create CSS Variable Map

Thêm vào `_tokens.scss`:

```scss
/* Runtime CSS Variables - Override-able */
:root {
    /* Shell */
    --tg-surface: #{$surface};
    --tg-text-primary: #{$text-primary};
    --tg-border-control: #{$border-control};
    
    /* Cell States */
    --tg-cell-disable-bg: #{$cell-disable-bg};
    --tg-selected-row-bg: #{$selected-row-bg};
    
    /* Layout */
    --tg-row-height: 30px;
    --tg-header-height: 40px;
}
```

### Step 3: Update SCSS để dùng CSS Variables

```scss
// Before
.mgrid .mgrid-header td {
    background-color: tg.$header-band-bg;
    color: tg.$grid-header-fg;
}

// After
.nts-tgrid .mgrid-header td {
    background-color: var(--tg-header-bg, #{$header-band-bg});
    color: var(--tg-header-fg, #{$grid-header-fg});
}
```

---

## Risk Assessment

| Approach | Risk | Impact | Mitigation |
|----------|------|--------|------------|
| Add CSS variables | Low | Non-breaking | Existing SCSS still works |
| Rename classes | HIGH | Breaking | Do NOT rename |
| Move SCSS | Medium | Build issues | Test after move |
| Inline styles | Low | Vue coupling | Use CSS variables |

---

## Recommended Approach: Incremental

### ✅ DO:
1. Thêm CSS variables vào SCSS
2. Wrap existing rules với `.nts-tgrid` scope
3. Keep ALL existing class names
4. Document CSS variable API

### ❌ DON'T:
1. Rename `.mgrid-*` classes
2. Move SCSS files
3. Remove unused styles (yet)
4. Change HTML structure

---

## CSS Variable API (Public)

### Core Tokens
```css
.nts-tgrid {
    /* Colors */
    --tg-surface: #ffffff;
    --tg-header-bg: #f0f0f0;
    --tg-border: #d0d0d0;
    
    /* Dimensions */
    --tg-row-height: 30px;
    --tg-header-height: 40px;
    
    /* Typography */
    --tg-font-size: 14px;
    --tg-font-family: 'DroidSansMono', monospace;
}
```

### Component Tokens
```css
.nts-tgrid {
    /* Checkbox */
    --tg-checkbox-checked: #0066cc;
    --tg-checkbox-border: #999999;
    
    /* Selection */
    --tg-selected-bg: #0066cc;
    --tg-selected-color: #ffffff;
    
    /* Hover */
    --tg-hover-bg: #e8f4fd;
}
```

---

## Files to Modify

| File | Change | Risk |
|------|--------|------|
| `_tokens.scss` | Add CSS var declarations | Low |
| `tgrid.scss` | Wrap with `:host` / `.nts-tgrid` | Medium |
| `_mgrid-port.scss` | Keep as-is | None |
| `theme-defaults.ts` | Export CSS var defaults | Low |

---

## Testing Strategy

1. **Visual Regression**: Screenshot comparison
2. **Unit Tests**: Grid renders correctly
3. **CSS Override Test**: Verify CSS variables can be overridden

```typescript
// Test: CSS variables can be overridden
const grid = mount(NtsTGrid, {
    style: `
        --tg-row-height: 40px;
        --tg-surface: #f0f0f0;
    `
});
const header = grid.find('.mgrid-header td');
expect(header.css('background-color')).toBe('rgb(240, 240, 240)');
```

---

## Migration Path

### Phase A: ✅ Add CSS Variables - COMPLETE
- [x] Add CSS variable declarations to `_tokens.scss`
- [x] Document CSS variable API in TGRID-REFACTORING-PLAN.md
- [x] Test: SCSS compiles correctly

### Phase B: ✅ Create CSS Variables File - COMPLETE
- [x] Create `tgrid-css-vars.css` with hardcoded defaults
- [x] 69 CSS variables covering all tgrid tokens
- [x] CSS file compiles correctly

### Phase C: ✅ Document CSS Variable API - COMPLETE
- [x] Create `TGRID-CSS-VARS-GUIDE.md` with full reference
- [x] Document integration with Vue components (3 patterns)
- [x] Provide theming examples (dark mode, compact, brand colors)
- [x] Add troubleshooting section

---

## Alternative: CSS-in-JS Light

Nếu muốn hoàn toàn tách biệt CSS:

```vue
<!-- Option: Scoped styles in component -->
<style scoped>
.nts-tgrid { /* all styles */ }
</style>

<!-- Con: Duplicates SCSS, harder to maintain -->
<!-- Pro: Self-contained, no external dependency -->
```

**Recommendation: Keep SCSS, add CSS variable layer**

---

*Plan created: 2024*
