import {describe, it, expect, vi, beforeEach, afterEach} from 'vitest'
import * as vm from './acc003.vm'

describe('ACC-003a VM — Cash Flow Report Export', () => {
    beforeEach(() => {
        vm.modalState.value = 'IDLE'
        vm.selectedFormat.value = 'PDF'
        vm.dateFrom.value = ''
        vm.dateTo.value = ''
        vm.dateError.value = false
        vm.recordCount.value = 9
        vm.exportResult.value = null
        vm.errorMessage.value = ''
    })

    afterEach(() => {
        vi.restoreAllMocks()
        vi.useRealTimers()
    })

    it('has i18n keys for vi and en with parity', () => {
        const viKeys = Object.keys(vm.i18n.vi).sort()
        const enKeys = Object.keys(vm.i18n.en).sort()
        expect(viKeys).toEqual(enKeys)
        expect(viKeys.length).toBeGreaterThan(20)
    })

    it('t() returns translated Vietnamese string by default', () => {
        expect(vm.t('ACC003_1')).toBe('Xuất báo cáo dòng tiền')
        expect(vm.t('ACC003_14')).toBe('Bắt đầu xuất')
        expect(vm.t('ACC003_39')).toBe('Thử lại')
        expect(vm.t('ACC003_40')).toBe('bản ghi')
    })

    it('getFormatExt returns correct extension for each format', () => {
        expect(vm.getFormatExt('PDF')).toBe('pdf')
        expect(vm.getFormatExt('EXCEL')).toBe('xlsx')
        expect(vm.getFormatExt('CSV')).toBe('csv')
        expect(vm.getFormatExt('JSON')).toBe('json')
    })

    it('onDateChange sets dateError when dateFrom > dateTo', () => {
        vm.dateFrom.value = '2026-08-01'
        vm.dateTo.value = '2026-07-01'
        vm.onDateChange()
        expect(vm.dateError.value).toBe(true)
    })

    it('onDateChange clears dateError when dateFrom <= dateTo', () => {
        vm.dateFrom.value = '2026-07-01'
        vm.dateTo.value = '2026-08-01'
        vm.dateError.value = true
        vm.onDateChange()
        expect(vm.dateError.value).toBe(false)
    })

    it('onDateChange clears dateError when only one date is set', () => {
        vm.dateFrom.value = '2026-07-01'
        vm.dateTo.value = ''
        vm.dateError.value = true
        vm.onDateChange()
        expect(vm.dateError.value).toBe(false)
    })

    it('onDateChange filters records by date range (August only)', () => {
        vm.dateFrom.value = '2026-08-01'
        vm.dateTo.value = '2026-08-31'
        vm.onDateChange()
        // CF003 (2026-08-05), CF004 (2026-08-20), CF005 (2026-08-25) -> 3 records
        expect(vm.recordCount.value).toBe(3)
    })

    it('onDateChange counts all records when no date filter', () => {
        vm.dateFrom.value = ''
        vm.dateTo.value = ''
        vm.onDateChange()
        expect(vm.recordCount.value).toBe(9)
    })

    it('onDateChange filters records from dateFrom onward', () => {
        vm.dateFrom.value = '2026-09-01'
        vm.dateTo.value = ''
        vm.onDateChange()
        // CF006 (2026-09-01), CF007 (2026-09-15), CF008 (2026-09-25), CF009 (2026-09-30) -> 4 records
        expect(vm.recordCount.value).toBe(4)
    })

    it('startExport sets dateError when dateFrom > dateTo and does not change state', () => {
        vm.dateFrom.value = '2026-08-01'
        vm.dateTo.value = '2026-07-01'
        vm.startExport()
        expect(vm.dateError.value).toBe(true)
        expect(vm.modalState.value).toBe('IDLE')
    })

    it('startExport transitions IDLE -> GENERATING -> SUCCESS', async () => {
        vi.useFakeTimers()
        vm.dateFrom.value = '2026-07-01'
        vm.dateTo.value = '2026-09-30'

        const promise = vm.startExport()
        expect(vm.modalState.value).toBe('GENERATING')
        expect(vm.dateError.value).toBe(false)

        vi.advanceTimersByTime(1500)
        await promise

        expect(vm.modalState.value).toBe('SUCCESS')
        expect(vm.exportResult.value).not.toBeNull()
        expect(vm.exportResult.value?.format).toBe('PDF')
        expect(vm.exportResult.value?.fileName).toContain('.pdf')
        expect(vm.exportResult.value?.recordCount).toBe(9)
        expect(vm.exportResult.value?.expiresAt).toBeTruthy()
    })

    it('startExport uses selected format for file extension', async () => {
        vi.useFakeTimers()
        vm.selectedFormat.value = 'EXCEL'
        vm.dateFrom.value = '2026-07-01'
        vm.dateTo.value = '2026-09-30'

        const promise = vm.startExport()
        vi.advanceTimersByTime(1500)
        await promise

        expect(vm.exportResult.value?.format).toBe('EXCEL')
        expect(vm.exportResult.value?.fileName).toContain('.xlsx')
    })

    it('startExport uses selected format JSON', async () => {
        vi.useFakeTimers()
        vm.selectedFormat.value = 'JSON'
        vm.dateFrom.value = '2026-07-01'
        vm.dateTo.value = '2026-09-30'

        const promise = vm.startExport()
        vi.advanceTimersByTime(1500)
        await promise

        expect(vm.exportResult.value?.format).toBe('JSON')
        expect(vm.exportResult.value?.fileName).toContain('.json')
    })

    it('retry resets modal state to IDLE', () => {
        vm.modalState.value = 'ERROR'
        vm.exportResult.value = {
            exportId: 'EXP-001',
            format: 'PDF',
            fileName: 'cashflow.pdf',
            recordCount: 5,
            generatedAt: '2026-07-01T00:00:00Z',
            expiresAt: '2026-07-01T01:00:00Z',
        }
        vm.errorMessage.value = 'Some error message'

        vm.retry()

        expect(vm.modalState.value).toBe('IDLE')
        expect(vm.exportResult.value).toBeNull()
        expect(vm.errorMessage.value).toBe('')
    })

    it('downloadFile does not throw when exportResult exists', () => {
        vm.exportResult.value = {
            exportId: 'EXP-001',
            format: 'PDF',
            fileName: 'cashflow_Q3_2026.pdf',
            recordCount: 9,
            generatedAt: '2026-07-01T00:00:00Z',
            expiresAt: '2026-07-01T01:00:00Z',
        }
        // Should not throw (alert() removed per FIN-003)
        expect(() => vm.downloadFile()).not.toThrow()
    })

    it('downloadFile does not throw when exportResult is null', () => {
        vm.exportResult.value = null
        expect(() => vm.downloadFile()).not.toThrow()
    })

    it('close resets all state to IDLE', () => {
        vm.modalState.value = 'SUCCESS'
        vm.exportResult.value = {
            exportId: 'EXP-001',
            format: 'PDF',
            fileName: 'cashflow.pdf',
            recordCount: 5,
            generatedAt: '2026-07-01T00:00:00Z',
            expiresAt: '2026-07-01T01:00:00Z',
        }
        vm.dateFrom.value = '2026-07-01'
        vm.dateTo.value = '2026-07-31'
        vm.dateError.value = true
        vm.errorMessage.value = 'Error'

        vm.close()

        expect(vm.modalState.value).toBe('IDLE')
        expect(vm.exportResult.value).toBeNull()
        expect(vm.dateFrom.value).toBe('')
        expect(vm.dateTo.value).toBe('')
        expect(vm.dateError.value).toBe(false)
        expect(vm.errorMessage.value).toBe('')
    })

    it('recordEstimate computed includes record count', () => {
        vm.recordCount.value = 5
        expect(vm.recordEstimate.value).toContain('5')
        expect(vm.recordEstimate.value).toContain('bản ghi')
    })

    it('recordEstimate computed updates when recordCount changes', () => {
        vm.recordCount.value = 3
        const first = vm.recordEstimate.value
        vm.recordCount.value = 7
        const second = vm.recordEstimate.value
        expect(first).toContain('3')
        expect(second).toContain('7')
        expect(first).not.toBe(second)
    })
})
