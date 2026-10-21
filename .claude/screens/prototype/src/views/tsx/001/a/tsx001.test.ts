import {afterEach, beforeEach, describe, expect, it, vi} from 'vitest'
import {nextTick} from 'vue'

import {
    activeMetrics,
    availablePeriods,
    chartSeries,
    closeExplain,
    certifiedOnly,
    deltaClass,
    explainCard,
    explainOpen,
    fmtDelta,
    fmtValue,
    fromPeriod,
    i18n,
    isEmpty,
    isError,
    isLoading,
    kpiTiles,
    loadData,
    metricRows,
    onFilterChange,
    onRetry,
    openExplain,
    orderedPeriodIds,
    screenState,
    t,
    toPeriod,
    validateRange,
} from './tsx001.vm'
import {MOCK_INSIGHT_ROIC} from '@/services/tsxFixtures'
import {resetTsxApiOverlay} from '@/services/tsxApi'

vi.mock('@/composables/useLanguage', () => ({
    currentLang: {value: 'vi'},
}))

describe('TSX001 ViewModel — Workspace đa kỳ (T1/T2/T3/T4/T8)', () => {
    beforeEach(() => {
        vi.useFakeTimers()
        resetTsxApiOverlay()
        screenState.value = 'INITIAL'
        fromPeriod.value = ''
        toPeriod.value = ''
        certifiedOnly.value = false
        explainOpen.value = false
        explainCard.value = null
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
        it('should expose descriptive keys only (no shorthand numbering)', () => {
            const keys = Object.keys(i18n.vi)
            expect(keys.length).toBeGreaterThan(0)
            for (const key of keys) {
                expect(key).toMatch(/^TSX001A_[A-Z0-9_]+$/)
                expect(key).not.toMatch(/^TSX001A_\d+$/)
            }
        })

        it('should keep vi/en parity 1-1', () => {
            expect(Object.keys(i18n.en).sort()).toEqual(Object.keys(i18n.vi).sort())
        })

        it('should not leak the screen code into user-facing values', () => {
            for (const value of Object.values(i18n.vi)) {
                expect(value).not.toMatch(/TSX-?001/)
            }
        })
    })

    describe('loadData', () => {
        it('should load period spine, insight series and metric catalog', async () => {
            await setupLoadedState()

            expect(screenState.value).toBe('LOADED')
            expect(isLoading.value).toBe(false)
            expect(availablePeriods.value).toContain('2026-Q2')
            expect(metricRows.value.length).toBeGreaterThan(0)
            expect(activeMetrics.value.length).toBeGreaterThan(0)
            expect(activeMetrics.value.every(m => m.status === 'active')).toBe(true)
        })

        it('should merge the period spine with the insight period list', async () => {
            await setupLoadedState()

            // DOMAIN_GAP-TSX-09 — spine chỉ 4 kỳ, insight có 8 kỳ → hợp nhất
            expect(availablePeriods.value).toContain('2026-Q3')
            expect(availablePeriods.value).toContain('2024-Q4')
            expect(availablePeriods.value).toContain('2026-06')
        })

        it('should default the range to the whole merged period list', async () => {
            await setupLoadedState()

            expect(fromPeriod.value).toBe('2024-Q3')
            expect(toPeriod.value).toBe('2026-Q3')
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

    describe('bộ lọc kỳ', () => {
        it('should show every period with data by default', async () => {
            await setupLoadedState()

            expect(orderedPeriodIds.value).toEqual([
                '2024-Q4',
                '2025-Q1',
                '2025-Q2',
                '2025-Q3',
                '2025-Q4',
                '2026-Q1',
                '2026-Q2',
            ])
        })

        it('should hide draft periods when certifiedOnly is on', async () => {
            await setupLoadedState()
            certifiedOnly.value = true
            await nextTick()

            expect(orderedPeriodIds.value).toEqual(['2024-Q4'])
        })

        it('should drop periods whose readiness is empty', async () => {
            await setupLoadedState()

            // 2024-Q3 có readiness "Trống" → không hiện trong chuỗi
            expect(orderedPeriodIds.value).not.toContain('2024-Q3')
        })

        it('should reject an inverted range', async () => {
            await setupLoadedState()
            fromPeriod.value = '2026-Q2'
            toPeriod.value = '2025-Q4'

            onFilterChange()

            expect(validateRange().length).toBeGreaterThan(0)
        })

        it('should report empty state when the range has no period', async () => {
            await setupLoadedState()
            fromPeriod.value = '2024-Q3'
            toPeriod.value = '2024-Q3'
            await nextTick()

            expect(isEmpty.value).toBe(true)
        })
    })

    describe('chỉ số chính', () => {
        it('should build 4 KPI tiles on the latest period with data', async () => {
            await setupLoadedState()

            expect(kpiTiles.value).toHaveLength(4)
            expect(kpiTiles.value[0].key).toBe('roe')
            expect(kpiTiles.value[0].periodId).toBe('2026-Q2')
            // ROE #30 là phân số → UI nhân 100
            expect(fmtValue(kpiTiles.value[0].value, kpiTiles.value[0].unit, kpiTiles.value[0].scale)).toBe('18.50%')
        })

        it('should keep null values as null (không coi là 0)', async () => {
            await setupLoadedState()

            const roe = metricRows.value.find(r => r.code === '#30')
            const missingIdx = orderedPeriodIds.value.indexOf('2026-Q1')
            expect(missingIdx).toBeGreaterThanOrEqual(0)
            expect(roe?.values[missingIdx]).toBeNull()
        })

        it('should scale fraction-based metrics to percent', async () => {
            await setupLoadedState()

            const roe = metricRows.value.find(r => r.code === '#30')
            const roic = metricRows.value.find(r => r.code === '#234')
            expect(roe?.scale).toBe(100)
            expect(roic?.scale).toBe(1)
        })

        it('should compute delta % against the previous period', async () => {
            await setupLoadedState()

            // Mock bám sát backend thật → lấy giá trị từ fixture thay vì hard-code.
            const latest = MOCK_INSIGHT_ROIC[MOCK_INSIGHT_ROIC.length - 1].roicPct as number
            const previous = MOCK_INSIGHT_ROIC[MOCK_INSIGHT_ROIC.length - 2].roicPct as number
            const roic = metricRows.value.find(r => r.code === '#234')
            const expected = ((latest - previous) / Math.abs(previous)) * 100
            expect(roic?.deltaPct).toBeCloseTo(expected, 6)
        })

        it('should not compute delta when the previous period is missing', async () => {
            await setupLoadedState()

            const roe = metricRows.value.find(r => r.code === '#30')
            expect(roe?.deltaPct).toBeNull()
        })
    })

    describe('biểu đồ', () => {
        it('should build one SVG path per series', async () => {
            await setupLoadedState()

            expect(chartSeries.value).toHaveLength(3)
            for (const series of chartSeries.value) {
                expect(series.path.startsWith('M ')).toBe(true)
            }
        })

        it('should not interpolate over missing periods', async () => {
            await setupLoadedState()

            const roe = chartSeries.value.find(s => s.key === 'roe')
            // 2026-Q1 thiếu pack DuPont → 6/7 điểm được vẽ
            expect(roe?.points).toHaveLength(6)
        })

        it('should chart ROE in percent, on the same scale as ROIC', async () => {
            await setupLoadedState()

            const roe = chartSeries.value.find(s => s.key === 'roe')
            const roic = chartSeries.value.find(s => s.key === 'roic')
            const latestRoic = MOCK_INSIGHT_ROIC[MOCK_INSIGHT_ROIC.length - 1].roicPct as number
            expect(roe?.values[roe?.values.length - 1]).toBeCloseTo(18.5, 6)
            expect(roic?.values[roic?.values.length - 1]).toBeCloseTo(latestRoic, 6)
        })
    })

    describe('thẻ Explain', () => {
        it('should open the explain card for a supported metric', async () => {
            await setupLoadedState()

            const promise = openExplain('30')
            await vi.advanceTimersByTimeAsync(300)
            await promise
            await nextTick()

            expect(explainOpen.value).toBe(true)
            expect(explainCard.value?.formulaCode).toBe('#30')
            expect(explainCard.value?.stubApp).toBe(true)
        })

        it('should report missing explain card for unsupported metrics', async () => {
            await setupLoadedState()

            const promise = openExplain('999')
            await vi.advanceTimersByTimeAsync(300)
            await promise
            await nextTick()

            expect(explainOpen.value).toBe(true)
            expect(explainCard.value?.title).toBe('Chưa có thẻ Explain')
            expect(explainCard.value?.inputs).toHaveLength(0)
        })

        it('should close the explain card', async () => {
            await setupLoadedState()
            const promise = openExplain('30')
            await vi.advanceTimersByTimeAsync(300)
            await promise

            closeExplain()

            expect(explainOpen.value).toBe(false)
            expect(explainCard.value).toBeNull()
        })
    })

    describe('formatting', () => {
        it('should render the em dash for missing values', () => {
            expect(fmtValue(null, '%')).toBe('—')
        })

        it('should render percent and multiplier units', () => {
            expect(fmtValue(16.71, '%')).toBe('16.71%')
            expect(fmtValue(2.14, 'x')).toBe('2.14×')
        })

        it('should apply the scale of fraction-based metrics', () => {
            expect(fmtValue(0.185, '%', 100)).toBe('18.50%')
        })

        it('should render signed delta', () => {
            expect(fmtDelta(1.5)).toBe('+1.50%')
            expect(fmtDelta(-1.5)).toBe('-1.50%')
            expect(fmtDelta(null)).toBe('—')
        })

        it('should classify delta direction', () => {
            expect(deltaClass(1)).toBe('is-up')
            expect(deltaClass(-1)).toBe('is-down')
            expect(deltaClass(0)).toBe('is-flat')
            expect(deltaClass(null)).toBe('is-flat')
        })

        it('should resolve a translated string', () => {
            expect(t('TSX001A_TITLE')).toBe(i18n.vi.TSX001A_TITLE)
        })
    })
})
