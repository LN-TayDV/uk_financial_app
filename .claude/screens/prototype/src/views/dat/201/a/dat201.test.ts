import { describe, it, expect, beforeEach, vi } from 'vitest'
import {
    i18n, t, ReferenceDTO,
    state, refType, refCode,
    references, refStatus, toastList,
    activeRefCount, inactiveRefCount, filteredReferences, certClass,
    loadReference, addReference, editReference, exportReference, showToast
} from './dat201.vm'

function resetState() {
    state.value = 'INITIAL'
    refType.value = 'chart'
    refCode.value = ''
    references.value = []
    refStatus.value = 'Đã cấu hình tham chiếu'
    toastList.value = []
}

describe('DAT201 vm — FKB Reference', () => {
    beforeEach(() => {
        resetState()
        vi.useRealTimers()
    })

    describe('i18n', () => {
        it('vi/en key parity', () => {
            expect(Object.keys(i18n.vi).sort()).toEqual(Object.keys(i18n.en).sort())
        })
        it('t returns Vietnamese by default', () => {
            expect(t('DAT201_1')).toBe('Tham chiếu FKB')
            expect(t('DAT201_10')).toBe('Thêm tham chiếu')
        })
    })

    describe('DTO types', () => {
        it('ReferenceDTO shape', () => {
            const dto: ReferenceDTO = {maThamChieu: 'R1', tenThamChieu: 'X', loai: 'account', giaTri: '1', trangThai: 'ACTIVE', capNhatLanCuoi: 'd'}
            expect(dto.trangThai).toBe('ACTIVE')
        })
    })

    describe('Derived state', () => {
        it('computes activeRefCount, inactiveRefCount', () => {
            references.value = [
                {maThamChieu: 'a', tenThamChieu: 'X', loai: 'account', giaTri: '1', trangThai: 'ACTIVE', capNhatLanCuoi: 'd'},
                {maThamChieu: 'b', tenThamChieu: 'Y', loai: 'account', giaTri: '2', trangThai: 'INACTIVE', capNhatLanCuoi: 'd'},
            ]
            expect(activeRefCount.value).toBe(1)
            expect(inactiveRefCount.value).toBe(1)
        })
        it('filteredReferences filters by refCode', () => {
            references.value = [
                {maThamChieu: 'TK111', tenThamChieu: 'Tien', loai: 'account', giaTri: '111', trangThai: 'ACTIVE', capNhatLanCuoi: 'd'},
                {maThamChieu: 'TK112', tenThamChieu: 'Dau tu', loai: 'account', giaTri: '112', trangThai: 'ACTIVE', capNhatLanCuoi: 'd'},
            ]
            refCode.value = '111'
            expect(filteredReferences.value.length).toBe(1)
        })
        it('certClass returns certified/draft', () => {
            expect(certClass.value).toBe('cert--draft')
        })
    })

    describe('loadReference', () => {
        it('transitions LOADING → LOADED with references', async () => {
            vi.useFakeTimers()
            const p = loadReference()
            expect(state.value).toBe('LOADING')
            vi.advanceTimersByTime(400)
            await p
            expect(state.value).toBe('LOADED')
            expect(references.value.length).toBe(3)
        })
    })

    describe('addReference', () => {
        it('shows add toast', () => {
            addReference()
            expect(toastList.value.length).toBe(1)
        })
    })

    describe('editReference', () => {
        it('shows edit toast', () => {
            editReference()
            expect(toastList.value.length).toBe(1)
        })
    })

    describe('exportReference', () => {
        it('shows export toast', () => {
            exportReference()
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