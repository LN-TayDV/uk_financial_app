import {describe, it, expect, vi, beforeEach, afterEach} from 'vitest'
import * as vm from './acc102.vm'

describe('ACC-102a VM — Transaction Detail', () => {
    beforeEach(() => {
        vm.error.value = false
    })

    afterEach(() => {
        vi.restoreAllMocks()
    })

    it('tx returns transaction detail', () => {
        expect(vm.tx.value.transactionId).toBe('GD-001')
        expect(vm.tx.value.accountNumber).toBe('1234567890')
        expect(vm.tx.value.amount).toBe(50000000)
    })

    it('typeText returns translated type', () => {
        expect(vm.typeText.value).toBe('Nạp tiền')
    })

    it('statusText returns translated status', () => {
        expect(vm.statusText.value).toBe('Hoàn tất')
    })

    it('typeBadgeClass returns correct class', () => {
        expect(vm.typeBadgeClass.value).toBe('badge--deposit')
    })

    it('statusBadgeClass returns correct class for COMPLETED', () => {
        expect(vm.statusBadgeClass.value).toBe('badge--completed')
    })

    it('sign returns + for DEPOSIT', () => {
        expect(vm.sign.value).toBe('+')
    })

    it('reconciled is true when balanceBefore + netAmount === balanceAfter', () => {
        expect(vm.reconciled.value).toBe(true)
        // 138500000 + 50000000 === 188500000
    })

    it('timelineSteps has 3 steps', () => {
        expect(vm.timelineSteps.value.length).toBe(3)
        expect(vm.timelineSteps.value[0].done).toBe(true)
    })

    it('durationText returns formatted duration', () => {
        expect(vm.durationText.value).toContain('phút')
    })

    it('paymentMethodText returns translated method', () => {
        expect(vm.paymentMethodText.value).toBe('Chuyển khoản')
    })

    it('fmtNum formats with locale', () => {
        expect(vm.fmtNum(1000000)).toBe('1.000.000')
    })

    it('fmtMoney appends VND', () => {
        expect(vm.fmtMoney(50000)).toBe('50.000 VND')
    })

    it('fmtDateTime formats ISO correctly', () => {
        expect(vm.fmtDateTime('2026-06-30T08:00:00Z')).toBe('30/06/2026 08:00:00')
    })

    it('formatDuration returns minutes for short durations', () => {
        expect(vm.formatDuration('2026-06-30T08:00:00Z', '2026-06-30T08:30:00Z')).toBe('30 phút')
    })

    it('formatDuration returns hours for long durations', () => {
        expect(vm.formatDuration('2026-06-30T08:00:00Z', '2026-06-30T10:15:00Z')).toBe('2 giờ 15 phút')
    })

    it('retry sets error to false', () => {
        vm.error.value = true
        vm.retry()
        expect(vm.error.value).toBe(false)
    })
})
