/**
 * report-validator.cjs — summarise validate-specs.cjs output by defect category.
 *
 * Usage: node scripts/report-validator.cjs [--json]
 */
const {execFileSync} = require('child_process')
const path = require('path')

const ROOT = path.resolve(__dirname, '..', '..', '..', '..')
const VALIDATOR = path.join(ROOT, '.claude', 'skills', 'step-3', 'validate-specs.cjs')

let out = ''
try {
    out = execFileSync('node', [VALIDATOR, '--json'], {cwd: ROOT, encoding: 'utf8', maxBuffer: 32 * 1024 * 1024})
} catch (e) {
    out = e.stdout || ''
}
if (!out.trim()) {
    console.error('no validator output')
    process.exit(1)
}
const data = JSON.parse(out)
const failed = data.results.filter(r => !r.pass)
const byCat = new Map()
for (const r of failed) {
    for (const d of r.defects) {
        const cat = d.split(':')[0].trim()
        if (!byCat.has(cat)) byCat.set(cat, [])
        byCat.get(cat).push(`${r.screen} — ${d}`)
    }
}
console.log(`total=${data.total} pass=${data.passed} fail=${data.failed} legacyPending=${data.legacyPending}\n`)
for (const [cat, items] of [...byCat.entries()].sort((a, b) => b[1].length - a[1].length)) {
    console.log(`### ${cat} (${items.length})`)
    for (const it of items.slice(0, 100)) console.log('  ' + it)
    console.log('')
}
