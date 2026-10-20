import {describe, it, expect, vi, beforeEach, afterEach} from 'vitest'
import * as vm from './set004.vm'

describe('SET004a VM — Security Settings', () => {
    beforeEach(() => {
        vi.useFakeTimers()
    })

    afterEach(() => {
        vi.useRealTimers()
    })

    it('i18n vi keys present', () => {
        expect(vm.i18n.vi.SET004_TITLE).toContain('Cài đặt Bảo mật')
        expect(vm.i18n.vi.SET004_SAVE).toBe('Lưu')
        expect(vm.i18n.vi.SET004_CANCEL).toBe('Hủy')
        expect(vm.i18n.vi.SET004_2FA).toBe('Xác thực 2 lớp')
        expect(vm.i18n.vi.SET004_SESSION_TIMEOUT).toBe('Hết phiên sau (phút)')
        expect(vm.i18n.vi.SET004_PASSWORD_EXPIRY).toBe('Hết hạn mật khẩu (ngày)')
        expect(vm.i18n.vi.SET004_IP_WHITELIST).toBe('Danh sách IP cho phép')
        expect(vm.i18n.vi.SET004_LOG_ACTIVITY).toBe('Ghi log hoạt động')
    })

    it('i18n en keys present and parity with vi', () => {
        expect(vm.i18n.en.SET004_TITLE).toContain('Security Settings')
        const viKeys = Object.keys(vm.i18n.vi).sort()
        const enKeys = Object.keys(vm.i18n.en).sort()
        expect(enKeys).toEqual(viKeys)
    })

    it('t returns correct VN label', () => {
        expect(vm.t('SET004_TITLE')).toContain('Cài đặt Bảo mật')
        expect(vm.t('SET004_IP_WHITELIST')).toBe('Danh sách IP cho phép')
        expect(vm.t('SET004_REQUIRED')).toBe('Bắt buộc')
    })

    it('screenState starts as INITIAL', () => {
        expect(vm.screenState.value).toBe('INITIAL')
    })

    it('securitySettings has expected fields', () => {
        expect(vm.securitySettings.value).toHaveProperty('twoFactorEnabled')
        expect(vm.securitySettings.value).toHaveProperty('sessionTimeout')
        expect(vm.securitySettings.value).toHaveProperty('passwordExpiry')
        expect(vm.securitySettings.value).toHaveProperty('ipWhitelist')
        expect(vm.securitySettings.value).toHaveProperty('activityLogging')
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
      vm.securitySettings.value.twoFactorEnabled = true
      vm.screenState.value = 'LOADED'
      vm.onSave()
      expect(vm.screenState.value).toBe('SAVING')
      vi.advanceTimersByTime(400)
      await vi.waitFor(() => {
        expect(vm.screenState.value).toBe('SUCCESS')
      })
      expect(vm.isDirty.value).toBe(false)
      expect(vm.showToast.value).toBe(true)
      expect(vm.toastMessage.value).toBe(vm.t('SET004_SUCCESS'))
      vi.advanceTimersByTime(1500)
      await vi.waitFor(() => {
        expect(vm.screenState.value).toBe('LOADED')
      })
    })

    it('onCancel resets to baseline and not dirty', async () => {
      vm.isDirty.value = true
      vm.screenState.value = 'LOADED'
      vm.securitySettings.value.twoFactorEnabled = true
      vm.securitySettings.value.sessionTimeout = 60
      vm.onCancel()
      expect(vm.screenState.value).toBe('LOADING')
      vi.advanceTimersByTime(300)
      await vi.waitFor(() => {
        expect(vm.screenState.value).toBe('LOADED')
        expect(vm.isDirty.value).toBe(false)
      })
      expect(vm.securitySettings.value.twoFactorEnabled).toBe(false)
      expect(vm.securitySettings.value.sessionTimeout).toBe(30)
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
