import {readFileSync, writeFileSync} from 'node:fs'
const P = 'src/components/tsx/tsxMetricDetail.style.css'
let s = readFileSync(P, 'utf8')
const add = `
/* ── Tab Phương pháp (nghiệp vụ) ── */
.tsxmd-question {
    font-size: 14px;
    line-height: 1.55;
    color: var(--tsx-text);
    margin: 0;
}

.tsxmd-hint--warn { color: var(--tsx-warning); }
.tsxmd-hint--ref { font-style: italic; }

.tsxmd-method-card {
    display: flex;
    flex-direction: column;
    gap: var(--space-sm);
}

.tsxmd-method-card__head {
    display: flex;
    gap: var(--space-sm);
    flex-wrap: wrap;
}

.tsxmd-method-card__name {
    font-size: 15px;
    font-weight: 600;
    margin: 0;
    color: var(--tsx-text);
}

.tsxmd-card--muted {
    background: var(--tsx-bg);
}

.tsxmd-expression {
    margin: 0;
    padding: var(--space-sm) var(--space-md);
    background: var(--tsx-card-bg);
    border: 1px solid var(--tsx-border);
    border-radius: var(--tsx-radius-sm);
    font-family: 'Noto Sans Mono', monospace;
    font-size: 12px;
    white-space: pre-wrap;
    word-break: break-word;
    color: var(--tsx-text);
}
`
if (!s.includes('.tsxmd-method-card')) {
    s = s + add
    writeFileSync(P, s, 'utf8')
    console.log('OK — method tab CSS appended')
} else {
    console.log('CSS already present')
}
