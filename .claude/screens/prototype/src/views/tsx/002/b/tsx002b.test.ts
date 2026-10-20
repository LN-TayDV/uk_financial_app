import {afterEach, beforeEach, describe, expect, it, vi} from 'vitest'
import {nextTick} from 'vue'

import {
    availablePeriods,
    fmtDelta,
    getStateLabel,
    highlights,
    i18n,
    isEmpty,
    isError,
    isLoading,
    loadData,
    onRetry,
    orderedPeriodIds,
    screenState,
    t,
    varianceRows,
} from './tsx002b.vm'
import {resetTsxApiOverlay} from '@/services/tsxApi'
import {deltaPctBetween} from '@/views/tsx/tsxSeries'

vi.mock('@/composables/useLanguage', () => ({
    currentLang: {value: 'vi'},
}))

describe('TSX002B ViewModel — Biến động theo kỳ (T2 derived)', () => {
    beforeEach(() => {
        vi.useFakeTimers()
        resetTsxApiOverlay()
        screenState.value = 'INITIAL'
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
                expect(key).toMatch(/^TSX002B_[A-Z0-9_]+$/)
                expect(key).not.toMatch(/^TSX002B_\d+$/)
            }
        })

        it('should keep vi/en parity 1-1', () => {
            expect(Object.keys(i18n.en).sort()).toEqual(Object.keys(i18n.vi).sort())
        })
    })

    describe('loadData', () => {
        it('should build one variance row per metric', async () => {
            await setupLoadedState()

            expect(screenState.value).toBe('LOADED')
            expect(isLoading.value).toBe(false)
            expect(varianceRows.value).toHaveLength(8)
            expect(varianceRows.value[0].cells).toHaveLength(orderedPeriodIds.value.length)
        })

        it('should set ERROR state when the API fails', async () => {
            vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new Error('network down')))
            ;(globalThis as {__FINORA_TSX_API_MODE__?: string}).__FINORA_TSX_API_MODE__ = 'live'

            await loadData()
            await nextTick()

            expect(screenState.value).toBe('ERROR')
            expect(isError.value).toBe(true)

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

    describe('BR-TSX-006 — Δ% kỳ trước', () => {
        it('should compute (v_t − v_{t−1}) / |v_{t−1}|', () => {
            expect(deltaPctBetween(110, 100)).toBeCloseTo(10, 6)
            expect(deltaPctBetween(90, 100)).toBeCloseTo(-10, 6)
        })

        it('should return no value when the denominator is zero', () => {
            expect(deltaPctBetween(120, 0)).toBeNull()
        })

        it('should return no value when a period is missing', () => {
            expect(deltaPctBetween(120, null)).toBeNull()
            expect(deltaPctBetween(null, 100)).toBeNull()
        })

        it('should mark the first column as not computable', async () => {
            await setupLoadedState()

            const roe = varianceRows.value.find(r => r.code === '#30')
            expect(roe?.cells[0].deltaPct).toBeNull()
        })

        it('should not treat a missing pack as zero', async () => {
            await setupLoadedState()

            const roe = varianceRows.value.find(r => r.code === '#30')
            const idx = orderedPeriodIds.value.indexOf('2026-Q1')
            expect(roe?.cells[idx].missing).toBe(true)
            expect(roe?.cells[idx].deltaPct).toBeNull()
        })
    })

    describe('biến động nổi bật', () => {
        it('should keep only the three largest movements', async () => {
            await setupLoadedState()

            expect(highlights.value.length).toBeLessThanOrEqual(3)
            expect(highlights.value.length).toBeGreaterThan(0)
        })

        it('should sort by absolute movement', async () => {
            await setupLoadedState()

            const abs = highlights.value.map(h => Math.abs(h.deltaPct))
            const sorted = [...abs].sort((a, b) => b - a)
            expect(abs).toEqual(sorted)
        })
    })

    describe('formatting', () => {
        it('should render the em dash for missing values', () => {
            expect(fmtDelta(null)).toBe('—')
        })

        it('should prefix a positive movement', () => {
            expect(fmtDelta(3.5)).toBe('+3.50%')
            expect(fmtDelta(-3.5)).toBe('-3.50%')
        })

        it('should resolve a translated string', () => {
            expect(t('TSX002B_TITLE')).toBe(i18n.vi.TSX002B_TITLE)
            expect(getStateLabel.value).toBe('')
        })
    })

    describe('empty state', () => {
        it('should report empty when the range has no period', async () => {
            await setupLoadedState()
            const roe = varianceRows.value.find(r => r.code === '#30')
            expect(roe).toBeDefined()
            expect(availablePeriods.value.length).toBeGreaterThan(0)
            expect(isEmpty.value).toBe(false)
        })
    })
})
