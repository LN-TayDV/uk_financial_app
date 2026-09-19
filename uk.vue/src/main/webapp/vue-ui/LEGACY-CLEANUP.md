# Legacy Code Cleanup Guide

## Overview

Thư mục `style/legacy-ref/` chứa SCSS được port từ base.web. Cần audit để xác định:
1. Code nào còn dùng
2. Code nào có thể remove

## Directory Structure

```
legacy-ref/
├── base/                    # Base styles
│   ├── _base_color.scss
│   ├── _base_def.scss
│   ├── _clearfix.scss
│   ├── _menu.scss
│   └── base.scss
├── components/              # Component-specific styles (60+ files)
│   ├── _accordion.scss
│   ├── _button.scss
│   ├── _checkbox.scss
│   ├── _combobox.scss
│   ├── _datepicker.scss
│   ├── _dialog.scss
│   ├── _editor.scss
│   ├── _gridlist.scss
│   ├── _mgrid.scss
│   ├── _ntsgrid.scss
│   ├── _tgrid.scss
│   └── ... (50+ more)
├── frame/                   # Layout frame styles
│   ├── _contents.scss
│   ├── _functions.scss
│   ├── _header.scss
│   ├── _sidebar.scss
│   └── _guide.scss
├── compass-for-vs2013-master/  # Compass framework (DEPRECATED)
└── base-s6-lite.scss
```

## Status Assessment

| Category | Files | Status | Action |
|----------|-------|--------|--------|
| TGrid styles | `_tgrid.scss`, `_ntsgrid.scss` | ✅ ACTIVE | Keep |
| GridList | `_gridlist.scss` | ✅ ACTIVE | Keep |
| Editors | `_editor.scss` | ✅ ACTIVE | Keep |
| DatePicker | `_datepicker.scss` | ✅ ACTIVE | Keep |
| Combobox | `_combobox.scss` | ✅ ACTIVE | Keep |
| Dialog | `_dialog.scss` | ✅ ACTIVE | Keep |
| Compass | `_compass.scss` | ❌ DEPRECATED | Investigate removal |
| base.scss | `_base_*.scss` | ⚠️ PARTIAL | Audit usage |

## How to Audit

### Step 1: Check usage in new components
```bash
grep -r "legacy-ref" --include="*.scss" vue-ui/src/
```

### Step 2: Check if file is @used
```bash
grep -r "@use.*legacy-ref" --include="*.scss" vue-ui/src/
grep -r "@import.*legacy-ref" --include="*.scss" vue-ui/src/
```

### Step 3: Verify build output
```bash
# Check if styles are in final bundle
grep -r "\.ntsGrid\|\.ntsControl" dist/*.css
```

## Cleanup Actions

### Immediate (Safe)
- [ ] Document all legacy-ref imports
- [ ] Mark deprecated files with `@deprecated` comment
- [ ] Create shim placeholders

### Short-term (Safe to remove after verification)
- [ ] `_compass.scss` - Compass framework not used in Vue
- [ ] Unused component styles
- [ ] Duplicate styles (if found)

### Long-term (Requires migration)
- [ ] Migrate remaining KO components
- [ ] Consolidate duplicate styles
- [ ] Remove legacy-ref entirely

## Verification Checklist

Before removing any file:
- [ ] grep for `@use` / `@import` references
- [ ] grep for class names in components
- [ ] Test in dev mode
- [ ] Test in production build
- [ ] Check bundle size impact

## Notes

- Legacy styles are loaded via `base-s6-lite.scss` entry point
- New components should NOT add styles to legacy-ref
- New components should use CSS variables from `hr-tokens`
