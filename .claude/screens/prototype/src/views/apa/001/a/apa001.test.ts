import {describe, it, expect, vi, beforeEach, afterEach} from 'vitest'
import * as vm from './apa001.vm'

// Deep-link dùng global router (window.__VUE_ROUTER__) — set ở main.ts. Mock để assert push.
const pushSpy = vi.fn()

describe('APA-001a VM — AR Aging & Overdue', () => {
    beforeEach(() => {
        vm.selectedBuckets.value = []
        vm.screenState.value = 'LOADED'
        vm.selectedInvoiceId.value = null
        ;(window as any).__VUE_ROUTER__ = {push: pushSpy}
        pushSpy.mockClear()
    })

    afterEach(() => {
        delete (window as any).__VUE_ROUTER__
        vi.restoreAllMocks()
    })

    it('has i18n keys for vi and en with parity', () => {
        const viKeys = Object.keys(vm.i18n.vi).sort()
        const enKeys = Object.keys(vm.i18n.en).sort()
        expect(viKeys).toEqual(enKeys)
        expect(viKeys.length).toBeGreaterThan(50)
    })

    it('t() returns translated Vietnamese string by default', () => {
        expect(vm.t('APA001_1')).toBe('Phải thu & Tuổi nợ')
        expect(vm.t('APA001_5')).toBe('Tổng phải thu')
    })

    it('getInvoiceList filters by bucket', () => {
        const all = vm.getInvoiceList()
        expect(all.length).toBe(5)
        const current = vm.getInvoiceList({ bucket: 'CURRENT' })
        expect(current.length).toBe(2)
    })

    it('getInvoiceSummary computes totals', () => {
        const s = vm.getInvoiceSummary()
        expect(s.totalReceivables).toBeGreaterThan(0)
        expect(s.overdueRate).toBeGreaterThanOrEqual(0)
    })

    it('getDSOTrend returns array', () => {
        expect(vm.getDSOTrend().length).toBe(3)
    })

    it('bucketLabel maps buckets', () => {
        expect(vm.bucketLabel('CURRENT')).toBe(vm.t('APA001_13'))
        expect(vm.bucketLabel('PD90P')).toBe(vm.t('APA001_17'))
    })

    it('bucketCount counts per bucket', () => {
        expect(vm.bucketCount('CURRENT')).toBe(2)
        expect(vm.bucketCount('')).toBe(5)
    })

    it('filteredInvoices respects selectedBuckets', () => {
        vm.selectedBuckets.value = ['CURRENT']
        expect(vm.filteredInvoices.value.length).toBe(2)
        vm.selectedBuckets.value = []
        expect(vm.filteredInvoices.value.length).toBe(5)
    })

    it('openDetail/closeDetail manage selection', () => {
        vm.openDetail('inv-001')
        expect(vm.selectedInvoiceId.value).toBe('inv-001')
        vm.closeDetail()
        expect(vm.selectedInvoiceId.value).toBeNull()
    })

    it('reloadData transitions to LOADING then LOADED/EMPTY', async () => {
        vm.screenState.value = 'LOADED'
        vm.reloadData()
        expect(vm.screenState.value).toBe('LOADING')
        await new Promise((r) => setTimeout(r, 700))
        expect(vm.screenState.value).toBe('LOADED')
    })

    it('filterOverdue (BR-010) selects the 4 PD* buckets, excludes CURRENT', () => {
        vm.selectedBuckets.value = ['CURRENT']
        vm.filterOverdue()
        // Không chọn CURRENT, không empty — trả lời đúng câu hỏi "quá hạn"
        expect(vm.selectedBuckets.value).toContain('PD1_30')
        expect(vm.selectedBuckets.value).toContain('PD90P')
        expect(vm.selectedBuckets.value).not.toContain('CURRENT')
        expect(vm.selectedBuckets.value).toHaveLength(4)
        expect(vm.toast.value?.type).toBe('success')
    })

    it('filteredInvoices after filterOverdue excludes CURRENT', () => {
        vm.filterOverdue()
        const buckets = vm.filteredInvoices.value.map((i) => i.bucket)
        expect(buckets).not.toContain('CURRENT')
        // 5 hóa đơn mock, 2 là CURRENT → 3 còn lại
        expect(vm.filteredInvoices.value.length).toBe(3)
    })

    it('toggleBucket multi-select (BR-010)', () => {
        vm.toggleBucket('PD1_30')
        expect(vm.selectedBuckets.value).toEqual(['PD1_30'])
        vm.toggleBucket('PD90P')
        expect(vm.selectedBuckets.value).toEqual(['PD1_30', 'PD90P'])
        vm.toggleBucket('PD1_30')
        expect(vm.selectedBuckets.value).toEqual(['PD90P'])
    })

    it('clearBucketFilter resets to no filter', () => {
        vm.filterOverdue()
        expect(vm.selectedBuckets.value).toHaveLength(4)
        vm.clearBucketFilter()
        expect(vm.selectedBuckets.value).toEqual([])
        expect(vm.filteredInvoices.value.length).toBe(5)
    })

    it('isBucketSelected reflects multi-select state', () => {
        expect(vm.isBucketSelected('')).toBe(true)
        vm.filterOverdue()
        expect(vm.isBucketSelected('PD1_30')).toBe(true)
        expect(vm.isBucketSelected('CURRENT')).toBe(false)
        expect(vm.isBucketSelected('')).toBe(false)
    })

    it('getInvoiceListByBuckets filters to selected set', () => {
        expect(vm.getInvoiceListByBuckets(['PD1_30']).length).toBe(1)
        expect(vm.getInvoiceListByBuckets(vm.OVERDUE_BUCKETS).length).toBe(3)
        expect(vm.getInvoiceListByBuckets([]).length).toBe(5)
    })

    it('exportExcel does not throw', () => {
        // jsdom may not support Blob download fully; ensure no throw
        expect(() => vm.exportExcel()).not.toThrow()
    })

    it('formatCurrency formats number', () => {
        expect(typeof vm.formatCurrency(1000)).toBe('string')
    })

    it('openSource deep-links to DATA-04 (real navigation, not toast)', () => {
        vm.openSource()
        expect(pushSpy).toHaveBeenCalledWith('/view/dat/004/a')
    })

    it('goToCashFlow deep-links to CF-02 (real navigation, not toast)', () => {
        vm.goToCashFlow()
        expect(pushSpy).toHaveBeenCalledWith('/view/cfn/002/a')
    })

    it('explainDso shows DSO definition (not the question)', () => {
        vm.explainDso()
        expect(vm.toast.value?.message).toBe(vm.t('APA001_52'))
        expect(vm.toast.value?.type).toBe('info')
    })
})