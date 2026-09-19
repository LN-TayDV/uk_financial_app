# 10 — Table (Grid) Audit

**Status: RESEARCH — NO CODE CHANGED.** Source: the tables/charts/modals research agent, 2026-09-02
(`[CRUD-AGENT]` item 1).

## Inventory

38 `index.vue` files render a grid (`nts-t-grid`/`nts-grid`/`nts-grid-list`), plus 4 `sbiz/*.vm.ts`
files build grid options directly in the VM: `apar/001,002,003,101`; `cbm/001,101`;
`cf/001,002,003,004,101,102,103`; `cfo/001,003,004,005,006,007,008,010,011,102,103`;
`data/001,002,003,004,005,006,101,102`; `form/101`; `home/001`; `sbiz/001,003,004,005`.

## Editability

**Zero grids anywhere in the repository — production screens or the `demo/001` component catalog —
set `editable:true`, `allowEdit`, or `onCellChange`.** The only grids with column-level `onChange`
callbacks at all are `sbiz/001,003,004,005`. Every other grid in the app is read-only presentation
of whatever array feeds `dataSource`.

## Persistence tracing for the 4 editable grids

- `SBIZ001A`: `onChange` → `editField()` → `saveProducts()` → `localStorage.setItem` (browser-local,
  not backend).
- `SBIZ003A/004A/005A`: `onChange` → `saveUnit()`/`saveCategory()`/`saveMaterial()`/
  `saveSupplier()`/`saveChannel()` → `sbizAjax()` → real `ajax()` call → `SbizStore` backend.

These are the only 4 grids in the app where an in-grid edit does anything beyond changing what's on
screen for the current tab session.

## Data source for the 34 read-only grids

Every read-only grid traced (representative sample: `CFO001A`'s DuPont driver grid, `HOME001A`'s
plan-vs-actual grid, and — by the `// TODO BE: nạp thật từ GET ...` comment pattern, confirmed for
the remainder — `APAR001-003A`, `DATA001-006A`, `SYS104A`, `SYS105A`, `CFO010A`, `CFO011A`) is bound
to a hardcoded module-level literal array (`const MOCK_X`/`const X_ROWS`), assigned to a `ref`/
`reactive`, watched into the grid's `dataSource`. No grid was found reading from `localStorage` or a
real `ajax()` result except the SBIZ set above and (indirectly, since its rows derive from real
formula-evaluate results) `SBIZ009A`.

## LAW.md compliance note

`.claude/LAW.md:15` (R8, `fn-uk-constitution.md`) requires business lists use `nts-grid*`, not raw
`<table>` — confirmed satisfied everywhere; no raw HTML table usage found for business data. This
is a UI-conformance pass, not a data-reality pass — LAW.md compliance and real-data-backing are
orthogonal, and this app is consistently compliant on the former while being mostly non-real on the
latter.

## Table‖chart pairing (cross-reference to `11`)

Where a grid has an adjacent chart on the same screen (`APAR002A`, `CFO003A`, `CF002A` confirmed;
others likely by pattern), both are confirmed to derive from the same underlying `computed()`
family — a correctly-paired presentation of a single (real or mock) dataset, per LAW.md's "always 2
panes at once" rule. The pairing mechanism itself is sound; only the underlying dataset's reality
varies per screen, per `03_SCREEN_REGISTRY.md`.
