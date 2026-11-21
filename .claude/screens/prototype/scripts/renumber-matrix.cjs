/**
 * renumber-matrix.cjs — insert a screen row into the STEP-3 MATRIX table and renumber
 * the "#" column so the sequence stays contiguous.
 *
 * Usage: node scripts/renumber-matrix.cjs <afterScreenId> <newScreenId> <newScreenName> <notes>
 */
const fs = require('fs')
const path = require('path')

const ROOT = path.resolve(__dirname, '..', '..', '..', '..')
const MATRIX = path.join(ROOT, '.claude', 'workflows', 'step3', 'MATRIX.md')

const [, , afterId, newId, newName, notes] = process.argv
if (!afterId || !newId || !newName) {
    console.error('Usage: node renumber-matrix.cjs <afterScreenId> <newScreenId> <newScreenName> [notes]')
    process.exit(1)
}

const text = fs.readFileSync(MATRIX, 'utf8')
const eol = text.includes('\r\n') ? '\r\n' : '\n'
const lines = text.split(/\r?\n/)

const rowRe = /^\|\s*(\d+)\s*\|\s*([A-Z]{2,4}-\d{3}[A-Z])\s*\|/
let insertAt = -1
for (let i = 0; i < lines.length; i++) {
    const m = lines[i].match(rowRe)
    if (!m) continue
    if (m[2] === afterId) {
        insertAt = i + 1
        break
    }
}
if (insertAt === -1) {
    console.error(`Row for ${afterId} not found`)
    process.exit(1)
}

const newRow = `| 0 | ${newId} | ${newName} | **PASS** | **DONE** | ${notes} |`

// Renumber every numbered row after the insert point (the new row takes anchor+1).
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
const newRowNumber = anchorNumber + 1
const insertedRow = newRow.replace(/^\| 0 \|/, `| ${newRowNumber} |`)
lines.splice(insertAt, 0, insertedRow)

fs.writeFileSync(MATRIX, lines.join(eol), 'utf8')
console.log(`Inserted ${newId} after ${afterId} (row ${newRowNumber}).`)
