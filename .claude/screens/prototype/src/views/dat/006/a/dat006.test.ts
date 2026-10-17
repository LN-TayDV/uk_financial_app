import {describe, it, expect} from 'vitest'
import * as vm from './dat006.vm'

describe('DAT006a VM — Bulk Import', () => {
    it('formatDate returns empty for empty string', () => {
        expect(vm.formatDate('')).toBe('')
    })

    it('formatDate formats ISO date to vi-VN', () => {
        const result = vm.formatDate('2026-09-15T10:00:00Z')
        expect(result).toContain('2026')
        expect(result).toContain('09')
    })

    it('statusColor returns green for OK', () => {
        expect(vm.statusColor('OK')).toBe('green')
    })

    it('statusColor returns red for ERROR', () => {
        expect(vm.statusColor('ERROR')).toBe('red')
    })

    it('statusColor returns gray for SKIP', () => {
        expect(vm.statusColor('SKIP')).toBe('gray')
    })

    it('statusColor returns yellow for GAP', () => {
        expect(vm.statusColor('GAP')).toBe('yellow')
    })

    it('batchStatusColor returns green for SUCCESS', () => {
        expect(vm.batchStatusColor('SUCCESS')).toBe('green')
    })

    it('batchStatusColor returns yellow for PARTIAL', () => {
        expect(vm.batchStatusColor('PARTIAL')).toBe('yellow')
    })

    it('batchStatusColor returns red for FAILED', () => {
        expect(vm.batchStatusColor('FAILED')).toBe('red')
    })

    it('statusIcon returns ✅ for OK', () => {
        expect(vm.statusIcon('OK')).toBe('✅')
    })

    it('statusIcon returns 🔴 for ERROR', () => {
        expect(vm.statusIcon('ERROR')).toBe('🔴')
    })

    it('batchStatusIcon returns ✅ for SUCCESS', () => {
        expect(vm.batchStatusIcon('SUCCESS')).toBe('✅')
    })

    it('grains has M, Q, Y', () => {
        expect(vm.grains).toEqual(['M', 'Q', 'Y'])
    })

    it('BulkImportService.getHistory returns 3 batches', () => {
        expect(vm.BulkImportService.getHistory()).toHaveLength(3)
    })

    it('BulkImportService.getBatchDetail returns rows for b-001', () => {
        const detail = vm.BulkImportService.getBatchDetail('b-001')
        expect(detail.rows).toHaveLength(8)
    })

    it('BulkImportService.getBatchDetail returns empty for unknown', () => {
        const detail = vm.BulkImportService.getBatchDetail('unknown')
        expect(detail.rows).toHaveLength(0)
    })

    it('selectBatch sets selectedBatch', () => {
        vm.selectBatch({batchId: 'b-001'} as any)
        expect(vm.selectedBatch.value).not.toBeNull()
        expect(vm.selectedBatch.value?.rows).toHaveLength(8)
    })
})