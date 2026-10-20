import {describe, it, expect, vi, beforeEach, afterEach} from 'vitest'
import * as vm from './set003.vm'

describe('SET003a VM — Notification Settings', () => {
    beforeEach(() => {
        vi.useFakeTimers()
    })

    afterEach(() => {
        vi.useRealTimers()
    })

    it('i18n vi keys present', () => {
        expect(vm.i18n.vi.SET003_TITLE).toContain('Cài đặt Thông báo')
        expect(vm.i18n.vi.SET003_SAVE).toBe('Lưu')
        expect(vm.i18n.vi.SET003_CANCEL).toBe('Hủy')
        expect(vm.i18n.vi.SET003_EMAIL_NOTIF).toBe('Thông báo Email')
        expect(vm.i18n.vi.SET003_SMS_NOTIF).toBe('Thông báo SMS')
        expect(vm.i18n.vi.SET003_PUSH_NOTIF).toBe('Thông báo Push')
        expect(vm.i18n.vi.SET003_REPORT_ALERT).toBe('Cảnh báo Báo cáo')
        expect(vm.i18n.vi.SET003_PERIOD_LOCK).toBe('Nhắc Chốt kỳ')
        expect(vm.i18n.vi.SET003_RECONCILIATION).toBe('Nhắc Đối soát')
    })

    it('i18n en keys present and parity with vi', () => {
        expect(vm.i18n.en.SET003_TITLE).toContain('Notification Settings')
        const viKeys = Object.keys(vm.i18n.vi).sort()
        const enKeys = Object.keys(vm.i18n.en).sort()
        expect(enKeys).toEqual(viKeys)
    })

    it('t returns correct VN label', () => {
        expect(vm.t('SET003_TITLE')).toContain('Cài đặt Thông báo')
        expect(vm.t('SET003_RECONCILIATION')).toBe('Nhắc Đối soát')
        expect(vm.t('SET003_REQUIRED')).toBe('Bắt buộc')
    })

    it('screenState starts as INITIAL', () => {
        expect(vm.screenState.value).toBe('INITIAL')
    })

    it('notificationSettings has expected fields', () => {
        expect(vm.notificationSettings.value).toHaveProperty('emailEnabled')
        expect(vm.notificationSettings.value).toHaveProperty('smsEnabled')
        expect(vm.notificationSettings.value).toHaveProperty('pushEnabled')
        expect(vm.notificationSettings.value).toHaveProperty('reportAlert')
        expect(vm.notificationSettings.value).toHaveProperty('periodLockReminder')
        expect(vm.notificationSettings.value).toHaveProperty('reconciliationReminder')
    })

    it('isDirty starts false', () => {
        expect(vm.isDirty.value).toBe(false)
    })

    it('onFieldChange marks dirty', () => {
        vm.isDirty.value = false
        vm.onFieldChange()
        expect(vm.isDirty.value).toBe(true)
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

    it('onSave transitions LOADED -> SAVING -> SUCCESS -> LOADED', async () => {
        vm.notificationSettings.value.emailEnabled = true
        vm.screenState.value = 'LOADED'
        vm.onSave()
        expect(vm.screenState.value).toBe('SAVING')
        vi.advanceTimersByTime(400)
        await vi.waitFor(() => {
            expect(vm.screenState.value).toBe('SUCCESS')
        })
        expect(vm.isDirty.value).toBe(false)
        expect(vm.showToast.value).toBe(true)
        expect(vm.toastMessage.value).toBe(vm.t('SET003_SUCCESS'))
        vi.advanceTimersByTime(1500)
        await vi.waitFor(() => {
            expect(vm.screenState.value).toBe('LOADED')
        })
    })

    it('onCancel resets to baseline and not dirty', async () => {
        vm.isDirty.value = true
        vm.screenState.value = 'LOADED'
        vm.notificationSettings.value.emailEnabled = false
        vm.notificationSettings.value.smsEnabled = true
        vm.onCancel()
        expect(vm.screenState.value).toBe('LOADING')
        vi.advanceTimersByTime(300)
        await vi.waitFor(() => {
            expect(vm.screenState.value).toBe('LOADED')
            expect(vm.isDirty.value).toBe(false)
        })
        expect(vm.notificationSettings.value.emailEnabled).toBe(true)
        expect(vm.notificationSettings.value.smsEnabled).toBe(false)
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
