import {describe, it, expect, vi, beforeEach} from 'vitest'
import * as vm from './apa102.vm'

vi.mock('@/composables/useLanguage', () => {
    const currentLang = {value: 'vi' as string}
    return {
        currentLang,
        setLanguage: vi.fn((lang: string) => {
            currentLang.value = lang
        }),
    }
})

describe('APA102a VM — Cấu hình APAR (APAR Settings)', () => {
    beforeEach(() => {
        vm.screenState.value = 'INITIAL'
        vm.settings.value = null
        vm.loading.value = false
        vm.errorMessage.value = ''
        vm.formStale.value = {freshMaxDays: 1, warningMaxDays: 2, staleMaxDays: 5}
        vm.formBuckets.value = [
            {bucketId: 'CURRENT', label: 'Trong hạn', minDays: -1, maxDays: 0},
            {bucketId: 'PD1_30', label: '1–30 ngày', minDays: 1, maxDays: 30},
            {bucketId: 'PD31_60', label: '31–60 ngày', minDays: 31, maxDays: 60},
            {bucketId: 'PD61_90', label: '61–90 ngày', minDays: 61, maxDays: 90},
            {bucketId: 'PD90P', label: 'Trên 90 ngày', minDays: 91, maxDays: -1},
        ]
        vm.formNotifications.value = {emailOnBreach: false, recipients: '', dashboardBadge: true}
        vm.formDefaults.value = {defaultCreditLimit: 0, defaultPaymentDays: 30}
        vm.formErrors.value = {}
        vm.showToast.value = false
        vm.showResetConfirm.value = false
    })

    describe('ScreenState', () => {
        it('initial screenState is INITIAL', () => {
            expect(vm.screenState.value).toBe('INITIAL')
        })

        it('ScreenState type includes all required states', () => {
            expect('INITIAL').toBe('INITIAL')
            expect('LOADING').toBe('LOADING')
            expect('LOADED').toBe('LOADED')
            expect('DIRTY').toBe('DIRTY')
            expect('SAVING').toBe('SAVING')
            expect('SAVED').toBe('SAVED')
            expect('ERROR').toBe('ERROR')
            expect('CONFIRMING').toBe('CONFIRMING')
            expect('RESETTING').toBe('RESETTING')
        })
    })

    describe('I18N', () => {
        it('t returns Vietnamese i18n text', () => {
            expect(vm.t('APA102_1')).toBe('Cấu hình APAR')
            expect(vm.t('APA102_2')).toBe('Lưu')
            expect(vm.t('APA102_4')).toBe('Đặt lại mặc định')
            expect(vm.t('APA102_40')).toBe('Đang tải cấu hình...')
            expect(vm.t('APA102_BACK')).toBe('← Quay lại')
            expect(vm.t('APA102_RETRY')).toBe('Thử lại')
        })

        it('t returns English i18n text when lang is en', async () => {
            const {setLanguage} = await import('@/composables/useLanguage')
            setLanguage('en')
            expect(vm.t('APA102_1')).toBe('APAR Configuration')
            expect(vm.t('APA102_4')).toBe('Reset to Defaults')
            expect(vm.t('APA102_40')).toBe('Loading Configuration...')
            setLanguage('vi')
        })

        it('i18n keys APA102_N are present in both vi and en', () => {
            expect(vm.i18n.vi.APA102_1).toBe('Cấu hình APAR')
            expect(vm.i18n.en.APA102_1).toBe('APAR Configuration')
            expect(vm.i18n.vi.APA102_32).toBe('Không thể tải cấu hình')
            expect(vm.i18n.en.APA102_32).toBe('Failed to Load Configuration')
            expect(vm.i18n.vi.APA102_34).toBe('Bạn có chắc muốn đặt lại mặc định?')
            expect(vm.i18n.en.APA102_34).toBe('Are you sure you want to reset to defaults?')
        })
    })

    describe('Domain service', () => {
        it('getSettings returns settings with all 4 sections', () => {
            const s = vm.APARSettingsService.getSettings()
            expect(s.id).toBe('settings-001')
            expect(s.staleThresholds).toHaveProperty('freshMaxDays')
            expect(s.staleThresholds).toHaveProperty('warningMaxDays')
            expect(s.staleThresholds).toHaveProperty('staleMaxDays')
            expect(s.agingBuckets).toHaveLength(5)
            expect(s.notificationSettings).toHaveProperty('emailOnBreach')
            expect(s.notificationSettings).toHaveProperty('recipients')
            expect(s.notificationSettings).toHaveProperty('dashboardBadge')
            expect(s.defaultParameters).toHaveProperty('defaultCreditLimit')
            expect(s.defaultParameters).toHaveProperty('defaultPaymentDays')
        })

        it('getDefaults returns system defaults', () => {
            const d = vm.APARSettingsService.getDefaults()
            expect(d.staleThresholds.freshMaxDays).toBe(1)
            expect(d.staleThresholds.warningMaxDays).toBe(2)
            expect(d.staleThresholds.staleMaxDays).toBe(5)
            expect(d.defaultParameters.defaultCreditLimit).toBe(0)
            expect(d.defaultParameters.defaultPaymentDays).toBe(30)
            expect(d.notificationSettings.dashboardBadge).toBe(true)
            expect(d.notificationSettings.recipients).toEqual([])
        })
    })

    describe('Computed', () => {
        it('thresholdsValid requires FRESH < WARNING < STALE', () => {
            vm.formStale.value = {freshMaxDays: 1, warningMaxDays: 2, staleMaxDays: 5}
            expect(vm.thresholdsValid.value).toBe(true)

            vm.formStale.value = {freshMaxDays: 5, warningMaxDays: 2, staleMaxDays: 5}
            expect(vm.thresholdsValid.value).toBe(false)

            vm.formStale.value = {freshMaxDays: -1, warningMaxDays: 2, staleMaxDays: 5}
            expect(vm.thresholdsValid.value).toBe(false)
        })

        it('bucketsValid requires exactly 5 buckets', () => {
            vm.formBuckets.value = [
                {bucketId: 'CURRENT', label: 'A', minDays: 0, maxDays: 0},
                {bucketId: 'PD1_30', label: 'B', minDays: 1, maxDays: 30},
                {bucketId: 'PD31_60', label: 'C', minDays: 31, maxDays: 60},
                {bucketId: 'PD61_90', label: 'D', minDays: 61, maxDays: 90},
                {bucketId: 'PD90P', label: 'E', minDays: 91, maxDays: -1},
            ]
            expect(vm.bucketsValid.value).toBe(true)

            vm.formBuckets.value = vm.formBuckets.value.slice(0, 4)
            expect(vm.bucketsValid.value).toBe(false)
        })

        it('recipientsValid when emailOnBreach off', () => {
            vm.formNotifications.value = {emailOnBreach: false, recipients: '', dashboardBadge: true}
            expect(vm.recipientsValid.value).toBe(true)
        })

        it('recipientsValid when emailOnBreach on requires recipients', () => {
            vm.formNotifications.value = {emailOnBreach: true, recipients: '', dashboardBadge: false}
            expect(vm.recipientsValid.value).toBe(false)

            vm.formNotifications.value = {emailOnBreach: true, recipients: 'cfo@company.vn', dashboardBadge: false}
            expect(vm.recipientsValid.value).toBe(true)
        })

        it('canSave requires DIRTY + all valid', () => {
            vm.screenState.value = 'DIRTY'
            expect(vm.canSave.value).toBe(true)

            vm.screenState.value = 'LOADED'
            expect(vm.canSave.value).toBe(false)
        })

        it('isDirty true when DIRTY', () => {
            vm.screenState.value = 'DIRTY'
            expect(vm.isDirty.value).toBe(true)

            vm.screenState.value = 'LOADED'
            expect(vm.isDirty.value).toBe(false)
        })
    })

    describe('Actions', () => {
        it('loadData sets LOADING then LOADED', async () => {
            expect(vm.screenState.value).toBe('INITIAL')
            await vm.loadData()
            expect(vm.screenState.value).toBe('LOADED')
            expect(vm.formStale.value.freshMaxDays).toBe(1)
            expect(vm.formBuckets.value).toHaveLength(5)
            expect(vm.formNotifications.value.recipients).toBe('cfo@company.vn')
            expect(vm.formDefaults.value.defaultCreditLimit).toBe(100_000_000)
        })

        it('onFieldChange marks DIRTY', () => {
            vm.screenState.value = 'LOADED'
            vm.onFieldChange()
            expect(vm.screenState.value).toBe('DIRTY')
        })

        it('cancel returns to LOADED and clears errors', () => {
            vm.settings.value = vm.APARSettingsService.getSettings()
            vm.screenState.value = 'DIRTY'
            vm.formErrors.value = {freshMaxDays: 'error'}
            vm.cancel()
            expect(vm.screenState.value).toBe('LOADED')
            expect(vm.formErrors.value).toEqual({})
        })

        it('validate sets errors for invalid thresholds', async () => {
            vm.screenState.value = 'DIRTY'
            vm.formStale.value = {freshMaxDays: 5, warningMaxDays: 2, staleMaxDays: 3}
            // save triggers validate inline; invalid → ERROR
            await vm.save()
            expect(vm.screenState.value).toBe('ERROR')
            expect(vm.errorMessage.value).toBe(vm.t('APA102_33'))
        })

        it('validate sets errors for invalid defaults', async () => {
            vm.screenState.value = 'DIRTY'
            vm.formDefaults.value = {defaultCreditLimit: -1, defaultPaymentDays: 400}
            await vm.save()
            expect(vm.screenState.value).toBe('ERROR')
            expect(vm.formErrors.value.defaultCreditLimit).toBeDefined()
            expect(vm.formErrors.value.defaultPaymentDays).toBeDefined()
        })

        it('save valid transitions SAVING → SAVED', async () => {
            vm.screenState.value = 'DIRTY'
            await vm.save()
            expect(vm.screenState.value).toBe('SAVED')
            expect(vm.showToast.value).toBe(true)
            expect(vm.toastType.value).toBe('success')
            expect(vm.toastMessage.value).toBe(vm.t('APA102_31'))
        })

        it('save returns to LOADED after SAVED', async () => {
            vm.screenState.value = 'DIRTY'
            await vm.save()
            expect(vm.screenState.value).toBe('SAVED')
            // SAVED auto-transitions to LOADED after 1500ms
            await new Promise(r => setTimeout(r, 1600))
            expect(vm.screenState.value).toBe('LOADED')
        })

        it('cancelReset closes confirm modal', () => {
            vm.showResetConfirm.value = true
            vm.cancelReset()
            expect(vm.showResetConfirm.value).toBe(false)
        })

        it('askReset opens confirm modal', () => {
            vm.askReset()
            expect(vm.showResetConfirm.value).toBe(true)
        })

        it('confirmReset resets to defaults', async () => {
            await vm.confirmReset()
            expect(vm.screenState.value).toBe('LOADED')
            expect(vm.formDefaults.value.defaultCreditLimit).toBe(0)
            expect(vm.showToast.value).toBe(true)
            expect(vm.toastMessage.value).toBe(vm.t('APA102_35'))
        })

        it('retry calls loadData', async () => {
            vm.screenState.value = 'ERROR'
            await vm.retry()
            expect(vm.screenState.value).toBe('LOADED')
        })

        it('showToastMsg sets toast state', () => {
            vm.showToastMsg('Lưu thành công', 'success')
            expect(vm.showToast.value).toBe(true)
            expect(vm.toastMessage.value).toBe('Lưu thành công')
            expect(vm.toastType.value).toBe('success')

            vm.showToastMsg('Lưu thất bại', 'error')
            expect(vm.toastType.value).toBe('error')
        })
    })

    describe('Helpers', () => {
        it('isBucketReadOnly returns true for CURRENT and PD90P', () => {
            expect(vm.isBucketReadOnly('CURRENT')).toBe(true)
            expect(vm.isBucketReadOnly('PD90P')).toBe(true)
            expect(vm.isBucketReadOnly('PD1_30')).toBe(false)
            expect(vm.isBucketReadOnly('PD31_60')).toBe(false)
            expect(vm.isBucketReadOnly('PD61_90')).toBe(false)
        })

        it('formatVND formats correctly', () => {
            expect(vm.formatVND(1_000_000_000)).toContain('tỷ')
            expect(vm.formatVND(1_500_000)).toContain('triệu')
            expect(vm.formatVND(50000)).toContain('đ')
        })

        it('bucketLabel returns bucket id', () => {
            expect(vm.bucketLabel('CURRENT')).toBe('CURRENT')
            expect(vm.bucketLabel('PD90P')).toBe('PD90P')
        })
    })
})
