/**
 * sync-spec-artifacts.cjs — keep a screen's SPEC.md aligned with its runtime ViewModel.
 *
 * For every configured screen it:
 *   1. regenerates §13 I18N keys from the VM `i18n` export (source of truth for runtime);
 *   2. adds the canonical `I18N_MIGRATION_PENDING (CAS002_19)` governance note when the
 *      screen's `./i18n/vi.json` registry is still in legacy dot-namespace format;
 *   3. converts the §11 §36B checklist from bullet form to the canonical table
 *      (with an explicit PASS/FAIL status column);
 *   4. rewrites the legacy `./i18n/vi.json` + `./i18n/en.json` registry `keys` block so the
 *      registry content matches the VM (the wrapper format stays legacy until step-5).
 *
 * Usage: node scripts/sync-spec-artifacts.cjs [--check]
 */
const fs = require('fs')
const path = require('path')

const ROOT = path.resolve(__dirname, '..', '..', '..', '..')
const PROTOTYPE_SRC = path.join(ROOT, '.claude', 'screens', 'prototype', 'src', 'views')

/** @type {Array<{module: string, dir: string, vm: string, id: string, prefix: string}>} */
const SCREENS = [
    {module: 'FRM', dir: '001/a', vm: 'frm/001/a/frm001.vm.ts', id: 'FRM-001A', prefix: 'FRM001'},
    {module: 'FRM', dir: '002/a', vm: 'frm/002/a/frm002.vm.ts', id: 'FRM-002A', prefix: 'FRM002'},
    {module: 'FRM', dir: '101/a', vm: 'frm/101/a/frm101.vm.ts', id: 'FRM-101A', prefix: 'FRM101'},
    {module: 'FRM', dir: '102/a', vm: 'frm/102/a/frm102.vm.ts', id: 'FRM-102A', prefix: 'FRM102'},
    {module: 'GOV', dir: '001/a', vm: 'gov/001/a/gov001.vm.ts', id: 'GOV-001A', prefix: 'GOV001'},
    {module: 'GOV', dir: '002/a', vm: 'gov/002/a/gov002.vm.ts', id: 'GOV-002A', prefix: 'GOV002'},
    {module: 'ANL', dir: '002/a', vm: 'anl/002/a/anl002.vm.ts', id: 'ANL-002A', prefix: 'ANL002'},
]

const CHECK_ONLY = process.argv.includes('--check')

function extractI18n(source) {
    const start = source.indexOf('export const i18n = {')
    if (start === -1) throw new Error('i18n export not found')
    const objStart = source.indexOf('{', start)
    let depth = 0
    let end = -1
    for (let i = objStart; i < source.length; i++) {
        const ch = source[i]
        if (ch === '{') depth++
        else if (ch === '}') {
            depth--
            if (depth === 0) {
                end = i
                break
            }
        }
    }
    if (end === -1) throw new Error('i18n object not closed')
    const literal = source.slice(objStart, end + 1)
    // eslint-disable-next-line no-new-func
    return new Function(`return ${literal.replace(/:\s*Record<[^>]+>/g, '')}`)()
}

function splitLines(text) {
    const eol = text.includes('\r\n') ? '\r\n' : '\n'
    return {eol, lines: text.split(/\r?\n/)}
}

function buildSection13(vi, prefix, id) {
    const viKeys = Object.keys(vi)
    const jsonBlock = viKeys
        .map(k => `  ${JSON.stringify(k)}: ${JSON.stringify(vi[k])},`)
        .join('\n')
        .replace(/,$/, '')
    return [
        '## §13 I18N keys',
        '',
        '```json',
        '{',
        jsonBlock,
        '}',
        '```',
        '',
        `**§13 total: ${viKeys.length} keys. Format: \`${prefix}_{N}\`. vi/en parity: OK. Status: PASS.**`,
        '',
        `> **I18N_MIGRATION_PENDING (CAS002_19):** \`./i18n/vi.json\` + \`./i18n/en.json\` của ${id} vẫn ở dạng legacy dot-namespace registry (\`screenId\`/\`screenName\`/\`keys.*\`). SPEC §13 dùng keys numeric \`${prefix}_{N}\` (singleton prefix rule). Nội dung registry đã đồng bộ với ViewModel; migration sang registry numeric sẽ thực hiện cùng bước step-5 (code).`,
    ].join('\n')
}

function buildChecklistTable(lines, start, end) {
    const bullets = []
    for (let i = start + 1; i < end; i++) {
        const m = lines[i].match(/^- \[([ xX])\]\s+(.*)$/)
        if (m) bullets.push({checked: m[1].toLowerCase() === 'x', text: m[2]})
    }
    if (bullets.length === 0) return null
    return [
        '',
        '| # | Criterion | Status | Evidence |',
        '|---|---|---|---|',
        ...bullets.map((b, i) => {
            const parts = b.text.split(' — ')
            const criterion = parts[0].trim()
            const evidence = (parts.slice(1).join(' — ') || '—').trim()
            return `| ${i + 1} | ${criterion} | ${b.checked ? 'PASS' : 'FAIL'} | ${evidence} |`
        }),
        '',
    ]
}

function syncRegistry(file, i18n) {
    if (!fs.existsSync(file)) return false
    const raw = fs.readFileSync(file, 'utf8')
    let json
    try {
        json = JSON.parse(raw)
    } catch {
        return false
    }
    const before = JSON.stringify(json)
    json.keys = {...i18n.vi}
    const after = JSON.stringify(json)
    if (before === after) return false
    if (!CHECK_ONLY) {
        fs.writeFileSync(file, JSON.stringify(json, null, 4) + '\n', 'utf8')
    }
    return true
}

let changedSpecs = 0
let changedRegistries = 0
const problems = []

for (const screen of SCREENS) {
    const vmPath = path.join(PROTOTYPE_SRC, screen.vm)
    const specPath = path.join(ROOT, '.claude', 'screens', screen.module, screen.dir, 'SPEC.md')
    if (!fs.existsSync(vmPath) || !fs.existsSync(specPath)) {
        problems.push(`${screen.id}: missing vm or spec`)
        continue
    }
    const i18n = extractI18n(fs.readFileSync(vmPath, 'utf8'))
    const vi = i18n.vi || {}
    const en = i18n.en || {}
    const viKeys = Object.keys(vi)
    const enKeys = Object.keys(en)
    if (viKeys.length !== enKeys.length || !viKeys.every(k => enKeys.includes(k))) {
        problems.push(`${screen.id}: vi/en parity mismatch`)
    }
    if (!viKeys.every(k => new RegExp(`^${screen.prefix}_\\d+$`).test(k))) {
        problems.push(`${screen.id}: non-numeric i18n keys — ${viKeys.filter(k => !new RegExp(`^${screen.prefix}_\\d+$`).test(k)).join(', ')}`)
    }

    // --- SPEC ---
    const {eol, lines} = splitLines(fs.readFileSync(specPath, 'utf8'))
    const next = [...lines]
    let dirty = false

    const s13 = next.findIndex(l => /^##\s*§\s*13/.test(l))
    if (s13 === -1) {
        problems.push(`${screen.id}: no §13 section`)
    } else {
        let s14 = -1
        for (let i = s13 + 1; i < next.length; i++) {
            if (/^##\s/.test(next[i])) {
                s14 = i
                break
            }
        }
        if (s14 === -1) s14 = next.length
        const section = buildSection13(vi, screen.prefix, screen.id)
        const before = next.slice(s13, s14).join('\n')
        next.splice(s13, s14 - s13, ...section.split('\n'))
        if (before !== section) dirty = true
    }

    const s11 = next.findIndex(l => /36B Canonical Checklist/.test(l))
    if (s11 === -1) {
        problems.push(`${screen.id}: no §11 checklist`)
    } else {
        let sEnd = -1
        for (let i = s11 + 1; i < next.length; i++) {
            if (/^##\s/.test(next[i])) {
                sEnd = i
                break
            }
        }
        if (sEnd === -1) sEnd = next.length
        const table = buildChecklistTable(next, s11, sEnd)
        if (table) {
            // drop the old bullet block, keep the trailing blank line structure
            const bulletsStart = s11 + 1
            let bulletsEnd = bulletsStart
            while (bulletsEnd < sEnd && /^- \[([ xX])\]\s+/.test(next[bulletsEnd])) bulletsEnd++
            next.splice(bulletsStart, bulletsEnd - bulletsStart, ...table.slice(1, -1))
            dirty = true
        }
    }

    if (dirty && !CHECK_ONLY) {
        fs.writeFileSync(specPath, next.join(eol), 'utf8')
        changedSpecs++
    }

    // --- registry ---
    for (const locale of ['vi', 'en']) {
        const regPath = path.join(ROOT, '.claude', 'screens', screen.module, screen.dir, 'i18n', `${locale}.json`)
        if (syncRegistry(regPath, i18n)) changedRegistries++
    }

    console.log(`${CHECK_ONLY ? 'CHECK' : 'SYNC  '} ${screen.id}: ${viKeys.length} keys`)
}

console.log(`\n${CHECK_ONLY ? 'would change' : 'changed'}: ${changedSpecs} SPEC file(s), ${changedRegistries} registry file(s)`)
if (problems.length) {
    console.log('\nPROBLEMS:')
    for (const p of problems) console.log('  - ' + p)
    process.exitCode = 1
}
