import {describe, it, expect, beforeEach} from 'vitest'
import * as vm from './pfl002c.vm'

describe('PFL002c VM — Positions Tab (MOCK)', () => {
    beforeEach(async () => {
        vm.screenState.value = 'INITIAL'
        vm.positions.value = []
        vm.summary.value = null
        vm.filterSymbol.value = ''
        vm.filterGain.value = 'ALL'
        vm.sortBy.value = 'SYMBOL'
        vm.sortAsc.value = true
        vm.selectedPositionId.value = null
        vm.errorMessage.value = ''
        vm.addPositionModalOpen.value = false
        vm.editPositionModalOpen.value = false
        vm.deleteConfirmOpen.value = false
        vm.positionToDelete.value = null
        await vm.loadData('pf-001')
    })

    it('loads mock positions and computes summary', () => {
        expect(vm.screenState.value).toBe('LOADED')
        expect(vm.positions.value.length).toBeGreaterThan(0)
        expect(vm.summary.value).not.toBeNull()
        expect(vm.summary.value!.positionCount).toBe(vm.positions.value.length)
    })

    it('filters by symbol and gain/loss', () => {
        vm.filterSymbol.value = 'VNM'
        expect(vm.filteredPositions.value.every(p => p.securitySymbol.includes('VNM'))).toBe(true)
        vm.filterSymbol.value = ''
        vm.filterGain.value = 'GAIN'
        expect(vm.filteredPositions.value.every(p => p.unrealizedGain > 0)).toBe(true)
        vm.filterGain.value = 'LOSS'
        expect(vm.filteredPositions.value.every(p => p.unrealizedGain < 0)).toBe(true)
    })

    it('sorts positions and toggles direction', () => {
        vm.setSort('VALUE')
        expect(vm.sortBy.value).toBe('VALUE')
        const first = vm.sortedPositions.value[0]?.marketValue
        const last = vm.sortedPositions.value[vm.sortedPositions.value.length - 1]?.marketValue
        expect(first).toBeLessThanOrEqual(last as number)
        vm.setSort('VALUE')
        expect(vm.sortAsc.value).toBe(false)
    })

    it('selects and edits/deletes positions', () => {
        const id = vm.positions.value[0].id
        vm.selectPosition(id)
        expect(vm.selectedPositionId.value).toBe(id)
        expect(vm.screenState.value).toBe('SELECTED')

        vm.editPosition(id)
        expect(vm.editPositionModalOpen.value).toBe(true)
        vm.editForm.securityName = 'Edited Name'
        vm.saveEditPosition()
        expect(vm.positions.value.find(p => p.id === id)?.securityName).toBe('Edited Name')
        expect(vm.editPositionModalOpen.value).toBe(false)

        vm.deletePosition(id)
        expect(vm.deleteConfirmOpen.value).toBe(true)
        vm.confirmDeletePosition()
        expect(vm.positions.value.find(p => p.id === id)).toBeUndefined()
    })

    it('adds position via saveAddPosition', () => {
        const before = vm.positions.value.length
        vm.saveAddPosition('AAA', 'AAA Corp', 10, 1000, 1200, 'Tech')
        expect(vm.positions.value.length).toBe(before + 1)
        const added = vm.positions.value.find(p => p.securitySymbol === 'AAA')
        expect(added?.marketValue).toBe(12000)
        expect(vm.addPositionModalOpen.value).toBe(false)
    })

    it('formats VND and percent', () => {
        expect(vm.formatVND(1000)).toContain('1.000')
        expect(vm.formatPct(1.234)).toBe('+1.23%')
        expect(vm.gainColorClass(1)).toBe('gain--positive')
        expect(vm.gainColorClass(-1)).toBe('gain--negative')
    })
})
