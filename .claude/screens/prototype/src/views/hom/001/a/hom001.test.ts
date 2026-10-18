import {describe, it, expect} from 'vitest'
import * as vm from './hom001.vm'

describe('HOM001a VM — Financial Decision Center', () => {
    it('kpiCards has 6 entries per SPEC', () => {
        expect(vm.kpiCards.value).toHaveLength(6)
    })

    it('kpiCards have correct variants', () => {
        const variants = vm.kpiCards.value.map(k => k.variant)
        expect(variants).toContain('success')
        expect(variants).toContain('warning')
        expect(variants).toContain('info')
        expect(variants).toContain('primary')
        expect(variants).toContain('neutral')
    })

    it('quarterlyMetrics has 5 entries (4 actual + 1 forecast)', () => {
        expect(vm.quarterlyMetrics.value).toHaveLength(5)
        const forecast = vm.quarterlyMetrics.value.find(m => m.isForecast)
        expect(forecast).toBeDefined()
        expect(forecast?.isForecast).toBe(true)
    })

    it('current period is marked correctly', () => {
        const current = vm.quarterlyMetrics.value.find(m => m.isCurrent)
        expect(current).toBeDefined()
        expect(current?.period).toBe('2026-Q3')
    })

    it('alerts has 2 entries (cash shortfall + covenant)', () => {
        expect(vm.alerts.value).toHaveLength(2)
        const critical = vm.alerts.value.find(a => a.severity === 'critical')
        const warn = vm.alerts.value.find(a => a.severity === 'warn')
        expect(critical).toBeDefined()
        expect(warn).toBeDefined()
    })

    it('shortcuts has 8 entries', () => {
        expect(vm.shortcuts.value).toHaveLength(8)
    })

    it('chart points are generated', () => {
        expect(vm.portfolioPoints.value).toBeTruthy()
        expect(vm.benchmarkPoints.value).toBeTruthy()
        expect(vm.portfolioPoints.value).toContain(',')
        expect(vm.benchmarkPoints.value).toContain(',')
    })

    it('formatCashAmount formats correctly', () => {
        expect(vm.formatCashAmount(154.23)).toBe('154.2 B')
        expect(vm.formatCashAmount(1200)).toBe('1.20 T')
        expect(vm.formatCashAmount(89.5)).toBe('89.5 B')
    })
})