import {afterEach, beforeEach, describe, expect, it, vi} from 'vitest'
import {nextTick} from 'vue'

import {
    accountLabel,
    canSave,
    cashFlowAccounts,
    defaultAccountId,
    errors,
    getStateLabel,
    hasChanges,
    i18n,
    isEmptyAccounts,
    isError,
    isLoading,
    isSaved,
    isSaving,
    loadData,
    loadError,
    onAccountChange,
    onCancel,
    onRetry,
    onSave,
    originalDefaultAccountId,
    saveError,
    showSaveOrCancel,
    state,
    t,
    validateForm,
} from './sys103.vm'
import {resetSysApiOverlay} from '@/services/sysApi'

vi.mock('@/composables/useLanguage', () => ({
    currentLang: {value: 'vi'},
}))

describe('SYS103 ViewModel — Default liquidity account (C6)', () => {
    beforeEach(() => {
        vi.useFakeTimers()
        resetSysApiOverlay()
        state.value = 'INITIAL'
        cashFlowAccounts.value = []
        defaultAccountId.value = ''
        originalDefaultAccountId.value = ''
        hasChanges.value = false
        errors.defaultAccountId = undefined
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
                'SYS103_TITLE',
                'SYS103_SUBTITLE',
                'SYS103_LOADING',
                'SYS103_ERROR',
                'SYS103_SAVE',
                'SYS103_CANCEL',
                'SYS103_LINK_CAS101',
                'SYS103_SECTION_ACCOUNTS',
                'SYS103_DEFAULT_ACCOUNT',
                'SYS103_SELECT_ACCOUNT',
                'SYS103_COL_BANK',
                'SYS103_COL_ACCOUNT',
                'SYS103_COL_GL',
                'SYS103_COL_CURRENCY',
                'SYS103_EMPTY_ACCOUNTS',
                'SYS103_EMPTY_ACCOUNTS_HINT',
                'SYS103_EMPTY_ACCOUNTS_LINK',
                'SYS103_SAVED',
                'SYS103_ERROR_RETRY',
                'SYS103_CHANGES_DISCARDED',
                'SYS103_RETRY',
                'SYS103_HINT',
                'SYS103_VALIDATION_REQUIRED',
                'SYS103_VALIDATION_UNKNOWN',
                'SYS103_MOCK_NOTICE',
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

    describe('Initial State', () => {
        it('should start in INITIAL state', () => {
            expect(state.value).toBe('INITIAL')
            expect(cashFlowAccounts.value).toEqual([])
            expect(defaultAccountId.value).toBe('')
            expect(hasChanges.value).toBe(false)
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
            // Fixture sys-coa-defaults.json có 2 tài khoản
            expect(cashFlowAccounts.value).toHaveLength(2)
            expect(defaultAccountId.value).toBe('VCB-0123456789')
            expect(originalDefaultAccountId.value).toBe('VCB-0123456789')
            expect(hasChanges.value).toBe(false)
        })

        it('should expose the contract fields of a cash account', async () => {
            await setupLoadedState()
            cashFlowAccounts.value.forEach(acc => {
                expect(acc.accountId).toBeDefined()
                expect(acc.bank).toBeDefined()
                expect(acc.glCode).toBeDefined()
                expect(acc.currency).toBeDefined()
                expect(typeof acc.isDefault).toBe('boolean')
            })
        })

        it('should derive a human readable label', async () => {
            await setupLoadedState()
            expect(accountLabel(cashFlowAccounts.value[0])).toBe('VCB · VCB-0123456789')
        })

        it('should report EMPTY_ACCOUNTS when the list is empty', () => {
            state.value = 'EMPTY_ACCOUNTS'
            cashFlowAccounts.value = []
            expect(isEmptyAccounts.value).toBe(true)
        })

        it('should handle load error state', () => {
            state.value = 'ERROR'
            loadError.value = t('SYS103_ERROR')
            expect(isError.value).toBe(true)
            expect(getStateLabel.value).toBe(t('SYS103_ERROR'))
        })
    })

    describe('onAccountChange()', () => {
        beforeEach(async () => {
            await setupLoadedState()
        })

        it('should update the selection and mark dirty', () => {
            onAccountChange('TCB-9876543210')

            expect(defaultAccountId.value).toBe('TCB-9876543210')
            expect(hasChanges.value).toBe(true)
            expect(state.value).toBe('DIRTY')
            expect(errors.defaultAccountId).toBeUndefined()
        })

        it('should clear validation error on change', () => {
            errors.defaultAccountId = 'some error'
            onAccountChange('TCB-9876543210')
            expect(errors.defaultAccountId).toBeUndefined()
        })
    })

    describe('validateForm() — BR-SYS103-01', () => {
        beforeEach(async () => {
            await setupLoadedState()
        })

        it('should return true when an existing account is selected', () => {
            defaultAccountId.value = 'VCB-0123456789'
            expect(validateForm()).toBe(true)
            expect(errors.defaultAccountId).toBeUndefined()
        })

        it('should return false and set an error when nothing is selected', () => {
            defaultAccountId.value = ''
            expect(validateForm()).toBe(false)
            expect(errors.defaultAccountId).toBe(t('SYS103_VALIDATION_REQUIRED'))
        })

        it('should return false when the selection is not in the account list', () => {
            defaultAccountId.value = 'ACC-NOT-IN-LIST'
            expect(validateForm()).toBe(false)
            expect(errors.defaultAccountId).toBe(t('SYS103_VALIDATION_UNKNOWN'))
        })
    })

    describe('onSave()', () => {
        beforeEach(async () => {
            await setupLoadedState()
            onAccountChange('TCB-9876543210')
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
            expect(originalDefaultAccountId.value).toBe('TCB-9876543210')

            await vi.advanceTimersByTimeAsync(3000)
            await nextTick()

            expect(state.value).toBe('LOADED')
        }, 15000)

        it('should return false if validation fails', async () => {
            defaultAccountId.value = ''
            const result = await onSave()
            expect(result).toBe(false)
            expect(state.value).toBe('ERROR')
        })

        it('should handle save error state', () => {
            saveError.value = t('SYS103_ERROR_RETRY')
            state.value = 'ERROR'
            expect(isError.value).toBe(true)
            expect(getStateLabel.value).toBe(t('SYS103_ERROR_RETRY'))
        })
    })

    describe('onCancel()', () => {
        beforeEach(async () => {
            await setupLoadedState()
            onAccountChange('TCB-9876543210')
        })

        it('should restore the original selection when confirmed', () => {
            const originalConfirm = global.confirm
            global.confirm = vi.fn(() => true)

            expect(onCancel()).toBe(true)

            expect(defaultAccountId.value).toBe(originalDefaultAccountId.value)
            expect(hasChanges.value).toBe(false)
            expect(state.value).toBe('LOADED')

            global.confirm = originalConfirm
        })

        it('should not cancel when the user declines', () => {
            const originalConfirm = global.confirm
            global.confirm = vi.fn(() => false)

            expect(onCancel()).toBe(false)

            expect(defaultAccountId.value).toBe('TCB-9876543210')
            expect(hasChanges.value).toBe(true)

            global.confirm = originalConfirm
        })

        it('should not prompt when there are no changes', () => {
            hasChanges.value = false
            defaultAccountId.value = originalDefaultAccountId.value

            const originalConfirm = global.confirm
            global.confirm = vi.fn()

            expect(onCancel()).toBe(true)
            expect(global.confirm).not.toHaveBeenCalled()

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
        it('isLoading is true only in LOADING', () => {
            state.value = 'LOADING'
            expect(isLoading.value).toBe(true)
            state.value = 'LOADED'
            expect(isLoading.value).toBe(false)
        })

        it('isSaving is true only in SAVING', () => {
            state.value = 'SAVING'
            expect(isSaving.value).toBe(true)
            state.value = 'SAVED'
            expect(isSaving.value).toBe(false)
        })

        it('isError is true only in ERROR', () => {
            state.value = 'ERROR'
            expect(isError.value).toBe(true)
            state.value = 'LOADED'
            expect(isError.value).toBe(false)
        })

        it('isSaved is true only in SAVED', () => {
            state.value = 'SAVED'
            expect(isSaved.value).toBe(true)
            state.value = 'LOADED'
            expect(isSaved.value).toBe(false)
        })

        it('isEmptyAccounts is true only in EMPTY_ACCOUNTS', () => {
            state.value = 'EMPTY_ACCOUNTS'
            expect(isEmptyAccounts.value).toBe(true)
            state.value = 'LOADED'
            expect(isEmptyAccounts.value).toBe(false)
        })

        it('canSave requires dirty + valid selection', () => {
            state.value = 'LOADED'
            hasChanges.value = true
            defaultAccountId.value = 'VCB-0123456789'
            expect(canSave.value).toBe(true)

            hasChanges.value = false
            expect(canSave.value).toBe(false)

            hasChanges.value = true
            defaultAccountId.value = ''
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
            expect(getStateLabel.value).toBe(t('SYS103_LOADING'))

            state.value = 'SAVED'
            expect(getStateLabel.value).toBe(t('SYS103_SAVED'))

            state.value = 'EMPTY_ACCOUNTS'
            expect(getStateLabel.value).toBe(t('SYS103_EMPTY_ACCOUNTS_HINT'))

            state.value = 'ERROR'
            saveError.value = t('SYS103_ERROR_RETRY')
            expect(getStateLabel.value).toBe(t('SYS103_ERROR_RETRY'))
        })
    })
})
