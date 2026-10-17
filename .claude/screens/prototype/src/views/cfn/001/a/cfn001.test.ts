import {describe, it, expect} from 'vitest'
import * as vm from './cfn001.vm'

describe('CFN001a VM — Dupont Analysis', () => {
    it('fmtMoney formats with VND', () => {
        expect(vm.fmtMoney(1000000)).toContain('VND')
    })

    it('fmtPct formats with %', () => {
        expect(vm.fmtPct(15.8)).toBe('15.8%')
        expect(vm.fmtPct(0)).toBe('0.0%')
    })

    it('setActiveTab updates activeTab', () => {
        vm.setActiveTab('table')
        expect(vm.activeTab.value).toBe('table')
    })

    it('kpiData has expected keys', () => {
        expect(vm.kpiData.value).toHaveProperty('roe')
        expect(vm.kpiData.value).toHaveProperty('roa')
        expect(vm.kpiData.value).toHaveProperty('profitMargin')
        expect(vm.kpiData.value).toHaveProperty('assetTurnover')
        expect(vm.kpiData.value).toHaveProperty('financialLeverage')
    })

    it('dupontData has 4 entries', () => {
        expect(vm.dupontData.value).toHaveLength(4)
    })

    it('metricsTable has 6 entries', () => {
        expect(vm.metricsTable.value).toHaveLength(6)
    })
})