import {describe, it, expect, vi} from 'vitest'
import * as vm from './ord001.vm'

describe('ORD-001a VM — Order List', () => {
    it('viewDetail calls router.push with query params (not params)', () => {
        const router = {push: vi.fn()}
        const row = {id: 'ORD-2026-048'} as any
        vm.viewDetail(router, row)
        expect(router.push).toHaveBeenCalledWith({
            name: 'ORD002A',
            query: {id: 'ORD-2026-048'}
        })
    })

    it('openNewOrder calls router.push to ORD002B', () => {
        const router = {push: vi.fn()}
        vm.openNewOrder(router)
        expect(router.push).toHaveBeenCalledWith({name: 'ORD002B'})
    })

    it('orders contains sample data', () => {
        expect(vm.orders.value.length).toBeGreaterThan(0)
        expect(vm.orders.value[0].id).toBe('ORD-2026-048')
    })

    it('getStatusClass returns correct class', () => {
        expect(vm.getStatusClass('FILLED')).toBe('pill-green')
        expect(vm.getStatusClass('PENDING')).toBe('pill-amber')
        expect(vm.getStatusClass('CANCELLED')).toBe('pill-red')
        expect(vm.getStatusClass('UNKNOWN')).toBe('pill-gray')
    })

    it('displayType returns translated type', () => {
        expect(vm.displayType('BUY')).toBe('Mua')
        expect(vm.displayType('SELL')).toBe('Bán')
    })

    it('displayStatus returns translated status', () => {
        expect(vm.displayStatus('FILLED')).toBe('Đã khớp')
        expect(vm.displayStatus('PENDING')).toBe('Chờ khớp')
        expect(vm.displayStatus('CANCELLED')).toBe('Đã hủy')
    })

    it('fmtNum returns em dash for null/undefined', () => {
        expect(vm.fmtNum(null)).toBe('—')
        expect(vm.fmtNum(undefined)).toBe('—')
        expect(vm.fmtNum(1000)).toBe('1.000')
    })
})
