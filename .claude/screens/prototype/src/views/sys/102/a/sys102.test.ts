import {afterEach, beforeEach, describe, expect, it, vi} from 'vitest'
import {nextTick} from 'vue'

import {
    addYear,
    afterTaxFactor,
    canSave,
    currentRow,
    errorFor,
    fieldErrors,
    getStateLabel,
    hasChanges,
    i18n,
    isError,
    isLoading,
    isSaved,
    isSaving,
    ladder,
    loadData,
    loadError,
    onCancel,
    onFieldChange,
    onRetry,
    onSave,
    removeYear,
    saveError,
    showSaveOrCancel,
    state,
    t,
    validateLadder,
    vatReference,
} from './sys102.vm'
import {resetSysApiOverlay} from '@/services/sysApi'

vi.mock('@/composables/useLanguage', () => ({
    currentLang: {value: 'vi'},
}))

describe('SYS102 ViewModel — Model tax parameters (C2)', () => {
    beforeEach(() => {
        vi.useFakeTimers()
        resetSysApiOverlay()
        state.value = 'INITIAL'
        ladder.value = []
        hasChanges.value = false
        fieldErrors.value = []
        saveError.value = null
        loadError.value = null
    })

    afterEach(() => {
        vi.useRealTimers()
    })

    async function setupLoadedState() {
        const loadPromise = loadData()
        await vi.advanceTimersByTimeAsync(300)
        await loadPromise
        await nextTick()
    }

    describe('i18n', () => {
        it('should expose every key with a real translation', () => {
            const requiredKeys = [
                'SYS102_TITLE',
                'SYS102_SUBTITLE',
                'SYS102_LOADING',
                'SYS102_ERROR',
                'SYS102_SAVE',
                'SYS102_CANCEL',
                'SYS102_SECTION_LADDER',
                'SYS102_COL_YEAR',
                'SYS102_COL_CIT',
                'SYS102_CURRENT',
                'SYS102_ADD_YEAR',
                'SYS102_REMOVE_YEAR',
                'SYS102_SECTION_VAT',
                'SYS102_VAT_METHOD',
                'SYS102_VAT_PERIOD',
                'SYS102_VAT_NOTE',
                'SYS102_PREVIEW_LABEL',
                'SYS102_PREVIEW_FACTOR',
                'SYS102_SAVED',
                'SYS102_ERROR_RETRY',
                'SYS102_CHANGES_DISCARDED',
                'SYS102_RETRY',
                'SYS102_HINT',
                'SYS102_ERROR_RANGE',
                'SYS102_ERROR_GAP',
                'SYS102_ERROR_YEAR',
                'SYS102_MOCK_NOTICE',
            ]

            requiredKeys.forEach(key => {
                expect(t(key as never)).toBeDefined()
                expect(t(key as never)).not.toBe(key)
            })
        })

        it('should have vi/en parity for all keys', () => {
            expect(new Set(Object.keys(i18n.vi))).toEqual(new Set(Object.keys(i18n.en)))
        })

        it('should not use numeric dev shorthand keys', () => {
            Object.keys(i18n.vi).forEach(key => {
                expect(key).not.toMatch(/_\d+$/)
            })
        })
    })

    describe('loadData()', () => {
        it('should transition INITIAL → LOADING → LOADED using the backend contract', async () => {
            const loadPromise = loadData()

            expect(state.value).toBe('LOADING')
            expect(isLoading.value).toBe(true)

            await vi.advanceTimersByTimeAsync(300)
            await loadPromise
            await nextTick()

            expect(state.value).toBe('LOADED')
            // Fixture sys-tax-params.json có ladder 2024–2028
            expect(ladder.value).toHaveLength(5)
            expect(ladder.value.map(r => r.year)).toEqual([2024, 2025, 2026, 2027, 2028])
            expect(hasChanges.value).toBe(false)
        })

        it('should read the VAT reference from the contract', async () => {
            await setupLoadedState()
            expect(vatReference.value.method).toBe('deduction')
            expect(vatReference.value.filingPeriod).toBe('Q')
        })

        it('should mark the current year from the contract flag', async () => {
            await setupLoadedState()
            expect(currentRow.value?.year).toBe(2026)
            expect(currentRow.value?.current).toBe(true)
        })
    })

    describe('afterTaxFactor — (1−T) cho WACC', () => {
        it('should compute 1 − citPct/100 for the current year', async () => {
            await setupLoadedState()
            expect(afterTaxFactor.value).toBeCloseTo(0.8, 6)
        })

        it('should follow the edited rate', async () => {
            await setupLoadedState()
            const row = currentRow.value!
            row.citPct = 25
            onFieldChange()
            expect(afterTaxFactor.value).toBeCloseTo(0.75, 6)
        })
    })

    describe('validateLadder() — BR-SYS102-02/03/05', () => {
        beforeEach(async () => {
            await setupLoadedState()
        })

        it('should pass for the fixture ladder', () => {
            expect(validateLadder()).toEqual([])
        })

        it('should reject a rate outside 0–50%', () => {
            currentRow.value!.citPct = 80
            const errors = validateLadder()
            expect(errors.length).toBeGreaterThan(0)
            expect(errors.some(e => e.message === t('SYS102_ERROR_RANGE'))).toBe(true)
        })

        it('should reject a year gap', () => {
            ladder.value = ladder.value.filter(r => r.year !== 2026)
            const errors = validateLadder()
            expect(errors.some(e => e.message === t('SYS102_ERROR_GAP'))).toBe(true)
        })

        it('should expose a lookup helper for a field error', () => {
            currentRow.value!.citPct = 99
            fieldErrors.value = validateLadder()
            expect(errorFor(`cit-2026`)).toBe(t('SYS102_ERROR_RANGE'))
        })
    })

    describe('addYear() / removeYear()', () => {
        beforeEach(async () => {
            await setupLoadedState()
        })

        it('should append the next year and mark dirty', () => {
            addYear()
            expect(ladder.value).toHaveLength(6)
            expect(ladder.value[5].year).toBe(2029)
            expect(hasChanges.value).toBe(true)
            expect(state.value).toBe('DIRTY')
        })

        it('should remove a year and mark dirty', () => {
            removeYear(2027)
            expect(ladder.value).toHaveLength(4)
            expect(hasChanges.value).toBe(true)
        })

        it('should not remove the last remaining year', () => {
            ladder.value = [ladder.value[0]]
            removeYear(ladder.value[0].year)
            expect(ladder.value).toHaveLength(1)
        })
    })

    describe('onSave()', () => {
        beforeEach(async () => {
            await setupLoadedState()
            currentRow.value!.citPct = 18
            onFieldChange()
        })

        it('should transition DIRTY → SAVING → SAVED → LOADED', async () => {
            const savePromise = onSave()

            expect(state.value).toBe('SAVING')
            expect(isSaving.value).toBe(true)

            await vi.advanceTimersByTimeAsync(300)
            await savePromise
            await nextTick()

            expect(state.value).toBe('SAVED')
            expect(isSaved.value).toBe(true)
            expect(hasChanges.value).toBe(false)

            await vi.advanceTimersByTimeAsync(3000)
            await nextTick()

            expect(state.value).toBe('LOADED')
        }, 15000)

        it('should refuse to save an invalid ladder', async () => {
            currentRow.value!.citPct = 99
            onFieldChange()
            const result = await onSave()
            expect(result).toBe(false)
            expect(state.value).toBe('ERROR')
        })
    })

    describe('onCancel()', () => {
        beforeEach(async () => {
            await setupLoadedState()
            currentRow.value!.citPct = 5
            onFieldChange()
        })

        it('should restore the original ladder when confirmed', () => {
            const originalConfirm = global.confirm
            global.confirm = vi.fn(() => true)

            expect(onCancel()).toBe(true)
            expect(currentRow.value?.citPct).toBe(20)
            expect(hasChanges.value).toBe(false)
            expect(state.value).toBe('LOADED')

            global.confirm = originalConfirm
        })

        it('should not cancel when the user declines', () => {
            const originalConfirm = global.confirm
            global.confirm = vi.fn(() => false)

            expect(onCancel()).toBe(false)
            expect(hasChanges.value).toBe(true)

            global.confirm = originalConfirm
        })
    })

    describe('onRetry()', () => {
        it('should reload and reach LOADED', async () => {
            const retryPromise = onRetry()
            await vi.advanceTimersByTimeAsync(300)
            await retryPromise
            await nextTick()

            expect(state.value).toBe('LOADED')
        }, 15000)
    })

    describe('State Helpers (computed refs)', () => {
        it('canSave requires dirty + valid ladder', () => {
            state.value = 'LOADED'
            hasChanges.value = true
            ladder.value = [{year: 2026, citPct: 20, current: true, sourceClass: 'A'}]
            expect(canSave.value).toBe(true)

            hasChanges.value = false
            expect(canSave.value).toBe(false)

            hasChanges.value = true
            ladder.value = [{year: 2026, citPct: 90, current: true, sourceClass: 'A'}]
            expect(canSave.value).toBe(false)
        })

        it('showSaveOrCancel follows hasChanges', () => {
            hasChanges.value = true
            expect(showSaveOrCancel.value).toBe(true)
            hasChanges.value = false
            expect(showSaveOrCancel.value).toBe(false)
        })

        it('getStateLabel returns the matching copy per state', () => {
            state.value = 'LOADING'
            expect(getStateLabel.value).toBe(t('SYS102_LOADING'))

            state.value = 'SAVED'
            expect(getStateLabel.value).toBe(t('SYS102_SAVED'))

            state.value = 'ERROR'
            saveError.value = t('SYS102_ERROR_RETRY')
            expect(getStateLabel.value).toBe(t('SYS102_ERROR_RETRY'))
        })

        it('isError is true only in ERROR', () => {
            state.value = 'ERROR'
            expect(isError.value).toBe(true)
            state.value = 'LOADED'
            expect(isError.value).toBe(false)
        })
    })
})
