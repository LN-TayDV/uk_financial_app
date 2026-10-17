import {describe, it, expect} from 'vitest'
import * as vm from './apa101.vm'

describe('APA101a VM — Partner Management', () => {
    it('formatVND formats trillions as nghìn tỷ', () => {
        expect(vm.formatVND(1_000_000_000_000)).toContain('nghìn tỷ')
    })

    it('formatVND formats billions as tỷ', () => {
        expect(vm.formatVND(1_500_000_000)).toContain('tỷ')
    })

    it('formatVND formats millions as triệu', () => {
        expect(vm.formatVND(500_000)).toContain('triệu')
    })

    it('formatVND formats small amounts with đ', () => {
        expect(vm.formatVND(50000)).toContain('đ')
    })

    it('partnerTypeLabel returns CUSTOMER label for CUSTOMER', () => {
        expect(vm.partnerTypeLabel('CUSTOMER')).toBe('Khách hàng')
    })

    it('partnerTypeLabel returns SUPPLIER label for SUPPLIER', () => {
        expect(vm.partnerTypeLabel('SUPPLIER')).toBe('Nhà cung cấp')
    })

    it('partnerTypeColor returns blue for CUSTOMER', () => {
        expect(vm.partnerTypeColor('CUSTOMER')).toBe('blue')
    })

    it('partnerTypeColor returns purple for SUPPLIER', () => {
        expect(vm.partnerTypeColor('SUPPLIER')).toBe('purple')
    })

    it('setTab updates activeTab', () => {
        vm.setTab('AGING_STANDARD')
        expect(vm.activeTab.value).toBe('AGING_STANDARD')
    })
})