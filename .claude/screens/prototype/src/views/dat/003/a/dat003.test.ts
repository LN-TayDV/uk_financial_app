import { describe, it, expect, beforeEach, vi } from 'vitest'
import {
    i18n, t, BankDTO, AccountDTO, TxnDTO, SyncStatusDTO,
    state, bankId, accountId, periodId, showOnlyUnmatched,
    txns, syncStatus, toastList,
    txnCount, unmatchedCount, filteredTxns, certClass,
    loadData, syncBank, reconcile, downloadStatement, showToast
} from './dat003.vm'

function resetState() {
    state.value = 'INITIAL'
    bankId.value = 'VCB'
    accountId.value = ''
    periodId.value = '2026-Q2'
    showOnlyUnmatched.value = false
    txns.value = []
    syncStatus.value = 'Đang đồng bộ'
    toastList.value = []
}

describe('DAT003 vm — Bank', () => {
    beforeEach(() => {
        resetState()
        vi.useRealTimers()
    })

    describe('i18n', () => {
        it('vi/en key parity', () => {
            expect(Object.keys(i18n.vi).sort()).toEqual(Object.keys(i18n.en).sort())
        })
        it('t returns Vietnamese by default', () => {
            expect(t('DAT003_1')).toBe('Dữ liệu ngân hàng')
            expect(t('DAT003_14')).toBe('Đồng bộ ngân hàng')
        })
    })

    describe('DTO types', () => {
        it('BankDTO shape', () => {
            const dto: BankDTO = {id: 'VCB', name: 'Vietcombank', code: 'VCB'}
            expect(dto.code).toBe('VCB')
        })
        it('AccountDTO shape', () => {
            const dto: AccountDTO = {id: 'acc1', soTK: '1234567890', tenTK: 'TK doanh nghiệp', bankId: 'VCB'}
            expect(dto.soTK).toBe('1234567890')
        })
        it('TxnDTO shape', () => {
            const dto: TxnDTO = {maGD: 'GD1', ngay: '01/06/2026', dienGiai: 'X', soDuTK: 100, phatSinh: 50, trangThai: 'MATCHED', nguon: 'NH'}
            expect(dto.trangThai).toBe('MATCHED')
        })
        it('SyncStatusDTO shape', () => {
            const dto: SyncStatusDTO = {bankId: 'VCB', lastSyncAt: null, status: 'PENDING'}
            expect(dto.status).toBe('PENDING')
        })
    })

    describe('Derived state', () => {
        it('computes balance, txnCount, unmatchedCount', () => {
            txns.value = [
                {maGD: 'A', ngay: '01/06', dienGiai: 'x', soDuTK: 100, phatSinh: 10, trangThai: 'MATCHED', nguon: 'NH'},
                {maGD: 'B', ngay: '02/06', dienGiai: 'x', soDuTK: 100, phatSinh: -5, trangThai: 'UNMATCHED', nguon: 'NH'},
            ]
            expect(txnCount.value).toBe(2)
            expect(unmatchedCount.value).toBe(1)
        })
        it('filteredTxns respects showOnlyUnmatched', () => {
            txns.value = [
                {maGD: 'A', ngay: '01/06', dienGiai: 'x', soDuTK: 100, phatSinh: 10, trangThai: 'MATCHED', nguon: 'NH'},
                {maGD: 'B', ngay: '02/06', dienGiai: 'x', soDuTK: 100, phatSinh: -5, trangThai: 'UNMATCHED', nguon: 'NH'},
            ]
            expect(filteredTxns.value.length).toBe(2)
            showOnlyUnmatched.value = true
            expect(filteredTxns.value.length).toBe(1)
            expect(filteredTxns.value[0].trangThai).toBe('UNMATCHED')
        })
        it('certClass returns certified/draft', () => {
            syncStatus.value = 'Đã đồng bộ'
            expect(certClass.value).toBe('cert--certified')
            syncStatus.value = 'Chưa đồng bộ'
            expect(certClass.value).toBe('cert--draft')
        })
    })

    describe('loadData', () => {
        it('transitions LOADING → LOADED with txns', async () => {
            vi.useFakeTimers()
            const p = loadData()
            expect(state.value).toBe('LOADING')
            vi.advanceTimersByTime(400)
            await p
            expect(state.value).toBe('LOADED')
            expect(txns.value.length).toBe(4)
            expect(syncStatus.value).toBe('Đã đồng bộ')
        })
    })

    describe('syncBank', () => {
        it('transitions SYNCING → LOADED', async () => {
            vi.useFakeTimers()
            const p = syncBank()
            expect(state.value).toBe('SYNCING')
            vi.advanceTimersByTime(600)
            await p
            expect(state.value).toBe('LOADED')
            expect(syncStatus.value).toBe('Đã đồng bộ')
        })
    })

    describe('reconcile', () => {
        it('shows reconcile toast', () => {
            reconcile()
            expect(toastList.value.length).toBe(1)
            expect(toastList.value[0].message).toBe('Đang đối Soares giao dịch...')
        })
    })

    describe('downloadStatement', () => {
        it('shows download toast', () => {
            downloadStatement()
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