/**
 * sync-tsx-spec13.cjs — đồng bộ khối JSON §13 (I18N keys) trong SPEC.md của nhóm TSX
 * với bundle `i18n/vi.json` (sinh từ VM).
 *
 * Mục đích: SPEC §13 và bundle phải khớp 1–1 (0 thiếu / 0 thừa) — cùng nguồn chuẩn.
 * Chạy:  node scripts/sync-tsx-spec13.cjs [--check]
 */
const fs = require('fs')
const path = require('path')

const ROOT = path.resolve(__dirname, '..', '..', '..', '..')
const TSX_ROOT = path.join(ROOT, '.claude', 'screens', 'TSX')

/** Màn → thư mục variant. */
const SCREENS = [
    '001/a', '001/b', '001/c', '002/a', '002/b', '003/a', '101/a', '102/a',
]

const checkOnly = process.argv.includes('--check')
let failed = 0

for (const dir of SCREENS) {
    const specPath = path.join(TSX_ROOT, dir, 'SPEC.md')
    const bundlePath = path.join(TSX_ROOT, dir, 'i18n', 'vi.json')

    const bundle = JSON.parse(fs.readFileSync(bundlePath, 'utf8'))
    const entries = {}
    for (const key of Object.keys(bundle)) {
        if (key === 'screenId' || key === 'screenName') continue
        entries[key] = bundle[key]
    }

    const spec = fs.readFileSync(specPath, 'utf8')
    const sectionIdx = spec.indexOf('## §13')
    if (sectionIdx === -1) {
        console.error(`[sync-tsx-spec13] ${dir}: không tìm thấy §13`)
        failed++
        continue
    }
    const start = spec.indexOf('```json', sectionIdx)
    if (start === -1) {
        console.error(`[sync-tsx-spec13] ${dir}: không tìm thấy khối JSON trong §13`)
        failed++
        continue
    }
    const jsonStart = start + '```json'.length
    const end = spec.indexOf('```', jsonStart)
    if (end === -1) {
        console.error(`[sync-tsx-spec13] ${dir}: khối JSON §13 không đóng`)
        failed++
        continue
    }

    const payload = {}
    for (const key of Object.keys(entries).sort()) payload[key] = entries[key]
    const next = spec.slice(0, jsonStart) + '\n' + JSON.stringify(payload, null, 2) + '\n' + spec.slice(end)

    if (next === spec) {
        console.log(`[sync-tsx-spec13] ${dir} — ${Object.keys(payload).length} key · khớp (không đổi)`)
        continue
    }
    if (checkOnly) {
        console.error(`[sync-tsx-spec13] ${dir}: §13 KHÔNG khớp bundle (${Object.keys(payload).length} key)`)
        failed++
        continue
    }
    fs.writeFileSync(specPath, next, 'utf8')
    console.log(`[sync-tsx-spec13] ${dir} — ${Object.keys(payload).length} key · đã đồng bộ`)
}

if (failed) {
    console.error(`[sync-tsx-spec13] ${failed} màn lệch — chạy lại không có --check để sửa.`)
    process.exit(1)
}
