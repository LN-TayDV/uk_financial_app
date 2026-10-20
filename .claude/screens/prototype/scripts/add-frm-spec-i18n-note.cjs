/**
 * add-frm-spec-i18n-note.cjs — add the canonical §13 governance note
 * (I18N_MIGRATION_PENDING per CAS002_19) to the FRM SPEC.md files whose
 * ./i18n registry is still in legacy dot-namespace format.
 *
 * Usage: node scripts/add-frm-spec-i18n-note.cjs
 */
const fs = require('fs')
const path = require('path')

const ROOT = path.resolve(__dirname, '..', '..', '..', '..')
const SPECS = [
    {rel: '001/a', id: 'FRM-001A', prefix: 'FRM001'},
    {rel: '002/a', id: 'FRM-002A', prefix: 'FRM002'},
    {rel: '101/a', id: 'FRM-101A', prefix: 'FRM101'},
    {rel: '102/a', id: 'FRM-102A', prefix: 'FRM102'},
]

let changed = 0
for (const {rel, id, prefix} of SPECS) {
    const file = path.join(ROOT, '.claude', 'screens', 'FRM', rel, 'SPEC.md')
    if (!fs.existsSync(file)) {
        console.log(`SKIP ${rel}`)
        continue
    }
    const text = fs.readFileSync(file, 'utf8')
    if (/I18N_MIGRATION_PENDING/.test(text)) {
        console.log(`UNCHANGED ${id} (note already present)`)
        continue
    }
    const eol = text.includes('\r\n') ? '\r\n' : '\n'
    const lines = text.split(/\r?\n/)
    const idx = lines.findIndex(l => /^\*\*§13 total:/.test(l))
    if (idx === -1) {
        console.log(`SKIP ${id} (no §13 total line)`)
        continue
    }
    const note = [
        '',
        `> **I18N_MIGRATION_PENDING (CAS002_19):** \`./i18n/vi.json\` + \`./i18n/en.json\` của ${id} vẫn ở dạng legacy dot-namespace registry (\`screenId\`/\`screenName\`/\`keys.*\`). SPEC §13 dùng keys numeric \`${prefix}_{N}\` (singleton prefix rule). Migration sang registry numeric sẽ thực hiện cùng bước step-5 (code) — không đổi registry trong bước design.`,
    ]
    lines.splice(idx + 1, 0, ...note)
    fs.writeFileSync(file, lines.join(eol), 'utf8')
    changed++
    console.log(`UPDATED ${id} (note added)`)
}
console.log(`\n${changed} SPEC file(s) updated.`)
