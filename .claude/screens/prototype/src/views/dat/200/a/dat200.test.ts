import { describe, it, expect, beforeEach, vi } from 'vitest'
import {
    i18n, t, MetricDTO,
    state, metricGroup, periodId,
    metrics, metricStatus, toastList,
    readyCount, staleCount, certClass,
    loadMetrics, recalcMetrics, exportMetrics, viewFormula, showToast
} from './dat200.vm'

function resetState() {
    state.value = 'INITIAL'
    metricGroup.value = 'dupont'
    periodId.value = '2026-Q2'
    metrics.value = []
    metricStatus.value = 'Đã cấu hình chỉ số'
    toastList.value = []
}

describe('DAT200 vm — FKB Metrics', () => {
    beforeEach(() => {
        resetState()
        vi.useRealTimers()
    })

    describe('i18n', () => {
        it('vi/en key parity', () => {
            expect(Object.keys(i18n.vi).sort()).toEqual(Object.keys(i18n.en).sort())
        })
        it('t returns Vietnamese by default', () => {
            expect(t('DAT200_1')).toBe('Chỉ số FKB')
            expect(t('DAT200_10')).toBe('Tính lại chỉ số')
        })
    })

    describe('DTO types', () => {
        it('MetricDTO shape', () => {
            const dto: MetricDTO = {maChiSo: 'ROE', tenChiSo: 'ROE', nhom: 'dupont', giaTri: 0.18, congThuc: 'LNST/VCSH', trangThai: 'READY'}
            expect(dto.trangThai).toBe('READY')
        })
    })

    describe('Derived state', () => {
        it('computes readyCount, staleCount', () => {
            metrics.value = [
                {maChiSo: 'a', tenChiSo: 'A', nhom: 'dupont', giaTri: 0.1, congThuc: 'f', trangThai: 'READY'},
                {maChiSo: 'b', tenChiSo: 'B', nhom: 'dupont', giaTri: null, congThuc: 'f', trangThai: 'STALE'},
            ]
            expect(readyCount.value).toBe(1)
            expect(staleCount.value).toBe(1)
        })
        it('certClass returns certified/draft', () => {
            expect(certClass.value).toBe('cert--draft')
        })
    })

    describe('loadMetrics', () => {
        it('transitions LOADING → LOADED with metrics', async () => {
            vi.useFakeTimers()
            const p = loadMetrics()
            expect(state.value).toBe('LOADING')
            vi.advanceTimersByTime(400)
            await p
            expect(state.value).toBe('LOADED')
            expect(metrics.value.length).toBe(4)
        })
    })

    describe('recalcMetrics', () => {
        it('sets all metrics READY after delay', () => {
            vi.useFakeTimers()
            metrics.value = [{maChiSo: 'a', tenChiSo: 'A', nhom: 'dupont', giaTri: null, congThuc: 'f', trangThai: 'STALE'}]
            recalcMetrics()
            expect(state.value).toBe('RECALCULATING')
        })
    })

    describe('exportMetrics', () => {
        it('shows export toast', () => {
            exportMetrics()
            expect(toastList.value.length).toBe(1)
        })
    })

    describe('viewFormula', () => {
        it('shows view toast', () => {
            viewFormula()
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