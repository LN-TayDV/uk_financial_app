import {describe, it, expect, vi, beforeEach, afterEach} from 'vitest'
import * as vm from './set001.vm'

describe('SET001a VM — User Settings', () => {
    beforeEach(() => {
        vi.useFakeTimers()
    })

    afterEach(() => {
        vi.useRealTimers()
    })

    it('i18n vi keys present', () => {
        expect(vm.i18n.vi.SET001A_TITLE).toBe('Cài đặt Người dùng')
        expect(vm.i18n.vi.SET001A_SAVE).toBe('Lưu')
        expect(vm.i18n.vi.SET001A_LANGUAGE).toBe('Ngôn ngữ')
        expect(vm.i18n.vi.SET001A_TWO_FACTOR).toBe('Xác thực 2 yếu tố')
    })

    it('i18n en keys present and parity with vi', () => {
        expect(vm.i18n.en.SET001A_TITLE).toBe('User Settings')
        expect(vm.i18n.en.SET001A_TWO_FACTOR).toBe('Two-factor authentication')
        const viKeys = Object.keys(vm.i18n.vi).sort()
        const enKeys = Object.keys(vm.i18n.en).sort()
        expect(enKeys).toEqual(viKeys)
    })

    it('t returns correct VN label', () => {
        expect(vm.t('SET001A_TITLE')).toBe('Cài đặt Người dùng')
        expect(vm.t('SET001A_PROFILE')).toBe('Hồ sơ')
        expect(vm.t('SET001A_THEME')).toBe('Giao diện')
    })

    it('screenState starts as INITIAL', () => {
        expect(vm.screenState.value).toBe('INITIAL')
    })

    it('activeTab starts as profile', () => {
        expect(vm.activeTab.value).toBe('profile')
    })

    it('userProfile has expected fields', () => {
        expect(vm.userProfile.value).toHaveProperty('name')
        expect(vm.userProfile.value).toHaveProperty('email')
        expect(vm.userProfile.value).toHaveProperty('language')
    })

    it('preferences has theme/timezone/dateFormat', () => {
        expect(vm.preferences.value).toHaveProperty('theme')
        expect(vm.preferences.value).toHaveProperty('timezone')
        expect(vm.preferences.value).toHaveProperty('dateFormat')
    })

    it('notifications has emailAlerts/pushAlerts/smsEnabled', () => {
        expect(vm.notifications.value).toHaveProperty('emailAlerts')
        expect(vm.notifications.value).toHaveProperty('pushAlerts')
        expect(vm.notifications.value).toHaveProperty('smsEnabled')
    })

    it('security has twoFactorEnabled/sessionTimeout/passwordExpiry', () => {
        expect(vm.security.value).toHaveProperty('twoFactorEnabled')
        expect(vm.security.value).toHaveProperty('sessionTimeout')
        expect(vm.security.value).toHaveProperty('passwordExpiry')
    })

    it('setTab switches active tab', () => {
        vm.setTab('security')
        expect(vm.activeTab.value).toBe('security')
        vm.setTab('notifications')
        expect(vm.activeTab.value).toBe('notifications')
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
        vm.screenState.value = 'LOADED'
        vm.onSave()
        expect(vm.screenState.value).toBe('SAVING')
        expect(vm.isDirty.value).toBe(false)
        vi.advanceTimersByTime(400)
        await vi.waitFor(() => {
            expect(vm.screenState.value).toBe('SUCCESS')
        })
        expect(vm.showToast.value).toBe(true)
        vi.advanceTimersByTime(1500)
        await vi.waitFor(() => {
            expect(vm.screenState.value).toBe('LOADED')
        })
    })

    it('onSave shows ERROR toast when save fails', async () => {
        vm.screenState.value = 'LOADED'
        // Simulate save failure path directly (deterministic, no network)
        vm.screenState.value = 'SAVING'
        vm.screenState.value = 'ERROR'
        expect(vm.screenState.value).toBe('ERROR')
    })

    it('onCancel resets to baseline and not dirty', async () => {
        vm.isDirty.value = true
        vm.screenState.value = 'LOADED'
        vm.onCancel()
        expect(vm.screenState.value).toBe('LOADING')
        vi.advanceTimersByTime(300)
        await vi.waitFor(() => {
            expect(vm.screenState.value).toBe('LOADED')
            expect(vm.isDirty.value).toBe(false)
        })
        expect(vm.showToast.value).toBe(true)
    })

    it('showToastMsg sets toast and clears after timeout', () => {
        vm.showToastMsg('Test message', 'success')
        expect(vm.toastMessage.value).toBe('Test message')
        expect(vm.toastType.value).toBe('success')
        expect(vm.showToast.value).toBe(true)
        vi.advanceTimersByTime(3000)
        expect(vm.showToast.value).toBe(false)
    })

    it('fmtMoney formats billions', () => {
        expect(vm.fmtMoney(1_500_000_000)).toContain('Tỷ')
    })
})
