import {describe, it, expect} from 'vitest'
import * as vm from './gov001.vm'

describe('GOV001a VM — Reporting Period Governance', () => {
    it('fmtMoney formats billions as Tỷ', () => {
        expect(vm.fmtMoney(1_500_000_000)).toContain('Tỷ')
    })

    it('fmtMoney formats millions as M', () => {
        expect(vm.fmtMoney(5_000_000)).toContain('M')
    })

    it('fmtMoney formats small with locale', () => {
        expect(vm.fmtMoney(50000)).not.toContain('Tỷ')
    })

    it('periods has 5 entries', () => {
        expect(vm.periods.value).toHaveLength(5)
    })

    it('onLockPeriod sets selectedPeriod and shows modal', () => {
        vm.onLockPeriod('2024-Q4')
        expect(vm.selectedPeriod.value).toBe('2024-Q4')
        expect(vm.showLockModal.value).toBe(true)
    })

    it('onUnlockPeriod sets selectedPeriod and shows modal', () => {
        vm.onUnlockPeriod('2024-Q3')
        expect(vm.selectedPeriod.value).toBe('2024-Q3')
        expect(vm.showUnlockModal.value).toBe(true)
    })

    it('confirmLock sets period locked to true', () => {
        vm.selectedPeriod.value = '2024-Q4'
        vm.confirmLock()
        const p = vm.periods.value.find(x => x.id === '2024-Q4')
        expect(p?.locked).toBe(true)
        expect(vm.showLockModal.value).toBe(false)
    })

    it('confirmUnlock requires unlockReason', () => {
        vm.selectedPeriod.value = '2024-Q3'
        vm.unlockReason.value = ''
        vm.confirmUnlock()
        const p = vm.periods.value.find(x => x.id === '2024-Q3')
        expect(p?.locked).toBe(true)
    })

    it('confirmUnlock unlocks when reason provided', () => {
        vm.selectedPeriod.value = '2024-Q3'
        vm.unlockReason.value = 'Test reason'
        vm.confirmUnlock()
        const p = vm.periods.value.find(x => x.id === '2024-Q3')
        expect(p?.locked).toBe(false)
        expect(vm.unlockReason.value).toBe('')
    })
})