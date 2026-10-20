import {afterEach, beforeEach, describe, expect, it, vi} from 'vitest'
import {nextTick} from 'vue'

import {
    canSave,
    cellLevel,
    CYCLE_ORDER,
    cyclePermission,
    getStateLabel,
    hasChanges,
    i18n,
    isError,
    isLoading,
    isLocked,
    isSaved,
    isSaving,
    levelLabel,
    loadData,
    loadError,
    matrix,
    onCancel,
    onRetry,
    onSave,
    originalMatrix,
    restoreOriginal,
    roleLabel,
    ROLES,
    saveError,
    setLevel,
    showSaveOrCancel,
    state,
    t,
} from './sys104.vm'
import {resetSysApiOverlay} from '@/services/sysApi'
import type {RbacRow} from '@/services/sysFixtures'

vi.mock('@/composables/useLanguage', () => ({
    currentLang: {value: 'vi'},
}))

describe('SYS104 ViewModel — Screen permission matrix (C3)', () => {
    beforeEach(() => {
        vi.useFakeTimers()
        resetSysApiOverlay()
        state.value = 'INITIAL'
        hasChanges.value = false
        saveError.value = null
        loadError.value = null
        matrix.value = []
        originalMatrix.value = []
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

    function rowFor(screen: string): RbacRow {
        const row = matrix.value.find(r => r.screen === screen)
        expect(row).toBeDefined()
        return row as RbacRow
    }

    describe('i18n', () => {
        it('should expose every key with a real translation', () => {
            const requiredKeys = [
                'SYS104_TITLE',
                'SYS104_SUBTITLE',
                'SYS104_LOADING',
                'SYS104_ERROR',
                'SYS104_SAVE',
                'SYS104_CANCEL',
                'SYS104_RESTORE',
                'SYS104_SECTION_MATRIX',
                'SYS104_COL_SCREEN',
                'SYS104_COL_ROLE',
                'SYS104_SAVED',
                'SYS104_SESSION_NOTICE',
                'SYS104_ERROR_RETRY',
                'SYS104_CHANGES_DISCARDED',
                'SYS104_RETRY',
                'SYS104_HINT',
                'SYS104_LOCKED',
                'SYS104_LEVEL_NONE',
                'SYS104_LEVEL_VIEW',
                'SYS104_LEVEL_CONFIG',
                'SYS104_LEVEL_PARTIAL',
                'SYS104_LEVEL_PARTIAL_CFO',
                'SYS104_ROLE_KTT',
                'SYS104_ROLE_CFO',
                'SYS104_ROLE_GD',
                'SYS104_ROLE_QTV',
                'SYS104_MOCK_NOTICE',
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
        it('should transition INITIAL → LOADING → LOADED and load the contract matrix', async () => {
            const loadPromise = loadData()
            expect(state.value).toBe('LOADING')
            expect(isLoading.value).toBe(true)

            await vi.advanceTimersByTimeAsync(300)
            await loadPromise
            await nextTick()

            expect(state.value).toBe('LOADED')
            expect(matrix.value).toHaveLength(7)
            expect(matrix.value.map(r => r.screen)).toEqual([
                'HOME', 'CFO-*', 'FORM', 'CF', 'APAR', 'DATA', 'SET-*',
            ])
            expect(hasChanges.value).toBe(false)
        })
    })

    describe('isLocked() / cellLevel() — BR-SYS104-01', () => {
        beforeEach(async () => {
            await setupLoadedState()
        })

        it('should lock the QTV column only', () => {
            expect(isLocked('QTV')).toBe(true)
            expect(isLocked('KTT')).toBe(false)
            expect(isLocked('CFO')).toBe(false)
            expect(isLocked('GD')).toBe(false)
        })

        it('should always report QTV as config even if the payload says otherwise', () => {
            const row = rowFor('HOME')
            row.QTV = 'none' as never
            expect(cellLevel(row, 'QTV')).toBe('config')
        })
    })

    describe('cyclePermission() — BR-SYS104-04', () => {
        beforeEach(async () => {
            await setupLoadedState()
        })

        it('should cycle none → view → config → none', () => {
            const row = rowFor('FORM')
            setLevel(row, 'GD', 'none')

            cyclePermission(row, 'GD')
            expect(row.GD).toBe('view')

            cyclePermission(row, 'GD')
            expect(row.GD).toBe('config')

            cyclePermission(row, 'GD')
            expect(row.GD).toBe('none')
        })

        it('should reset a special level (partial) back to none', () => {
            const row = rowFor('SET-*')
            expect(row.KTT).toBe('partial')

            cyclePermission(row, 'KTT')
            expect(row.KTT).toBe('none')
        })

        it('should not modify the locked QTV column', () => {
            const row = rowFor('HOME')
            cyclePermission(row, 'QTV')
            expect(row.QTV).toBe('config')
            expect(hasChanges.value).toBe(false)
        })

        it('should mark the matrix dirty', () => {
            const row = rowFor('HOME')
            cyclePermission(row, 'KTT')
            expect(hasChanges.value).toBe(true)
            expect(state.value).toBe('DIRTY')
        })
    })

    describe('levelLabel() / roleLabel()', () => {
        it('should map every contract level to a user-facing label', () => {
            expect(levelLabel('none')).toBe(t('SYS104_LEVEL_NONE'))
            expect(levelLabel('view')).toBe(t('SYS104_LEVEL_VIEW'))
            expect(levelLabel('config')).toBe(t('SYS104_LEVEL_CONFIG'))
            expect(levelLabel('partial')).toBe(t('SYS104_LEVEL_PARTIAL'))
            expect(levelLabel('partial-cfo')).toBe(t('SYS104_LEVEL_PARTIAL_CFO'))
        })

        it('should map every role to a user-facing label', () => {
            expect(roleLabel('KTT')).toBe(t('SYS104_ROLE_KTT'))
            expect(roleLabel('CFO')).toBe(t('SYS104_ROLE_CFO'))
            expect(roleLabel('GD')).toBe(t('SYS104_ROLE_GD'))
            expect(roleLabel('QTV')).toBe(t('SYS104_ROLE_QTV'))
        })

        it('should expose the four contract roles in display order', () => {
            expect(ROLES).toEqual(['KTT', 'CFO', 'GD', 'QTV'])
            expect(CYCLE_ORDER).toEqual(['none', 'view', 'config'])
        })
    })

    describe('restoreOriginal()', () => {
        beforeEach(async () => {
            await setupLoadedState()
        })

        it('should discard every pending change', () => {
            const row = rowFor('FORM')
            cyclePermission(row, 'GD')
            expect(hasChanges.value).toBe(true)

            restoreOriginal()

            expect(hasChanges.value).toBe(false)
            expect(state.value).toBe('LOADED')
            expect(rowFor('FORM').GD).toBe('none')
        })
    })

    describe('onSave()', () => {
        beforeEach(async () => {
            await setupLoadedState()
        })

        it('should transition DIRTY → SAVING → SAVED → LOADED', async () => {
            const row = rowFor('FORM')
            cyclePermission(row, 'GD')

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
    })

    describe('onCancel()', () => {
        beforeEach(async () => {
            await setupLoadedState()
        })

        it('should restore the original matrix when confirmed', () => {
            const originalConfirm = global.confirm
            global.confirm = vi.fn(() => true)

            const row = rowFor('FORM')
            cyclePermission(row, 'GD')

            expect(onCancel()).toBe(true)
            expect(rowFor('FORM').GD).toBe('none')
            expect(hasChanges.value).toBe(false)
            expect(state.value).toBe('LOADED')

            global.confirm = originalConfirm
        })

        it('should not cancel when the user declines', () => {
            const originalConfirm = global.confirm
            global.confirm = vi.fn(() => false)

            const row = rowFor('FORM')
            cyclePermission(row, 'GD')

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
        it('canSave requires a loaded matrix with pending changes', () => {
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
            expect(getStateLabel.value).toBe(t('SYS104_LOADING'))

            state.value = 'SAVED'
            expect(getStateLabel.value).toBe(t('SYS104_SAVED'))

            state.value = 'ERROR'
            saveError.value = t('SYS104_ERROR_RETRY')
            expect(getStateLabel.value).toBe(t('SYS104_ERROR_RETRY'))
        })

        it('isError is true only in ERROR', () => {
            state.value = 'ERROR'
            expect(isError.value).toBe(true)
            state.value = 'LOADED'
            expect(isError.value).toBe(false)
        })
    })
})
