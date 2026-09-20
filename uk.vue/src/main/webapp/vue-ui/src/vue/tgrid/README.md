# TGrid - Vue Grid Component

> Vue implementation của nts.uk.ui.tgrid (mgrid)

## Quick Start

```vue
<template>
  <NtsTGrid :options="gridOptions" />
</template>

<script setup lang="ts">
import { NtsTGrid } from '@/vue-ui';
import { ref } from 'vue';

const gridOptions = ref({
  primaryKey: 'id',
  columns: [
    { key: 'id', headerText: 'ID', width: 80 },
    { key: 'name', headerText: 'Name', width: 200 },
    { key: 'value', headerText: 'Value', width: 120, dataType: 'number' },
  ],
  dataSource: [
    { id: 1, name: 'Item 1', value: 100 },
    { id: 2, name: 'Item 2', value: 200 },
  ],
});
</script>
```

## Features

| Feature | Module | Description |
|---------|--------|-------------|
| Column Fixing | `ColumnFixing` | Fix columns to left/right |
| Paging | `Paging` | Paginated data |
| Sorting | `Sorting` | Column sorting |
| Filtering | `Filtering` | Filter rows |
| Summaries | `Summaries` | Footer summaries |
| Copy/Paste | `Copy` | Excel-like copy |
| Resizing | `Resizing` | Resize columns |
| Cell Merging | `CellMerging` | Merge cells |
| Cell Styles | `CellStyles` | Conditional styling |

## Options

### Basic Options

```typescript
interface TGridOptions {
  primaryKey: string;           // Required: unique row key
  columns: TGridColumn[];       // Column definitions
  dataSource: TGridRow[];      // Row data
  gridId?: string;              // For width saving
  width?: number | string;      // Grid width
  height?: number | string;      // Grid height
  headerHeight?: number;         // Header height (default: 40)
  rowHeight?: number;           // Row height (default: 30)
}
```

### Column Definition

```typescript
interface TGridColumn {
  key: string;                  // Data key
  headerText?: string;          // Header label
  width?: number | string;      // Column width
  dataType?: 'string' | 'number' | 'date';
  hidden?: boolean;             // Hide column
  formatter?: (value: any, row: TGridRow) => string;
  inputProcess?: (value: any, row: TGridRow) => any;
  ntsControl?: string;          // Control type
  checkbox?: boolean;           // Checkbox column
}
```

## Theming

### CSS Variables

Override default styles via CSS variables:

```css
.nts-tgrid {
  --tg-row-height: 36px;
  --tg-header-height: 44px;
  --tg-surface: #fafafa;
  --tg-selected-row-bg: #1976d2;
}
```

See [TGRID-CSS-VARS-GUIDE.md](./TGRID-CSS-VARS-GUIDE.md) for all variables.

### Dark Mode

```css
.dark-theme .nts-tgrid {
  --tg-surface: #1e1e1e;
  --tg-header-bg: #333;
  --tg-text-primary: #fff;
}
```

## API

### Grid Instance

```typescript
const grid = useTGrid(optionsRef, rootRef);

// Properties
grid.selectedRowId      // Currently selected row
grid.editingCell        // Cell being edited
grid.currentPage        // Current page (paging)
grid.totalRowCount      // Total rows

// Methods
grid.focusCell(rowId, columnKey)  // Focus specific cell
grid.clearSelection()               // Clear selection
grid.validate()                     // Validate all cells
grid.exportData()                   // Export to CSV
```

### Events

```typescript
interface TGridOptions {
  notice?: (cleared: boolean, id: TGridRowId, key: string, row: TGridRow) => void;
  onRowClick?: (rowId: TGridRowId) => void;
  errorOccurred?: () => void;
  errorResolved?: () => void;
}
```

## Keyboard Navigation

| Key | Action |
|-----|--------|
| `Arrow` | Navigate cells |
| `Enter` | Edit cell / Confirm |
| `Tab` | Next cell |
| `Shift+Tab` | Previous cell |
| `Escape` | Cancel edit |
| `Ctrl+C` | Copy |
| `Ctrl+V` | Paste |
| `Home` | First column |
| `End` | Last column |
| `PageUp/Down` | Scroll rows |

## File Structure

```
tgrid/
├── NtsTGrid.vue              # Main component
├── useTGrid.ts               # Core composable
├── index.ts                  # Public exports
│
├── types/                    # Type definitions
├── utils/                    # Utility functions
├── composables/              # Feature composables
├── adapter/                  # Options adapter
├── api/                     # API definitions
├── cells/                   # Cell renderers
├── controls/                # In-grid controls
├── filter/                  # Filter components
├── formatting/              # Data formatting
├── layout/                  # Layout components
└── theme/                  # Theme & CSS vars
```

## Best Practices

### 1. Use Primary Key

Always define a unique `primaryKey`:

```typescript
// Good
{ primaryKey: 'id' }

// Avoid
{ primaryKey: undefined }  // Row index fallback, less reliable
```

### 2. Define Column Widths

```typescript
columns: [
  { key: 'id', width: 80 },      // Fixed
  { key: 'name', width: 'auto' }, // Auto (min content)
  { key: 'value', width: '100%' }, // Percentage
]
```

### 3. Use Data Types

```typescript
columns: [
  { key: 'date', dataType: 'date', formatter: formatDate },
  { key: 'amount', dataType: 'number', formatter: formatCurrency },
]
```

### 4. Enable Features via Options

```typescript
features: [
  { name: 'Paging', pageSize: 20 },
  { name: 'Sorting', columnSettings: [{ columnKey: 'name' }] },
  { name: 'Filtering' },
]
```

## Troubleshooting

### Grid not rendering

1. Check `primaryKey` is defined
2. Verify `dataSource` is not empty
3. Check browser console for errors

### Column widths incorrect

1. Set explicit `width` on columns
2. Check `autoFitWindow` option
3. Verify CSS doesn't override styles

### Selection not working

1. Ensure `selectionMode` is set
2. Check `primaryKey` is unique
3. Verify row data has the primary key field

## Links

- [CSS Variables Guide](./TGRID-CSS-VARS-GUIDE.md)
- [Code Organization](./TGRID-CODE-ORGANIZATION-PLAN.md)
- [Refactoring Plan](./TGRID-REFACTORING-PLAN.md)
