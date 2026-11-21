import {readFileSync, writeFileSync} from 'node:fs'
const VM = 'src/views/tsx/001/a/tsx001.vm.ts'
let vm = readFileSync(VM, 'utf8')

// 1) Replace buildRow labels with conceptLabel
const old = `        buildRow('#30.1', t('TSX001A_ROW_PROFIT_MARGIN'), '%', 100, d, ''),
        buildRow('#30.2', t('TSX001A_ROW_ASSET_TURNOVER'), 'x', 1, a, ''),
        buildRow('#30.3', t('TSX001A_ROW_EQUITY_MULTIPLIER'), 'x', 1, e, ''),
        buildRow('#30', t('TSX001A_ROW_ROE'), '%', 100, roe, '30'),
        buildRow('#234', t('TSX001A_ROW_ROIC'), '%', 1, roic, '234'),
        buildRow('#233', t('TSX001A_ROW_SPREAD'), '%', 1, spread, '233'),
        buildRow('#141', t('TSX001A_ROW_EVA'), 'money', 1, eva, '141'),
        buildRow('#257', t('TSX001A_ROW_ZSCORE'), 'score', 1, z, '')`
const fresh = `        buildRow('#30.1', conceptLabel('#30.1') ?? t('TSX001A_ROW_PROFIT_MARGIN'), '%', 100, d, ''),
        buildRow('#30.2', conceptLabel('#30.2') ?? t('TSX001A_ROW_ASSET_TURNOVER'), 'x', 1, a, ''),
        buildRow('#30.3', conceptLabel('#30.3') ?? t('TSX001A_ROW_EQUITY_MULTIPLIER'), 'x', 1, e, ''),
        buildRow('#30', conceptLabel('#30') ?? t('TSX001A_ROW_ROE'), '%', 100, roe, '30'),
        buildRow('#234', conceptLabel('#234') ?? t('TSX001A_ROW_ROIC'), '%', 1, roic, '234'),
        buildRow('#233', conceptLabel('#233') ?? t('TSX001A_ROW_SPREAD'), '%', 1, spread, '233'),
        buildRow('#141', conceptLabel('#141') ?? t('TSX001A_ROW_EVA'), 'money', 1, eva, '141'),
        buildRow('#257', conceptLabel('#257') ?? t('TSX001A_ROW_ZSCORE'), 'score', 1, z, '')`
if (!vm.includes(old)) throw new Error('buildRow anchor not found')
vm = vm.replace(old, fresh)

// 2) Add conceptLabel import
if (!vm.includes('conceptLabel')) {
    const idx = vm.search(/^import /m)
    vm = vm.slice(0, idx) + `import {conceptLabel} from '@/views/tsx/tsxBusinessConcepts'\n` + vm.slice(idx)
}
writeFileSync(VM, vm, 'utf8')
console.log('OK — 001a buildRow now uses concept labels')
