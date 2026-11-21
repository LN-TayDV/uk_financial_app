import {afterEach, beforeEach, describe, expect, it, vi} from 'vitest'
import {nextTick} from 'vue'

import {
    canSave,
    composeNumberFormat,
    decimalSeparator,
    errorFor,
    fieldErrors,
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
    onDecimalChange,
    onRetry,
    onSave,
    onShowDecimalChange,
    onThousandsChange,
    original,
    parseNumberFormat,
    previewCurrency,
    previewDate,
    previewNumber,
    saveError,
    showDecimal,
    showSaveOrCancel,
    state,
    t,
    thousandsSeparator,
    validateForm,
} from './sys106.vm'
import {resetSysApiOverlay} from '@/services/sysApi'

vi.mock('@/composables/useLanguage', () => ({
    currentLang: {value: 'vi'},
}))

describe('SYS106 ViewModel — Display policy (C5)', () => {
    beforeEach(() => {
        vi.useFakeTimers()
        resetSysApiOverlay()
        state.value = 'INITIAL'
        hasChanges.value = false
        saveError.value = null
        loadError.value = null
        fieldErrors.value = []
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
                'SYS106_TITLE',
                'SYS106_SUBTITLE',
                'SYS106_LOADING',
                'SYS106_ERROR',
                'SYS106_SAVE',
                'SYS106_CANCEL',
                'SYS106_SECTION_IDENTITY',
                'SYS106_LOCALE',
                'SYS106_LANGUAGE',
                'SYS106_DATE_FORMAT',
                'SYS106_SECTION_NUMBER',
                'SYS106_NUMBER_FORMAT',
                'SYS106_THOUSANDS',
                'SYS106_DECIMAL',
                'SYS106_SHOW_DECIMAL',
                'SYS106_SECTION_CURRENCY',
                'SYS106_CURRENCY_SYMBOL',
                'SYS106_CURRENCY_CODE',
                'SYS106_SECTION_PREVIEW',
                'SYS106_PREVIEW_NUMBER',
                'SYS106_PREVIEW_DATE',
                'SYS106_PREVIEW_CURRENCY',
                'SYS106_LOCKED',
                'SYS106_SAVED',
                'SYS106_BROADCAST',
                'SYS106_ERROR_RETRY',
                'SYS106_CHANGES_DISCARDED',
                'SYS106_RETRY',
                'SYS106_HINT',
                'SYS106_ERROR_LOCALE',
                'SYS106_ERROR_SEPARATORS',
                'SYS106_ERROR_CURRENCY_CODE',
                'SYS106_ERROR_SYMBOL',
                'SYS106_ERROR_NUMBER_FORMAT',
                'SYS106_MOCK_NOTICE',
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

            await vi.advanceTimersByTimeAsync(300)
            await loadPromise
            await nextTick()

            expect(state.value).toBe('LOADED')
            // Fixture sys-locale.json
            expect(form.locale).toBe('vi-VN')
            expect(form.language).toBe('Tiếng Việt')
            expect(form.dateFormat).toBe('dd/MM/yyyy')
            expect(form.numberFormat).toBe('#.###')
            expect(form.currencySymbol).toBe('₫')
            expect(form.currencyCode).toBe('VND')
            expect(hasChanges.value).toBe(false)
        })
    })

    describe('parseNumberFormat() / composeNumberFormat() — DOMAIN_GAP-12', () => {
        it('should read the thousands separator first', () => {
            const parsed = parseNumberFormat('#.###')
            expect(parsed.thousands).toBe('.')
            expect(parsed.decimal).toBe(',')
            expect(parsed.hasDecimalPart).toBe(false)
        })

        it('should read both separators from a pattern with a decimal part', () => {
            const parsed = parseNumberFormat('#,###.##')
            expect(parsed.thousands).toBe(',')
            expect(parsed.decimal).toBe('.')
            expect(parsed.hasDecimalPart).toBe(true)
        })

        it('should fall back to the VN defaults for a pattern without separators', () => {
            const parsed = parseNumberFormat('#')
            expect(parsed.thousands).toBe('.')
            expect(parsed.decimal).toBe(',')
            expect(parsed.hasDecimalPart).toBe(false)
        })

        it('should rebuild a single contract string', () => {
            expect(composeNumberFormat('.', ',', false)).toBe('#.###')
            expect(composeNumberFormat(',', '.', true)).toBe('#,###.##')
        })
    })

    describe('separator handlers', () => {
        beforeEach(async () => {
            await setupLoadedState()
        })

        it('should recompose the pattern when the thousands separator changes', () => {
            onThousandsChange(',')

            expect(thousandsSeparator.value).toBe(',')
            expect(form.numberFormat).toBe('#,###')
            expect(hasChanges.value).toBe(true)
            expect(state.value).toBe('DIRTY')
        })

        it('should recompose the pattern when the decimal part is enabled', () => {
            onThousandsChange(',')
            onDecimalChange('.')
            onShowDecimalChange(true)

            expect(decimalSeparator.value).toBe('.')
            expect(showDecimal.value).toBe(true)
            expect(form.numberFormat).toBe('#,###.##')
        })
    })

    describe('live preview', () => {
        beforeEach(async () => {
            await setupLoadedState()
        })

        it('should preview the contract format', () => {
            expect(previewNumber.value).toBe('1.234.568')
            expect(previewDate.value).toBe('20/10/2026')
            expect(previewCurrency.value).toBe('₫ 1.234.568')
        })

        it('should follow the separator change', () => {
            onThousandsChange(',')
            expect(previewNumber.value).toBe('1,234,568')
        })
    })

    describe('validateForm()', () => {
        beforeEach(async () => {
            await setupLoadedState()
        })

        function messageFor(field: string): string | undefined {
            return validateForm().find(e => e.field === field)?.message
        }

        it('should pass for the contract fixture payload', () => {
            expect(validateForm()).toEqual([])
        })

        it('should fail for a malformed locale — BR-SYS106-01', () => {
            form.locale = 'VN'
            expect(messageFor('locale')).toBe(t('SYS106_ERROR_LOCALE'))
        })

        it('should fail when both separators are equal — BR-SYS106-04', () => {
            onThousandsChange(',')
            onDecimalChange(',')
            expect(messageFor('separators')).toBe(t('SYS106_ERROR_SEPARATORS'))
        })

        it('should fail for an empty currency symbol', () => {
            form.currencySymbol = '  '
            expect(messageFor('currencySymbol')).toBe(t('SYS106_ERROR_SYMBOL'))
        })

        it('should fail for a currency code that is not ISO 4217', () => {
            form.currencyCode = 'VN'
            expect(messageFor('currencyCode')).toBe(t('SYS106_ERROR_CURRENCY_CODE'))
        })

        it('should fail for a number pattern without #', () => {
            form.numberFormat = 'abc'
            expect(messageFor('numberFormat')).toBe(t('SYS106_ERROR_NUMBER_FORMAT'))
        })
    })

    describe('onSave()', () => {
        beforeEach(async () => {
            await setupLoadedState()
        })

        it('should transition DIRTY → SAVING → SAVED → LOADED', async () => {
            onThousandsChange(',')
            onDecimalChange('.')

            const savePromise = onSave()
            expect(state.value).toBe('SAVING')
            expect(isSaving.value).toBe(true)

            await vi.advanceTimersByTimeAsync(300)
            await savePromise
            await nextTick()

            expect(state.value).toBe('SAVED')
            expect(isSaved.value).toBe(true)
            expect(hasChanges.value).toBe(false)
            expect(form.numberFormat).toBe('#,###')

            await vi.advanceTimersByTimeAsync(3000)
            await nextTick()

            expect(state.value).toBe('LOADED')
        }, 15000)

        it('should refuse to save when the separators collide', async () => {
            onThousandsChange(',')
            onDecimalChange(',')

            const result = await onSave()
            expect(result).toBe(false)
            expect(state.value).toBe('ERROR')
            expect(errorFor('separators')).toBe(t('SYS106_ERROR_SEPARATORS'))
        })
    })

    describe('onCancel()', () => {
        beforeEach(async () => {
            await setupLoadedState()
        })

        it('should restore the original policy and separators when confirmed', () => {
            const originalConfirm = global.confirm
            global.confirm = vi.fn(() => true)

            onThousandsChange(',')
            expect(form.numberFormat).toBe('#,###')

            expect(onCancel()).toBe(true)
            expect(form.numberFormat).toBe(original.numberFormat)
            expect(thousandsSeparator.value).toBe('.')
            expect(decimalSeparator.value).toBe(',')
            expect(showDecimal.value).toBe(false)
            expect(hasChanges.value).toBe(false)
            expect(state.value).toBe('LOADED')

            global.confirm = originalConfirm
        })

        it('should not cancel when the user declines', () => {
            const originalConfirm = global.confirm
            global.confirm = vi.fn(() => false)

            onThousandsChange(',')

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
            expect(getStateLabel.value).toBe(t('SYS106_LOADING'))

            state.value = 'SAVED'
            expect(getStateLabel.value).toBe(t('SYS106_SAVED'))

            state.value = 'ERROR'
            saveError.value = t('SYS106_ERROR_RETRY')
            expect(getStateLabel.value).toBe(t('SYS106_ERROR_RETRY'))
        })

        it('isError is true only in ERROR', () => {
            state.value = 'ERROR'
            expect(isError.value).toBe(true)
            state.value = 'LOADED'
            expect(isError.value).toBe(false)
        })
    })
})
