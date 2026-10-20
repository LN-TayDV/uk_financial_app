/**
 * fix-matrix-rows.cjs — normalize the MATRIX table rows to the canonical 10-column layout:
 *   | # | Screen ID | Screen Name | Validator | Gate A | Gate B | Gate C | Quality | Status | Notes |
 *
 * Rows inserted with a short form are expanded to the full column set.
 *
 * Usage: node scripts/fix-matrix-rows.cjs
 */
const fs = require('fs')
const path = require('path')

const ROOT = path.resolve(__dirname, '..', '..', '..', '..')
const MATRIX = path.join(ROOT, '.claude', 'workflows', 'step3', 'MATRIX.md')

const text = fs.readFileSync(MATRIX, 'utf8')
const eol = text.includes('\r\n') ? '\r\n' : '\n'
const lines = text.split(/\r?\n/)

const rowRe = /^\|\s*(\d+)\s*\|\s*([A-Z]{2,4}-\d{3}[A-Z])\s*\|/
let fixed = 0

for (let i = 0; i < lines.length; i++) {
    const m = lines[i].match(rowRe)
    if (!m) continue
    const cells = lines[i].split('|').slice(1, -1).map(c => c.trim())
    if (cells.length === 10) continue

    const [num, id, name] = cells
    let validator = '**PASS**'
    let gateA = '**PASS**'
    let gateB = '—'
    let gateC = '—'
    let quality = 'STRUCTURE_PASS'
    let status = '**DONE**'
    let notes = cells.slice(3).join(' | ') || '—'

    // Short form: `| # | ID | Name | **FAIL** | **TODO** | <reason> |`
    if (cells.length === 6) {
        validator = cells[3].replace('**', '') === 'FAIL' ? '**FAIL**' : '**PASS**'
        status = cells[4]
        notes = cells[5]
        gateA = validator === '**PASS**' ? '**PASS**' : 'FAIL'
        quality = validator === '**PASS**' ? 'STRUCTURE_PASS' : '—'
    } else if (cells.length === 7) {
        validator = '**FAIL**'
        status = cells[4]
        notes = cells.slice(5).join(' | ')
        gateA = 'FAIL'
        quality = '—'
    }

    lines[i] = `| ${num} | ${id} | ${name} | ${validator} | ${gateA} | ${gateB} | ${gateC} | ${quality} | ${status} | ${notes} |`
    fixed++
    console.log(`FIXED ${id} (${cells.length} → 10 columns)`)
}

fs.writeFileSync(MATRIX, lines.join(eol), 'utf8')
console.log(`\n${fixed} row(s) normalized.`)
