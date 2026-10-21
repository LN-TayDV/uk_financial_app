/**
 * gen-tsx-i18n — sinh `.claude/screens/TSX/<NNN>/<v>/i18n/{vi,en}.json` từ `export const i18n` trong VM.
 *
 * Mục đích: bảo đảm i18n bundle **luôn khớp 1–1** với VM (không viết tay lệch).
 * Chạy:  node scripts/gen-tsx-i18n.mjs
 *
 * ⚠ Ngoài 8 bundle theo màn, script còn sinh **bundle dùng chung** `.claude/screens/TSX/_shared/i18n/{vi,en}.json`
 *   từ `src/views/tsx/tsxMetricDetail.ts` (namespace `TSXMD_`) — dùng cho Metric Detail Workspace
 *   mà 8 màn TSX cùng nhúng.
 */
import {readFileSync, writeFileSync, mkdirSync} from 'node:fs'
import {dirname, join, resolve} from 'node:path'
import {fileURLToPath} from 'node:url'

const here = dirname(fileURLToPath(import.meta.url))
const repoRoot = resolve(here, '..', '..', '..', '..')
const vmRoot = join(repoRoot, '.claude/screens/prototype/src/views/tsx')
const outRoot = join(repoRoot, '.claude/screens/TSX')

/** Mã màn → {vm, screenId, screenNameVi, screenNameEn} */
const SCREENS = [
    {dir: '001/a', vm: 'tsx001.vm.ts', id: 'TSX001A', nameVi: 'TSX-001a — Workspace đa kỳ', nameEn: 'TSX-001a — Multi-period workspace'},
    {dir: '001/b', vm: 'tsx001b.vm.ts', id: 'TSX001B', nameVi: 'TSX-001b — Quy đổi đa tiền tệ', nameEn: 'TSX-001b — Multi-currency conversion'},
    {dir: '001/c', vm: 'tsx001c.vm.ts', id: 'TSX001C', nameVi: 'TSX-001c — Xuất dữ liệu', nameEn: 'TSX-001c — Data export'},
    {dir: '002/a', vm: 'tsx002.vm.ts', id: 'TSX002A', nameVi: 'TSX-002a — Ma trận chỉ tiêu × kỳ', nameEn: 'TSX-002a — Metric × period matrix'},
    {dir: '002/b', vm: 'tsx002b.vm.ts', id: 'TSX002B', nameVi: 'TSX-002b — Biến động theo kỳ', nameEn: 'TSX-002b — Period-over-period variance'},
    {dir: '003/a', vm: 'tsx003.vm.ts', id: 'TSX003A', nameVi: 'TSX-003a — So sánh kỳ (YoY · TTM · CAGR)', nameEn: 'TSX-003a — Period comparison (YoY · TTM · CAGR)'},
    {dir: '101/a', vm: 'tsx101.vm.ts', id: 'TSX101A', nameVi: 'TSX-101a — Metric yêu thích & dải kỳ mặc định', nameEn: 'TSX-101a — Favourite metrics & default range'},
    {dir: '102/a', vm: 'tsx102.vm.ts', id: 'TSX102A', nameVi: 'TSX-102a — Period spine & horizon', nameEn: 'TSX-102a — Period spine & horizon'},
]

function extractBlock(source, lang) {
    const marker = new RegExp(`^\\s+${lang}:\\s*\\{`, 'm')
    const m = marker.exec(source)
    if (!m) throw new Error(`không tìm thấy block "${lang}:"`)
    const start = source.indexOf('{', m.index)
    let depth = 0
    for (let i = start; i < source.length; i++) {
        const ch = source[i]
        if (ch === '{') depth++
        else if (ch === '}') {
            depth--
            if (depth === 0) {
                return source.slice(start, i + 1)
            }
        }
    }
    throw new Error(`block "${lang}:" không đóng`)
}

for (const screen of SCREENS) {
    const vmPath = join(vmRoot, screen.dir, screen.vm)
    const source = readFileSync(vmPath, 'utf8')

    // eslint-disable-next-line no-new-func
    const vi = new Function(`return (${extractBlock(source, 'vi')})`)()
    // eslint-disable-next-line no-new-func
    const en = new Function(`return (${extractBlock(source, 'en')})`)()

    const viKeys = Object.keys(vi).sort()
    const enKeys = Object.keys(en).sort()
    if (viKeys.join('|') !== enKeys.join('|')) {
        throw new Error(`${screen.id}: vi/en lệch nhau`)
    }

    const outDir = join(outRoot, screen.dir, 'i18n')
    mkdirSync(outDir, {recursive: true})

    for (const [lang, bundle, name] of [
        ['vi', vi, screen.nameVi],
        ['en', en, screen.nameEn],
    ]) {
        const payload = {screenId: screen.id, screenName: name}
        for (const key of viKeys) payload[key] = bundle[key]
        writeFileSync(join(outDir, `${lang}.json`), JSON.stringify(payload, null, 4) + '\n', 'utf8')
    }

    console.log(`[gen-tsx-i18n] ${screen.id} — ${viKeys.length} keys → ${screen.dir}/i18n`)
}

// ── Bundle **dùng chung** (namespace `TSXMD_`) ────────────────────────────
// Metric Detail Workspace nhúng ở 8 màn → nhãn nằm ở module chung, không thuộc màn nào.
// Bundle riêng ở `_shared/i18n/` để không trộn namespace với bundle từng màn (§36D).
{
    const sharedPath = join(vmRoot, 'tsxMetricDetail.ts')
    const source = readFileSync(sharedPath, 'utf8')

    // eslint-disable-next-line no-new-func
    const vi = new Function(`return (${extractBlock(source, 'vi')})`)()
    // eslint-disable-next-line no-new-func
    const en = new Function(`return (${extractBlock(source, 'en')})`)()

    const viKeys = Object.keys(vi).sort()
    const enKeys = Object.keys(en).sort()
    if (viKeys.join('|') !== enKeys.join('|')) {
        throw new Error('TSX_SHARED: vi/en lệch nhau')
    }
    const bad = viKeys.filter(k => !k.startsWith('TSXMD_'))
    if (bad.length) {
        throw new Error(`TSX_SHARED: khoá không thuộc namespace TSXMD_: ${bad.join(', ')}`)
    }

    const outDir = join(outRoot, '_shared', 'i18n')
    mkdirSync(outDir, {recursive: true})

    for (const [lang, bundle, name] of [
        ['vi', vi, 'TSX — Shared (Metric Detail Workspace)'],
        ['en', en, 'TSX — Shared (Metric Detail Workspace)'],
    ]) {
        const payload = {screenId: 'TSX_SHARED', screenName: name}
        for (const key of viKeys) payload[key] = bundle[key]
        writeFileSync(join(outDir, `${lang}.json`), JSON.stringify(payload, null, 4) + '\n', 'utf8')
    }

    console.log(`[gen-tsx-i18n] TSX_SHARED — ${viKeys.length} keys → _shared/i18n`)
}
