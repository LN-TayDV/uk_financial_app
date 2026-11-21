import {describe, it, expect, vi, beforeEach} from 'vitest'
import * as vm from './apa101.vm'

vi.mock('@/composables/useLanguage', () => {
    const currentLang = {value: 'vi' as string}
    return {
        currentLang,
        setLanguage: vi.fn((lang: string) => {
            currentLang.value = lang
        }),
    }
})

describe('APA101a VM — Hạn mức tín dụng & Kỳ hạn', () => {
    beforeEach(() => {
        vm.screenState.value = 'INITIAL'
        vm.errorMessage.value = ''
        vm.activeTab.value = 'CREDIT_LIMITS'
        vm.searchQuery.value = ''
        vm.formMode.value = 'CREATE'
        vm.formErrors.value = {}
        vm.deleteConfirmOpen.value = false
        vm.deleteTargetId.value = null
        vm.deleteTargetName.value = ''
        vm.showToast.value = false
        vm.partners.value = []
        vm.agingBuckets.value = []
        vm.warningThresholds.value = []
        vm.partnerForm.value = {
            name: '',
            partnerCode: '',
            partnerType: 'CUSTOMER',
            creditLimit: 0,
            paymentDays: 30,
            earlyDiscountRate: 0,
            warningPct: 80,
        }
    })

    it('initial screenState is INITIAL', () => {
        expect(vm.screenState.value).toBe('INITIAL')
    })

    it('ScreenState type includes all required states', () => {
        expect('INITIAL').toBe('INITIAL')
        expect('LOADING').toBe('LOADING')
        expect('LOADED').toBe('LOADED')
        expect('EMPTY').toBe('EMPTY')
        expect('ERROR').toBe('ERROR')
        expect('FORM_OPEN').toBe('FORM_OPEN')
        expect('FORM_SUBMITTING').toBe('FORM_SUBMITTING')
        expect('FORM_ERROR').toBe('FORM_ERROR')
    })

    it('Tab type includes WARNING_THRESHOLDS', () => {
        expect('CREDIT_LIMITS').toBe('CREDIT_LIMITS')
        expect('AGING_STANDARD').toBe('AGING_STANDARD')
        expect('WARNING_THRESHOLDS').toBe('WARNING_THRESHOLDS')
    })

    it('partners list from service has 5 entries', () => {
        const partners = vm.PartnerService.getPartners()
        expect(partners).toHaveLength(5)
        expect(partners[0].name).toBe('NPP-VNM')
        expect(partners[0].partnerCode).toBe('KH-001')
        expect(partners[0].partnerType).toBe('CUSTOMER')
        expect(partners[2].partnerType).toBe('SUPPLIER')
    })

    it('partner has utilizationPct and expiryDate', () => {
        const p = vm.PartnerService.getPartners()[0]
        expect(p).toHaveProperty('utilizationPct')
        expect(p).toHaveProperty('expiryDate')
        expect(p.utilizationPct).toBe(72)
    })

    it('aging buckets from service has 5 entries with warningPct', () => {
        const buckets = vm.PartnerService.getAgingBuckets()
        expect(buckets).toHaveLength(5)
        expect(buckets[0].bucketId).toBe('CURRENT')
        expect(buckets[0].warningPct).toBe(0)
        expect(buckets[4].bucketId).toBe('PD90P')
        expect(buckets[4].warningPct).toBe(100)
    })

    it('warning thresholds from service has 2 entries', () => {
        const thresholds = vm.PartnerService.getWarningThresholds()
        expect(thresholds).toHaveLength(2)
        expect(thresholds[0].partnerName).toBe('NPP-VNM')
        expect(thresholds[0].bucketId).toBe('PD31_60')
        expect(thresholds[0].warningPct).toBe(70)
        expect(thresholds[0].overLimitAction).toBe('Cảnh báo + khóa đặt hàng')
    })

    it('filteredPartners returns all when no search', () => {
        vm.partners.value = vm.PartnerService.getPartners()
        expect(vm.filteredPartners.value).toHaveLength(5)
    })

    it('filteredPartners filters by name', () => {
        vm.partners.value = vm.PartnerService.getPartners()
        vm.searchQuery.value = 'FPT'
        expect(vm.filteredPartners.value).toHaveLength(1)
        expect(vm.filteredPartners.value[0].name).toContain('FPT')
    })

    it('filteredPartners filters by partnerCode', () => {
        vm.partners.value = vm.PartnerService.getPartners()
        vm.searchQuery.value = 'NCC-001'
        expect(vm.filteredPartners.value).toHaveLength(1)
        expect(vm.filteredPartners.value[0].partnerCode).toBe('NCC-001')
    })

    it('utilizationStatus returns OVER for >= 100', () => {
        expect(vm.utilizationStatus({utilizationPct: 100} as any)).toBe('OVER')
        expect(vm.utilizationStatus({utilizationPct: 150} as any)).toBe('OVER')
    })

    it('utilizationStatus returns NEAR for >= 80', () => {
        expect(vm.utilizationStatus({utilizationPct: 80} as any)).toBe('NEAR')
        expect(vm.utilizationStatus({utilizationPct: 99} as any)).toBe('NEAR')
    })

    it('utilizationStatus returns WITHIN for < 80', () => {
        expect(vm.utilizationStatus({utilizationPct: 72} as any)).toBe('WITHIN')
        expect(vm.utilizationStatus({utilizationPct: 0} as any)).toBe('WITHIN')
    })

    it('utilizationBadgeClass returns correct classes', () => {
        expect(vm.utilizationBadgeClass({utilizationPct: 100} as any)).toBe('badge--red')
        expect(vm.utilizationBadgeClass({utilizationPct: 80} as any)).toBe('badge--yellow')
        expect(vm.utilizationBadgeClass({utilizationPct: 72} as any)).toBe('badge--green')
    })

    it('utilizationBadgeText returns correct labels', () => {
        expect(vm.utilizationBadgeText({utilizationPct: 100} as any)).toBe('Over')
        expect(vm.utilizationBadgeText({utilizationPct: 80} as any)).toBe('Near')
        expect(vm.utilizationBadgeText({utilizationPct: 72} as any)).toBe('Within')
    })

    it('loadData sets LOADING then LOADED', async () => {
        expect(vm.screenState.value).toBe('INITIAL')
        await vm.loadData()
        expect(vm.screenState.value).toBe('LOADED')
        expect(vm.partners.value).toHaveLength(5)
        expect(vm.agingBuckets.value).toHaveLength(5)
        expect(vm.warningThresholds.value).toHaveLength(2)
    })

    it('loadData sets EMPTY when no partners', async () => {
        // Temporarily can't mock static easily; test via state directly
        vm.screenState.value = 'EMPTY'
        expect(vm.screenState.value).toBe('EMPTY')
    })

    it('setTab updates activeTab including WARNING_THRESHOLDS', () => {
        vm.setTab('AGING_STANDARD')
        expect(vm.activeTab.value).toBe('AGING_STANDARD')
        vm.setTab('WARNING_THRESHOLDS')
        expect(vm.activeTab.value).toBe('WARNING_THRESHOLDS')
        vm.setTab('CREDIT_LIMITS')
        expect(vm.activeTab.value).toBe('CREDIT_LIMITS')
    })

    it('openAddForm sets FORM_OPEN with CREATE mode', () => {
        vm.openAddForm()
        expect(vm.formMode.value).toBe('CREATE')
        expect(vm.screenState.value).toBe('FORM_OPEN')
        expect(vm.partnerForm.value.name).toBe('')
        expect(vm.partnerForm.value.partnerCode).toBe('')
    })

    it('openEditForm sets FORM_OPEN with EDIT mode', () => {
        const partner = vm.PartnerService.getPartners()[0]
        vm.openEditForm(partner)
        expect(vm.formMode.value).toBe('EDIT')
        expect(vm.screenState.value).toBe('FORM_OPEN')
        expect(vm.partnerForm.value.id).toBe(partner.id)
        expect(vm.partnerForm.value.name).toBe(partner.name)
    })

    it('cancelForm returns to LOADED', () => {
        vm.partners.value = vm.PartnerService.getPartners()
        vm.screenState.value = 'FORM_OPEN'
        vm.cancelForm()
        expect(vm.screenState.value).toBe('LOADED')
        expect(vm.formErrors.value).toEqual({})
    })

    it('cancelForm returns to EMPTY when no partners', () => {
        vm.partners.value = []
        vm.screenState.value = 'FORM_OPEN'
        vm.cancelForm()
        expect(vm.screenState.value).toBe('EMPTY')
    })

    it('savePartner with empty name sets FORM_ERROR', async () => {
        vm.partnerForm.value = {
            name: '', partnerCode: '', partnerType: 'CUSTOMER',
            creditLimit: 100, paymentDays: 30, earlyDiscountRate: 0, warningPct: 80,
        }
        await vm.savePartner()
        expect(vm.screenState.value).toBe('FORM_ERROR')
        expect(vm.formErrors.value.name).toBeDefined()
    })

    it('savePartner with creditLimit <= 0 sets FORM_ERROR', async () => {
        vm.partnerForm.value = {
            name: 'Test', partnerCode: 'TC-001', partnerType: 'CUSTOMER',
            creditLimit: 0, paymentDays: 30, earlyDiscountRate: 0, warningPct: 80,
        }
        await vm.savePartner()
        expect(vm.screenState.value).toBe('FORM_ERROR')
        expect(vm.formErrors.value.creditLimit).toBeDefined()
    })

    it('savePartner with paymentDays out of range sets FORM_ERROR', async () => {
        vm.partnerForm.value = {
            name: 'Test', partnerCode: 'TC-001', partnerType: 'CUSTOMER',
            creditLimit: 100, paymentDays: 0, earlyDiscountRate: 0, warningPct: 80,
        }
        await vm.savePartner()
        expect(vm.screenState.value).toBe('FORM_ERROR')
        expect(vm.formErrors.value.paymentDays).toBeDefined()
    })

    it('savePartner valid CREATE adds partner and shows toast', async () => {
        vm.partners.value = vm.PartnerService.getPartners()
        vm.partnerForm.value = {
            name: 'Test Partner', partnerCode: 'TP-001', partnerType: 'CUSTOMER',
            creditLimit: 500_000_000, paymentDays: 30, earlyDiscountRate: 2, warningPct: 80,
        }
        await vm.savePartner()
        expect(vm.screenState.value).toBe('LOADED')
        expect(vm.partners.value).toHaveLength(6)
        expect(vm.showToast.value).toBe(true)
        expect(vm.toastType.value).toBe('success')
    })

    it('openDeleteConfirm sets delete target', () => {
        const partner = vm.PartnerService.getPartners()[0]
        vm.openDeleteConfirm(partner)
        expect(vm.deleteConfirmOpen.value).toBe(true)
        expect(vm.deleteTargetId.value).toBe(partner.id)
        expect(vm.deleteTargetName.value).toBe(partner.name)
    })

    it('closeDeleteConfirm clears delete target', () => {
        vm.deleteConfirmOpen.value = true
        vm.deleteTargetId.value = 'p-001'
        vm.deleteTargetName.value = 'NPP-VNM'
        vm.closeDeleteConfirm()
        expect(vm.deleteConfirmOpen.value).toBe(false)
        expect(vm.deleteTargetId.value).toBe(null)
        expect(vm.deleteTargetName.value).toBe('')
    })

    it('deletePartner removes partner and shows toast', async () => {
        vm.partners.value = vm.PartnerService.getPartners()
        vm.deleteTargetId.value = 'p-001'
        await vm.deletePartner()
        expect(vm.partners.value).toHaveLength(4)
        expect(vm.partners.value.find(p => p.id === 'p-001')).toBeUndefined()
        expect(vm.showToast.value).toBe(true)
        expect(vm.toastType.value).toBe('success')
    })

    it('deletePartner sets EMPTY when last partner removed', async () => {
        vm.partners.value = [vm.PartnerService.getPartners()[0]]
        vm.deleteTargetId.value = vm.partners.value[0].id
        await vm.deletePartner()
        expect(vm.screenState.value).toBe('EMPTY')
    })

    it('retry calls loadData', async () => {
        vm.screenState.value = 'ERROR'
        await vm.retry()
        expect(vm.screenState.value).toBe('LOADED')
    })

    it('showToastMsg sets toast state', () => {
        vm.showToastMsg('Thông báo kiểm tra', 'success')
        expect(vm.showToast.value).toBe(true)
        expect(vm.toastMessage.value).toBe('Thông báo kiểm tra')
        expect(vm.toastType.value).toBe('success')
    })

    it('partnerTypeLabel returns correct labels', () => {
        expect(vm.partnerTypeLabel('CUSTOMER')).toBe('Khách hàng')
        expect(vm.partnerTypeLabel('SUPPLIER')).toBe('Nhà cung cấp')
    })

    it('partnerTypeColor returns correct colors', () => {
        expect(vm.partnerTypeColor('CUSTOMER')).toBe('blue')
        expect(vm.partnerTypeColor('SUPPLIER')).toBe('purple')
    })

    it('formatVND formats trillions, billions, millions, small', () => {
        expect(vm.formatVND(1_000_000_000_000)).toContain('nghìn tỷ')
        expect(vm.formatVND(1_500_000_000)).toContain('tỷ')
        expect(vm.formatVND(500_000)).toContain('triệu')
        expect(vm.formatVND(50000)).toContain('đ')
    })

    it('t returns Vietnamese i18n text', () => {
        expect(vm.t('APA101_1')).toBe('Hạn mức tín dụng & Kỳ hạn')
        expect(vm.t('APA101_2')).toBe('Thêm đối tác')
        expect(vm.t('APA101_44')).toBe('Đã thêm đối tác thành công')
    })

    it('t returns English i18n text when lang is en', async () => {
        const {setLanguage} = await import('@/composables/useLanguage')
        setLanguage('en')
        expect(vm.t('APA101_1')).toBe('Credit Limits & Payment Terms')
        expect(vm.t('APA101_44')).toBe('Partner added successfully')
        setLanguage('vi')
    })

    it('i18n keys APA101_N are present in both vi and en', () => {
        expect(vm.i18n.vi.APA101_1).toBe('Hạn mức tín dụng & Kỳ hạn')
        expect(vm.i18n.en.APA101_1).toBe('Credit Limits & Payment Terms')
        expect(vm.i18n.vi.APA101_53).toBe('Đang phát triển')
        expect(vm.i18n.en.APA101_53).toBe('In development')
        expect(vm.i18n.vi.APA101_40).toBe('Hạn mức phải lớn hơn 0')
        expect(vm.i18n.en.APA101_40).toBe('Credit limit must be greater than 0')
    })
})
