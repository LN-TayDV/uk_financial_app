import {readFileSync, writeFileSync} from 'node:fs'
const VM = 'src/views/tsx/001/a/tsx001.vm.ts'
let vm = readFileSync(VM, 'utf8')
vm = vm.replace("TSX001A_SECTION_KPI: 'Key indicators'", "TSX001A_SECTION_KPI: 'Value creation & risk'")
vm = vm.replace("TSX001A_KPI_SPREAD: 'ROIC−WACC spread'", "TSX001A_KPI_SPREAD: 'ROIC − WACC value spread'")
vm = vm.replace("TSX001A_ROW_SPREAD: 'ROIC−WACC spread'", "TSX001A_ROW_SPREAD: 'ROIC − WACC value spread'")
writeFileSync(VM, vm, 'utf8')
console.log('OK — EN i18n fixes applied')
