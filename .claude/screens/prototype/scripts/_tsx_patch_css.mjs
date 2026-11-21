import fs from 'node:fs'
const P = 'src/views/tsx/tsx.shared.css'
let s = fs.readFileSync(P, 'utf8')
const anchor = '/* ── Responsive ──────────────────────────────────────────────────── */'
if (s.includes('/* ── Tab bar (Z-CMD) ─')) { console.log('already patched'); process.exit(0) }
const add = `/* ── Tab bar (Z-CMD) ─────────────────────────────────────────────── */
.tsx-shared-tabs {
    display: flex;
    gap: 8px;
    flex-wrap: wrap;
}

.tsx-shared-tab {
    display: inline-flex;
    align-items: center;
    height: 30px;
    padding: 0 12px;
    border: 1px solid var(--tsx-border);
    border-radius: var(--tsx-radius);
    background: var(--tsx-card-bg);
    color: var(--tsx-text);
    font-size: 12px;
    font-weight: 500;
    cursor: pointer;
    transition: all var(--tsx-transition);
    white-space: nowrap;
}

.tsx-shared-tab:hover:not(.tsx-shared-tab--active) {
    background: var(--tsx-bg);
    border-color: var(--tsx-primary);
}

.tsx-shared-tab--active {
    background: var(--tsx-primary);
    color: #fff;
    border-color: var(--tsx-primary);
}

/* ── Matrix cell (heatmap, TSX-002 / TSX-001a) ────────────────────── */
.tsx002-cell {
    padding: 0;
    border: none;
    background: transparent;
    color: inherit;
    font: inherit;
    font-variant-numeric: inherit;
    text-align: inherit;
    cursor: pointer;
    width: 100%;
    display: block;
}

.tsx002-cell__open {
    width: 100%;
    height: 100%;
    padding: 0;
    border: none;
    background: transparent;
    color: inherit;
    font: inherit;
    font-variant-numeric: inherit;
    text-align: inherit;
    cursor: pointer;
    display: block;
    text-decoration: none;
}

.tsx002-cell__open:hover {
    text-decoration: underline;
    text-underline-offset: 2px;
}

.tsx002-legend {
    display: flex;
    gap: var(--space-lg);
    list-style: none;
    padding: 0;
    margin: var(--space-md) 0 0 0;
    flex-wrap: wrap;
}

.tsx002-legend__item {
    display: flex;
    align-items: center;
    gap: var(--space-sm);
    font-size: 12px;
    color: var(--tsx-text-light);
}

.tsx002-legend__swatch {
    width: 18px;
    height: 12px;
    border-radius: 3px;
    display: inline-block;
    border: 1px solid var(--tsx-border);
}

/* Provenance: thẻ phương pháp — khu vực chuyên môn */
.tsx002-prov-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
    gap: var(--space-md);
}

.tsx002-prov-card {
    border: 1px solid var(--tsx-border);
    border-radius: var(--tsx-radius);
    padding: var(--space-md);
    background: var(--tsx-bg);
}

.tsx002-prov-formula {
    font-family: 'Noto Sans Mono', monospace;
    font-size: 11px;
    background: var(--tsx-card-bg);
    padding: var(--space-xs) var(--space-sm);
    border-radius: var(--tsx-radius-sm);
    border: 1px solid var(--tsx-border);
    word-break: break-all;
    max-width: 100%;
}

/* ── Explain (thẻ giải thích) ───────────────────────────────────── */
.explain-defs {
    margin: var(--space-md) 0;
    padding: 0;
    list-style: none;
    display: flex;
    flex-direction: column;
    gap: var(--space-sm);
}

.explain-defs__row {
    display: flex;
    gap: var(--space-md);
    font-size: 12px;
}

.explain-inputs {
    margin: 0;
    padding: var(--space-xs) 0;
}

.explain-note {
    font-size: 12px;
    color: var(--tsx-text-muted);
    margin: var(--space-sm) 0 0;
}

/* Source rows */
.tsx002-source-row {
    display: flex;
    gap: var(--space-md);
    align-items: baseline;
    font-size: 12px;
    padding: var(--space-sm) 0;
    border-bottom: 1px dashed var(--tsx-border);
}

.tsx002-source-row .tsx-shared-period {
    display: inline-block;
    min-width: 80px;
    font-weight: 600;
}

.tsx002-source-text {
    color: var(--tsx-text-light);
    flex: 1;
}

/* Catalog rows */
.tsx002-catalog-row {
    display: flex;
    gap: var(--space-md);
    align-items: baseline;
    font-size: 12px;
    padding: var(--space-sm) var(--space-md);
    border-radius: var(--tsx-radius-sm);
    background: var(--tsx-bg);
    border: 1px solid var(--tsx-border);
}

.tsx002-catalog-row .tsx-shared-period {
    display: inline-block;
    min-width: 120px;
    font-weight: 600;
    color: var(--tsx-primary);
}

.tsx002-catalog-text {
    color: var(--tsx-text-light);
    flex: 1;
}

/* ── Screen-level root classes (khoảng cách giữa các section) ───── */
.tsx001b, .tsx001c, .tsx002, .tsx002b, .tsx003, .tsx101, .tsx102 {
    display: flex;
    flex-direction: column;
    gap: var(--space-lg);
}

.tsx101-code {
    font-family: 'Noto Sans Mono', monospace;
    font-size: 11px;
    font-weight: 600;
    color: var(--tsx-primary);
}

.tsx101-range {
    display: flex;
    gap: var(--space-md);
    flex-wrap: wrap;
}

`
const i = s.indexOf(anchor)
if (i < 0) throw new Error('anchor not found')
fs.writeFileSync(P, s.slice(0, i) + add + s.slice(i))
console.log('patched tsx.shared.css')
