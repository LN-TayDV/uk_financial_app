# TGrid Code Organization Plan

## Status

### ✅ Option C (Hybrid) - COMPLETE

**Completed:**
- ✅ Created `types/` with centralized type exports
- ✅ Created `utils/` with barrel exports
- ✅ Moved utilities to `utils/`
- ✅ Updated `index.ts` with proper barrel exports
- ✅ TypeScript compiles without errors

### ⏳ Future Improvements

- Move formatting files to `formatting/` (grid-date-format.ts, grid-time-format.ts)
- Move filter files to `filter/` (filter-*.ts)
- Move layout files to `layout/` (grid-layout.ts, synthesize-headers.ts)

---

## Current Structure (After Option C)

```
tgrid/
├── NtsTGrid.vue              # Main component
├── useTGrid.ts               # Core composable
├── index.ts                  # Public exports
│
├── types/                    # ✅ NEW - Type exports
│   └── index.ts             # Barrel export
│
├── utils/                    # ✅ NEW - Utility functions
│   ├── index.ts             # Barrel export
│   ├── constants.ts
│   ├── dom-ref.ts
│   ├── row-id-utils.ts
│   ├── sheet-utils.ts
│   ├── error-context-cache.ts
│   ├── grid-cell-focus.ts
│   └── width-memory.ts
│
├── composables/             # Kept flat (already well-named)
│   ├── index.ts
│   └── useTGrid*.ts        # 30+ composables
│
├── adapter/                 # Option adapter
├── api/                      # API definitions
├── cells/                    # Cell renderers
├── controls/                 # In-grid controls
├── filter/                   # Filter components
├── formatting/               # Data formatting
├── layout/                   # Layout components
├── theme/                    # Theme
└── test/                     # Tests
```

## Migration Notes

### Import Changes

Old imports still work via barrel exports:
```typescript
// Old - still works
import { TGridOptions, FEATURE } from './types';

// New - recommended
import { TGridOptions, FEATURE } from './types/index';
```

### Backward Compatibility

All exports maintained in `index.ts` for backward compatibility.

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
