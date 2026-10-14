# Phase 6.7 — Historical Data Explorer Specification

This document specifies the Historical Data Explorer screen for the UK Financial App prototype.

## 1. Screen Overview

- **Screen Name**: Historical Data Explorer
- **Purpose**: Allow users to browse, filter, and visualize historical financial metrics (e.g., Country Risk Premium, Industry Unlevered Beta) sourced from the Damodaran reference data.
- **Location in App**: Accessible via navigation menu under "Analytics" → "Historical Data Explorer"
- **Data Source**: 
  - Primary: `KnowledgeProvider` service (specifically `getHistoricalObservations` method)
  - Secondary: Metric registry for metric metadata (to display canonical names, units, etc.)

## 2. Data Requirements

The screen requires the following data from the KnowledgeProvider:

### 2.1 Metrics
- List of all metrics (to populate metric filter dropdown)
- For each metric: `metricId`, `canonicalName`, `unit`, `dataFrequency`

### 2.2 Historical Observations
- Array of `HistoricalObservation` objects, filterable by:
  - `metricId` (optional)
  - `geographicScope` (optional)
  - `industryScope` (optional)
  - `period` (optional)
  - `effectiveDate` range (optional)
- Each observation includes:
  - `metricId`
  - `value` (numeric)
  - `unit`
  - `dataFrequency`
  - `period`
  - `effectiveDate`
  - `geographicScope`
  - `industryScope`
  - `measuredEntity`
  - `sourceArtifact`, `sourceSheet`, `sourceCell`
  - `methodologyVersion`
  - `verificationStatus`
  - `provenanceChain`

## 3. UI Components

### 3.1 Filter Panel (Collapsible Sidebar or Top Bar)
- **Metric Filter**: Dropdown (multi-select optional) populated from metric registry, showing `canonicalName` (with `metricId` as value). Default: all metrics.
- **Geographic Scope Filter**: Text input (with autocomplete from distinct values in data) or dropdown. Optional.
- **Industry Scope Filter**: Text input (with autocomplete) or dropdown. Optional.
- **Period Filter**: Dropdown (e.g., "2026", "2025", etc.) or text input. Optional.
- **Date Range Filter**: Two date pickers (from/to) for `effectiveDate`. Optional.
- **Apply Button**: Triggers data reload with selected filters.
- **Reset Button**: Clears all filters.

### 3.2 Data Table
- Columns:
  - Metric (canonicalName)
  - Value (formatted according to unit and dataFrequency)
  - Unit
  - Period
  - Effective Date
  - Geographic Scope
  - Industry Scope
  - Measured Entity
  - Source (artifact/sheet/cell)
  - Verification Status (badge: VERIFIED/PENDING/FAILED)
- Features:
  - Sortable columns (click header)
  - Pagination (configurable page size: 10, 25, 50, 100)
  - Column visibility toggle (users can show/hide columns)
  - Export to CSV button (exports current filtered data)
  - Row selection (for potential drill-down, though not required in spec)

### 3.3 Visualization Panel (Optional, for future enhancement)
- If time permits, a chart area could show:
  - Time series of a selected metric for a specific geographic/industry scope.
  - Comparison of multiple metrics.
- Chart types: Line chart (for temporal data), bar chart (for categorical comparisons).
- This is marked as optional in this spec; the MVP focuses on the data table.

### 3.4 Loading and Error States
- Loading spinner while data is being fetched.
- Error message if data fetch fails.
- Empty state message when no data matches filters.

## 4. Interactions

### 4.1 Initial Load
- On mount, the component:
  1. Fetches the list of metrics from `knowledgeProvider.getMetrics()`.
  2. Fetches all historical observations (no filters) via `knowledgeProvider.getHistoricalObservations()`.
  3. Populates the filter dropdowns with distinct values from the metrics and observations (for geographicScope, industryScope, period).

### 4.2 Filter Changes
- When user changes any filter and clicks "Apply":
  - The component calls `knowledgeProvider.getHistoricalObservations(filters)` where `filters` is an object containing the non-empty filter values.
  - The table updates with the new data.
  - The URL query parameters are updated to reflect the current filters (for shareability).

### 4.3 Table Interactions
- Clicking a column header sorts the table by that column (toggle ascending/descending).
- Changing page size updates the pagination.
- Clicking "Export CSV" downloads a CSV of the currently displayed data (respecting pagination? Typically exports all filtered data, not just current page—specify).
- Hovering over a row highlights it; clicking a row could select it (for future actions).

### 4.4 Responsive Design
- On desktop: filter panel visible alongside table (or in a sidebar that can be collapsed).
- On mobile: filter panel collapses into a dropdown or modal; table takes full width.

## 5. Implementation Notes

### 5.1 Vue.js Composition
- Use Vue 3 Composition API.
- Create a composable `useHistoricalDataExplorer` that encapsulates:
  - State: metrics, observations, filters, loading, error.
  - Methods: fetchMetrics, fetchObservations, applyFilters, resetFilters, exportCSV.
- The view component (`HistoricalDataExplorer.vue`) uses this composable.

### 5.2 Data Handling
- Observations are deep-copied by the KnowledgeProvider to prevent mutation.
- Format values for display:
  - PERCENT: show as `x.xx%` (value already in percent? In our data, CRP is in percent, beta is ratio).
  - RATIO: show as `x.xxxx`.
  - Follow unit from observation.
- Date formatting: use `YYYY-MM-DD` for effectiveDate.

### 5.3 Error Handling
- If `getMetrics` fails, show error and disable metric filter.
- If `getHistoricalObservations` fails, show error and empty table.

### 5.4 Performance
- Debounce filter input fields (for text inputs) to avoid excessive calls.
- Consider caching observations if data is static (it is, for this MVP).

## 6. Acceptance Criteria

- [ ] User can filter observations by metric, geographic scope, industry scope, period, and date range.
- [ ] Table displays all relevant observation fields with proper formatting.
- [ ] Table is sortable by any column.
- [ ] User can change page size and navigate pages.
- [ ] User can export current filtered data to CSV.
- [ ] Loading and error states are handled appropriately.
- [ ] The screen is accessible (basic ARIA labels, keyboard navigable).

## 7. Open Questions / Future Work

- Should we support saving filter presets?
- Should we allow drilling down into a specific observation to see provenance details?
- Should we add visualization (charts) as a secondary tab?
- How to handle very large datasets (though current data is only 250 observations)?

## 8. References

- Data source: `reference_data_damodaran.json` (via KnowledgeProvider)
- Metric registry: `metric_registry.json`
- Formula registry: `phase6_4_formula_registry.json` (for context, though not directly used in this screen)
- WACC verification: `VP-WACC-001.json` (example of verified calculation)

## 9. Implementation Status

As of this specification, the following is already implemented:
- KnowledgeProvider interface and DataSourceClass (`src/types/knowledge.ts`, `src/services/KnowledgeProvider.ts`)
- Static JSON data copied to `src/assets/data/`
- Metric registry (8 metrics)
- Historical domain (250 observations)
- Formula registry (3 formulas)
- WACC pilot verification (1 test)

What remains for this screen:
- Create the Vue.js component (`src/views/hde/HistoricalDataExplorer.vue` or similar)
- Add route to router
- Potentially add a nav item

However, per the task constraints, if we cannot implement due to time or dependencies, we stop at the specification. Given that the data and provider are ready, a developer could implement this screen quickly using the spec.
