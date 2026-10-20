import {describe, it, expect, vi, beforeEach, afterEach} from 'vitest'
import * as vm from './set002.vm'

describe('SET002a VM — System Configuration', () => {
    beforeEach(() => {
        vi.useFakeTimers()
    })

    afterEach(() => {
        vi.useRealTimers()
    })

    it('i18n vi keys present', () => {
        expect(vm.i18n.vi.SET002_TITLE).toContain('Cài đặt Hệ thống')
        expect(vm.i18n.vi.SET002_SAVE).toBe('Lưu')
        expect(vm.i18n.vi.SET002_COMPANY_NAME).toBe('Tên công ty')
        expect(vm.i18n.vi.SET002_TAX_ID).toBe('Mã số thuế')
    })

    it('i18n en keys present and parity with vi', () => {
        expect(vm.i18n.en.SET002_TITLE).toContain('System Settings')
        const viKeys = Object.keys(vm.i18n.vi).sort()
        const enKeys = Object.keys(vm.i18n.en).sort()
        expect(enKeys).toEqual(viKeys)
    })

    it('t returns correct VN label', () => {
        expect(vm.t('SET002_TITLE')).toContain('Cài đặt Hệ thống')
        expect(vm.t('SET002_BASE_CURRENCY')).toBe('Đồng tiền cơ sở')
        expect(vm.t('SET002_REQUIRED')).toBe('Bắt buộc')
    })

    it('screenState starts as INITIAL', () => {
        expect(vm.screenState.value).toBe('INITIAL')
    })

    it('systemSettings has expected fields', () => {
        expect(vm.systemSettings.value).toHaveProperty('companyName')
        expect(vm.systemSettings.value).toHaveProperty('taxId')
        expect(vm.systemSettings.value).toHaveProperty('fiscalYear')
        expect(vm.systemSettings.value).toHaveProperty('baseCurrency')
        expect(vm.systemSettings.value).toHaveProperty('decimalPlaces')
        expect(vm.systemSettings.value).toHaveProperty('dateFormat')
    })

    it('isDirty starts false', () => {
        expect(vm.isDirty.value).toBe(false)
    })

    it('onFieldChange marks dirty', () => {
        vm.isDirty.value = false
        vm.onFieldChange()
        expect(vm.isDirty.value).toBe(true)
    })

    it('validateRequired fails when companyName empty', () => {
        vm.systemSettings.value.companyName = ''
        vm.systemSettings.value.taxId = '0123456789'
        const result = vm.validateRequired()
        expect(result.valid).toBe(false)
        expect(result.field).toBe('companyName')
    })

    it('validateRequired fails when taxId empty', () => {
        vm.systemSettings.value.companyName = 'Công ty ABC'
        vm.systemSettings.value.taxId = ''
        const result = vm.validateRequired()
        expect(result.valid).toBe(false)
        expect(result.field).toBe('taxId')
    })

    it('validateRequired passes when both filled', () => {
        vm.systemSettings.value.companyName = 'Công ty ABC'
        vm.systemSettings.value.taxId = '0123456789'
        const result = vm.validateRequired()
        expect(result.valid).toBe(true)
    })

    it('loadData transitions INITIAL -> LOADING -> LOADED', async () => {
        expect(vm.screenState.value).toBe('INITIAL')
        vm.loadData()
        expect(vm.screenState.value).toBe('LOADING')
        vi.advanceTimersByTime(300)
        await vi.waitFor(() => {
            expect(vm.screenState.value).toBe('LOADED')
        })
        expect(vm.isDirty.value).toBe(false)
    })

    it('onSave transitions LOADED -> SAVING -> SUCCESS -> LOADED when valid', async () => {
        vm.systemSettings.value.companyName = 'Công ty ABC'
        vm.systemSettings.value.taxId = '0123456789'
        vm.screenState.value = 'LOADED'
        vm.onSave()
        expect(vm.screenState.value).toBe('SAVING')
        vi.advanceTimersByTime(400)
        await vi.waitFor(() => {
            expect(vm.screenState.value).toBe('SUCCESS')
        })
        expect(vm.isDirty.value).toBe(false)
        expect(vm.showToast.value).toBe(true)
        vi.advanceTimersByTime(1500)
        await vi.waitFor(() => {
            expect(vm.screenState.value).toBe('LOADED')
        })
    })

    it('onSave does not transition to SAVING when required field empty', () => {
        vm.systemSettings.value.companyName = ''
        vm.systemSettings.value.taxId = '0123456789'
        vm.screenState.value = 'LOADED'
        vm.onSave()
        expect(vm.screenState.value).toBe('LOADED')
        expect(vm.showToast.value).toBe(true)
        expect(vm.toastMessage.value).toBe(vm.t('SET002_REQUIRED'))
    })

    it('onCancel resets to baseline and not dirty', async () => {
        vm.isDirty.value = true
        vm.screenState.value = 'LOADED'
        vm.systemSettings.value.companyName = 'Đã thay đổi'
        vm.onCancel()
        expect(vm.screenState.value).toBe('LOADING')
        vi.advanceTimersByTime(300)
        await vi.waitFor(() => {
            expect(vm.screenState.value).toBe('LOADED')
            expect(vm.isDirty.value).toBe(false)
        })
        expect(vm.systemSettings.value.companyName).toBe('Công ty TNHH Đầu tư và Thương mại ABC')
        expect(vm.showToast.value).toBe(true)
    })

    it('showToastMsg sets toast and clears after timeout', () => {
        vm.showToastMsg('Test message', 'success')
        expect(vm.toastMessage.value).toBe('Test message')
        expect(vm.showToast.value).toBe(true)
        vi.advanceTimersByTime(3000)
        expect(vm.showToast.value).toBe(false)
    })

    it('fmtMoney formats billions', () => {
        expect(vm.fmtMoney(1_500_000_000)).toContain('Tỷ')
    })
})
