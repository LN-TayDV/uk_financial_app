import {readFileSync, writeFileSync} from 'node:fs'
const P = 'src/views/tsx/tsxMetricDetail.ts'
let s = readFileSync(P, 'utf8')

// 1) Remove obsolete formula tab from TSX_DETAIL_TABS
const oldTabs = `export const TSX_DETAIL_TABS: TsxDetailTabDef[] = [
    {key: 'overview', labelKey: 'TSXMD_TAB_OVERVIEW'},
    {key: 'history', labelKey: 'TSXMD_TAB_HISTORY'},
    {key: 'chart', labelKey: 'TSXMD_TAB_CHART'},
    {key: 'inputs', labelKey: 'TSXMD_TAB_INPUTS'},
    {key: 'matrix', labelKey: 'TSXMD_TAB_MATRIX'},
    {key: 'method', labelKey: 'TSXMD_TAB_METHOD'},
    {key: 'source', labelKey: 'TSXMD_TAB_SOURCE'},
    {key: 'provenance', labelKey: 'TSXMD_TAB_PROVENANCE'},
]`
const newTabs = `export const TSX_DETAIL_TABS: TsxDetailTabDef[] = [
    {key: 'overview', labelKey: 'TSXMD_TAB_OVERVIEW'},
    {key: 'method', labelKey: 'TSXMD_TAB_METHOD'},
    {key: 'history', labelKey: 'TSXMD_TAB_HISTORY'},
    {key: 'inputs', labelKey: 'TSXMD_TAB_INPUTS'},
    {key: 'matrix', labelKey: 'TSXMD_TAB_MATRIX'},
    {key: 'source', labelKey: 'TSXMD_TAB_SOURCE'},
    {key: 'provenance', labelKey: 'TSXMD_TAB_PROVENANCE'},
]`
if (!s.includes(oldTabs)) throw new Error('TSX_DETAIL_TABS anchor not found')
s = s.replace(oldTabs, newTabs)

writeFileSync(P, s, 'utf8')
console.log('OK — TSX_DETAIL_TABS reworked (method after overview, formula dropped)')
