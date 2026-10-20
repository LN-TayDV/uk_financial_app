/**
 * normalize-spec-checklist.cjs — normalize the §11 §36B checklist of every SPEC.md to the
 * canonical table format (with an explicit PASS/FAIL status column), matching the reference
 * screens (UID-002A, TSX-001A, ANL-002A).
 *
 * Content-preserving: each bullet "- [x] <criterion> — <evidence>" becomes
 * "| N | <criterion> | PASS | <evidence> |". Existing canonical tables are left untouched;
 * stale duplicate bullet blocks are removed.
 *
 * Usage: node scripts/normalize-spec-checklist.cjs [--check]
 */
const fs = require('fs')
const path = require('path')

const ROOT = path.resolve(__dirname, '..', '..', '..', '..')
const SCREENS_DIR = path.join(ROOT, '.claude', 'screens')
const CHECK_ONLY = process.argv.includes('--check')

const BULLET_RE = /^- \[([ xX])\]\s+(.*)$/
const TABLE_HEADER_RE = /^\|\s*#\s*\|\s*Criterion\s*\|/

function walk(dir, acc = []) {
    for (const e of fs.readdirSync(dir, {withFileTypes: true})) {
        const p = path.join(dir, e.name)
        if (e.isDirectory()) walk(p, acc)
        else if (e.name === 'SPEC.md') acc.push(p)
    }
    return acc
}

function rowsFromBullets(bullets) {
    return bullets.map((b, i) => {
        const parts = b.text.split(' — ')
        const criterion = parts[0].trim()
        const evidence = (parts.slice(1).join(' — ') || '—').trim()
        return `| ${i + 1} | ${criterion} | ${b.checked ? 'PASS' : 'FAIL'} | ${evidence} |`
    })
}

let changed = 0
let skipped = 0
for (const file of walk(SCREENS_DIR).sort()) {
    const text = fs.readFileSync(file, 'utf8')
    const eol = text.includes('\r\n') ? '\r\n' : '\n'
    const lines = text.split(/\r?\n/)

    const s11 = lines.findIndex(l => /36B Canonical Checklist/.test(l))
    if (s11 === -1) {
        skipped++
        continue
    }
    let sEnd = -1
    for (let i = s11 + 1; i < lines.length; i++) {
        if (/^##\s/.test(lines[i])) {
            sEnd = i
            break
        }
    }
    if (sEnd === -1) sEnd = lines.length

    // Collect every bullet inside §11 and remove them.
    const bullets = []
    const bulletIndexes = []
    for (let i = s11 + 1; i < sEnd; i++) {
        const m = lines[i].match(BULLET_RE)
        if (m) {
            bullets.push({checked: m[1].toLowerCase() === 'x', text: m[2]})
            bulletIndexes.push(i)
        }
    }
    if (bullets.length === 0) {
        skipped++
        continue
    }

    // Is there already a canonical table in §11?
    const hasTable = lines.slice(s11 + 1, sEnd).some(l => TABLE_HEADER_RE.test(l))

    // Remove the bullet lines (plus a trailing blank line left behind).
    for (const idx of bulletIndexes.reverse()) {
        lines.splice(idx, 1)
    }

    if (!hasTable) {
        const rows = rowsFromBullets(bullets)
        const table = [
            '| # | Criterion | Status | Evidence |',
            '|---|---|---|---|',
            ...rows,
        ]
        lines.splice(s11 + 1, 0, '', ...table)
    }

    const out = lines.join(eol)
    if (out !== text) {
        if (!CHECK_ONLY) fs.writeFileSync(file, out, 'utf8')
        changed++
        console.log(`${CHECK_ONLY ? 'CHECK' : 'UPDATE'} ${path.relative(SCREENS_DIR, file).split(path.sep).join('/')} (${bullets.length} bullets)`)
    } else {
        skipped++
    }
}

console.log(`\n${CHECK_ONLY ? 'would update' : 'updated'}: ${changed} SPEC file(s); skipped ${skipped}.`)
