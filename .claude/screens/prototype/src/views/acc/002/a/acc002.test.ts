import {describe, it, expect} from 'vitest'
import * as vm from './acc002.vm'

describe('ACC-002a VM — Account Detail', () => {
    it('has i18n keys for vi and en with parity', () => {
        expect(Object.keys(vm.i18n.vi).length).toBe(Object.keys(vm.i18n.en).length)
        expect(Object.keys(vm.i18n.vi).length).toBeGreaterThan(30)
    })

    it('t() returns translated string', () => {
        expect(vm.t('ACC002A_1')).toBeTruthy()
    })

    it('loadData sets account and transactions', async () => {
        await vm.loadData('acc-001')
        expect(vm.account.value).not.toBeNull()
        expect(vm.transactions.value.length).toBeGreaterThan(0)
        expect(vm.screenState.value).toBe('LOADED')
    })

    it('filteredTransactions filters by tab', async () => {
        await vm.loadData('acc-001')
        vm.setTab('DEPOSIT')
        expect(vm.filteredTransactions.value.every(t => t.type === 'DEPOSIT')).toBe(true)
    })

    it('calculateTotalBalance works', () => {
        const txs = vm.AccountService.getTransactions('acc-001')
        const total = vm.AccountService.calculateTotalBalance(txs)
        expect(typeof total).toBe('number')
    })

    it('formatVND formats', () => {
        expect(vm.formatVND(1_000_000)).toContain('triệu')
    })
})
