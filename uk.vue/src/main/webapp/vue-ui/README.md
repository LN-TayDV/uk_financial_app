# vue-ui Component Library

## Overview

Shared Vue 3 component library cho UK Financial Application. Port từ Knockout/jQuery base.web sang Vue Composition API.

## Architecture

```
vue-ui/src/
├── controls/          # Form controls & UI components
│   ├── buttons/       # Button variants
│   ├── forms/         # Input components (text, number, date, combo, etc.)
│   ├── layout/        # Layout components (accordion, sidebar, tabs)
│   ├── lists/         # List controls
│   ├── misc/          # File upload, image editor, etc.
│   ├── search/        # Search components
│   └── tree/          # Tree view components
├── composables/       # Vue composables (reusable logic)
├── dialog/            # Dialog & popup system
├── errors/            # Error handling system
├── feedback/          # Icons, notifications
├── grid/             # NtsGrid (simple grid)
├── layout/           # App shell components
├── tgrid/            # TGrid (advanced grid engine)
├── charts/           # Chart wrapper
├── directives/       # Vue directives
├── locale/           # i18n strings (Vietnamese primary)
├── request/          # HTTP request utilities
├── time/             # Time/date utilities
├── text/             # Text utilities
├── util/             # General utilities
├── jquery-shims/      # jQuery interop (migration in progress)
└── style/            # SCSS styles & tokens
```

## Components

### Form Controls

| Component | File | Description |
|-----------|------|-------------|
| `NtsTextEditor` | `controls/forms/NtsTextEditor.vue` | Text input với validation |
| `NtsNumberEditor` | `controls/forms/NtsNumberEditor.vue` | Number input với formatting |
| `NtsDatePicker` | `controls/forms/NtsDatePicker.vue` | Date picker (DD/MM/YYYY) |
| `NtsComboBox` | `controls/forms/NtsComboBox.vue` | Dropdown combobox |
| `NtsCheckbox` | `controls/forms/NtsCheckbox.vue` | Checkbox với multi-select |
| `NtsRadioBox` | `controls/forms/NtsRadioBox.vue` | Radio button |
| `NtsMultilineEditor` | `controls/forms/NtsMultilineEditor.vue` | Textarea |

### Layout Components

| Component | File | Description |
|-----------|------|-------------|
| `NtsPanel` | `controls/layout/NtsPanel.vue` | Container panel |
| `NtsAccordion` | `controls/layout/NtsAccordion.vue` | Accordion collapsible |
| `NtsTabPanel` | `controls/layout/NtsTabPanel.vue` | Tab container |
| `NtsSidebar` | `controls/layout/NtsSidebar.vue` | Sidebar navigation |

### Grid Components

| Component | File | Description |
|-----------|------|-------------|
| `NtsGrid` | `grid/NtsGrid.vue` | Simple grid (passthrough mode) |
| `NtsGridList` | `grid/NtsGridList.vue` | List-based grid |
| `NtsTGrid` | `tgrid/NtsTGrid.vue` | Advanced grid engine |

## Composables

| Composable | Purpose |
|------------|---------|
| `useI18n` | i18n text resolution |
| `useClickOutside` | Detect clicks outside element |
| `usePopper` | Tooltip positioning |
| `useNtsControl` | Base pattern cho form controls |
| `useAjax` | HTTP request với loading state |
| `useNavigate` | Navigation + data transfer |
| `useNtsDatepicker` | Datepicker logic |
| `useNtsControlError` | Error handling cho controls |

## Usage

### Import Component
```typescript
import { NtsButton } from '@/vue-ui';
import { NtsTextEditor } from '@/vue-ui';
```

### Use in Template
```vue
<NtsButton
  :enable="true"
  :text="'Save'"
  @click="handleSave"
/>

<NtsTextEditor
  v-model="formData.name"
  name="name"
  :constraint="'NameConstraint'"
  :required="true"
/>
```

## Props Convention

Tất cả components sử dụng Vue 3 `<script setup>` pattern:

```typescript
const props = withDefaults(
  defineProps<{
    modelValue?: string;
    name?: string;
    enable?: boolean;
    required?: boolean;
    error?: boolean;
  }>(),
  { enable: true, required: false }
);

const emit = defineEmits<{
  'update:modelValue': [value: string];
  change: [value: string];
  validate: [valid: boolean];
}>();
```

## Accessibility

Tất cả form controls có ARIA attributes:
- `aria-label` - Label cho screen reader
- `aria-invalid` - Error state
- `aria-describedby` - Error message reference
- `role="combobox"` - Cho ComboBox

## Localization

Vietnamese locale là default:
```typescript
import { viLocale } from '@/vue-ui/locale/vi';
```

## Migration Status

| Feature | Status |
|---------|--------|
| Vue 3 Composition API | ✅ Complete |
| TypeScript | ✅ Complete |
| Accessibility (ARIA) | ✅ Complete |
| jQuery Shims | ⚠️ In Progress |
| Knockout bindings | ⚠️ Legacy |

## Development

```bash
# Run tests
npm test

# Type check
npx vue-tsc --noEmit

# Build
npm run build
```

## References

- [Component Catalog](../../../../../.claude/archive/fn-screen/vue-ui-components/README.md)
- [UI Constitution](../../../../../.claude/archive/fn-screen/vue-ui-components/09-uk-fn-vue-design-constitution.md)
- [Refactoring Progress](./REFACTORING-PROGRESS.md)
- [jQuery Migration](./JQUERY-SHIMS-MIGRATION.md)
