/**
 * normalize-frm-spec-checklist.cjs — convert the §11 checklist of FRM SPEC.md
 * from bullet form to the canonical §36B table (with an explicit PASS/FAIL status
 * column), matching the structure used by the rest of the screen library.
 *
 * Usage: node scripts/normalize-frm-spec-checklist.cjs
 */
const fs = require('fs')
const path = require('path')

const ROOT = path.resolve(__dirname, '..', '..', '..', '..')
const SPECS = [
    '001/a',
    '002/a',
    '101/a',
    '102/a',
]

let changed = 0
for (const rel of SPECS) {
    const file = path.join(ROOT, '.claude', 'screens', 'FRM', rel, 'SPEC.md')
    if (!fs.existsSync(file)) {
        console.log(`SKIP ${rel} (no SPEC.md)`)
        continue
    }
    const text = fs.readFileSync(file, 'utf8')
    const eol = text.includes('\r\n') ? '\r\n' : '\n'
    const lines = text.split(/\r?\n/)
    const start = lines.findIndex(l => /36B Canonical Checklist/.test(l))
    if (start === -1) {
        console.log(`SKIP ${rel} (no §11 header)`)
        continue
    }
    let end = -1
    for (let i = start + 1; i < lines.length; i++) {
        if (/^##\s/.test(lines[i])) {
            end = i
            break
        }
    }
    if (end === -1) end = lines.length

    const bullets = []
    for (let i = start + 1; i < end; i++) {
        const m = lines[i].match(/^- \[([ xX])\]\s+(.*)$/)
        if (m) bullets.push({checked: m[1].toLowerCase() === 'x', text: m[2]})
    }
    if (bullets.length === 0) {
        console.log(`SKIP ${rel} (no checklist bullets)`)
        continue
    }

    const table = [
        '',
        '| # | Criterion | Status | Evidence |',
        '|---|---|---|---|',
        ...bullets.map((b, i) => {
            const parts = b.text.split(' — ')
            const criterion = parts[0].trim()
            const evidence = (parts.slice(1).join(' — ') || '—').trim()
            const status = b.checked ? 'PASS' : 'FAIL'
            return `| ${i + 1} | ${criterion} | ${status} | ${evidence} |`
        }),
        '',
    ]

    const next = [...lines.slice(0, start + 1), ...table, ...lines.slice(end)]
    const out = next.join(eol)
    if (out !== text) {
        fs.writeFileSync(file, out, 'utf8')
        changed++
        console.log(`UPDATED ${rel} (${bullets.length} checklist rows)`)
    } else {
        console.log(`UNCHANGED ${rel}`)
    }
}
console.log(`\n${changed} SPEC file(s) updated.`)
