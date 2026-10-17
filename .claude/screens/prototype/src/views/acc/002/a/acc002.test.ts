import {describe, it, expect, vi, beforeEach, afterEach} from 'vitest'
import * as vm from './acc002.vm'

describe('ACC-002a VM — Account Detail', () => {
    beforeEach(() => {
        vm.screenState.value = 'LOADING'
        vm.activeTab.value = 'ALL'
        vm.account.value = null
        vm.transactions.value = []
        // Mock window.history.back (happy-dom may not allow spyOn on history object)
        vi.spyOn(window.history, 'back').mockImplementation(() => {})
    })

    afterEach(() => {
        vi.restoreAllMocks()
    })

    it('loadData sets account and transactions', async () => {
        await vm.loadData('acc-001')
        expect(vm.screenState.value).toBe('LOADED')
        expect(vm.account.value).not.toBeNull()
        expect(vm.account.value?.accountNumber).toBe('1121 - Tiền gửi VND')
        expect(vm.transactions.value.length).toBeGreaterThan(0)
    })

    it('setTab changes activeTab', () => {
        vm.setTab('DEPOSIT')
        expect(vm.activeTab.value).toBe('DEPOSIT')
        vm.setTab('WITHDRAW')
        expect(vm.activeTab.value).toBe('WITHDRAW')
        vm.setTab('HISTORY')
        expect(vm.activeTab.value).toBe('HISTORY')
        vm.setTab('ALL')
        expect(vm.activeTab.value).toBe('ALL')
    })

    it('filteredTransactions filters by tab', async () => {
        await vm.loadData('acc-001')
        vm.setTab('DEPOSIT')
        expect(vm.filteredTransactions.value.every(tx => tx.type === 'DEPOSIT')).toBe(true)
        vm.setTab('WITHDRAW')
        expect(vm.filteredTransactions.value.every(tx => tx.type === 'WITHDRAW')).toBe(true)
        vm.setTab('HISTORY')
        expect(vm.filteredTransactions.value.every(tx => tx.status === 'COMPLETED')).toBe(true)
    })

    it('deposit sets screen state to DEPOSITING then LOADED', async () => {
        await vm.deposit()
        expect(vm.screenState.value).toBe('LOADED')
    })

    it('withdraw sets screen state to WITHDRAWING then LOADED', async () => {
        await vm.withdraw()
        expect(vm.screenState.value).toBe('LOADED')
    })

    it('retry reloads data with account id', async () => {
        vm.account.value = {id: 'acc-002'} as any
        vm.retry()
        // Allow the async loadData to complete
        await new Promise(r => setTimeout(r, 300))
        expect(vm.screenState.value).toBe('LOADED')
        expect(vm.account.value?.accountNumber).toBe('1121 - Tiền gửi VND')
    })

    it('goBack calls window.history.back', () => {
        const spy = vi.spyOn(window.history, 'back')
        vm.goBack()
        expect(spy).toHaveBeenCalled()
    })

    it('formatVND formats large numbers correctly', () => {
        expect(vm.formatVND(1_500_000_000)).toBe('1.5 tỷ')
        expect(vm.formatVND(1_500_000)).toBe('1.5 triệu')
        expect(vm.formatVND(123456)).toBe('123.456 đ')
    })

    it('formatDate formats ISO string', () => {
        expect(vm.formatDate('2026-09-30T09:30:00Z')).toBe('30/09/26')
    })

    it('transactionTypeColor returns correct colors', () => {
        expect(vm.transactionTypeColor('DEPOSIT')).toBe('green')
        expect(vm.transactionTypeColor('WITHDRAW')).toBe('red')
        expect(vm.transactionTypeColor('TRADE')).toBe('red')
        expect(vm.transactionTypeColor('DIVIDEND')).toBe('green')
        expect(vm.transactionTypeColor('INTEREST')).toBe('green')
        expect(vm.transactionTypeColor('FEE')).toBe('red')
    })

    it('statusColor returns correct colors', () => {
        expect(vm.statusColor('COMPLETED')).toBe('green')
        expect(vm.statusColor('PENDING')).toBe('yellow')
        expect(vm.statusColor('PROCESSING')).toBe('yellow')
        expect(vm.statusColor('FAILED')).toBe('red')
        expect(vm.statusColor('CANCELLED')).toBe('red')
        expect(vm.statusColor('UNKNOWN' as any)).toBe('gray')
    })
})
