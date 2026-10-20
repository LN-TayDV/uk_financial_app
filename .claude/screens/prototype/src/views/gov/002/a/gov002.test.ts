import {describe, it, expect, beforeEach} from 'vitest'
import * as vm from './gov002.vm'

describe('GOV002a VM — Consolidation Status', () => {
    beforeEach(async () => {
        vm.screenState.value = 'INITIAL'
        vm.filterUnit.value = 'ALL'
        vm.filterStatus.value = 'ALL'
        vm.errorMessage.value = ''
        vm.consolidationUnits.value = [
            {
                unitId: '1',
                unitCode: 'ABC',
                unitName: 'Công ty TNHH ABC',
                period: 'Q3/2024',
                status: 'DONE',
                progress: 100,
                lastUpdated: '30/09/2024',
            },
            {
                unitId: '2',
                unitCode: 'HCM',
                unitName: 'Chi nhánh HCM',
                period: 'Q3/2024',
                status: 'PROCESSING',
                progress: 65,
                lastUpdated: '15/10/2024',
            },
            {
                unitId: '3',
                unitCode: 'DN',
                unitName: 'Chi nhánh ĐN',
                period: 'Q3/2024',
                status: 'PENDING',
                progress: 0,
                lastUpdated: '10/10/2024',
            },
        ]
        await vm.loadData('Q3/2024')
    })

    it('loads the consolidation status grid', () => {
        expect(vm.screenState.value).toBe('LOADED')
        expect(vm.filteredUnits.value.length).toBe(3)
    })

    it('keeps the periodId from the context contract', async () => {
        await vm.loadData('Q4/2024')
        expect(vm.selectedPeriodId.value).toBe('Q4/2024')
    })

    it('computes the summary per status', () => {
        expect(vm.summary.value.total).toBe(3)
        expect(vm.summary.value.done).toBe(1)
        expect(vm.summary.value.processing).toBe(1)
        expect(vm.summary.value.pending).toBe(1)
    })

    it('filters by unit', () => {
        vm.filterUnit.value = 'ABC'
        expect(vm.filteredUnits.value.length).toBe(1)
        expect(vm.filteredUnits.value[0].unitCode).toBe('ABC')
    })

    it('filters by status', () => {
        vm.filterStatus.value = 'PENDING'
        expect(vm.filteredUnits.value.length).toBe(1)
        expect(vm.filteredUnits.value[0].status).toBe('PENDING')
    })

    it('reports an empty state when there is no data', async () => {
        vm.consolidationUnits.value = []
        await vm.loadData()
        expect(vm.screenState.value).toBe('EMPTY')
    })

    it('formats the status label with a translated text', () => {
        expect(vm.formatStatusLabel('DONE')).toBeTruthy()
        expect(vm.formatStatusLabel('DONE')).not.toBe('DONE')
        expect(vm.formatStatusLabel('PROCESSING')).not.toBe('PROCESSING')
        expect(vm.formatStatusLabel('PENDING')).not.toBe('PENDING')
    })

    it('formats the status badge class', () => {
        expect(vm.formatStatusBadgeClass('DONE')).toBe('badge--done')
        expect(vm.formatStatusBadgeClass('PENDING')).toBe('badge--pending')
        expect(vm.formatStatusBadgeClass('PROCESSING')).toBe('badge--processing')
    })

    it('uses numeric GOV002_N i18n keys with vi/en parity', () => {
        const vi = Object.keys(vm.i18n.vi)
        const en = Object.keys(vm.i18n.en)
        expect(vi.sort()).toEqual(en.sort())
        expect(vi.every(k => /^GOV002_\d+$/.test(k))).toBe(true)
    })
})
