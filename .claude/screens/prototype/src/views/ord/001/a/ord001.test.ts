import {describe, it, expect, vi, beforeEach, afterEach} from 'vitest'
import * as vm from './ord001.vm'

describe('ORD-001a VM — Order List', () => {
    beforeEach(() => {
        vm.mockFailure.value = false
        vm.statusFilter.value = ''
        vm.searchInput.value = ''
    })

    afterEach(() => {
        vi.restoreAllMocks()
    })

    it('viewDetail calls router.push with query params (not params)', () => {
        const router = {push: vi.fn()}
        const row = {id: 'ORD-2026-048'} as any
        vm.viewDetail(router, row)
        expect(router.push).toHaveBeenCalledWith({
            name: 'ORD002A',
            query: {orderId: 'ORD-2026-048'}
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

    it('loadOrders resolves LOADED with the seeded orders', async () => {
        await vm.loadOrders()
        expect(vm.screenState.value).toBe('LOADED')
        expect(vm.filteredOrders.value.length).toBe(vm.orders.value.length)
    })

    it('statusFilter actually filters the table rows', async () => {
        vm.statusFilter.value = 'PENDING'
        await vm.loadOrders()
        expect(vm.filteredOrders.value.length).toBeGreaterThan(0)
        expect(vm.filteredOrders.value.every((o) => o.status === 'PENDING')).toBe(true)
    })

    it('searchInput filters by order id and by ticker', async () => {
        vm.searchInput.value = 'ORD-2026-045'
        await vm.loadOrders()
        expect(vm.filteredOrders.value.map((o) => o.id)).toEqual(['ORD-2026-045'])
        vm.searchInput.value = 'vnm'
        await vm.loadOrders()
        expect(vm.filteredOrders.value.map((o) => o.ticker)).toEqual(['VNM'])
    })

    it('loadOrders resolves EMPTY when the filter matches nothing', async () => {
        vm.statusFilter.value = 'CANCELLED'
        await vm.loadOrders()
        expect(vm.screenState.value).toBe('EMPTY')
    })

    it('loadOrders resolves ERROR and retry goes back to LOADED', async () => {
        vm.mockFailure.value = true
        await vm.loadOrders()
        expect(vm.screenState.value).toBe('ERROR')
        expect(vm.errorMessage.value).toBe('Đã xảy ra lỗi khi tải lệnh')
        vm.mockFailure.value = false
        vm.retryLoad()
        await new Promise((r) => setTimeout(r, 400))
        expect(vm.screenState.value).toBe('LOADED')
    })

    it('clearFilters resets the filters and reloads', async () => {
        vm.statusFilter.value = 'PENDING'
        vm.searchInput.value = 'zzz'
        await vm.loadOrders()
        vm.clearFilters()
        expect(vm.statusFilter.value).toBe('')
        expect(vm.searchInput.value).toBe('')
    })

    it('cancelOrder only cancels PENDING orders (BR-ORD-20)', () => {
        const pending = vm.orders.value.find((o) => o.status === 'PENDING')!
        const filled = vm.orders.value.find((o) => o.status === 'FILLED')!

        const rejected = vm.cancelOrder(filled.id)
        expect(rejected.ok).toBe(false)
        expect(filled.status).toBe('FILLED')

        const accepted = vm.cancelOrder(pending.id)
        expect(accepted.ok).toBe(true)
        expect(pending.status).toBe('CANCELLED')
        expect(accepted.message).toBe('Đã hủy lệnh')
    })

    it('exportCsv downloads a real CSV file', () => {
        const createObjectURL = vi.fn(() => 'blob:mock')
        const revokeObjectURL = vi.fn()
        Object.assign(URL, {createObjectURL, revokeObjectURL})
        const clickSpy = vi.spyOn(HTMLAnchorElement.prototype, 'click').mockImplementation(() => {})
        vm.exportCsv()
        expect(createObjectURL).toHaveBeenCalled()
        expect(clickSpy).toHaveBeenCalled()
    })
})
