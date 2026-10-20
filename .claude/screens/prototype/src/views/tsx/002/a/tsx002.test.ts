import {afterEach, beforeEach, describe, expect, it, vi} from 'vitest'
import {nextTick} from 'vue'

import {
    availablePeriods,
    certLabel,
    certStatusByPeriod,
    fmtValue,
    fromPeriod,
    getStateLabel,
    i18n,
    isEmpty,
    isError,
    isLoading,
    loadData,
    matrixRows,
    onRetry,
    orderedPeriodIds,
    screenState,
    t,
    toPeriod,
} from './tsx002.vm'
import {resetTsxApiOverlay} from '@/services/tsxApi'

vi.mock('@/composables/useLanguage', () => ({
    currentLang: {value: 'vi'},
}))

describe('TSX002A ViewModel — Ma trận chỉ tiêu × kỳ (T1/T2/T8)', () => {
    beforeEach(() => {
        vi.useFakeTimers()
        resetTsxApiOverlay()
        screenState.value = 'INITIAL'
        fromPeriod.value = ''
        toPeriod.value = ''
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
                expect(key).toMatch(/^TSX002A_[A-Z0-9_]+$/)
                expect(key).not.toMatch(/^TSX002A_\d+$/)
            }
        })

        it('should keep vi/en parity 1-1', () => {
            expect(Object.keys(i18n.en).sort()).toEqual(Object.keys(i18n.vi).sort())
        })
    })

    describe('loadData', () => {
        it('should build the matrix rows and columns', async () => {
            await setupLoadedState()

            expect(screenState.value).toBe('LOADED')
            expect(isLoading.value).toBe(false)
            expect(matrixRows.value).toHaveLength(8)
            expect(matrixRows.value[0].cells).toHaveLength(orderedPeriodIds.value.length)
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

    describe('ma trận', () => {
        it('should mark missing packs instead of showing zero', async () => {
            await setupLoadedState()

            const roe = matrixRows.value.find(r => r.code === '#30')
            const idx = orderedPeriodIds.value.indexOf('2026-Q1')
            expect(roe?.cells[idx].value).toBeNull()
            expect(roe?.cells[idx].missing).toBe(true)
        })

        it('should normalise the heat level inside each row', async () => {
            await setupLoadedState()

            const roe = matrixRows.value.find(r => r.code === '#30')
            const valid = roe?.cells.filter(c => c.value !== null) ?? []
            const levels = valid.map(c => c.level)
            expect(levels).toContain(0)
            expect(levels).toContain(3)
        })

        it('should expose the certification status of every period', async () => {
            await setupLoadedState()

            expect(certStatusByPeriod.value.get('2024-Q4')).toBe('Đã chốt')
            expect(certStatusByPeriod.value.get('2025-Q4')).toBe('Nháp')
            expect(certLabel('Đã chốt')).toBe(i18n.vi.TSX002A_CERT_FINAL)
        })

        it('should report empty state when the range has no period', async () => {
            await setupLoadedState()
            fromPeriod.value = '2024-Q3'
            toPeriod.value = '2024-Q3'
            await nextTick()

            expect(isEmpty.value).toBe(true)
        })

        it('should list every available period', async () => {
            await setupLoadedState()

            expect(availablePeriods.value).toContain('2026-Q2')
            expect(availablePeriods.value).toContain('2024-Q4')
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
            expect(t('TSX002A_TITLE')).toBe(i18n.vi.TSX002A_TITLE)
            expect(getStateLabel.value).toBe('')
        })
    })
})
