import { describe, it, expect, beforeEach, vi } from 'vitest'
import {
    i18n,
    screenState,
    showToast,
    toastMessage,
    toastType,
    showModal,
    modalMode,
    searchQuery,
    covenants,
    editingItem,
    filteredItems,
    covenantProvenance,
    openAddModal,
    openEditModal,
    closeModal,
    validate,
    saveItem,
    deleteItem,
    refreshData,
    showToastMsg
} from './cfn102.vm'

describe('cfn102 vm — CFN-102 Cam kết tín dụng (Covenant, SPEC SoT)', () => {
    beforeEach(() => {
        screenState.value = 'INITIAL'
        showToast.value = false
        toastMessage.value = ''
        toastType.value = 'success'
        showModal.value = false
        modalMode.value = 'add'
        searchQuery.value = ''
        covenants.value = []
        editingItem.value = null
        vi.useRealTimers()
    })

    it('i18n vi/en parity', () => {
        expect(Object.keys(i18n.vi).sort()).toEqual(Object.keys(i18n.en).sort())
    })

    it('screen identity is the SPEC SoT (covenant), not report config', () => {
        expect(i18n.vi.screenName).toContain('Cam kết')
        expect(i18n.vi.screenName).not.toContain('Báo cáo')
        expect(i18n.en.screenName).not.toContain('Report Config')
    })

    it('starts with no covenant rows (nothing invented)', () => {
        expect(covenants.value).toEqual([])
        expect(filteredItems.value).toEqual([])
    })

    describe('validation (design.md §Validation Rules)', () => {
        const base = {
            id: '',
            bankName: 'Vietcombank',
            icrMin: 2,
            debtEbitdaMax: 3.5,
            currentRatioMin: 1.2,
            alertThreshold: 90,
            active: true
        }

        it('rejects an empty bank name', () => {
            expect(validate({...base, bankName: '  '})).toBe('validationBank')
        })

        it('rejects thresholds <= 0', () => {
            expect(validate({...base, icrMin: 0})).toBe('validationThreshold')
            expect(validate({...base, debtEbitdaMax: 0})).toBe('validationThreshold')
            expect(validate({...base, currentRatioMin: 0})).toBe('validationThreshold')
        })

        it('rejects an alert threshold outside 50-100', () => {
            expect(validate({...base, alertThreshold: 40})).toBe('validationAlert')
            expect(validate({...base, alertThreshold: 120})).toBe('validationAlert')
        })

        it('accepts a valid covenant', () => {
            expect(validate({...base})).toBeNull()
        })

        it('rejects a second active covenant for the same bank', () => {
            covenants.value = [{...base, id: 'CV-1'}]
            expect(validate({...base, id: 'CV-2'})).toBe('validationDuplicate')
        })
    })

    describe('CRUD', () => {
        it('openAddModal opens an empty form with the default alert threshold', () => {
            openAddModal()
            expect(showModal.value).toBe(true)
            expect(modalMode.value).toBe('add')
            expect(editingItem.value?.alertThreshold).toBe(90)
            expect(editingItem.value?.bankName).toBe('')
        })

        it('openEditModal copies the row into the form', () => {
            const row = {
                id: 'CV-1',
                bankName: 'Vietcombank',
                icrMin: 2,
                debtEbitdaMax: 3.5,
                currentRatioMin: 1.2,
                alertThreshold: 90,
                active: true
            }
            openEditModal(row)
            expect(modalMode.value).toBe('edit')
            expect(editingItem.value).toEqual(row)
        })

        it('closeModal closes the form', () => {
            openAddModal()
            closeModal()
            expect(showModal.value).toBe(false)
            expect(editingItem.value).toBeNull()
        })

        it('saveItem persists a valid covenant', async () => {
            openAddModal()
            editingItem.value!.bankName = 'Vietcombank'
            editingItem.value!.icrMin = 2
            editingItem.value!.debtEbitdaMax = 3.5
            editingItem.value!.currentRatioMin = 1.2
            await saveItem()
            expect(covenants.value.length).toBe(1)
            expect(covenants.value[0].bankName).toBe('Vietcombank')
            expect(toastMessage.value).toBe('Đã lưu covenant')
        })

        it('saveItem refuses an invalid covenant and persists nothing', async () => {
            openAddModal()
            editingItem.value!.bankName = ''
            await saveItem()
            expect(covenants.value.length).toBe(0)
            expect(toastType.value).toBe('error')
        })

        it('deleteItem removes the row', async () => {
            covenants.value = [
                {
                    id: 'CV-1',
                    bankName: 'Vietcombank',
                    icrMin: 2,
                    debtEbitdaMax: 3.5,
                    currentRatioMin: 1.2,
                    alertThreshold: 90,
                    active: true
                }
            ]
            await deleteItem('CV-1')
            expect(covenants.value.length).toBe(0)
        })

        it('search filters by bank name', () => {
            covenants.value = [
                {id: 'CV-1', bankName: 'Vietcombank', icrMin: 2, debtEbitdaMax: 3.5, currentRatioMin: 1.2, alertThreshold: 90, active: true},
                {id: 'CV-2', bankName: 'Techcombank', icrMin: 2.5, debtEbitdaMax: 3, currentRatioMin: 1.3, alertThreshold: 85, active: true}
            ]
            searchQuery.value = 'viet'
            expect(filteredItems.value.length).toBe(1)
            expect(filteredItems.value[0].id).toBe('CV-1')
        })
    })

    it('provenance cites the leverage evidence for ICR', () => {
        expect(covenantProvenance.icr.evidenceId).toBe('BR-02-elton9-Leverage-001')
        expect(covenantProvenance.headroom.kind).toBe('DERIVED')
    })

    it('showToastMsg sets the toast', () => {
        showToastMsg('hi', 'error')
        expect(toastMessage.value).toBe('hi')
        expect(toastType.value).toBe('error')
        expect(showToast.value).toBe(true)
    })

    it('refreshData transitions to LOADED', async () => {
        vi.useFakeTimers()
        const p = refreshData()
        expect(screenState.value).toBe('LOADING')
        vi.advanceTimersByTime(500)
        await p
        expect(screenState.value).toBe('LOADED')
    })
})
