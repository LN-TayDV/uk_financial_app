# TGrid Code Quality Review

Date: September 2026
Scope: `vue-ui/src/vue/tgrid/**`

---

## 1. Type Safety

### 1.1 Loose `any` Types in Public API (High Priority)

**File:** `types.ts`

```typescript
export type TGridRowId = any;
export type TGridCellValue = any;
export type TGridRow = Record<string, any>;
export type TGridDomEl = any;
```

These legacy types leak into the entire codebase. Recommendation: Introduce a generic constraint or branded type:

```typescript
// Suggested approach
export type TGridRowId = string | number;
export type TGridCellValue = string | number | boolean | null | undefined;
```

**File:** `composables/useTGridCellState.ts`

```typescript
function setState(id: any, key: string, states: string[]) {
    const sid = String(id);
```

The `id: any` parameter forces `String()` coercion throughout. Consider a helper `toRowId()` that normalizes at the boundary.

### 1.2 Generic Function Return Types

**File:** `composables/utils.ts`

```typescript
export function findFeature(
    features: TGridFeature[] | undefined,
    name: string,
): any;  // Line 56
```

The fallback overload returns `any`. While overloads handle known FEATURE constants, callers using string variables receive `any`. Consider:

```typescript
export function findFeature<T extends TGridFeature>(
    features: TGridFeature[] | undefined,
    name: string,
): T | undefined;
```

### 1.3 Missing Parameter Types

**File:** `composables/useTGridDataSource.ts`

```typescript
function disableNtsControls(columnKey: string, _controlType?: string, header?: boolean)
function enableNtsControls(columnKey: string, _controlType?: string, header?: boolean)
```

The `_controlType` parameter is prefixed with underscore but has no runtime use. Either remove it or add a `// TODO: implement controlType filtering` comment.

### 1.4 Event Handler Typing

**File:** `composables/useTGridVirtualScroll.ts`

```typescript
function onScroll(el: any): void {
    scrollTop.value = el.scrollTop;
}
```

Should use `UIEvent` or a more specific DOM event type:

```typescript
function onScroll(el: UIEvent): void {
    scrollTop.value = (el.target as HTMLElement).scrollTop;
}
```

---

## 2. Code Duplication

### 2.1 Duplicate Blank Value Detection

**Files affected:**
- `composables/useTGridFiltering.ts` (line 30)
- `composables/useTGridSorting.ts` (line 8)

```typescript
// In useTGridFiltering.ts
function isBlankValue(v: any): boolean {
    if (v === null || v === undefined) return true;
    if (v === '') return true;
    if (typeof v === 'string' && v.trim() === '') return true;
    return false;
}

// In useTGridSorting.ts
function isBlankValue(v: unknown): boolean {
    return v === null || v === undefined || (typeof v === 'string' && v.trim() === '');
}
```

**Recommendation:** Extract to shared utility in `utils.ts`:

```typescript
// In composables/utils.ts
export function isBlankValue(v: unknown): boolean {
    return v === null || v === undefined || (typeof v === 'string' && v.trim() === '');
}
```

Note: The filtering version handles empty string separately from `trim() === ''`, but this is redundant.

### 2.2 Duplicate Sort Logic

**Files affected:**
- `composables/useTGridFiltering.ts` - `applySortedData()` (lines 180-223)
- `composables/useTGridSorting.ts` - `applySort()` (lines 36-66)

Both implement identical sorting logic for `number`, `date`, and `text` types with the same blank-handling behavior. Consider extracting:

```typescript
// Shared comparison utility
export function compareValues(
    a: unknown,
    b: unknown,
    type: 'number' | 'date' | 'text' | undefined,
    locale: string = 'vi'
): number;
```

### 2.3 Clone Deep Usage

**File:** `composables/utils.ts`

```typescript
export function cloneDeep<T>(v: T): T {
    return JSON.parse(JSON.stringify(v));
}
```

This is used extensively and has known limitations (functions, `undefined`, `Date` objects, `Map`/`Set`). Document the constraints or consider importing a proper deep clone utility if the codebase needs one.

### 2.4 Duplicate Width Override Patterns

**File:** `composables/useTGridColumns.ts` (lines 91-102)

```typescript
function showColumn(key: string, ufx?: boolean | 'fixed' | 'free') {
    // ...
    hiddenColumnKeys.value.delete(key);
    hiddenColumnKeys.value = new Set(hiddenColumnKeys.value);  // Creates new Set
}

function hideColumn(key: string, ufx?: boolean | 'fixed' | 'free') {
    // ...
    hiddenColumnKeys.value.add(key);
    hiddenColumnKeys.value = new Set(hiddenColumnKeys.value);  // Creates new Set
}
```

Both methods create a new `Set` for reactivity. Consider:

```typescript
function updateHiddenKeys(key: string, hidden: boolean, ufx?: boolean | 'fixed' | 'free') {
    if (ufx === 'fixed' || ufx === true) {
        if (!fixedKeys.value.has(key) === hidden) return;
    } else if (ufx === 'free' || ufx === false) {
        if (fixedKeys.value.has(key) === hidden) return;
    }
    hidden ? hiddenColumnKeys.value.add(key) : hiddenColumnKeys.value.delete(key);
    hiddenColumnKeys.value = new Set(hiddenColumnKeys.value);
}
```

---

## 3. Error Handling

### 3.1 Missing Try/Catch in Async Operations

**File:** `composables/useTGridLoadOnDemand.ts`

```typescript
async function loadKeys(path: string): Promise<any[]> {
    return promiseFromJq<any[]>(ajaxFn(path));
}

async function initialize() {
    const ft = demandFeature();
    if (!ft || !core.pagingFeature.value) return;
    const keys = await loadKeys(ft.allKeysPath);  // No error handling
    loaderKeys.value = keys;
```

**Recommendation:** Add error handling with user feedback:

```typescript
async function initialize(): Promise<void> {
    // ...
    try {
        const keys = await loadKeys(ft.allKeysPath);
        loaderKeys.value = keys;
    } catch (err) {
        console.error('Failed to load keys:', err);
        // Optionally notify user via options.errorOccurred()
    }
}
```

### 3.2 Silent Failures in Clipboard Operations

**File:** `composables/useTGridCopyPaste.ts`

```typescript
try {
    await navigator.clipboard.writeText(text);
} catch {
    /* fallback */
}
```

The fallback to `clipboardText.value` is good, but there's no user notification if both fail. Consider:

```typescript
try {
    await navigator.clipboard.writeText(text);
} catch (err) {
    if (!clipboardText.value) {
        console.warn('Copy to clipboard failed:', err);
    }
}
```

### 3.3 localStorage Error Handling

**File:** `composables/useTGridFiltering.ts`

```typescript
try {
    localStorage.setItem(`mgrid_filter_${gridId}`, JSON.stringify(state));
} catch {
    /* ignore quota */
}
```

Good practice! This should be the pattern for other storage operations.

### 3.4 Missing Error Boundary for onChange Callbacks

**File:** `composables/useTGridSpecialColumn.ts`

```typescript
let res: any;
try {
    res = await special.onChange(columnKey, rowId, pastedText, origValue);
} catch {
    return true;
}
```

This catches errors but discards them. Consider logging:

```typescript
try {
    res = await special.onChange(columnKey, rowId, pastedText, origValue);
} catch (err) {
    console.error('Special column onChange failed:', err);
    return true;
}
```

---

## 4. Performance

### 4.1 Unnecessary Set Creation for Reactivity

**Files affected:**
- `composables/useTGridColumns.ts`
- `composables/useTGridDataSource.ts`

```typescript
// useTGridColumns.ts line 92
hiddenColumnKeys.value = new Set(hiddenColumnKeys.value);

// useTGridDataSource.ts line 139
hiddenRowIds.value = new Set();
```

Vue 3's `ref` does not automatically track `Set` mutations. However, `Map` mutations are similarly not tracked. Consider using plain objects or arrays for better Vue reactivity:

```typescript
// Alternative: Use object with keys
const hiddenColumnKeys = ref<Record<string, true>>({});

function hideColumn(key: string) {
    hiddenColumnKeys.value[key] = true;
    // No need to recreate object
}
```

### 4.2 Deep Watch on DataSource

**File:** `composables/useTGridFiltering.ts` (line 118)

```typescript
watch(
    () => core.options.value.dataSource,
    () => initFilterMaster(),
    {deep: true},
);
```

`deep: true` on large arrays is expensive. Consider:

```typescript
watch(
    () => core.options.value.dataSource.length,
    () => initFilterMaster(),
);
```

### 4.3 Repeated Column Lookups

**Files affected:**
- `composables/useTGridFiltering.ts`
- `composables/useTGridCopyPaste.ts`
- `composables/useTGridCellFormatter.ts`

Multiple methods iterate over `columns.activeFlatColumns.value` to find a column by key. Consider caching:

```typescript
const columnMap = computed(() => {
    const m = new Map<string, TGridColumn>();
    for (const col of columns.activeFlatColumns.value) {
        m.set(col.key, col);
    }
    return m;
});

function findColumn(key: string): TGridColumn | undefined {
    return columnMap.value.get(key);
}
```

### 4.4 Clone Deep in Computed Properties

**File:** `composables/useTGridDataSource.ts`

```typescript
function getDataSource(mergedRows: Record<string, any>[]): Record<string, any>[] {
    return cloneDeep(mergedRows);
}
```

Every call creates a full deep clone. If callers only need read access, consider providing a non-cloned version:

```typescript
function getDataSource(): Record<string, any>[] {
    return mergedRows;  // Direct reference for read-only
}
```

### 4.5 Redundant Computed Dependencies

**File:** `composables/useTGridSummaries.ts`

```typescript
const summaryValues = computed(() => {
    void dataSource.dirties.value;
    void dataSource.insertions.value;
    void dataSource.hiddenRowIds.value;
    // ...
});
```

Using `void` to track dependencies is fragile. Consider using a single derived value:

```typescript
const dataVersion = computed(() => ({
    dirties: dataSource.dirties.value,
    insertions: dataSource.insertions.value,
    hiddenRowIds: dataSource.hiddenRowIds.value,
    // ...
}));
```

---

## Summary

| Category | Issues Found | Priority |
|----------|--------------|----------|
| Type Safety | 5 | High |
| Code Duplication | 4 | Medium |
| Error Handling | 4 | Medium |
| Performance | 5 | Medium |

### Recommended Actions

1. **High Priority:** Replace loose `any` types in `types.ts` with constrained types
2. **Medium Priority:** Extract `isBlankValue()` and sort comparison to shared utilities
3. **Medium Priority:** Add error handling to `useTGridLoadOnDemand` async operations
4. **Low Priority:** Consider Vue 3 reactivity optimizations for Set/Map usage

### Testing Notes

The codebase has comprehensive test coverage under `test/`. Integration tests use `integration-harness.ts`. Before making changes, ensure tests pass:

```bash
cd uk.vue/src/main/webapp
npm test -- --grep "tgrid"
```
