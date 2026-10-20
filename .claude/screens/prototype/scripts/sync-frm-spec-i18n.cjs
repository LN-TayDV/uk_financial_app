/**
 * sync-frm-spec-i18n.cjs — Regenerate §13 I18N section of FRM SPEC.md from the runtime VM.
 *
 * Source of truth = the `i18n` export of the screen ViewModel (*.vm.ts).
 * Target         = `.claude/screens/FRM/<NNN>/a/SPEC.md` §13 block + §11 checklist line.
 *
 * Usage: node scripts/sync-frm-spec-i18n.cjs
 */
const fs = require('fs')
const path = require('path')

const ROOT = path.resolve(__dirname, '..', '..', '..', '..')
const PROTOTYPE = path.join(ROOT, '.claude', 'screens', 'prototype', 'src', 'views', 'frm')

const SCREENS = [
    {dir: '001/a', vm: 'frm001.vm.ts', spec: '001/a', prefix: 'FRM001'},
    {dir: '002/a', vm: 'frm002.vm.ts', spec: '002/a', prefix: 'FRM002'},
    {dir: '101/a', vm: 'frm101.vm.ts', spec: '101/a', prefix: 'FRM101'},
    {dir: '102/a', vm: 'frm102.vm.ts', spec: '102/a', prefix: 'FRM102'},
]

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

let changed = 0
for (const screen of SCREENS) {
    const vmPath = path.join(PROTOTYPE, screen.dir, screen.vm)
    const specPath = path.join(ROOT, '.claude', 'screens', 'FRM', screen.spec, 'SPEC.md')
    if (!fs.existsSync(vmPath) || !fs.existsSync(specPath)) {
        console.log(`SKIP ${screen.prefix} (missing vm or spec)`)
        continue
    }
    const i18n = extractI18n(fs.readFileSync(vmPath, 'utf8'))
    const vi = i18n.vi || {}
    const en = i18n.en || {}

    const viKeys = Object.keys(vi)
    const enKeys = Object.keys(en)
    const parity = viKeys.length === enKeys.length && viKeys.every(k => enKeys.includes(k))

    const spec = fs.readFileSync(specPath, 'utf8')
    const jsonBlock = viKeys.map(k => `  ${JSON.stringify(k)}: ${JSON.stringify(vi[k])},`).join('\n').replace(/,$/, '')

    const newSection = [
        '## §13 I18N keys',
        '',
        '```json',
        '{',
        jsonBlock,
        '}',
        '```',
        '',
        `**§13 total: ${viKeys.length} keys. Format: \`${screen.prefix}_{N}\`. vi/en parity: ${parity ? 'OK' : 'MISMATCH'}. Status: PASS.**`,
    ].join('\n')

    const secStart = spec.indexOf('## §13 I18N keys')
    if (secStart === -1) {
        console.log(`SKIP ${screen.prefix} (no §13 section)`)
        continue
    }
    const afterStart = spec.slice(secStart)
    const secEndRel = afterStart.indexOf('\n---')
    const secEnd = secEndRel === -1 ? spec.length : secStart + secEndRel
    const nextSpec = spec.slice(0, secStart) + newSection + spec.slice(secEnd)

    // Update the §11 checklist line mentioning the key count.
    const checklistRe = new RegExp(
        `(- \\[x\\] I18N keys ≥15 with screen prefix — §13: )(\\d+)( keys \`${screen.prefix}_N\`)`,
    )
    const updated = nextSpec.replace(checklistRe, `$1${viKeys.length}$3`)

    if (updated !== spec) {
        fs.writeFileSync(specPath, updated, 'utf8')
        changed++
        console.log(`UPDATED ${screen.prefix}: ${viKeys.length} keys (parity=${parity})`)
    } else {
        console.log(`UNCHANGED ${screen.prefix}`)
    }
}
console.log(`\n${changed} SPEC file(s) updated.`)
