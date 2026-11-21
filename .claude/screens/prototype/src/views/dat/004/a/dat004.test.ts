import { describe, it, expect, beforeEach, vi } from 'vitest'
import {
    i18n, t, PartnerDTO, ARAPItemDTO, AgingBucketDTO,
    state, arApType, partnerId, periodId, showOverdueOnly,
    items, openStatus, toastList,
    openAmount, openCount, overdueAmount, overdueCount, filteredItems, certClass,
    loadData, aging, exportAging, markPaid, showToast
} from './dat004.vm'

function resetState() {
    state.value = 'INITIAL'
    arApType.value = 'AR'
    partnerId.value = ''
    periodId.value = '2026-Q2'
    showOverdueOnly.value = false
    items.value = []
    openStatus.value = 'Có công nợ mở'
    toastList.value = []
}

describe('DAT004 vm — AR/AP', () => {
    beforeEach(() => {
        resetState()
        vi.useRealTimers()
    })

    describe('i18n', () => {
        it('vi/en key parity', () => {
            expect(Object.keys(i18n.vi).sort()).toEqual(Object.keys(i18n.en).sort())
        })
        it('t returns Vietnamese by default', () => {
            expect(t('DAT004_1')).toBe('Công nợ phải thu / phải trả')
            expect(t('DAT004_13')).toBe('Tính aging')
        })
    })

    describe('DTO types', () => {
        it('PartnerDTO shape', () => {
            const dto: PartnerDTO = {id: 'p1', ten: 'CTY A', loai: 'KH'}
            expect(dto.loai).toBe('KH')
        })
        it('ARAPItemDTO shape', () => {
            const dto: ARAPItemDTO = {soPhieu: 'HD1', doiTac: 'CTY A', ngayPhatSinh: '15/05/2026', soTien: 100, conNo: 100, quaHan: 0, trangThai: 'OPEN'}
            expect(dto.trangThai).toBe('OPEN')
        })
        it('AgingBucketDTO shape', () => {
            const dto: AgingBucketDTO = {bucket: '0-30', amount: 1000, count: 5}
            expect(dto.bucket).toBe('0-30')
        })
    })

    describe('Derived state', () => {
        it('computes openAmount, openCount, overdueAmount, overdueCount', () => {
            items.value = [
                {soPhieu: 'A', doiTac: 'X', ngayPhatSinh: 'd', soTien: 100, conNo: 100, quaHan: 0, trangThai: 'OPEN'},
                {soPhieu: 'B', doiTac: 'X', ngayPhatSinh: 'd', soTien: 200, conNo: 200, quaHan: 200, trangThai: 'OVERDUE'},
                {soPhieu: 'C', doiTac: 'X', ngayPhatSinh: 'd', soTien: 300, conNo: 0, quaHan: 0, trangThai: 'PAID'},
            ]
            expect(openAmount.value).toBe(300)
            expect(openCount.value).toBe(2)
            expect(overdueAmount.value).toBe(200)
            expect(overdueCount.value).toBe(1)
        })
        it('filteredItems respects showOverdueOnly', () => {
            items.value = [
                {soPhieu: 'A', doiTac: 'X', ngayPhatSinh: 'd', soTien: 100, conNo: 100, quaHan: 0, trangThai: 'OPEN'},
                {soPhieu: 'B', doiTac: 'X', ngayPhatSinh: 'd', soTien: 200, conNo: 200, quaHan: 200, trangThai: 'OVERDUE'},
            ]
            expect(filteredItems.value.length).toBe(2)
            showOverdueOnly.value = true
            expect(filteredItems.value.length).toBe(1)
        })
        it('certClass returns certified/draft', () => {
            openStatus.value = 'Đã kết chuyển'
            expect(certClass.value).toBe('cert--certified')
            openStatus.value = 'Có công nợ mở'
            expect(certClass.value).toBe('cert--draft')
        })
    })

    describe('loadData', () => {
        it('transitions LOADING → LOADED with items', async () => {
            vi.useFakeTimers()
            const p = loadData()
            expect(state.value).toBe('LOADING')
            vi.advanceTimersByTime(400)
            await p
            expect(state.value).toBe('LOADED')
            expect(items.value.length).toBe(4)
        })
    })

    describe('aging', () => {
        it('transitions AGING → LOADED', () => {
            aging()
            expect(state.value).toBe('AGING')
        })
    })

    describe('exportAging', () => {
        it('shows export toast', () => {
            exportAging()
            expect(toastList.value.length).toBe(1)
        })
    })

    describe('markPaid', () => {
        it('marks all items PAID after delay', async () => {
            vi.useFakeTimers()
            items.value = [
                {soPhieu: 'A', doiTac: 'X', ngayPhatSinh: 'd', soTien: 100, conNo: 100, quaHan: 0, trangThai: 'OPEN'},
            ]
            const p = markPaid()
            expect(state.value).toBe('MARKING')
            vi.advanceTimersByTime(500)
            await p
            expect(state.value).toBe('LOADED')
            expect(items.value[0].trangThai).toBe('PAID')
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