import {afterEach, beforeEach, describe, expect, it, vi} from 'vitest'
import {nextTick} from 'vue'

import {
    SUPPORTED_PAIRS,
    amountVnd,
    applyDate,
    canApplyRate,
    convertedUsd,
    errorFor,
    fmtMoney,
    fmtRate,
    i18n,
    isError,
    isLoading,
    isPairSupported,
    isRateStale,
    loadData,
    midRate,
    onFieldChange,
    onRetry,
    policy,
    referenceRows,
    screenState,
    t,
    targetPair,
    validateForm,
} from './tsx001b.vm'
import {resetTsxApiOverlay} from '@/services/tsxApi'

vi.mock('@/composables/useLanguage', () => ({
    currentLang: {value: 'vi'},
}))

describe('TSX001B ViewModel — Quy đổi đa tiền tệ (T6)', () => {
    beforeEach(() => {
        vi.useFakeTimers()
        resetTsxApiOverlay()
        screenState.value = 'INITIAL'
        amountVnd.value = null
        targetPair.value = 'VND/USD'
        applyDate.value = ''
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
                expect(key).toMatch(/^TSX001B_[A-Z0-9_]+$/)
                expect(key).not.toMatch(/^TSX001B_\d+$/)
            }
        })

        it('should keep vi/en parity 1-1', () => {
            expect(Object.keys(i18n.en).sort()).toEqual(Object.keys(i18n.vi).sort())
        })
    })

    describe('loadData', () => {
        it('should load the FX policy with a single supported pair', async () => {
            await setupLoadedState()

            expect(screenState.value).toBe('LOADED')
            expect(isLoading.value).toBe(false)
            expect(midRate.value).toBe(25420)
            expect(SUPPORTED_PAIRS).toEqual(['VND/USD'])
        })

        it('should default the effective date to the rate date', async () => {
            await setupLoadedState()

            expect(applyDate.value).toBe(policy.value?.fxMidRate.asOf)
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

    describe('bảng tỷ giá tham chiếu', () => {
        it('should contain exactly one row (backend chỉ có 1 cặp)', async () => {
            await setupLoadedState()

            expect(referenceRows.value).toHaveLength(1)
            expect(referenceRows.value[0].pair).toBe('USD/VND')
            expect(referenceRows.value[0].mid).toBe(25420)
        })
    })

    describe('quy đổi', () => {
        it('should convert VND to USD with the mid rate', async () => {
            await setupLoadedState()
            amountVnd.value = 254200000
            onFieldChange()

            expect(convertedUsd.value).toBeCloseTo(10000, 6)
        })

        it('should not convert when the amount is missing or not positive', async () => {
            await setupLoadedState()
            amountVnd.value = null
            expect(convertedUsd.value).toBeNull()

            amountVnd.value = 0
            expect(convertedUsd.value).toBeNull()
        })

        it('should refuse unsupported currency pairs', async () => {
            await setupLoadedState()
            amountVnd.value = 1000000
            targetPair.value = 'VND/EUR'

            expect(isPairSupported.value).toBe(false)
            expect(convertedUsd.value).toBeNull()
        })
    })

    describe('validation', () => {
        it('should require an amount', async () => {
            await setupLoadedState()
            amountVnd.value = null

            const errors = validateForm()

            expect(errors.some(e => e.field === 'amount')).toBe(true)
        })

        it('should reject a non-positive amount', async () => {
            await setupLoadedState()
            amountVnd.value = -5

            const errors = validateForm()

            expect(errors.some(e => e.field === 'amount')).toBe(true)
        })

        it('should reject a malformed date', async () => {
            await setupLoadedState()
            applyDate.value = '15/07/2026'

            const errors = validateForm()

            expect(errors.some(e => e.field === 'applyDate')).toBe(true)
        })

        it('should surface the error for a field', async () => {
            await setupLoadedState()
            amountVnd.value = -5
            onFieldChange()

            expect(errorFor('amount')).toBeTruthy()
        })
    })

    describe('cảnh báo tỷ giá cũ', () => {
        it('should warn when the effective date is after the rate date', async () => {
            await setupLoadedState()
            applyDate.value = '2026-07-31'
            onFieldChange()

            expect(isRateStale.value).toBe(true)
        })

        it('should not warn when the effective date equals the rate date', async () => {
            await setupLoadedState()

            expect(isRateStale.value).toBe(false)
        })
    })

    describe('hành động', () => {
        it('should keep the apply-rate action disabled (DOMAIN_GAP-TSX-03)', async () => {
            await setupLoadedState()

            expect(canApplyRate.value).toBe(false)
        })
    })

    describe('formatting', () => {
        it('should render the em dash for missing values', () => {
            expect(fmtMoney(null, 'VND')).toBe('—')
            expect(fmtRate(null)).toBe('—')
        })

        it('should format VND and USD amounts', () => {
            expect(fmtMoney(10000, 'USD')).toBe('10,000.00')
            expect(fmtMoney(254200000, 'VND')).toContain('254.200.000')
        })

        it('should resolve a translated string', () => {
            expect(t('TSX001B_TITLE')).toBe(i18n.vi.TSX001B_TITLE)
        })
    })
})
