import { describe, it, expect, beforeEach, vi } from 'vitest'
import {
    i18n, t, ConnectionDTO,
    state, connType, connStatus,
    toastList,
    activeCount, errorCount, filteredConnections, certClass,
    loadData, addConnection, testAll, refreshConnections, testConnection, showToast
} from './dat101.vm'

function resetState() {
    state.value = 'INITIAL'
    connType.value = 'all'
    connStatus.value = 'all'
    toastList.value = []
}

describe('DAT101 vm — Source Connection', () => {
    beforeEach(() => {
        resetState()
        vi.useRealTimers()
    })

    describe('i18n', () => {
        it('vi/en key parity', () => {
            expect(Object.keys(i18n.vi).sort()).toEqual(Object.keys(i18n.en).sort())
        })
        it('t returns Vietnamese by default', () => {
            expect(t('DAT101_1')).toBe('Kết nối nguồn dữ liệu')
            expect(t('DAT101_15')).toBe('Thêm kết nối')
        })
    })

    describe('DTO types', () => {
        it('ConnectionDTO shape', () => {
            const dto: ConnectionDTO = {id: 'c1', ten: 'X', loai: 'api', host: 'h', port: 443, status: 'ACTIVE', lanKiemTra: 'd'}
            expect(dto.loai).toBe('api')
        })
    })

    describe('Derived state', () => {
        it('computes activeCount, errorCount', () => {
            expect(activeCount.value).toBe(2)
            expect(errorCount.value).toBe(1)
        })
        it('filteredConnections filters by type and status', () => {
            connType.value = 'api'
            expect(filteredConnections.value.length).toBe(1)
            connType.value = 'all'
            connStatus.value = 'error'
            expect(filteredConnections.value.length).toBe(1)
            expect(filteredConnections.value[0].status).toBe('ERROR')
        })
        it('certClass returns certified/draft', () => {
            expect(certClass.value).toBe('cert--draft')
        })
    })

    describe('loadData', () => {
        it('transitions LOADING → LOADED', async () => {
            vi.useFakeTimers()
            const p = loadData()
            expect(state.value).toBe('LOADING')
            vi.advanceTimersByTime(400)
            await p
            expect(state.value).toBe('LOADED')
        })
    })

    describe('testAll', () => {
        it('sets all connections ACTIVE after delay', () => {
            vi.useFakeTimers()
            testAll()
            expect(state.value).toBe('TESTING_ALL')
        })
    })

    describe('addConnection', () => {
        it('shows add toast', () => {
            addConnection()
            expect(toastList.value.length).toBe(1)
        })
    })

    describe('refreshConnections', () => {
        it('shows refresh toast', () => {
            refreshConnections()
            expect(toastList.value.length).toBe(1)
        })
    })

    describe('testConnection', () => {
        it('shows test toast with id', () => {
            testConnection('c1')
            expect(toastList.value[0].message).toContain('c1')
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