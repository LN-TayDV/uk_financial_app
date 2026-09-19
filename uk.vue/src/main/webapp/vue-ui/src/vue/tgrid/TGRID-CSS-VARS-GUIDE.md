# TGrid CSS Variables - Usage Guide

## Quick Start

### Import CSS Variables

```css
/* Trong app CSS của bạn */
@import '@/vue-ui/src/vue/tgrid/tgrid-css-vars.css';

/* Hoặc import trong main.scss */
@import '@/vue-ui/src/vue/tgrid/tgrid-css-vars.css';
```

### Override cho Specific Grid

```vue
<template>
  <NtsTGrid :options="options" class="custom-grid" />
</template>

<style>
.custom-grid {
  --tg-row-height: 40px;
  --tg-surface: #f5f5f5;
  --tg-header-bg: #2c3e50;
}
</style>
```

---

## CSS Variables Reference

### Layout

| Variable | Default | Description |
|----------|---------|-------------|
| `--tg-row-height` | `30px` | Chiều cao row |
| `--tg-header-height` | `40px` | Chiều cao header |
| `--tg-font-size` | `14px` | Font size cho cell |

### Surface / Shell

| Variable | Default | Description |
|----------|---------|-------------|
| `--tg-surface` | `#ffffff` | Background chính |
| `--tg-text-primary` | `#333333` | Text chính |
| `--tg-text-widget` | `#666666` | Text widget |
| `--tg-text-symbol` | `#999999` | Text symbol |
| `--tg-text-subtle` | `#cccccc` | Text mờ |
| `--tg-text-on-accent` | `#ffffff` | Text trên accent |

### Borders

| Variable | Default | Description |
|----------|---------|-------------|
| `--tg-border-control` | `#d0d0d0` | Border control |
| `--tg-border-widget` | `#bbbbbb` | Border widget |
| `--tg-border-panel` | `#e0e0e0` | Border panel |
| `--tg-border-dotted` | `#cccccc` | Border dotted (filter tree) |
| `--tg-border-summary` | `#d0d0d0` | Border summary row |
| `--tg-border-error` | `#cc0000` | Border error |

### Pane / Background

| Variable | Default | Description |
|----------|---------|-------------|
| `--tg-pane-bg` | `#ffffff` | Pane background |
| `--tg-summary-bg` | `#f8f8f8` | Summary background |
| `--tg-header-bg` | `#404040` | Header background |
| `--tg-header-fg` | `#ffffff` | Header foreground |
| `--tg-toolbar-bg` | `#f0f0f0` | Toolbar background |

### Selection / Hover

| Variable | Default | Description |
|----------|---------|-------------|
| `--tg-selected-color` | `#ffffff` | Selected text color |
| `--tg-selected-row-bg` | `#0066cc` | Selected row background |
| `--tg-selected-shadow` | `0 0 0 2px rgba(0,102,204,0.3)` | Selected shadow |
| `--tg-hover-bg` | `#e8f4fd` | Hover background |

### Cell States

| Variable | Default | Description |
|----------|---------|-------------|
| `--tg-cell-disable-bg` | `#f0f0f0` | Disabled cell background |
| `--tg-cell-disable-fg` | `#999999` | Disabled cell foreground |
| `--tg-cell-reflect-bg` | `#fff9e6` | Reflect background |
| `--tg-cell-manual-edit-bg` | `#e6f5ff` | Manual edit background |
| `--tg-cell-calc-bg` | `#e8f5e9` | Calculated background |
| `--tg-cell-warn-bg` | `#fff3cd` | Warning background |
| `--tg-cell-error-bg` | `#f8d7da` | Error background |

### Checkbox

| Variable | Default | Description |
|----------|---------|-------------|
| `--tg-checkbox-checked` | `#0066cc` | Checked color |
| `--tg-checkbox-off` | `#ffffff` | Unchecked background |
| `--tg-checkbox-border` | `#d0d0d0` | Border color |
| `--tg-checkbox-disabled` | `#e0e0e0` | Disabled color |

---

## Theming Examples

### Dark Mode

```css
.dark-theme .nts-tgrid {
  --tg-surface: #1e1e1e;
  --tg-pane-bg: #252525;
  --tg-header-bg: #333333;
  --tg-header-fg: #ffffff;
  --tg-text-primary: #e0e0e0;
  --tg-text-widget: #b0b0b0;
  --tg-border-control: #404040;
  --tg-border-panel: #303030;
  --tg-summary-bg: #2a2a2a;
  --tg-hover-bg: #3a3a3a;
  --tg-selected-row-bg: #0066cc;
}
```

### Compact Mode

```css
.compact-grid .nts-tgrid {
  --tg-row-height: 24px;
  --tg-header-height: 32px;
  --tg-font-size: 12px;
}
```

### High Contrast

```css
.high-contrast .nts-tgrid {
  --tg-border-control: #000000;
  --tg-border-widget: #000000;
  --tg-text-primary: #000000;
  --tg-selected-row-bg: #000000;
  --tg-hover-bg: #ffff00;
}
```

### Custom Brand Colors

```css
.brand-accent .nts-tgrid {
  --tg-selected-row-bg: #8b5cf6;  /* Purple brand */
  --tg-checkbox-checked: #8b5cf6;
  --tg-link-color: #8b5cf6;
  --tg-button-proceed: #8b5cf6;
}
```

---

## Vue Component Integration

### Option 1: Class Binding

```vue
<template>
  <NtsTGrid :options="options" :class="gridClass" />
</template>

<script setup>
import { computed } from 'vue';

const props = defineProps<{
  options: TGridOptions;
  theme?: 'dark' | 'compact' | 'brand';
}>();

const gridClass = computed(() => ({
  'tg-dark': props.theme === 'dark',
  'tg-compact': props.theme === 'compact',
  'tg-brand': props.theme === 'brand',
}));
</script>

<style scoped>
.tg-dark {
  --tg-surface: #1e1e1e;
  --tg-header-bg: #333333;
  /* ... */
}
</style>
```

### Option 2: Inline Style

```vue
<template>
  <NtsTGrid :options="options" :style="gridStyle" />
</template>

<script setup>
const gridStyle = {
  '--tg-row-height': '40px',
  '--tg-surface': '#f5f5f5',
};
</script>
```

### Option 3: CSS Module

```vue
<template>
  <NtsTGrid :options="options" :class="$style.customGrid" />
</template>

<style module>
.customGrid {
  --tg-row-height: 40px;
  --tg-header-bg: #2c3e50;
}
</style>
```

---

## Scoped Styling

### Per-Screen Override

```scss
// Trong screen-specific SCSS
.fn-some-screen {
  .nts-tgrid {
    --tg-row-height: 36px;
    --tg-surface: #fafafa;
  }
}
```

### Global Theme

```scss
// Trong theme SCSS
.app-theme-dark {
  .nts-tgrid {
    @include tgrid-dark-vars;
  }
}
```

---

## Performance Notes

1. **CSS Variables are inherited** - Đặt trên `.nts-tgrid` hoặc cha gần nhất
2. **No JavaScript needed** - Pure CSS, no re-render khi change
3. **Browser support** - Hỗ trợ tất cả browser hiện đại

---

## Troubleshooting

### Variables not applying?

1. Kiểm tra specificity - CSS vars cần được define trước các rules khác
2. Kiểm tra cascade - biến được inherit từ cha
3. Verify import - đảm bảo file được import đúng

```css
/* Đúng - specificity cao hơn */
.nts-tgrid {
  --tg-surface: #f00;
}

/* Sai - specificity thấp hơn */
:root .nts-tgrid {
  --tg-surface: #f00;
}
```

### Dark mode not working?

Đảm bảo `@import` được đặt trước các overrides khác:

```css
@import '@/vue-ui/src/vue/tgrid/tgrid-css-vars.css';

.dark-theme .nts-tgrid {
  --tg-surface: #1e1e1e;  /* Override sau import */
}
```
