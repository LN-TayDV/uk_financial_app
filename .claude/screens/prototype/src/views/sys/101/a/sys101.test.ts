import {afterEach, beforeEach, describe, expect, it, vi} from 'vitest'
import {nextTick} from 'vue'

import {
    canSave,
    cancelCircularChange,
    circularConfirmOpen,
    confirmCircularChange,
    errors,
    form,
    getStateLabel,
    hasChanges,
    i18n,
    isError,
    isLoading,
    isSaved,
    isSaving,
    loadData,
    loadError,
    onCancel,
    onCircularChange,
    onFieldChange,
    onRetry,
    onSave,
    original,
    pendingCircular,
    saveError,
    showSaveOrCancel,
    state,
    statusLoading,
    t,
    tiles,
    validateForm,
} from './sys101.vm'
import {resetSysApiOverlay} from '@/services/sysApi'

vi.mock('@/composables/useLanguage', () => ({
    currentLang: {value: 'vi'},
}))

describe('SYS101 ViewModel — Company configuration (C1 + status board)', () => {
    beforeEach(() => {
        vi.useFakeTimers()
        resetSysApiOverlay()
        state.value = 'INITIAL'
        hasChanges.value = false
        saveError.value = null
        loadError.value = null
        circularConfirmOpen.value = false
        pendingCircular.value = ''
        tiles.value = []
        statusLoading.value = false
        Object.keys(errors).forEach(k => delete errors[k as keyof typeof errors])
    })

    afterEach(() => {
        vi.useRealTimers()
    })

    async function setupLoadedState() {
        const loadPromise = loadData()
        await vi.advanceTimersByTimeAsync(600)
        await loadPromise
        await nextTick()
    }

    describe('i18n', () => {
        it('should expose every key with a real translation', () => {
            const requiredKeys = [
                'SYS101_TITLE',
                'SYS101_SUBTITLE',
                'SYS101_LOADING',
                'SYS101_ERROR',
                'SYS101_SAVE',
                'SYS101_CANCEL',
                'SYS101_SECTION_STATUS',
                'SYS101_SECTION_IDENTITY',
                'SYS101_SECTION_REGIME',
                'SYS101_SECTION_INDUSTRY',
                'SYS101_NAME',
                'SYS101_TAX_ID',
                'SYS101_ADDRESS',
                'SYS101_ENTITY_TYPE',
                'SYS101_CIRCULAR',
                'SYS101_FISCAL_MONTH',
                'SYS101_INDUSTRY_CODE',
                'SYS101_INDUSTRY_LABEL',
                'SYS101_TILE_C2',
                'SYS101_TILE_C3',
                'SYS101_TILE_C4',
                'SYS101_TILE_C5',
                'SYS101_TILE_C6',
                'SYS101_TILE_UNAVAILABLE',
                'SYS101_SAVED',
                'SYS101_BROADCAST',
                'SYS101_ERROR_RETRY',
                'SYS101_CHANGES_DISCARDED',
                'SYS101_RETRY',
                'SYS101_HINT',
                'SYS101_ERROR_NAME',
                'SYS101_ERROR_TAX_ID',
                'SYS101_ERROR_INDUSTRY_CODE',
                'SYS101_ERROR_FISCAL_MONTH',
                'SYS101_ERROR_CIRCULAR_LOCKED',
                'SYS101_CONFIRM_CIRCULAR',
                'SYS101_CONFIRM_TITLE',
                'SYS101_CONFIRM_BODY',
                'SYS101_CONFIRM_ACCEPT',
                'SYS101_CONFIRM_CANCEL',
                'SYS101_GAP_ENTITY_TYPE',
                'SYS101_MOCK_NOTICE',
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

            await vi.advanceTimersByTimeAsync(600)
            await loadPromise
            await nextTick()

            expect(state.value).toBe('LOADED')
            // Fixture sys-enterprise-profile.json
            expect(form.name).toBe('Công ty TNHH Demo ABC')
            expect(form.taxId).toBe('0123456789')
            expect(form.bctcCircular).toBe('TT99')
            expect(form.fiscalYearStartMonth).toBe(1)
            expect(hasChanges.value).toBe(false)
        })
    })

    describe('loadStatus() — Z-AUX status board', () => {
        it('should build one tile per capability C2…C6', async () => {
            await setupLoadedState()

            expect(tiles.value).toHaveLength(5)
            expect(tiles.value.map(x => x.key)).toEqual(['C2', 'C3', 'C4', 'C5', 'C6'])
            expect(tiles.value.every(x => !x.unavailable)).toBe(true)
        })

        it('should map each tile to its target screen (cross-link)', async () => {
            await setupLoadedState()

            const byKey = Object.fromEntries(tiles.value.map(x => [x.key, x]))
            expect(byKey.C2.targetScreen).toBe('SYS-102')
            expect(byKey.C3.targetScreen).toBe('SYS-104')
            expect(byKey.C4.targetScreen).toBe('SYS-105')
            expect(byKey.C5.targetScreen).toBe('SYS-106')
            expect(byKey.C6.targetScreen).toBe('SYS-103')
        })

        it('should show the current CIT rate and the (1−T) factor for C2', async () => {
            await setupLoadedState()

            const c2 = tiles.value.find(x => x.key === 'C2')
            expect(c2?.value).toBe('20% (2026)')
            expect(c2?.detail).toBe('1−T = 0.80')
        })
    })

    describe('validateForm()', () => {
        beforeEach(async () => {
            await setupLoadedState()
        })

        it('should pass for the contract fixture payload', () => {
            expect(validateForm()).toEqual({})
        })

        it('should fail for an empty legal name — BR-SYS101-04', () => {
            form.name = '   '
            expect(validateForm().name).toBe(t('SYS101_ERROR_NAME'))
        })

        it('should fail for a tax id that is not 10 or 13 digits — BR-SYS101-01', () => {
            form.taxId = '123'
            expect(validateForm().taxId).toBe(t('SYS101_ERROR_TAX_ID'))
        })

        it('should fail for a malformed industry code — BR-SYS101-06', () => {
            form.industryCode = '62'
            expect(validateForm().industryCode).toBe(t('SYS101_ERROR_INDUSTRY_CODE'))
        })

        it('should fail for a fiscal month outside 1…12 — BR-SYS101-07', () => {
            form.fiscalYearStartMonth = 13
            expect(validateForm().fiscalYearStartMonth).toBe(t('SYS101_ERROR_FISCAL_MONTH'))
        })
    })

    describe('onCircularChange() — BR-SYS101-02', () => {
        beforeEach(async () => {
            await setupLoadedState()
        })

        it('should open the confirm modal for a new circular', () => {
            onCircularChange('TT200')

            expect(circularConfirmOpen.value).toBe(true)
            expect(pendingCircular.value).toBe('TT200')
            expect(form.bctcCircular).toBe('TT99')
        })

        it('should restore the previous circular when the modal is cancelled', () => {
            onCircularChange('TT200')
            cancelCircularChange()

            expect(circularConfirmOpen.value).toBe(false)
            expect(form.bctcCircular).toBe('TT99')
            expect(hasChanges.value).toBe(false)
        })

        it('should apply the new circular after confirmation', () => {
            onCircularChange('TT200')
            confirmCircularChange()

            expect(circularConfirmOpen.value).toBe(false)
            expect(form.bctcCircular).toBe('TT200')
            expect(hasChanges.value).toBe(true)
            expect(state.value).toBe('DIRTY')
        })
    })

    describe('onFieldChange()', () => {
        beforeEach(async () => {
            await setupLoadedState()
        })

        it('should mark the form dirty and clear a stale error', () => {
            form.taxId = '123'
            onFieldChange()
            expect(errors.taxId).toBe(t('SYS101_ERROR_TAX_ID'))

            form.taxId = '0123456789'
            onFieldChange()
            expect(errors.taxId).toBeUndefined()
            expect(hasChanges.value).toBe(true)
            expect(state.value).toBe('DIRTY')
        })
    })

    describe('onSave()', () => {
        beforeEach(async () => {
            await setupLoadedState()
        })

        it('should transition DIRTY → SAVING → SAVED → LOADED', async () => {
            form.name = 'Công ty TNHH Demo ABC Mới'
            onFieldChange()

            const savePromise = onSave()
            expect(state.value).toBe('SAVING')
            expect(isSaving.value).toBe(true)

            await vi.advanceTimersByTimeAsync(900)
            await savePromise
            await nextTick()

            expect(state.value).toBe('SAVED')
            expect(isSaved.value).toBe(true)
            expect(hasChanges.value).toBe(false)
            expect(form.name).toBe('Công ty TNHH Demo ABC Mới')

            await vi.advanceTimersByTimeAsync(3000)
            await nextTick()

            expect(state.value).toBe('LOADED')
        }, 15000)

        it('should refuse to save an invalid tax id', async () => {
            form.taxId = '123'
            onFieldChange()

            const result = await onSave()
            expect(result).toBe(false)
            expect(state.value).toBe('ERROR')
            expect(errors.taxId).toBe(t('SYS101_ERROR_TAX_ID'))
        })
    })

    describe('onCancel()', () => {
        beforeEach(async () => {
            await setupLoadedState()
        })

        it('should restore the original profile when confirmed', () => {
            const originalConfirm = global.confirm
            global.confirm = vi.fn(() => true)

            form.name = 'Tên khác'
            onFieldChange()

            expect(onCancel()).toBe(true)
            expect(form.name).toBe(original.name)
            expect(hasChanges.value).toBe(false)
            expect(state.value).toBe('LOADED')

            global.confirm = originalConfirm
        })

        it('should not cancel when the user declines', () => {
            const originalConfirm = global.confirm
            global.confirm = vi.fn(() => false)

            form.name = 'Tên khác'
            onFieldChange()

            expect(onCancel()).toBe(false)
            expect(hasChanges.value).toBe(true)

            global.confirm = originalConfirm
        })
    })

    describe('onRetry()', () => {
        it('should reload and reach LOADED', async () => {
            const retryPromise = onRetry()
            await vi.advanceTimersByTimeAsync(600)
            await retryPromise
            await nextTick()

            expect(state.value).toBe('LOADED')
        }, 15000)
    })

    describe('State Helpers (computed refs)', () => {
        it('canSave requires a loaded form with pending changes', () => {
            state.value = 'LOADED'
            hasChanges.value = true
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

        it('getStateLabel returns the matching copy per state', () => {
            state.value = 'LOADING'
            expect(getStateLabel.value).toBe(t('SYS101_LOADING'))

            state.value = 'SAVED'
            expect(getStateLabel.value).toBe(t('SYS101_SAVED'))

            state.value = 'ERROR'
            saveError.value = t('SYS101_ERROR_RETRY')
            expect(getStateLabel.value).toBe(t('SYS101_ERROR_RETRY'))
        })

        it('isError is true only in ERROR', () => {
            state.value = 'ERROR'
            expect(isError.value).toBe(true)
            state.value = 'LOADED'
            expect(isError.value).toBe(false)
        })
    })
})
