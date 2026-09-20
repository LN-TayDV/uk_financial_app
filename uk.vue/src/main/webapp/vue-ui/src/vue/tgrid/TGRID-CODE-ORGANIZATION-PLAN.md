# TGrid Code Organization Plan

## Current State

- **150 files** in tgrid folder
- **30+ composables** in flat structure
- **15+ utility files** in root
- **Types scattered** across multiple locations

## Target Structure

```
tgrid/
├── NtsTGrid.vue              # Main component (keep at root)
├── useTGrid.ts               # Core composable (keep at root)
├── index.ts                  # Public exports (keep at root)
│
├── types/                    # Types集中管理
│   ├── index.ts
│   ├── tgrid.types.ts       # TGridOptions, TGridFeature, etc.
│   ├── cell.types.ts         # Cell state, value, format
│   ├── column.types.ts       # Column definitions
│   ├── row.types.ts          # Row types
│   └── api.types.ts          # API types
│
├── core/                     # Core functionality
│   ├── useTGridCore.ts      # Core state management
│   ├── useTGridDataSource.ts
│   └── useTGridShellLayout.ts
│
├── features/                 # Feature modules
│   ├── selection/
│   │   ├── index.ts
│   │   ├── useTGridSelection.ts
│   │   └── useTGridHeaderCheckbox.ts
│   │
│   ├── editing/
│   │   ├── index.ts
│   │   ├── useTGridEditing.ts
│   │   ├── useTGridValidation.ts
│   │   └── useTGridUndo.ts
│   │
│   ├── filtering/
│   │   ├── index.ts
│   │   ├── useTGridFiltering.ts
│   │   ├── useTGridSort.ts
│   │   └── filter-*.ts
│   │
│   ├── display/
│   │   ├── index.ts
│   │   ├── useTGridColumns.ts
│   │   ├── useTGridCellFormatter.ts
│   │   ├── useTGridCellMerging.ts
│   │   └── useTGridSummaries.ts
│   │
│   ├── navigation/
│   │   ├── index.ts
│   │   ├── useTGridCellNavigation.ts
│   │   ├── useTGridVirtualScroll.ts
│   │   └── useTGridVertWheel.ts
│   │
│   ├── resize/
│   │   ├── index.ts
│   │   ├── useTGridColumnResize.ts
│   │   └── useTGridColumnMoving.ts
│   │
│   ├── paste/
│   │   ├── index.ts
│   │   ├── useTGridCopyPaste.ts
│   │   └── paste-normalize.ts
│   │
│   ├── paging/
│   │   ├── index.ts
│   │   └── useTGridPaging.ts
│   │
│   └── sheet/
│       ├── index.ts
│       └── useTGridSheet.ts
│
├── cells/                    # Cell renderers
│   ├── TGridCell.vue
│   ├── TGridImageCell.vue
│   ├── TGridLinkLabel.vue
│   ├── TGridReferCell.vue
│   ├── TGridRamassEditor.vue
│   ├── cell-renderer.ts     # Cell type → component mapping
│   └── cell-colors.ts       # Cell state colors
│
├── controls/                 # In-grid controls
│   ├── TGridMCombo.vue
│   ├── TGridMButton.vue
│   ├── TGridSwitchButtons.vue
│   └── control-options.ts
│
├── layout/                   # Layout components
│   ├── TGridPane.vue
│   ├── TGridResizeAgency.vue
│   ├── TGridSummaryPane.vue
│   └── shell/               # Shell layout
│       ├── grid-layout.ts
│       ├── grid-metrics.ts
│       └── synthesize-headers.ts
│
├── filter/                   # Filter components
│   ├── TGridFilterPopup.vue
│   ├── TGridFilterDetailDialog.vue
│   ├── TGridDateFilterTree.vue
│   ├── filter-advanced.ts
│   ├── filter-detail-dom.ts
│   ├── filter-icons.ts
│   ├── filter-options.ts
│   └── date-filter-tree.ts
│
├── formatting/               # Data formatting
│   ├── grid-date-format.ts
│   ├── grid-time-format.ts
│   └── tgrid-display-utils.ts
│
├── i18n/                     # Internationalization
│   └── tgrid-i18n.ts
│
├── api/                      # API
│   ├── tGridApi.ts
│   └── useTGridExposeApi.ts
│
├── adapter/                  # Option adapter
│   ├── index.ts
│   ├── to-tgrid-options.ts
│   └── types.ts
│
├── utils/                    # Utilities
│   ├── index.ts
│   ├── dom-ref.ts
│   ├── constants.ts
│   ├── row-id-utils.ts
│   ├── sheet-utils.ts
│   ├── error-context-cache.ts
│   ├── grid-cell-focus.ts
│   └── width-memory.ts
│
├── theme/                    # Theme
│   ├── theme-colors.ts
│   ├── theme-defaults.ts
│   └── tgrid-css-vars.css
│
└── test/                     # Tests (có thể move ra ngoài)
```

## Migration Steps

### Phase 1: Create Directory Structure
```bash
mkdir -p tgrid/types
mkdir -p tgrid/core
mkdir -p tgrid/features/{selection,editing,filtering,display,navigation,resize,paste,paging,sheet}
mkdir -p tgrid/cells
mkdir -p tgrid/controls
mkdir -p tgrid/layout/shell
mkdir -p tgrid/filter
mkdir -p tgrid/formatting
mkdir -p tgrid/i18n
mkdir -p tgrid/utils
```

### Phase 2: Move Types
1. Collect all types from:
   - `types.ts`
   - `adapter/types.ts`
   - `composables/*/types.ts`
2. Organize into:
   - `types/index.ts`
   - `types/tgrid.types.ts`
   - `types/cell.types.ts`
   - etc.

### Phase 3: Move Composables by Feature
1. Create feature folders
2. Move composables to appropriate feature
3. Create feature `index.ts`
4. Update imports

### Phase 4: Move Utilities
1. `grid-layout.ts` → `layout/shell/`
2. `grid-date-format.ts` → `formatting/`
3. `paste-normalize.ts` → `features/paste/`
4. etc.

### Phase 5: Update Imports
1. Update all import paths
2. Update `index.ts` exports
3. Update `composables/index.ts`

### Phase 6: Verify Tests
1. Run all tests
2. Fix any broken imports
3. Verify functionality

## Naming Conventions

### Files
- `*.ts` - TypeScript files
- `use*.ts` - Vue composables
- `*.vue` - Vue components
- `index.ts` - Barrel exports per module

### Composable Naming
```typescript
// Good
useTGridSelection.ts
useTGridCellNavigation.ts

// Bad
selection.ts
navigation.ts
```

## Export Strategy

### Public API (index.ts)
```typescript
// Only public, stable APIs
export { default as NtsTGrid } from './NtsTGrid.vue';
export { useTGrid } from './useTGrid';
export * from './types';
export * from './api/tGridApi';
```

### Feature Index (per folder)
```typescript
// features/selection/index.ts
export { useTGridSelection } from './useTGridSelection';
export { useTGridHeaderCheckbox } from './useTGridHeaderCheckbox';
```

## Breaking Changes

- **Import paths will change** - Developers need to update imports
- **File locations change** - IDE search and replace needed

## Mitigation

1. **Keep backward compatible barrel exports**
2. **Add deprecation warnings**
3. **Document migration path**

## Timeline

| Phase | Task | Risk |
|-------|------|------|
| 1 | Create structure | Low |
| 2 | Move types | Medium |
| 3 | Move composables | High |
| 4 | Move utilities | Medium |
| 5 | Update imports | High |
| 6 | Verify tests | Low |

## Recommendations

### Option A: Full Refactor (Recommended)
- Reorganize everything
- Update all imports
- Risk: High, but cleanest result

### Option B: Incremental
- Add new structure alongside old
- Migrate file-by-file
- Risk: Lower, but messier

### Option C: Hybrid
- Keep flat structure for composables (they're already named well)
- Move utilities and types
- Risk: Low, moderate improvement

---

*Plan created: 2024*
