import { describe, it, expect } from 'vitest'
import * as vm from './cas001.vm'

describe('CAS001a VM — Cash Position', () => {
    it('fmtMoney formats with VND currency', () => {
        expect(vm.fmtMoney(1000000)).toContain('VND')
        expect(vm.fmtMoney(1000000)).toContain('1')
    })

    it('fmtMoney formats 0 correctly', () => {
        expect(vm.fmtMoney(0)).toContain('0')
    })

    it('accounts has 2 entries', () => {
        expect(vm.accounts.value).toHaveLength(2)
    })

    it('transactions has 3 entries', () => {
        expect(vm.transactions.value).toHaveLength(3)
    })

    it('totalBalance is 12500000000', () => {
        expect(vm.totalBalance.value).toBe(12500000000)
    })

    it('netCashFlow is 850000000', () => {
        expect(vm.netCashFlow.value).toBe(850000000)
    })

    it('quickRatio is 1.45', () => {
        expect(vm.quickRatio.value).toBe(1.45)
    })

    it('cashRatio is 0.82', () => {
        expect(vm.cashRatio.value).toBe(0.82)
    })

    it('onRefresh sets toast', () => {
        vm.onRefresh()
        expect(vm.showToast.value).toBe(true)
    })

    it('onExport sets toast', () => {
        vm.onExport()
        expect(vm.showToast.value).toBe(true)
    })

    it('onAdd sets toast', () => {
        vm.onAdd()
        expect(vm.showToast.value).toBe(true)
    })

    it('setActiveAccount changes active account', () => {
        vm.setActiveAccount('2')
        expect(vm.activeAccount.value).toBe('2')
    })

    it('viewForecast switches to forecast tab', () => {
        vm.viewForecast()
        expect(vm.activeTab.value).toBe('forecast')
    })

    it('goToAcc001 switches to detail tab', () => {
        vm.goToAcc001('1')
        expect(vm.activeTab.value).toBe('detail')
    })
})
