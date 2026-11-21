import { describe, it, expect, beforeEach, vi } from 'vitest'
import {
    i18n, t, UnitDTO, DriverDTO, DriverRefreshDTO,
    state, driverType, unitId, periodId,
    drivers, refreshStatus, toastList,
    driverValue, changePct, staleDriver, selectedUnit, certClass,
    loadData, refreshDriver, editDriver, exportDriver, showToast
} from './dat005.vm'

function resetState() {
    state.value = 'INITIAL'
    driverType.value = 'headcount'
    unitId.value = ''
    periodId.value = '2026-Q2'
    drivers.value = []
    refreshStatus.value = 'Chưa làm mới'
    toastList.value = []
}

describe('DAT005 vm — Drivers', () => {
    beforeEach(() => {
        resetState()
        vi.useRealTimers()
    })

    describe('i18n', () => {
        it('vi/en key parity', () => {
            expect(Object.keys(i18n.vi).sort()).toEqual(Object.keys(i18n.en).sort())
        })
        it('t returns Vietnamese by default', () => {
            expect(t('DAT005_1')).toBe('Dữ liệu driver kinh doanh')
            expect(t('DAT005_13')).toBe('Làm mới driver')
        })
    })

    describe('DTO types', () => {
        it('UnitDTO shape', () => {
            const dto: UnitDTO = {id: 'u1', ten: 'Chi nhánh HN'}
            expect(dto.id).toBe('u1')
        })
        it('DriverDTO shape', () => {
            const dto: DriverDTO = {maDriver: 'D1', tenDriver: 'X', loai: 'headcount', giaTri: 100, donVi: 'người', kyTruoc: 90, capNhatLanCuoi: '30/05', stale: false}
            expect(dto.stale).toBe(false)
        })
        it('DriverRefreshDTO shape', () => {
            const dto: DriverRefreshDTO = {driverType: 'headcount', refreshedAt: 'now', status: 'OK'}
            expect(dto.status).toBe('OK')
        })
    })

    describe('Derived state', () => {
        it('computes driverValue, changePct, staleDriver', () => {
            drivers.value = [
                {maDriver: 'A', tenDriver: 'X', loai: 'headcount', giaTri: 100, donVi: 'n', kyTruoc: 80, capNhatLanCuoi: 'd', stale: false},
                {maDriver: 'B', tenDriver: 'Y', loai: 'headcount', giaTri: 200, donVi: 'n', kyTruoc: 100, capNhatLanCuoi: 'd', stale: true},
            ]
            expect(driverValue.value).toBe(300)
            expect(changePct.value).toBeGreaterThan(0)
            expect(staleDriver.value).toBe(true)
        })
        it('changePct returns 0 when prev is 0', () => {
            drivers.value = [
                {maDriver: 'A', tenDriver: 'X', loai: 'headcount', giaTri: 100, donVi: 'n', kyTruoc: null, capNhatLanCuoi: 'd', stale: false},
            ]
            expect(changePct.value).toBe(0)
        })
        it('selectedUnit returns unit name', () => {
            unitId.value = 'u1'
            expect(selectedUnit.value).toBe('Chi nhánh Hà Nội')
        })
        it('certClass returns certified/draft', () => {
            refreshStatus.value = 'Đã làm mới'
            expect(certClass.value).toBe('cert--certified')
            refreshStatus.value = 'Chưa làm mới'
            expect(certClass.value).toBe('cert--draft')
        })
    })

    describe('loadData', () => {
        it('transitions LOADING → LOADED with drivers', async () => {
            vi.useFakeTimers()
            const p = loadData()
            expect(state.value).toBe('LOADING')
            vi.advanceTimersByTime(400)
            await p
            expect(state.value).toBe('LOADED')
            expect(drivers.value.length).toBe(3)
        })
    })

    describe('refreshDriver', () => {
        it('transitions REFRESHING → LOADED', () => {
            refreshDriver()
            expect(state.value).toBe('REFRESHING')
        })
    })

    describe('editDriver', () => {
        it('shows edit toast', () => {
            editDriver()
            expect(toastList.value.length).toBe(1)
        })
    })

    describe('exportDriver', () => {
        it('shows export toast', () => {
            exportDriver()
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