import {describe, it, expect} from 'vitest'
import * as vm from './tsx001.vm'

describe('TSX001a VM — TS Hub', () => {
    it('fmtMoney formats billions as Tỷ', () => {
        expect(vm.fmtMoney(1_500_000_000)).toContain('Tỷ')
    })

    it('fmtMoney formats millions as M', () => {
        expect(vm.fmtMoney(5_000_000)).toContain('M')
    })

    it('fmtMoney formats small with locale', () => {
        expect(vm.fmtMoney(50000)).not.toContain('Tỷ')
    })

    it('periods has 7 entries', () => {
        expect(vm.periods.value).toHaveLength(7)
    })

    it('dataRows has 7 entries', () => {
        expect(vm.dataRows.value).toHaveLength(7)
    })

    it('onSaveView sets toast', () => {
        vm.onSaveView()
        expect(vm.showToast.value).toBe(true)
    })

    it('onExport sets toast', () => {
        vm.onExport()
        expect(vm.showToast.value).toBe(true)
    })

    it('onSendToCFO sets toast', () => {
        vm.onSendToCFO()
        expect(vm.showToast.value).toBe(true)
    })

    it('onAddSeries sets toast', () => {
        vm.onAddSeries()
        expect(vm.showToast.value).toBe(true)
    })
})