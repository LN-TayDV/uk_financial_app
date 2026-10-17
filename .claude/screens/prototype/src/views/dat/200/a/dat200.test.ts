import {describe, it, expect} from 'vitest'
import * as vm from './dat200.vm'

describe('DAT200a VM — Metrics Explorer (FKB)', () => {
    it('domainOf extracts RISK from MTX-RISK-001', () => {
        expect(vm.domainOf('MTX-RISK-001')).toBe('RISK')
    })

    it('domainOf extracts CASH from MTX-CASH-006', () => {
        expect(vm.domainOf('MTX-CASH-006')).toBe('CASH')
    })

    it('domainOf returns em dash for unrecognized', () => {
        expect(vm.domainOf('UNKNOWN')).toBe('—')
    })

    it('csvEscape returns plain string when no special chars', () => {
        expect(vm.csvEscape('hello')).toBe('hello')
    })

    it('csvEscape wraps strings with commas in quotes', () => {
        expect(vm.csvEscape('hello, world')).toBe('"hello, world"')
    })

    it('csvEscape escapes internal quotes', () => {
        expect(vm.csvEscape('say "hi"')).toBe('"say ""hi"""')
    })

    it('csvEscape returns empty for null', () => {
        expect(vm.csvEscape(null as any)).toBe('')
    })

    it('csvEscape returns empty for undefined', () => {
        expect(vm.csvEscape(undefined as any)).toBe('')
    })

    it('badgeClass returns verified for VERIFIED', () => {
        expect(vm.badgeClass('VERIFIED')).toBe('badge--verified')
    })

    it('badgeClass returns pending for PENDING', () => {
        expect(vm.badgeClass('PENDING')).toBe('badge--pending')
    })

    it('badgeClass returns failed for FAILED', () => {
        expect(vm.badgeClass('FAILED')).toBe('badge--failed')
    })

    it('badgeClass returns unknown for other', () => {
        expect(vm.badgeClass('OTHER')).toBe('badge--unknown')
    })

    it('clearFilters resets all filter refs', () => {
        vm.searchText.value = 'test'
        vm.selectedDomain.value = 'RISK'
        vm.selectedUnit.value = 'VND'
        vm.selectedVerification.value = 'VERIFIED'
        vm.clearFilters()
        expect(vm.searchText.value).toBe('')
        expect(vm.selectedDomain.value).toBe('')
        expect(vm.selectedUnit.value).toBe('')
        expect(vm.selectedVerification.value).toBe('')
    })

    it('openDetail sets selectedMetricId', () => {
        vm.openDetail('MTX-RISK-001')
        expect(vm.selectedMetricId.value).toBe('MTX-RISK-001')
    })

    it('closeDetail clears selectedMetricId', () => {
        vm.selectedMetricId.value = 'MTX-RISK-001'
        vm.closeDetail()
        expect(vm.selectedMetricId.value).toBeNull()
    })
})