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

    it('zScoreZone returns warning when 1.2 <= Z < 2.9', () => {
        vm.currentZScore.value = 2.0
        expect(vm.zScoreZone.value).toBe('warning')
    })

    it('zScoreZone returns danger when Z < 1.2', () => {
        vm.currentZScore.value = 0.8
        expect(vm.zScoreZone.value).toBe('danger')
    })

    it('setActiveTab updates activeTab', () => {
        vm.setActiveTab('history')
        expect(vm.activeTab.value).toBe('history')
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
})