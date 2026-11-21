import {describe, it, expect, vi} from 'vitest'
import * as vm from './sec002.vm'

globalThis.alert = vi.fn()

describe('SEC002a VM — Security Detail', () => {
    it('fmtNum formats with vi-VN locale', () => {
        expect(vm.fmtNum(1000)).toBe('1.000')
        expect(vm.fmtNum(1234567)).toBe('1.234.567')
        expect(vm.fmtNum(0)).toBe('0')
    })

    it('setTab updates activeTab', () => {
        vm.setTab('chart')
        expect(vm.activeTab.value).toBe('chart')
        vm.setTab('corporate')
        expect(vm.activeTab.value).toBe('corporate')
    })

    it('setPeriod updates activePeriod', () => {
        vm.setPeriod('1Y')
        expect(vm.activePeriod.value).toBe('1Y')
        vm.setPeriod('ALL')
        expect(vm.activePeriod.value).toBe('ALL')
    })

    it('toggleWatchlist flips inWatchlist', () => {
        const before = vm.inWatchlist.value
        vm.toggleWatchlist()
        expect(vm.inWatchlist.value).toBe(!before)
    })

    it('periodDefs contains expected values', () => {
        expect(vm.periodDefs).toEqual(['1D', '1W', '1M', '3M', '6M', '1Y', 'ALL'])
    })

    it('tabDefs has 4 entries', () => {
        expect(vm.tabDefs).toHaveLength(4)
        expect(vm.tabDefs.map(t => t.id)).toEqual(['overview', 'chart', 'statistics', 'corporate'])
    })

    it('security computed has expected fields', () => {
        const s = vm.security.value
        expect(s.symbol).toBeTruthy()
        expect(typeof s.price).toBe('number')
    })
})