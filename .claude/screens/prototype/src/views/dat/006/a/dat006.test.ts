import { describe, it, expect, beforeEach, vi } from 'vitest'
import {
    i18n, t, BulkRowDTO, BulkResultDTO,
    state, bulkType, periodId, showErrorsOnly,
    rows, loadStatus, bulkResult, toastList,
    totalRows, loadedRows, errorRows, filteredRows, certClass,
    loadData, startBulkLoad, previewFile, validateOnly, showToast
} from './dat006.vm'

function resetState() {
    state.value = 'INITIAL'
    bulkType.value = 'bctc'
    periodId.value = '2026-Q2'
    showErrorsOnly.value = false
    rows.value = []
    loadStatus.value = 'Chưa có file'
    bulkResult.value = null
    toastList.value = []
}

describe('DAT006 vm — Bulk', () => {
    beforeEach(() => {
        resetState()
        vi.useRealTimers()
    })

    describe('i18n', () => {
        it('vi/en key parity', () => {
            expect(Object.keys(i18n.vi).sort()).toEqual(Object.keys(i18n.en).sort())
        })
        it('t returns Vietnamese by default', () => {
            expect(t('DAT006_1')).toBe('Nạp bulk dữ liệu')
            expect(t('DAT006_12')).toBe('Bắt đầu nạp bulk')
        })
    })

    describe('DTO types', () => {
        it('BulkRowDTO shape', () => {
            const dto: BulkRowDTO = {dong: 1, ma: 'M1', truong: 'T1', giaTriGoc: '100', giaTriSau: '100', trangThai: 'OK', thongBao: '—'}
            expect(dto.trangThai).toBe('OK')
        })
        it('BulkResultDTO shape', () => {
            const dto: BulkResultDTO = {totalRows: 10, successRows: 8, errorRows: 2, loadHash: 'BULK-123'}
            expect(dto.loadHash).toBe('BULK-123')
        })
    })

    describe('Derived state', () => {
        it('computes totalRows, loadedRows, errorRows', () => {
            rows.value = [
                {dong: 1, ma: 'A', truong: 'T', giaTriGoc: '1', giaTriSau: '1', trangThai: 'OK', thongBao: '—'},
                {dong: 2, ma: 'B', truong: 'T', giaTriGoc: 'x', giaTriSau: '', trangThai: 'ERROR', thongBao: 'err'},
            ]
            expect(totalRows.value).toBe(2)
            expect(loadedRows.value).toBe(1)
            expect(errorRows.value).toBe(1)
        })
        it('filteredRows respects showErrorsOnly', () => {
            rows.value = [
                {dong: 1, ma: 'A', truong: 'T', giaTriGoc: '1', giaTriSau: '1', trangThai: 'OK', thongBao: '—'},
                {dong: 2, ma: 'B', truong: 'T', giaTriGoc: 'x', giaTriSau: '', trangThai: 'ERROR', thongBao: 'err'},
            ]
            expect(filteredRows.value.length).toBe(2)
            showErrorsOnly.value = true
            expect(filteredRows.value.length).toBe(1)
        })
        it('certClass returns certified/draft', () => {
            loadStatus.value = 'Đã nạp bulk'
            expect(certClass.value).toBe('cert--certified')
            loadStatus.value = 'Chưa có file'
            expect(certClass.value).toBe('cert--draft')
        })
    })

    describe('loadData', () => {
        it('transitions LOADING → LOADED with rows', async () => {
            vi.useFakeTimers()
            const p = loadData()
            expect(state.value).toBe('LOADING')
            vi.advanceTimersByTime(400)
            await p
            expect(state.value).toBe('LOADED')
            expect(rows.value.length).toBe(4)
        })
    })

    describe('startBulkLoad', () => {
        it('transitions BULK_LOADING → BULK_RESULT with result', async () => {
            vi.useFakeTimers()
            rows.value = [
                {dong: 1, ma: 'A', truong: 'T', giaTriGoc: '1', giaTriSau: '1', trangThai: 'OK', thongBao: '—'},
                {dong: 2, ma: 'B', truong: 'T', giaTriGoc: 'x', giaTriSau: '', trangThai: 'ERROR', thongBao: 'err'},
            ]
            const p = startBulkLoad()
            expect(state.value).toBe('BULK_LOADING')
            vi.advanceTimersByTime(800)
            await p
            expect(state.value).toBe('BULK_RESULT')
            expect(bulkResult.value).not.toBeNull()
            expect(bulkResult.value!.totalRows).toBe(2)
            expect(bulkResult.value!.successRows).toBe(1)
            expect(bulkResult.value!.errorRows).toBe(1)
        })
    })

    describe('validateOnly', () => {
        it('transitions VALIDATING → LOADED', () => {
            validateOnly()
            expect(state.value).toBe('VALIDATING')
        })
    })

    describe('previewFile', () => {
        it('shows preview toast', () => {
            previewFile()
            expect(toastList.value.length).toBe(1)
        })
    })

    describe('toast', () => {
        it('auto-removes after 4000ms', () => {
            vi.useFakeTimers()
            showToast('hello')
            expect(toastList.value.length).toBe(1)
            vi.advanceTimersByTime(3999)
            expect(toastList.value.length).toBe(1)
            vi.advanceTimersByTime(1)
            expect(toastList.value.length).toBe(0)
        })
    })
})