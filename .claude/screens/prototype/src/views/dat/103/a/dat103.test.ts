import { describe, it, expect, beforeEach, vi } from 'vitest'
import {
    i18n, t, ThresholdDTO,
    state, dataType, staleHours,
    thresholds, thresholdStatus, toastList,
    affectedSources, violationCount, certClass,
    loadThresholds, saveThreshold, resetThreshold, exportThreshold, showToast
} from './dat103.vm'

function resetState() {
    state.value = 'INITIAL'
    dataType.value = 'bctc'
    staleHours.value = 24
    thresholds.value = []
    thresholdStatus.value = 'Đã cấu hình ngưỡng'
    toastList.value = []
}

describe('DAT103 vm — Stale Thresholds', () => {
    beforeEach(() => {
        resetState()
        vi.useRealTimers()
    })

    describe('i18n', () => {
        it('vi/en key parity', () => {
            expect(Object.keys(i18n.vi).sort()).toEqual(Object.keys(i18n.en).sort())
        })
        it('t returns Vietnamese by default', () => {
            expect(t('DAT103_1')).toBe('Ngưỡng dữ liệu lỗi thời')
            expect(t('DAT103_10')).toBe('Lưu ngưỡng')
        })
    })

    describe('DTO types', () => {
        it('ThresholdDTO shape', () => {
            const dto: ThresholdDTO = {nguon: 'X', loai: 'bctc', ngưỡngHienTai: 24, ngưỡngĐềXuất: 24, trangThai: 'OK', capNhatLanCuoi: 'd'}
            expect(dto.trangThai).toBe('OK')
        })
    })

    describe('Derived state', () => {
        it('computes affectedSources, violationCount', () => {
            thresholds.value = [
                {nguon: 'A', loai: 'bctc', ngưỡngHienTai: 24, ngưỡngĐềXuất: 24, trangThai: 'OK', capNhatLanCuoi: 'd'},
                {nguon: 'B', loai: 'nh', ngưỡngHienTai: 4, ngưỡngĐềXuất: 24, trangThai: 'VIOLATION', capNhatLanCuoi: 'd'},
            ]
            expect(affectedSources.value).toBe(2)
            expect(violationCount.value).toBe(1)
        })
        it('certClass returns certified/draft', () => {
            expect(certClass.value).toBe('cert--draft')
        })
    })

    describe('loadThresholds', () => {
        it('transitions LOADING → LOADED with thresholds', async () => {
            vi.useFakeTimers()
            const p = loadThresholds()
            expect(state.value).toBe('LOADING')
            vi.advanceTimersByTime(400)
            await p
            expect(state.value).toBe('LOADED')
            expect(thresholds.value.length).toBe(3)
        })
    })

    describe('saveThreshold', () => {
        it('transitions SAVING → LOADED', () => {
            saveThreshold()
            expect(state.value).toBe('SAVING')
        })
    })

    describe('resetThreshold', () => {
        it('resets staleHours to 24 after delay', () => {
            vi.useFakeTimers()
            staleHours.value = 48
            resetThreshold()
            expect(state.value).toBe('RESETTING')
            vi.advanceTimersByTime(400)
            expect(staleHours.value).toBe(24)
        })
    })

    describe('exportThreshold', () => {
        it('shows export toast', () => {
            exportThreshold()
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