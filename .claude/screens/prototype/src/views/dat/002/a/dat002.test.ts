import {describe, it, expect} from 'vitest'
import * as vm from './dat002.vm'

describe('DAT002a VM — BCTC Data Explorer', () => {
    it('fmtMoney returns dash for null', () => {
        expect(vm.fmtMoney(null)).toBe('-')
    })

    it('fmtMoney formats billions as tỷ', () => {
        expect(vm.fmtMoney(1_500_000_000)).toContain('tỷ')
    })

    it('fmtMoney formats millions as tr', () => {
        expect(vm.fmtMoney(5_000_000)).toContain('tr')
    })

    it('fmtMoney formats negative with sign', () => {
        expect(vm.fmtMoney(-500000)).toContain('-')
    })

    it('fmtPct returns dash for null', () => {
        expect(vm.fmtPct(null)).toBe('-')
    })

    it('fmtPct formats with sign', () => {
        expect(vm.fmtPct(12.5)).toBe('+12.5%')
        expect(vm.fmtPct(-5.2)).toBe('-5.2%')
    })

    it('getComparisonClass returns positive for >= 0', () => {
        expect(vm.getComparisonClass(5)).toBe('positive')
        expect(vm.getComparisonClass(0)).toBe('positive')
    })

    it('getComparisonClass returns negative for < 0', () => {
        expect(vm.getComparisonClass(-5)).toBe('negative')
    })

    it('getComparisonClass returns empty for null', () => {
        expect(vm.getComparisonClass(null)).toBe('')
    })

    it('periods has 4 entries', () => {
        expect(vm.periods.value).toHaveLength(4)
    })

    it('b01Data has 12 entries', () => {
        expect(vm.b01Data.value).toHaveLength(12)
    })

    it('b02Data has 11 entries', () => {
        expect(vm.b02Data.value).toHaveLength(11)
    })

    it('tabDefs has 5 entries', () => {
        expect(vm.tabDefs).toHaveLength(5)
    })

    it('setTab updates activeTab', () => {
        vm.setTab('b02')
        expect(vm.activeTab.value).toBe('b02')
    })

    it('getCurrentData returns b01Data when on b01 tab', () => {
        vm.activeTab.value = 'b01'
        expect(vm.getCurrentData().length).toBe(12)
    })

    it('getCurrentData returns empty for history tab', () => {
        vm.activeTab.value = 'history'
        expect(vm.getCurrentData()).toHaveLength(0)
    })
})