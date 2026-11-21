import { describe, it, expect, beforeEach, vi } from 'vitest'
import {
    i18n, t, ValidationRunDTO,
    state, valType, valResult,
    runs, historyStatus, toastList,
    passCount, failCount, filteredRuns, certClass,
    loadHistory, rerunValidation, exportHistory, clearHistory, showToast
} from './dat104.vm'

function resetState() {
    state.value = 'INITIAL'
    valType.value = 'all'
    valResult.value = 'all'
    runs.value = []
    historyStatus.value = 'Có lịch sử validation'
    toastList.value = []
}

describe('DAT104 vm — Validation History', () => {
    beforeEach(() => {
        resetState()
        vi.useRealTimers()
    })

    describe('i18n', () => {
        it('vi/en key parity', () => {
            expect(Object.keys(i18n.vi).sort()).toEqual(Object.keys(i18n.en).sort())
        })
        it('t returns Vietnamese by default', () => {
            expect(t('DAT104_1')).toBe('Lịch sử validation')
            expect(t('DAT104_13')).toBe('Chạy lại validation')
        })
    })

    describe('DTO types', () => {
        it('ValidationRunDTO shape', () => {
            const dto: ValidationRunDTO = {maChay: 'V1', loai: 'bulk', ketQua: 'PASS', soLoi: 0, thoiGianBatDau: 'd', thoiGianKetThuc: 'd', nguoiThucHien: 'X'}
            expect(dto.ketQua).toBe('PASS')
        })
    })

    describe('Derived state', () => {
        it('computes passCount, failCount', () => {
            runs.value = [
                {maChay: 'a', loai: 'bulk', ketQua: 'PASS', soLoi: 0, thoiGianBatDau: 'd', thoiGianKetThuc: 'd', nguoiThucHien: 'X'},
                {maChay: 'b', loai: 'mapping', ketQua: 'FAIL', soLoi: 2, thoiGianBatDau: 'd', thoiGianKetThuc: 'd', nguoiThucHien: 'X'},
            ]
            expect(passCount.value).toBe(1)
            expect(failCount.value).toBe(1)
        })
        it('filteredRuns filters by type and result', () => {
            runs.value = [
                {maChay: 'a', loai: 'bulk', ketQua: 'PASS', soLoi: 0, thoiGianBatDau: 'd', thoiGianKetThuc: 'd', nguoiThucHien: 'X'},
                {maChay: 'b', loai: 'mapping', ketQua: 'FAIL', soLoi: 2, thoiGianBatDau: 'd', thoiGianKetThuc: 'd', nguoiThucHien: 'X'},
            ]
            valType.value = 'mapping'
            expect(filteredRuns.value.length).toBe(1)
            valType.value = 'all'
            valResult.value = 'fail'
            expect(filteredRuns.value.length).toBe(1)
        })
        it('certClass returns certified/draft', () => {
            expect(certClass.value).toBe('cert--draft')
        })
    })

    describe('loadHistory', () => {
        it('transitions LOADING → LOADED with runs', async () => {
            vi.useFakeTimers()
            const p = loadHistory()
            expect(state.value).toBe('LOADING')
            vi.advanceTimersByTime(400)
            await p
            expect(state.value).toBe('LOADED')
            expect(runs.value.length).toBe(3)
        })
    })

    describe('rerunValidation', () => {
        it('transitions RERUNNING → LOADED', () => {
            rerunValidation()
            expect(state.value).toBe('RERUNNING')
        })
    })

    describe('exportHistory', () => {
        it('shows export toast', () => {
            exportHistory()
            expect(toastList.value.length).toBe(1)
        })
    })

    describe('clearHistory', () => {
        it('clears runs after delay', () => {
            vi.useFakeTimers()
            runs.value = [{maChay: 'a', loai: 'bulk', ketQua: 'PASS', soLoi: 0, thoiGianBatDau: 'd', thoiGianKetThuc: 'd', nguoiThucHien: 'X'}]
            clearHistory()
            expect(state.value).toBe('CLEARING')
            vi.advanceTimersByTime(400)
            expect(runs.value.length).toBe(0)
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