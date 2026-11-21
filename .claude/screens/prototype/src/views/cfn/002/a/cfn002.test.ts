import {describe, it, expect} from 'vitest'
import * as vm from './cfn002.vm'

describe('CFN002a VM — Z-Score', () => {
    it('fmtNum formats with given decimals', () => {
        expect(vm.fmtNum(3.42)).toBe('3.42')
        expect(vm.fmtNum(3.42, 3)).toBe('3.420')
        expect(vm.fmtNum(100, 0)).toBe('100')
    })

    it('zScoreZone returns safe when Z >= 2.9', () => {
        vm.currentZScore.value = 3.5
        expect(vm.zScoreZone.value).toBe('safe')
    })

    it('zScoreZone returns warning/grey when 1.81 <= Z < 2.99', () => {
        vm.currentZScore.value = 2.0
        expect(vm.zScoreZone.value).toBe('grey')
    })

    it('zScoreZone returns danger when Z < 1.2', () => {
        vm.currentZScore.value = 0.8
        expect(vm.zScoreZone.value).toBe('danger')
    })

    it('setActiveTab updates activeTab to zscore', () => {
        vm.setActiveTab('zscore')
        expect(vm.activeTab.value).toBe('zscore')
    })

    it('setActiveTab updates activeTab to covenant', () => {
        vm.setActiveTab('covenant')
        expect(vm.activeTab.value).toBe('covenant')
    })

    it('zScoreHistory has 5 entries', () => {
        expect(vm.zScoreHistory.value).toHaveLength(5)
    })

    it('zComponents has 5 entries', () => {
        expect(vm.zComponents.value).toHaveLength(5)
    })

    it('debtMetrics has expected keys', () => {
        expect(vm.debtMetrics.value).toHaveProperty('icr')
        expect(vm.debtMetrics.value).toHaveProperty('debtEbitda')
        expect(vm.debtMetrics.value).toHaveProperty('dscr')
        expect(vm.debtMetrics.value).toHaveProperty('netDebtEbitda')
    })

    it('thresholds has expected keys', () => {
        expect(vm.thresholds.value).toHaveProperty('icr')
        expect(vm.thresholds.value).toHaveProperty('debtEbitda')
        expect(vm.thresholds.value).toHaveProperty('dscr')
        expect(vm.thresholds.value).toHaveProperty('netDebtEbitda')
    })

    it('loadData sets LOADING then LOADED', async () => {
        expect(vm.screenState.value).toBe('INITIAL')
        await vm.loadData()
        expect(vm.screenState.value).toBe('LOADED')
    })

    it('setError sets ERROR state', () => {
        vm.setError('Lỗi kết nối')
        expect(vm.screenState.value).toBe('ERROR')
        expect(vm.errorMessage.value).toBe('Lỗi kết nối')
    })

    it('setEmpty sets EMPTY state', () => {
        vm.setEmpty()
        expect(vm.screenState.value).toBe('EMPTY')
    })

    it('showToastMsg sets toast state', () => {
        vm.showToastMsg('Thông báo kiểm tra', 'info')
        expect(vm.showToast.value).toBe(true)
        expect(vm.toastMessage.value).toBe('Thông báo kiểm tra')
        expect(vm.toastType.value).toBe('info')
    })

    it('gaugePointerLeft maps Z=0 to 0% and Z=4 to 100%', () => {
        vm.currentZScore.value = 0
        expect(vm.gaugePointerLeft.value).toBe('0%')
        vm.currentZScore.value = 4
        expect(vm.gaugePointerLeft.value).toBe('100%')
        vm.currentZScore.value = 2
        expect(vm.gaugePointerLeft.value).toBe('50%')
    })

    it('zoneText returns correct Vietnamese zone label', () => {
        vm.currentZScore.value = 3.5
        expect(vm.zoneText.value).toBe('Vùng An toàn')
        vm.currentZScore.value = 2.0
        expect(vm.zoneText.value).toBe('Vùng Cảnh báo')
        vm.currentZScore.value = 0.8
        expect(vm.zoneText.value).toBe('Vùng Nguy hiểm')
    })

    it('zoneClass maps Z to CSS zone class', () => {
        expect(vm.zoneClass(3.0)).toBe('zone--safe')
        expect(vm.zoneClass(2.0)).toBe('zone--grey')
        expect(vm.zoneClass(1.0)).toBe('zone--danger')
    })

    it('zoneBadgeClass maps Z to CSS badge class', () => {
        expect(vm.zoneBadgeClass(3.0)).toBe('zone-badge--safe')
        expect(vm.zoneBadgeClass(2.0)).toBe('zone-badge--grey')
        expect(vm.zoneBadgeClass(1.0)).toBe('zone-badge--danger')
    })

    it('zoneShortText returns short zone text', () => {
        expect(vm.zoneShortText(3.0)).toBe('SAFE')
        expect(vm.zoneShortText(2.0)).toBe('GREY')
        expect(vm.zoneShortText(1.0)).toBe('DISTRESS')
    })

    it('i18n keys CFN002_N are present', () => {
        expect(vm.i18n.vi.CFN002_1).toBe('Đánh giá Sức khỏe Tài chính (Z-Score)')
        expect(vm.i18n.en.CFN002_1).toBe('Financial Health Assessment (Z-Score)')
        expect(vm.i18n.vi.CFN002_3).toBe('Dư địa covenant')
        expect(vm.i18n.en.CFN002_3).toBe('Covenant headroom')
    })
})
