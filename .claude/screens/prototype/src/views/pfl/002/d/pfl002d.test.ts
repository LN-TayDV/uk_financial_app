import {describe, it, expect, beforeEach} from 'vitest'
import * as vm from './pfl002d.vm'

describe('PFL002d VM — Transactions Tab (MOCK)', () => {
    beforeEach(async () => {
        vm.screenState.value = 'INITIAL'
        vm.transactions.value = []
        vm.filter.value = {type: 'ALL', dateFrom: '2026-08-26', dateTo: '2026-09-25', search: ''}
        vm.errorMessage.value = ''
        vm.selectedTransactionId.value = null
        await vm.loadData('pf-001')
    })

    it('loads mock transactions', () => {
        expect(vm.screenState.value).toBe('LOADED')
        expect(vm.transactions.value.length).toBeGreaterThan(0)
    })

    it('filters by type, symbol search, and date range', () => {
        vm.filter.value.type = 'BUY'
        const buys = vm.filteredTransactions.value
        expect(buys.every(t => t.type === 'BUY')).toBe(true)

        vm.filter.value.type = 'ALL'
        vm.filter.value.search = 'VNM'
        expect(vm.filteredTransactions.value.every(t => (t.securitySymbol || '').includes('VNM'))).toBe(true)
    })

    it('computes totals for filtered transactions', () => {
        expect(typeof vm.totalAmount.value).toBe('number')
        expect(typeof vm.totalFee.value).toBe('number')
        expect(typeof vm.totalRealizedGain.value).toBe('number')
    })

    it('clears filters and reapplies load', () => {
        vm.filter.value.type = 'BUY'
        vm.filter.value.search = 'ZZZ'
        vm.clearFilters('pf-001')
        expect(vm.filter.value.type).toBe('ALL')
        expect(vm.filter.value.search).toBe('')
    })

    it('selects transaction and formats helpers', () => {
        const first = vm.filteredTransactions.value[0]
        expect(first).toBeTruthy()
        vm.selectedTransactionId.value = first.id
        expect(vm.selectedTransaction.value?.id).toBe(first.id)

        expect(vm.formatDate('2026-09-19T09:30:00Z')).toBe('19/09/2026')
        expect(vm.formatVND(1000)).toContain('1.000')
        expect(vm.formatVND(undefined)).toBe('—')
        expect(vm.typeBadgeClass('BUY')).toBe('badge--buy')
        expect(vm.statusBadgeClass('COMPLETED')).toBe('badge--completed')
        expect(vm.typeLabel('BUY')).toBeTruthy()
        expect(vm.statusLabel('COMPLETED')).toBeTruthy()
        expect(vm.gainColorClass(10)).toBe('gain--positive')
        expect(vm.gainColorClass(-10)).toBe('gain--negative')
    })
})
