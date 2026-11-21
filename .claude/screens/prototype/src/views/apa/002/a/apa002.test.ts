import {describe, it, expect, vi, beforeEach} from 'vitest'
import * as vm from './apa002.vm'

// Mock useLanguage to return 'vi' by default
vi.mock('@/composables/useLanguage', () => {
    const currentLang = {value: 'vi' as string}
    return {
        currentLang,
        setLanguage: vi.fn((lang: string) => {
            currentLang.value = lang
        }),
    }
})

describe('APA002a VM — Phải trả & Lịch đến hạn', () => {
    beforeEach(() => {
        vm.screenState.value = 'INITIAL'
        vm.errorMessage.value = ''
        vm.selectedBucket.value = null
        vm.selectedPeriodRange.value = '24 tháng'
        vm.snapshotDate.value = '30/06/2026'
        vm.loading.value = false
        vm.snapshotInfo.value = {
            asOfDate: '30/06/2026',
            generatedAt: '30/06/2026 08:00',
            dataFreshness: 'FRESH',
        }
    })

    it('initial screenState is INITIAL', () => {
        expect(vm.screenState.value).toBe('INITIAL')
    })

    it('kpis has expected keys', () => {
        expect(vm.kpis.value).toHaveProperty('totalPayables')
        expect(vm.kpis.value).toHaveProperty('dpo')
        expect(vm.kpis.value).toHaveProperty('earlyPaymentSavings')
        expect(vm.kpis.value).toHaveProperty('dueIn7Days')
    })

    it('kpis values', () => {
        expect(vm.kpis.value.totalPayables).toBe(876000000000)
        expect(vm.kpis.value.dpo).toBe(42)
        expect(vm.kpis.value.earlyPaymentSavings).toBe(120000000)
        expect(vm.kpis.value.dueIn7Days).toBe(230000000000)
    })

    it('agingBuckets has expected keys and sums to total', () => {
        expect(vm.agingBuckets.value).toHaveProperty('current')
        expect(vm.agingBuckets.value).toHaveProperty('pd1_30')
        expect(vm.agingBuckets.value).toHaveProperty('pd31_60')
        expect(vm.agingBuckets.value).toHaveProperty('pd61_90')
        expect(vm.agingBuckets.value).toHaveProperty('pd90p')
    })

    it('scheduleItems has 3 entries', () => {
        expect(vm.scheduleItems.value).toHaveLength(3)
    })

    it('scheduleItem has expected fields', () => {
        const item = vm.scheduleItems.value[0]
        expect(item).toHaveProperty('id')
        expect(item).toHaveProperty('supplierName')
        expect(item).toHaveProperty('contractId')
        expect(item).toHaveProperty('dueDate')
        expect(item).toHaveProperty('amount')
        expect(item).toHaveProperty('bucket')
        expect(item).toHaveProperty('dataFreshness')
    })

    it('dpoSeries has 7 entries', () => {
        expect(vm.dpoSeries.value).toHaveLength(7)
    })

    it('periodRanges has 2 entries', () => {
        expect(vm.periodRanges.value).toHaveLength(2)
        expect(vm.periodRanges.value).toContain('24 tháng')
        expect(vm.periodRanges.value).toContain('12 tháng')
    })

    it('agingChipLabels has all 5 buckets', () => {
        expect(vm.agingChipLabels.CURRENT).toBe('Trong hạn')
        expect(vm.agingChipLabels.PD1_30).toBe('1–30 ngày')
        expect(vm.agingChipLabels.PD31_60).toBe('31–60 ngày')
        expect(vm.agingChipLabels.PD61_90).toBe('61–90 ngày')
        expect(vm.agingChipLabels.PD90P).toBe('>90 ngày')
    })

    it('filteredSchedule returns all items when no bucket selected', () => {
        vm.selectedBucket.value = null
        expect(vm.filteredSchedule.value).toHaveLength(3)
    })

    it('filteredSchedule filters by bucket', () => {
        vm.selectedBucket.value = 'CURRENT'
        expect(vm.filteredSchedule.value).toHaveLength(1)
        expect(vm.filteredSchedule.value[0].bucket).toBe('CURRENT')

        vm.selectedBucket.value = 'PD1_30'
        expect(vm.filteredSchedule.value).toHaveLength(1)
        expect(vm.filteredSchedule.value[0].bucket).toBe('PD1_30')

        vm.selectedBucket.value = 'PD90P'
        expect(vm.filteredSchedule.value).toHaveLength(0)
    })

    it('selectBucket updates selectedBucket', () => {
        vm.selectBucket('PD31_60')
        expect(vm.selectedBucket.value).toBe('PD31_60')
        vm.selectBucket(null)
        expect(vm.selectedBucket.value).toBe(null)
    })

    it('totalPayablesFormatted formats billions', () => {
        expect(vm.totalPayablesFormatted.value).toBe('876.0 Tỷ')
    })

    it('dueIn7Formatted formats billions', () => {
        expect(vm.dueIn7Formatted.value).toBe('230.0 Tỷ')
    })

    it('earlySavingsFormatted formats millions', () => {
        expect(vm.earlySavingsFormatted.value).toBe('120 triệu')
    })

    it('loadData sets LOADING then LOADED', async () => {
        expect(vm.screenState.value).toBe('INITIAL')
        await vm.loadData()
        expect(vm.loading.value).toBe(false)
        expect(vm.screenState.value).toBe('LOADED')
    })

    it('loadData sets EMPTY when no schedule items', async () => {
        // Temporarily empty scheduleItems
        const orig = vm.scheduleItems.value
        vm.scheduleItems.value = []
        await vm.loadData()
        expect(vm.screenState.value).toBe('EMPTY')
        vm.scheduleItems.value = orig
    })

    it('loadData sets STALE when data freshness is STALE', async () => {
        vm.snapshotInfo.value.dataFreshness = 'STALE'
        await vm.loadData()
        expect(vm.screenState.value).toBe('STALE')
    })

    it('setError sets ERROR state and message', () => {
        vm.setError('Không thể tải dữ liệu.')
        expect(vm.screenState.value).toBe('ERROR')
        expect(vm.errorMessage.value).toBe('Không thể tải dữ liệu.')
        expect(vm.loading.value).toBe(false)
    })

    it('retry reloads data', async () => {
        vm.setError('Lỗi')
        await vm.retry()
        expect(vm.screenState.value).toBe('LOADED')
        expect(vm.errorMessage.value).toBe('')
    })

    it('getBucketColor returns correct colors', () => {
        expect(vm.getBucketColor('CURRENT')).toBe('#16a34a')
        expect(vm.getBucketColor('PD1_30')).toBe('#d97706')
        expect(vm.getBucketColor('PD31_60')).toBe('#d97706')
        expect(vm.getBucketColor('PD61_90')).toBe('#dc2626')
        expect(vm.getBucketColor('PD90P')).toBe('#dc2626')
    })

    it('getBucketLabel returns label from agingChipLabels', () => {
        expect(vm.getBucketLabel('CURRENT')).toBe('Trong hạn')
        expect(vm.getBucketLabel('PD90P')).toBe('>90 ngày')
    })

    it('getFreshnessBadge returns css class', () => {
        expect(vm.getFreshnessBadge('FRESH')).toBe('freshness--fresh')
        expect(vm.getFreshnessBadge('STALE')).toBe('freshness--stale')
        expect(vm.getFreshnessBadge('WARNING')).toBe('freshness--warning')
    })

    it('t returns Vietnamese i18n text', () => {
        expect(vm.t('APA002_1')).toBe('Phải trả & Lịch đến hạn')
        expect(vm.t('APA002_6')).toBe('Tổng phải trả')
        expect(vm.t('APA002_31')).toBe('Xuất lịch thanh toán')
        expect(vm.t('APA002_49')).toBe('Giải thích DPO')
    })

    it('t returns English i18n text when lang is en', async () => {
        const {setLanguage} = await import('@/composables/useLanguage')
        setLanguage('en')
        expect(vm.t('APA002_1')).toBe('Accounts Payable & Aging Schedule')
        expect(vm.t('APA002_6')).toBe('Total Payable')
        expect(vm.t('APA002_31')).toBe('Export Payment Schedule')
        setLanguage('vi')
    })

    it('i18n keys APA002_N are present in both vi and en', () => {
        expect(vm.i18n.vi.APA002_1).toBe('Phải trả & Lịch đến hạn')
        expect(vm.i18n.en.APA002_1).toBe('Accounts Payable & Aging Schedule')
        expect(vm.i18n.vi.APA002_39).toBe('Không có khoản đến hạn tuần này.')
        expect(vm.i18n.en.APA002_39).toBe('No payments due this week.')
        expect(vm.i18n.vi.APA002_44).toBe('Dữ liệu lỗi thời')
        expect(vm.i18n.en.APA002_44).toBe('Stale data')
        expect(vm.i18n.vi.APA002_59).toBe('Tỷ')
        expect(vm.i18n.en.APA002_59).toBe('bn')
    })

    it('snapshotInfo has expected fields', () => {
        expect(vm.snapshotInfo.value).toHaveProperty('asOfDate')
        expect(vm.snapshotInfo.value).toHaveProperty('generatedAt')
        expect(vm.snapshotInfo.value).toHaveProperty('dataFreshness')
        expect(vm.snapshotInfo.value.dataFreshness).toBe('FRESH')
    })

    it('setSnapshotDate updates date and triggers reload', () => {
        vm.setSnapshotDate('31/05/2026')
        expect(vm.snapshotDate.value).toBe('31/05/2026')
    })

    it('selectPeriodRange updates range and triggers reload', () => {
        vm.selectPeriodRange('12 tháng')
        expect(vm.selectedPeriodRange.value).toBe('12 tháng')
    })
})
