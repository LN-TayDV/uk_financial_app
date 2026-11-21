import {afterEach, beforeEach, describe, expect, it, vi} from 'vitest'
import {nextTick} from 'vue'

import {
    allPeriodIds,
    basePeriod,
    comparePeriod,
    comparisonRows,
    fmtValue,
    getStateLabel,
    i18n,
    isEmpty,
    isError,
    isLoading,
    loadData,
    onRetry,
    screenState,
    t,
} from './tsx003.vm'
import {resetTsxApiOverlay} from '@/services/tsxApi'
import {cagrPct, quarterDistance, yoyPeriodId} from '@/views/tsx/tsxSeries'

vi.mock('@/composables/useLanguage', () => ({
    currentLang: {value: 'vi'},
}))

describe('TSX003A ViewModel — So sánh kỳ (YoY · TTM · CAGR)', () => {
    beforeEach(() => {
        vi.useFakeTimers()
        resetTsxApiOverlay()
        screenState.value = 'INITIAL'
        basePeriod.value = ''
        comparePeriod.value = ''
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
                expect(key).toMatch(/^TSX003_[A-Z0-9_]+$/)
                expect(key).not.toMatch(/^TSX003_\d+$/)
            }
        })

        it('should keep vi/en parity 1-1', () => {
            expect(Object.keys(i18n.en).sort()).toEqual(Object.keys(i18n.vi).sort())
        })
    })

    describe('loadData', () => {
        it('should build the comparison table', async () => {
            await setupLoadedState()

            expect(screenState.value).toBe('LOADED')
            expect(isLoading.value).toBe(false)
            expect(comparisonRows.value).toHaveLength(8)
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

    describe('BR-TSX-007 — YoY', () => {
        it('should map a period to the same period of the previous year', () => {
            expect(yoyPeriodId('2026-Q2')).toBe('2025-Q2')
            expect(yoyPeriodId('2026-06')).toBe('2025-06')
            expect(yoyPeriodId('2026')).toBe('2025')
        })

        it('should report no value when the matching period is missing', async () => {
            await setupLoadedState()
            basePeriod.value = '2024-Q4'
            comparePeriod.value = '2024-Q3'
            await nextTick()

            const roe = comparisonRows.value.find(r => r.code === '#30')
            expect(roe?.yoy.value).toBeNull()
            expect(roe?.yoy.reason).toBe(i18n.vi.TSX003_REASON_NO_YOY)
        })
    })

    describe('BR-TSX-009 — TTM', () => {
        it('should refuse TTM for a non cash-flow metric', async () => {
            await setupLoadedState()

            const roe = comparisonRows.value.find(r => r.code === '#30')
            expect(roe?.ttm.value).toBeNull()
            expect(roe?.ttm.reason).toBe(i18n.vi.TSX003_REASON_NO_TTM)
        })

        it('should require four consecutive quarters', async () => {
            await setupLoadedState()
            const eva = comparisonRows.value.find(r => r.code === '#141')
            // 2024-Q4 là kỳ thứ 2 trong chuỗi → chưa đủ 4 quý.
            basePeriod.value = '2024-Q4'
            await nextTick()

            const row = comparisonRows.value.find(r => r.code === '#141')
            expect(row?.ttm.value).toBeNull()
            expect(row?.ttm.reason).toBe(i18n.vi.TSX003_REASON_TTM_INCOMPLETE)
            expect(eva).toBeDefined()
        })
    })

    describe('BR-TSX-008 — CAGR', () => {
        it('should compute the compound growth over the number of quarters', () => {
            expect(cagrPct(100, 200, 4)).toBeCloseTo(18.9207, 3)
        })

        it('should refuse CAGR with fewer than two periods', () => {
            expect(cagrPct(100, 200, 0)).toBeNull()
        })

        it('should refuse CAGR with a non positive opening value', () => {
            expect(cagrPct(0, 200, 4)).toBeNull()
            expect(cagrPct(-100, 200, 4)).toBeNull()
        })

        it('should count the quarters between two periods', () => {
            expect(quarterDistance('2025-Q1', '2026-Q2')).toBe(5)
            expect(quarterDistance('2025-Q1', '2025-06')).toBeNull()
        })

        it('should report no value when the series is too short', async () => {
            await setupLoadedState()
            basePeriod.value = '2024-Q4'
            comparePeriod.value = '2024-Q3'
            await nextTick()

            const roe = comparisonRows.value.find(r => r.code === '#30')
            expect(roe?.cagr.value).toBeNull()
            expect(roe?.cagr.reason).toBe(i18n.vi.TSX003_REASON_NO_CAGR)
        })
    })

    describe('formatting', () => {
        it('should render the em dash for missing values', () => {
            expect(fmtValue(null, '%', 100)).toBe('—')
        })

        it('should apply the scale of fraction-based metrics', () => {
            expect(fmtValue(0.185, '%', 100)).toBe('18.50%')
        })

        it('should resolve a translated string', () => {
            expect(t('TSX003_TITLE')).toBe(i18n.vi.TSX003_TITLE)
            expect(getStateLabel.value).toBe('')
        })
    })

    describe('chuỗi kỳ', () => {
        it('should expose every period holding metric data', async () => {
            await setupLoadedState()
            expect(allPeriodIds.value).toContain('2026-Q2')
            expect(allPeriodIds.value).not.toContain('2024-Q3')
        })

        it('should not report empty when at least two periods exist', async () => {
            await setupLoadedState()
            expect(isEmpty.value).toBe(false)
        })
    })
})
