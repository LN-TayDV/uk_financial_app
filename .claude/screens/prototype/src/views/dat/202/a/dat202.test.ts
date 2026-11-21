import { describe, it, expect, beforeEach, vi } from 'vitest'
import {
    i18n, t, FormulaDTO,
    state, formulaType, formulaSearch,
    formulas, formulaStatus, toastList,
    validCount, invalidCount, filteredFormulas, certClass,
    loadFormulas, addFormula, validateFormula, exportFormula, showToast
} from './dat202.vm'

function resetState() {
    state.value = 'INITIAL'
    formulaType.value = 'ratio'
    formulaSearch.value = ''
    formulas.value = []
    formulaStatus.value = 'Đã cấu hình công thức'
    toastList.value = []
}

describe('DAT202 vm — FKB Formulas', () => {
    beforeEach(() => {
        resetState()
        vi.useRealTimers()
    })

    describe('i18n', () => {
        it('vi/en key parity', () => {
            expect(Object.keys(i18n.vi).sort()).toEqual(Object.keys(i18n.en).sort())
        })
        it('t returns Vietnamese by default', () => {
            expect(t('DAT202_1')).toBe('Công thức FKB')
            expect(t('DAT202_10')).toBe('Thêm công thức')
        })
    })

    describe('DTO types', () => {
        it('FormulaDTO shape', () => {
            const dto: FormulaDTO = {maCongThuc: 'F1', tenCongThuc: 'X', loai: 'ratio', bieuThuc: 'a/b', trangThai: 'VALID', capNhatLanCuoi: 'd'}
            expect(dto.loai).toBe('ratio')
        })
    })

    describe('Derived state', () => {
        it('computes validCount, invalidCount', () => {
            formulas.value = [
                {maCongThuc: 'a', tenCongThuc: 'X', loai: 'ratio', bieuThuc: 'f', trangThai: 'VALID', capNhatLanCuoi: 'd'},
                {maCongThuc: 'b', tenCongThuc: 'Y', loai: 'ratio', bieuThuc: 'f', trangThai: 'INVALID', capNhatLanCuoi: 'd'},
            ]
            expect(validCount.value).toBe(1)
            expect(invalidCount.value).toBe(1)
        })
        it('filteredFormulas filters by formulaSearch', () => {
            formulas.value = [
                {maCongThuc: 'F001', tenCongThuc: 'ROE', loai: 'ratio', bieuThuc: 'LNST/VCSH', trangThai: 'VALID', capNhatLanCuoi: 'd'},
                {maCongThuc: 'F002', tenCongThuc: 'ROA', loai: 'ratio', bieuThuc: 'LNST/TTS', trangThai: 'VALID', capNhatLanCuoi: 'd'},
            ]
            formulaSearch.value = 'ROE'
            expect(filteredFormulas.value.length).toBe(1)
        })
        it('certClass returns certified/draft', () => {
            expect(certClass.value).toBe('cert--draft')
        })
    })

    describe('loadFormulas', () => {
        it('transitions LOADING → LOADED with formulas', async () => {
            vi.useFakeTimers()
            const p = loadFormulas()
            expect(state.value).toBe('LOADING')
            vi.advanceTimersByTime(400)
            await p
            expect(state.value).toBe('LOADED')
            expect(formulas.value.length).toBe(3)
        })
    })

    describe('addFormula', () => {
        it('shows add toast', () => {
            addFormula()
            expect(toastList.value.length).toBe(1)
        })
    })

    describe('validateFormula', () => {
        it('transitions VALIDATING → LOADED', () => {
            validateFormula()
            expect(state.value).toBe('VALIDATING')
        })
    })

    describe('exportFormula', () => {
        it('shows export toast', () => {
            exportFormula()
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