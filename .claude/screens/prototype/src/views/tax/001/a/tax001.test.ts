import {describe, it, expect, vi} from 'vitest'
import * as vm from './tax001.vm'

globalThis.alert = vi.fn()

describe('TAX001a VM — Tax Lot Harvesting', () => {
    it('fmtMoney formats billions as tỷ', () => {
        expect(vm.fmtMoney(1_500_000_000)).toContain('tỷ')
    })

    it('fmtMoney formats millions as tr', () => {
        expect(vm.fmtMoney(5_000_000)).toContain('tr')
    })

    it('fmtMoney formats negative with sign', () => {
        expect(vm.fmtMoney(-500000)).toContain('-')
    })

    it('fmtMoney formats small with locale', () => {
        expect(vm.fmtMoney(50000)).not.toContain('tỷ')
    })

    it('taxLots has 5 entries', () => {
        expect(vm.taxLots.value).toHaveLength(5)
    })

    it('setTab updates activeTab', () => {
        vm.setTab('harvest')
        expect(vm.activeTab.value).toBe('harvest')
    })

    it('totalTaxPayable is 3450000', () => {
        expect(vm.totalTaxPayable.value).toBe(3450000)
    })

    it('completedLots is 2', () => {
        expect(vm.completedLots.value).toBe(2)
    })

    it('pendingLots is 3', () => {
        expect(vm.pendingLots.value).toBe(3)
    })
})