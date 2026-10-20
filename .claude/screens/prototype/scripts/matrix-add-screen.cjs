/**
 * matrix-add-screen.cjs — register a screen in the STEP-3 MATRIX table.
 *
 * The table has two row shapes in the repo:
 *   - full form (10 cells): | # | ID | Name | Validator | Gate A | Gate B | Gate C | Quality | Status | Notes |
 *   - short form (6 cells): | # | ID | Name | Validator | Status | Notes |
 * New rows are always written in the full form; the "#" column of every following row is
 * renumbered so the sequence stays contiguous.
 *
 * Usage: node scripts/matrix-add-screen.cjs <afterScreenId> <newScreenId> <newScreenName> <validator> <quality> <status> <notes>
 */
const fs = require('fs')
const path = require('path')

const ROOT = path.resolve(__dirname, '..', '..', '..', '..')
const MATRIX = path.join(ROOT, '.claude', 'workflows', 'step3', 'MATRIX.md')

const [, , afterId, newId, newName, validator, quality, status, notes] = process.argv
if (!afterId || !newId || !newName) {
    console.error('Usage: node matrix-add-screen.cjs <afterId> <newId> <name> <validator> <quality> <status> <notes>')
    process.exit(1)
}

const text = fs.readFileSync(MATRIX, 'utf8')
const eol = text.includes('\r\n') ? '\r\n' : '\n'
const lines = text.split(/\r?\n/)

const rowRe = /^\|\s*(\d+)\s*\|\s*([A-Z]{2,4}-\d{3}[A-Z])\s*\|/
let insertAt = -1
for (let i = 0; i < lines.length; i++) {
    const m = lines[i].match(rowRe)
    if (m && m[2] === afterId) {
        insertAt = i + 1
        break
    }
}
if (insertAt === -1) {
    console.error(`Row for ${afterId} not found`)
    process.exit(1)
}

// Renumber the rows after the insert point.
let anchorNumber = 0
for (let i = 0; i < lines.length; i++) {
    const m = lines[i].match(rowRe)
    if (!m) continue
    if (i < insertAt) {
        anchorNumber = parseInt(m[1], 10)
    } else {
        const newNumber = anchorNumber + (i - insertAt) + 2
        lines[i] = lines[i].replace(rowRe, `| ${newNumber} | ${m[2]} |`)
    }
}

const gateA = validator === '**PASS**' ? '**PASS**' : 'FAIL'
const gateB = quality === 'DESIGN_PASS' ? '**PASS**' : '—'
const gateC = quality === 'DESIGN_PASS' ? '**PASS**' : '—'
const row = `| ${anchorNumber + 1} | ${newId} | ${newName} | ${validator} | ${gateA} | ${gateB} | ${gateC} | ${quality} | ${status} | ${notes} |`
lines.splice(insertAt, 0, row)

fs.writeFileSync(MATRIX, lines.join(eol), 'utf8')
console.log(`Inserted ${newId} after ${afterId} (row ${anchorNumber + 1}).`)
