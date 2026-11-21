import {afterEach, beforeEach, describe, expect, it, vi} from 'vitest'
import {nextTick} from 'vue'

import {
    COMPARE_SPANS,
    GRAINS,
    canSave,
    compareSpan,
    errorFor,
    getStateLabel,
    grain,
    hasPeriodListMismatch,
    i18n,
    isLoading,
    loadData,
    onCancel,
    onFieldChange,
    onRetry,
    onSave,
    screenState,
    spine,
    spinePeriodRows,
    t,
    validateForm,
} from './tsx102.vm'
import {resetTsxApiOverlay} from '@/services/tsxApi'

vi.mock('@/composables/useLanguage', () => ({
    currentLang: {value: 'vi'},
}))

describe('TSX102A ViewModel — Period spine & horizon (T3)', () => {
    beforeEach(() => {
        vi.useFakeTimers()
        resetTsxApiOverlay()
        screenState.value = 'INITIAL'
        grain.value = 'Q'
        compareSpan.value = 'qoq'
    })

    afterEach(() => {
        vi.useRealTimers()
    })

    async function setupLoadedState() {
        const promise = loadData()
        await vi.advanceTimersByTimeAsync(300)
        await promise
        await nextTick()
    }

    describe('i18n', () => {
        it('should expose descriptive keys only', () => {
            for (const key of Object.keys(i18n.vi)) {
                expect(key).toMatch(/^TSX102_[A-Z0-9_]+$/)
                expect(key).not.toMatch(/^TSX102_\d+$/)
            }
        })

        it('should keep vi/en parity 1-1', () => {
            expect(Object.keys(i18n.en).sort()).toEqual(Object.keys(i18n.vi).sort())
        })
    })

    describe('loadData', () => {
        it('should load the current grain and comparison span', async () => {
            await setupLoadedState()

            expect(screenState.value).toBe('LOADED')
            expect(isLoading.value).toBe(false)
            expect(grain.value).toBe('Q')
            expect(compareSpan.value).toBe('qoq')
        })

        it('should set ERROR state when the API fails', async () => {
            vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new Error('network down')))
            ;(globalThis as {__FINORA_TSX_API_MODE__?: string}).__FINORA_TSX_API_MODE__ = 'live'

            await loadData()
            await nextTick()

            expect(screenState.value).toBe('ERROR')

            ;(globalThis as {__FINORA_TSX_API_MODE__?: string}).__FINORA_TSX_API_MODE__ = 'mock'
            vi.unstubAllGlobals()
        })

        it('should recover on retry', async () => {
            await setupLoadedState()
            const promise = onRetry()
            await vi.advanceTimersByTimeAsync(300)
            await promise
            expect(screenState.value).toBe('LOADED')
        })
    })

    describe('BR-TSX-011 — validate grain & compareSpan', () => {
        it('should accept the canonical enumerations', () => {
            expect(GRAINS).toEqual(['M', 'Q', 'Y'])
            expect(COMPARE_SPANS).toEqual(['qoq', 'yoy', 'none'])
        })

        it('should refuse an unknown grain', async () => {
            await setupLoadedState()
            grain.value = 'W' as 'Q'
            onFieldChange()

            expect(errorFor('grain')).toBe(i18n.vi.TSX102_ERROR_GRAIN)
            expect(canSave.value).toBe(false)
        })

        it('should refuse an unknown comparison span', async () => {
            await setupLoadedState()
            compareSpan.value = 'mom' as 'qoq'
            onFieldChange()

            expect(errorFor('compareSpan')).toBe(i18n.vi.TSX102_ERROR_SPAN)
            expect(canSave.value).toBe(false)
        })

        it('should report no error for a valid selection', async () => {
            await setupLoadedState()
            grain.value = 'Y'
            compareSpan.value = 'yoy'
            onFieldChange()

            expect(validateForm()).toHaveLength(0)
        })
    })

    describe('BR-TSX-010 — chỉ ghi 2 field của TSX', () => {
        async function saveAndWait(): Promise<boolean> {
            const promise = onSave()
            await vi.advanceTimersByTimeAsync(300)
            return promise
        }

        it('should write only grain and compareSpan', async () => {
            await setupLoadedState()
            grain.value = 'M'
            compareSpan.value = 'yoy'
            onFieldChange()

            const ok = await saveAndWait()
            expect(ok).toBe(true)
            expect(screenState.value).toBe('SAVED')
            expect(spine.value?.grain).toBe('M')
            expect(spine.value?.compareSpan).toBe('yoy')
        })

        it('should not change the SYS-105 owned period id', async () => {
            await setupLoadedState()
            const periodId = spine.value?.periodId
            const periodLabel = spine.value?.periodLabel

            grain.value = 'Y'
            onFieldChange()
            await saveAndWait()

            expect(spine.value?.periodId).toBe(periodId)
            expect(spine.value?.periodLabel).toBe(periodLabel)
        })

        it('should restore the loaded values on cancel', async () => {
            await setupLoadedState()
            grain.value = 'Y'
            onFieldChange()
            onCancel()

            expect(grain.value).toBe('Q')
            expect(compareSpan.value).toBe('qoq')
            expect(screenState.value).toBe('LOADED')
        })
    })

    describe('DOMAIN_GAP-TSX-09 — lệch danh sách kỳ', () => {
        it('should detect that the spine and the insight periods differ', async () => {
            await setupLoadedState()
            expect(hasPeriodListMismatch.value).toBe(true)
        })

        it('should list the periods holding metric data', async () => {
            await setupLoadedState()
            expect(spinePeriodRows.value.length).toBeGreaterThan(0)
            expect(spinePeriodRows.value[0].periodId).toBeTruthy()
        })
    })

    describe('formatting', () => {
        it('should resolve a translated string', () => {
            expect(t('TSX102_TITLE')).toBe(i18n.vi.TSX102_TITLE)
            expect(getStateLabel.value).toBe('')
        })
    })
})
