import {describe, it, expect} from 'vitest'
import * as vm from './pfl002.vm'

describe('PFL002a VM — Portfolio Detail', () => {
    it('fmtMoney formats billions with Tỷ', () => {
        expect(vm.fmtMoney(150000000000)).toContain('Tỷ')
        expect(vm.fmtMoney(57500000000)).toContain('Tỷ')
    })

    it('fmtMoney formats millions with triệu', () => {
        expect(vm.fmtMoney(5000000)).toContain('triệu')
    })

    it('fmtMoney formats thousands', () => {
        expect(vm.fmtMoney(1500)).toContain('nghìn')
    })

    it('formatQuantity formats with locale', () => {
        expect(vm.formatQuantity(1000)).toBe('1.000')
        expect(vm.formatQuantity(0)).toBe('0')
    })

    it('positionGainPct computes gain percentage', () => {
        const pos = {symbol: 'VCB', quantity: 1000, avgCost: 50000, currentPrice: 57500, unrealizedGain: 7500000000} as any
        const pct = vm.positionGainPct(pos)
        expect(pct).toBeCloseTo(15, 0)
    })

    it('positionGainPct returns 0 when costBasis is 0', () => {
        const pos = {symbol: 'X', quantity: 0, avgCost: 0, currentPrice: 100, unrealizedGain: 0} as any
        expect(vm.positionGainPct(pos)).toBe(0)
    })

    it('addPosition appends to livePositions', () => {
        const before = vm.livePositions.value.length
        vm.addPosition({symbol: 'TESTSYM', name: 'Test', quantity: 1, avgCost: 100, currentPrice: 100, marketValue: 100, unrealizedGain: 0, weight: 0, dayPct: 0, sector: 'X'} as any)
        expect(vm.livePositions.value.length).toBe(before + 1)
        expect(vm.livePositions.value[vm.livePositions.value.length - 1].symbol).toBe('TESTSYM')
    })

    it('deletePosition removes by symbol', () => {
        const before = vm.livePositions.value.length
        vm.deletePosition('TESTSYM')
        expect(vm.livePositions.value.length).toBe(before - 1)
        expect(vm.livePositions.value.find(p => p.symbol === 'TESTSYM')).toBeUndefined()
    })

    it('setTab updates activeTab', () => {
        vm.setTab('positions')
        expect(vm.activeTab.value).toBe('positions')
    })

    it('setPeriod updates activePeriod', () => {
        vm.setPeriod('3y')
        expect(vm.activePeriod.value).toBe('3y')
    })
})