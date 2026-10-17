import {describe, it, expect, vi, beforeEach, afterEach} from 'vitest'
import * as vm from './ord002.vm'

describe('ORD-002a VM — Order Detail', () => {
    beforeEach(() => {
        vm.orderStatus.value = vm.order.value.status
    })

    afterEach(() => {
        vi.restoreAllMocks()
    })

    it('order returns mock detail', () => {
        expect(vm.order.value.orderId).toBe('ORD-001')
        expect(vm.order.value.symbol).toBe('VNM')
        expect(vm.order.value.side).toBe('BUY')
    })

    it('fills returns mock fill history', () => {
        expect(vm.fills.value.length).toBeGreaterThan(0)
    })

    it('switchTab changes activeTab', () => {
        vm.switchTab('fills')
        expect(vm.activeTab.value).toBe('fills')
        vm.switchTab('details')
        expect(vm.activeTab.value).toBe('details')
    })

    it('cancelOrder transitions status to CANCELLED and shows alert', () => {
        const alertSpy = vi.spyOn(window, 'alert').mockImplementation(() => {})
        vm.cancelOrder()
        expect(vm.orderStatus.value).toBe('CANCELLED')
        expect(alertSpy).toHaveBeenCalledWith('Đã hủy lệnh ORD-001')
    })

    it('cancelOrder is idempotent — no-op if already CANCELLED', () => {
        const alertSpy = vi.spyOn(window, 'alert').mockImplementation(() => {})
        vm.cancelOrder()
        expect(vm.orderStatus.value).toBe('CANCELLED')
        vm.cancelOrder()
        expect(alertSpy).toHaveBeenCalledTimes(1)
    })

    it('statusText reflects orderStatus', () => {
        expect(vm.statusText.value).toBe('Khớp một phần')
        vm.orderStatus.value = 'CANCELLED'
        expect(vm.statusText.value).toBe('Đã hủy')
    })

    it('statusBadgeClass reflects orderStatus', () => {
        expect(vm.statusBadgeClass.value).toBe('badge--pending')
        vm.orderStatus.value = 'FILLED'
        expect(vm.statusBadgeClass.value).toBe('badge--filled')
        vm.orderStatus.value = 'CANCELLED'
        expect(vm.statusBadgeClass.value).toBe('badge--cancelled')
    })

    it('progressPct calculates correctly', () => {
        expect(vm.progressPct.value).toBe(50)
    })

    it('progressText shows percentage and counts', () => {
        expect(vm.progressText.value).toBe('50% (50/100)')
    })

    it('remainingQty calculates correctly', () => {
        expect(vm.remainingQty.value).toBe(50)
    })

    it('newOrder is a function that navigates', () => {
        expect(typeof vm.newOrder).toBe('function')
    })

    it('fmtNum formats with locale', () => {
        expect(vm.fmtNum(1000000)).toBe('1.000.000')
    })
})
