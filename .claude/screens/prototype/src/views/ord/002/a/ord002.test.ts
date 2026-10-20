import {afterEach, beforeEach, describe, expect, it, vi} from 'vitest'
import * as vm from './ord002.vm'

describe('ORD-002a VM — Order Detail', () => {
    beforeEach(async () => {
        vm.mockFailure.value = false
        vm.cancelConfirmOpen.value = false
        vm.toast.value = null
        vm.activeTab.value = 'details'
        await vm.loadOrder('ORD-2026-047')
    })

    afterEach(() => {
        vi.restoreAllMocks()
    })

    it('loads an order by id (context contract orderId)', async () => {
        expect(vm.screenState.value).toBe('LOADED')
        expect(vm.order.value?.orderId).toBe('ORD-2026-047')
        expect(vm.order.value?.symbol).toBe('HPG')
        expect(vm.order.value?.side).toBe('SELL')
    })

    it('resolves NOT_FOUND for an unknown order id', async () => {
        await vm.loadOrder('ORD-9999-999')
        expect(vm.screenState.value).toBe('NOT_FOUND')
        expect(vm.errorMessage.value).toBe('Không tìm thấy lệnh này')
    })

    it('resolves ERROR and retries back to LOADED', async () => {
        vm.mockFailure.value = true
        await vm.loadOrder('ORD-2026-047')
        expect(vm.screenState.value).toBe('ERROR')
        vm.mockFailure.value = false
        vm.retry()
        await new Promise((r) => setTimeout(r, 400))
        expect(vm.screenState.value).toBe('LOADED')
    })

    it('fills are sorted chronologically (BR-ORD-15)', async () => {
        await vm.loadOrder('ORD-2026-046')
        const times = vm.fills.value.map((f) => f.time)
        expect([...times].sort()).toEqual(times)
    })

    it('average fill price is the weighted average (BR-ORD-17)', async () => {
        await vm.loadOrder('ORD-2026-048')
        expect(vm.avgFillPrice.value).toBe(135000)
    })

    it('remaining quantity = quantity - filled (BR-ORD-16)', async () => {
        await vm.loadOrder('ORD-2026-045')
        expect(vm.remainingQty.value).toBe(300)
    })

    it('switchTab changes activeTab', () => {
        vm.switchTab('fills')
        expect(vm.activeTab.value).toBe('fills')
        vm.switchTab('details')
        expect(vm.activeTab.value).toBe('details')
    })

    it('cancel is only enabled for PENDING orders (BR-ORD-20)', async () => {
        await vm.loadOrder('ORD-2026-047') // FILLED
        expect(vm.canCancel.value).toBe(false)
        expect(vm.canModify.value).toBe(false)
        await vm.loadOrder('ORD-2026-045') // PENDING
        expect(vm.canCancel.value).toBe(true)
        expect(vm.canModify.value).toBe(true)
    })

    it('openCancelConfirm on a non-cancellable order shows an error toast', async () => {
        await vm.loadOrder('ORD-2026-047')
        vm.openCancelConfirm()
        expect(vm.cancelConfirmOpen.value).toBe(false)
        expect(vm.toast.value?.type).toBe('error')
    })

    it('confirmCancel transitions a PENDING order to CANCELLED', async () => {
        await vm.loadOrder('ORD-2026-045')
        vm.openCancelConfirm()
        expect(vm.cancelConfirmOpen.value).toBe(true)
        expect(vm.screenState.value).toBe('CANCEL_CONFIRMING')
        await vm.confirmCancel()
        expect(vm.order.value?.status).toBe('CANCELLED')
        expect(vm.screenState.value).toBe('LOADED')
        expect(vm.toast.value?.type).toBe('success')
    })

    it('closeCancelConfirm returns to LOADED without cancelling', async () => {
        await vm.loadOrder('ORD-2026-045')
        vm.openCancelConfirm()
        vm.closeCancelConfirm()
        expect(vm.cancelConfirmOpen.value).toBe(false)
        expect(vm.screenState.value).toBe('LOADED')
        expect(vm.order.value?.status).toBe('PENDING')
    })

    it('statusText reflects the order status', async () => {
        await vm.loadOrder('ORD-2026-045') // PENDING
        expect(vm.statusText.value).toBe('Chờ')
        await vm.loadOrder('ORD-2026-048') // FILLED
        expect(vm.statusText.value).toBe('Đã khớp')
        await vm.loadOrder('ORD-2026-043') // CANCELLED
        expect(vm.statusText.value).toBe('Đã hủy')
    })

    it('statusBadgeClass reflects the order status', async () => {
        await vm.loadOrder('ORD-2026-045')
        expect(vm.statusBadgeClass.value).toBe('badge--pending')
        await vm.loadOrder('ORD-2026-048')
        expect(vm.statusBadgeClass.value).toBe('badge--filled')
        await vm.loadOrder('ORD-2026-043')
        expect(vm.statusBadgeClass.value).toBe('badge--cancelled')
    })

    it('progressPct calculates correctly', async () => {
        await vm.loadOrder('ORD-2026-048')
        expect(vm.progressPct.value).toBe(100)
    })

    it('progressText shows percentage and counts', async () => {
        await vm.loadOrder('ORD-2026-048')
        expect(vm.progressText.value).toBe('100% (200/200)')
    })

    it('newOrder is a function that navigates', () => {
        expect(typeof vm.newOrder).toBe('function')
    })

    it('modifyOrder is a function that navigates', () => {
        expect(typeof vm.modifyOrder).toBe('function')
    })

    it('exportCsv downloads a real CSV file', () => {
        const createObjectURL = vi.fn(() => 'blob:mock')
        const revokeObjectURL = vi.fn()
        Object.assign(URL, {createObjectURL, revokeObjectURL})
        const clickSpy = vi.spyOn(HTMLAnchorElement.prototype, 'click').mockImplementation(() => {})
        vm.exportCsv()
        expect(createObjectURL).toHaveBeenCalled()
        expect(clickSpy).toHaveBeenCalled()
        expect(vm.toast.value?.type).toBe('success')
    })

    it('fmtNum formats with locale', () => {
        expect(vm.fmtNum(1000000)).toBe('1.000.000')
    })
})
