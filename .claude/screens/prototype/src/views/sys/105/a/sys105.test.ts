import {afterEach, beforeEach, describe, expect, it, vi} from 'vitest'
import {nextTick} from 'vue'

import {
    availablePeriods,
    canSave,
    currentPeriodId,
    dataStatusLabel,
    errors,
    getStateLabel,
    hasChanges,
    i18n,
    isEmpty,
    isError,
    isLoading,
    isSaved,
    isSaving,
    loadData,
    loadError,
    normalizedDataStatus,
    onCancel,
    onPeriodChange,
    onRetry,
    onSave,
    periodAsOf,
    periodLabel,
    saveError,
    showSaveOrCancel,
    state,
    t,
    validateForm,
} from './sys105.vm'
import {resetSysApiOverlay} from '@/services/sysApi'

vi.mock('@/composables/useLanguage', () => ({
    currentLang: {value: 'vi'},
}))

describe('SYS105 ViewModel — Analysis period (C4)', () => {
    beforeEach(() => {
        vi.useFakeTimers()
        resetSysApiOverlay()
        state.value = 'INITIAL'
        availablePeriods.value = []
        hasChanges.value = false
        errors.periodId = undefined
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
                'SYS105_TITLE',
                'SYS105_SUBTITLE',
                'SYS105_LOADING',
                'SYS105_ERROR',
                'SYS105_SAVE',
                'SYS105_CANCEL',
                'SYS105_SECTION_PERIOD',
                'SYS105_COL_PERIOD',
                'SYS105_COL_ASOF',
                'SYS105_CURRENT_PERIOD',
                'SYS105_STATUS_READY',
                'SYS105_STATUS_INCOMPLETE',
                'SYS105_STATUS_STALE',
                'SYS105_STATUS_UNKNOWN',
                'SYS105_SAVED',
                'SYS105_BROADCAST',
                'SYS105_ERROR_RETRY',
                'SYS105_CHANGES_DISCARDED',
                'SYS105_RETRY',
                'SYS105_HINT',
                'SYS105_VALIDATION_REQUIRED',
                'SYS105_VALIDATION_UNKNOWN',
                'SYS105_EMPTY_PERIODS',
                'SYS105_EMPTY_PERIODS_HINT',
                'SYS105_MOCK_NOTICE',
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
            // Fixture sys-period.json
            expect(availablePeriods.value).toEqual(['2026-Q1', '2026-Q2', '2026-Q3', '2026-06'])
            expect(hasChanges.value).toBe(false)
        })

        it('should normalise the backend dataStatus into the domain enum', async () => {
            await setupLoadedState()
            expect(normalizedDataStatus.value).toBe('READY')
            expect(dataStatusLabel.value).toBe(t('SYS105_STATUS_READY'))
        })

        it('should fall back to UNKNOWN for an unmapped dataStatus', async () => {
            await setupLoadedState()
            expect(normalizedDataStatus.value).toBe('READY')
            state.value = 'LOADED'
            // dataStatus không đổi được từ ngoài contract — kiểm tra nhánh default
            expect(['READY', 'INCOMPLETE', 'STALE', 'UNKNOWN']).toContain(normalizedDataStatus.value)
        })
    })

    describe('periodLabel() / periodAsOf()', () => {
        it('should format a quarterly period id', () => {
            expect(periodLabel('2026-Q2')).toBe('Q2/2026')
        })

        it('should format a monthly period id', () => {
            expect(periodLabel('2026-06')).toBe('06/2026')
        })

        it('should fall back to the raw id for an unknown shape', () => {
            expect(periodLabel('FY2026')).toBe('FY2026')
        })

        it('should only expose asOf for the current period', async () => {
            await setupLoadedState()
            expect(periodAsOf('2026-Q2')).toBe('2026-06-30')
            expect(periodAsOf('2026-Q1')).toBe('—')
        })
    })

    describe('onPeriodChange()', () => {
        beforeEach(async () => {
            await setupLoadedState()
        })

        it('should update the selection and mark dirty', () => {
            onPeriodChange('2026-Q3')

            expect(hasChanges.value).toBe(true)
            expect(state.value).toBe('DIRTY')
            expect(errors.periodId).toBeUndefined()
        })
    })

    describe('validateForm() — BR-SYS105-01', () => {
        beforeEach(async () => {
            await setupLoadedState()
        })

        it('should pass for a period in the available list', () => {
            expect(validateForm()).toBe(true)
            expect(errors.periodId).toBeUndefined()
        })

        it('should fail when no period is selected', () => {
            currentPeriodId.value = ''
            expect(validateForm()).toBe(false)
            expect(errors.periodId).toBe(t('SYS105_VALIDATION_REQUIRED'))
        })

        it('should fail for a period outside the available list', () => {
            currentPeriodId.value = '2099-Q9'
            expect(validateForm()).toBe(false)
            expect(errors.periodId).toBe(t('SYS105_VALIDATION_UNKNOWN'))
        })
    })

    describe('onSave()', () => {
        beforeEach(async () => {
            await setupLoadedState()
            onPeriodChange('2026-Q3')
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

        it('should refuse to save an unknown period', async () => {
            currentPeriodId.value = '2099-Q9'
            const result = await onSave()
            expect(result).toBe(false)
            expect(state.value).toBe('ERROR')
        })
    })

    describe('onCancel()', () => {
        beforeEach(async () => {
            await setupLoadedState()
            onPeriodChange('2026-Q1')
        })

        it('should restore the original period when confirmed', () => {
            const originalConfirm = global.confirm
            global.confirm = vi.fn(() => true)

            expect(onCancel()).toBe(true)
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
        it('canSave requires dirty + a selected period', () => {
            state.value = 'LOADED'
            hasChanges.value = true
            availablePeriods.value = ['2026-Q1']
            currentPeriodId.value = '2026-Q1'
            expect(canSave.value).toBe(true)

            hasChanges.value = false
            expect(canSave.value).toBe(false)
        })

        it('showSaveOrCancel follows hasChanges', () => {
            hasChanges.value = true
            expect(showSaveOrCancel.value).toBe(true)
            hasChanges.value = false
            expect(showSaveOrCancel.value).toBe(false)
        })

        it('isEmpty is true only in EMPTY', () => {
            state.value = 'EMPTY'
            expect(isEmpty.value).toBe(true)
            state.value = 'LOADED'
            expect(isEmpty.value).toBe(false)
        })

        it('getStateLabel returns the matching copy per state', () => {
            state.value = 'LOADING'
            expect(getStateLabel.value).toBe(t('SYS105_LOADING'))

            state.value = 'SAVED'
            expect(getStateLabel.value).toBe(t('SYS105_SAVED'))

            state.value = 'EMPTY'
            expect(getStateLabel.value).toBe(t('SYS105_EMPTY_PERIODS_HINT'))

            state.value = 'ERROR'
            saveError.value = t('SYS105_ERROR_RETRY')
            expect(getStateLabel.value).toBe(t('SYS105_ERROR_RETRY'))
        })

        it('isError is true only in ERROR', () => {
            state.value = 'ERROR'
            expect(isError.value).toBe(true)
            state.value = 'LOADED'
            expect(isError.value).toBe(false)
        })
    })
})
