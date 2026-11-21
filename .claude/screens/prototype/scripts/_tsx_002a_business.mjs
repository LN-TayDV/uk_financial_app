import {readFileSync, writeFileSync} from 'node:fs'
const VM = 'src/views/tsx/002/a/tsx002.vm.ts'
let vm = readFileSync(VM, 'utf8')

const old = `const ROW_LABELS: Record<string, string> = {
    '#30.1': 'Biên lợi nhuận ròng',
    '#30.2': 'Vòng quay tài sản',
    '#30.3': 'Đòn bẩy tài chính',
    '#30': 'ROE',
    '#234': 'ROIC',
    '#233': 'Spread ROIC−WACC',
    '#141': 'EVA',
    '#257': 'Altman Z″',
}`
const fresh = `/**
 * Nhãn hàng ma trận — dùng tầng khái niệm nghiệp vụ khi có,
 * fallback về nhãn Việt cố định nếu Domain trả mã chưa đăng ký.
 */
const ROW_LABELS: Record<string, string> = {
    '#30.1': conceptLabel('#30.1') ?? 'Biên lợi nhuận ròng',
    '#30.2': conceptLabel('#30.2') ?? 'Vòng quay tài sản',
    '#30.3': conceptLabel('#30.3') ?? 'Đòn bẩy tài chính',
    '#30':   conceptLabel('#30')   ?? 'Lợi nhuận trên vốn chủ (ROE)',
    '#234':  conceptLabel('#234')  ?? 'Lợi suất trên vốn đầu tư (ROIC)',
    '#233':  conceptLabel('#233')  ?? 'Chênh lệch ROIC − WACC',
    '#141':  conceptLabel('#141')  ?? 'Giá trị kinh tế tạo ra (EVA)',
    '#257':  conceptLabel('#257')  ?? 'Chỉ số rủi ro suy thoái tài chính (Z)',
}`
if (!vm.includes(old)) throw new Error('ROW_LABELS anchor not found')
vm = vm.replace(old, fresh)

// add import
if (!vm.includes('conceptLabel')) {
    const importAnchor = `import {`
    // find first import statement and add after it
    const idx = vm.indexOf(`import type {`)
    if (idx === -1) {
        const idx2 = vm.search(/^import /m)
        vm = vm.slice(0, idx2) + `import {conceptLabel} from '@/views/tsx/tsxBusinessConcepts'\n` + vm.slice(idx2)
    } else {
        const endOfImport = vm.indexOf('\n', idx)
        vm = vm.slice(0, endOfImport+1) + `import {conceptLabel} from '@/views/tsx/tsxBusinessConcepts'\n` + vm.slice(endOfImport+1)
    }
}
writeFileSync(VM, vm, 'utf8')
console.log('OK — 002a ROW_LABELS now uses business concept labels')
