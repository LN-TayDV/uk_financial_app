import {afterEach, beforeEach, describe, expect, it, vi} from 'vitest'
import {nextTick} from 'vue'

import {
    MAX_SELECTED_METRICS,
    VIEW_STORAGE_KEY,
    availablePeriods,
    canSave,
    errorFor,
    fromPeriod,
    i18n,
    isLoading,
    isMetricSelectable,
    loadData,
    onCancel,
    onFieldChange,
    onReset,
    onRetry,
    onSave,
    readSavedView,
    screenState,
    selectedCodes,
    selectedCountLabel,
    statusLabel,
    statusReason,
    toPeriod,
    toggleMetric,
    validateForm,
} from './tsx101.vm'
import {resetTsxApiOverlay} from '@/services/tsxApi'
import {MOCK_METRIC_CATALOG} from '@/services/tsxFixtures'

vi.mock('@/composables/useLanguage', () => ({
    currentLang: {value: 'vi'},
}))

describe('TSX101A ViewModel — Metric yêu thích & dải kỳ mặc định (T1/T3/T5)', () => {
    beforeEach(() => {
        vi.useFakeTimers()
        resetTsxApiOverlay()
        localStorage.clear()
        screenState.value = 'INITIAL'
        selectedCodes.value = []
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
                expect(key).toMatch(/^TSX101_[A-Z0-9_]+$/)
                expect(key).not.toMatch(/^TSX101_\d+$/)
            }
        })

        it('should keep vi/en parity 1-1', () => {
            expect(Object.keys(i18n.en).sort()).toEqual(Object.keys(i18n.vi).sort())
        })
    })

    describe('loadData', () => {
        it('should select the first three active metrics by default', async () => {
            await setupLoadedState()

            expect(screenState.value).toBe('LOADED')
            expect(isLoading.value).toBe(false)
            expect(selectedCodes.value).toHaveLength(3)
            expect(selectedCodes.value.every(code => code.startsWith('#'))).toBe(true)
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

    describe('BR-TSX-001 / BR-TSX-002 — trạng thái chỉ tiêu', () => {
        it('should only allow active metrics to be selected', async () => {
            await setupLoadedState()

            const frozen = MOCK_METRIC_CATALOG.metrics.find(m => m.status === 'frozen')
            const draft = MOCK_METRIC_CATALOG.metrics.find(m => m.status === 'draft')
            expect(frozen && isMetricSelectable(frozen)).toBe(false)
            expect(draft && isMetricSelectable(draft)).toBe(false)
        })

        it('should explain why a metric cannot be selected', async () => {
            await setupLoadedState()

            const frozen = MOCK_METRIC_CATALOG.metrics.find(m => m.status === 'frozen')
            expect(frozen && statusReason(frozen)).toBe(i18n.vi.TSX101_STATUS_REASON_FROZEN)
            expect(frozen && statusLabel(frozen)).toBe(i18n.vi.TSX101_STATUS_FROZEN)
        })
    })

    describe('BR-TSX-012 — giới hạn 8 chỉ tiêu', () => {
        it('should refuse the ninth metric', async () => {
            await setupLoadedState()

            selectedCodes.value = Array.from({length: MAX_SELECTED_METRICS}, (_, i) => `#${i}`)
            onFieldChange()
            toggleMetric('#999')

            expect(selectedCodes.value).toHaveLength(MAX_SELECTED_METRICS)
            expect(errorFor('metrics')).toBe(i18n.vi.TSX101_ERROR_MAX.replace('{max}', String(MAX_SELECTED_METRICS)))
        })

        it('should report the current selection count', async () => {
            await setupLoadedState()
            expect(selectedCountLabel.value).toContain(String(selectedCodes.value.length))
        })
    })

    describe('DOMAIN_GAP-TSX-01 — lưu trên máy', () => {
        it('should persist the selection in local storage', async () => {
            await setupLoadedState()
            selectedCodes.value = ['#30', '#234']
            onFieldChange()

            const ok = await onSave()
            expect(ok).toBe(true)
            expect(screenState.value).toBe('SAVED')

            const stored = JSON.parse(localStorage.getItem(VIEW_STORAGE_KEY) ?? 'null')
            expect(stored.metricCodes).toEqual(['#30', '#234'])
            expect(stored.from).toBe(fromPeriod.value)
        })

        it('should read the saved view back', async () => {
            await setupLoadedState()
            selectedCodes.value = ['#30', '#234']
            onFieldChange()
            await onSave()

            const view = readSavedView()
            expect(view?.metricCodes).toEqual(['#30', '#234'])
        })

        it('should restore the previous selection on cancel', async () => {
            await setupLoadedState()
            selectedCodes.value = ['#30', '#234']
            onFieldChange()
            await onSave()

            selectedCodes.value = ['#141']
            onFieldChange()
            onCancel()

            expect(selectedCodes.value).toEqual(['#30', '#234'])
            expect(screenState.value).toBe('LOADED')
        })

        it('should clear the local storage on reset', async () => {
            await setupLoadedState()
            selectedCodes.value = ['#30']
            onFieldChange()
            await onSave()
            expect(localStorage.getItem(VIEW_STORAGE_KEY)).not.toBeNull()

            await onReset()
            expect(localStorage.getItem(VIEW_STORAGE_KEY)).toBeNull()
            expect(selectedCodes.value).toHaveLength(3)
        })
    })

    describe('validation', () => {
        it('should refuse an empty selection', async () => {
            await setupLoadedState()
            selectedCodes.value = []
            onFieldChange()

            expect(validateForm().length).toBeGreaterThan(0)
            expect(canSave.value).toBe(false)
        })

        it('should refuse an inverted period range', async () => {
            await setupLoadedState()
            fromPeriod.value = '2026-Q2'
            toPeriod.value = '2026-Q1'
            onFieldChange()

            expect(errorFor('range')).toBe(i18n.vi.TSX101_ERROR_RANGE)
            expect(canSave.value).toBe(false)
        })

        it('should list the available periods', async () => {
            await setupLoadedState()
            expect(availablePeriods.value.length).toBeGreaterThan(0)
        })
    })
})
