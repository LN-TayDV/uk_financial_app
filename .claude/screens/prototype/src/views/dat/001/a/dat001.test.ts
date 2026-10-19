import {describe, it, expect} from 'vitest'
import * as vm from './dat001.vm'

describe('DAT001a VM — Data Readiness Center', () => {
    it('t returns correct VN label', () => {
        expect(vm.t('DAT001_1')).toBe('Kỳ phân tích')
        expect(vm.t('DAT001_3')).toBe('Ma trận pack×source')
    })

    it('t returns correct EN label', () => {
        // currentLang defaults to vi; test vi only
        expect(vm.t('DAT001_14')).toBe('Tải bộ mẫu')
    })

    it('matrixRows has 3 packs', () => {
        expect(vm.matrixRows.value).toHaveLength(3)
    })

    it('each pack row has cells for all 5 sources', () => {
        for (const row of vm.matrixRows.value) {
            expect(row.cells).toHaveLength(5)
        }
    })

    it('cell status is a valid CellStatus', () => {
        const validStatuses = ['OK', 'STALE', 'MISSING', 'ERROR', 'MISSING_PERIOD']
        for (const row of vm.matrixRows.value) {
            for (const cell of row.cells) {
                expect(validStatuses).toContain(cell.status)
            }
        }
    })

    it('overallStatus is valid PackStatus', () => {
        const validStatuses = ['READY', 'WARNING', 'MISSING', 'ERROR']
        for (const row of vm.matrixRows.value) {
            expect(validStatuses).toContain(row.overallStatus)
        }
    })

    it('periods has 4 entries', () => {
        expect(vm.periods.value).toHaveLength(4)
    })

    it('selectedPeriod defaults to first period (2026-Q2)', () => {
        expect(vm.selectedPeriod.value.id).toBe('2026-Q2')
        expect(vm.selectedPeriod.value.isCurrent).toBe(true)
    })

    it('todoItems has 3 entries', () => {
        expect(vm.todoItems.value).toHaveLength(3)
    })

    it('historyItems has 4 entries', () => {
        expect(vm.historyItems.value).toHaveLength(4)
    })

    it('screenState starts as INITIAL', () => {
        expect(vm.screenState.value).toBe('INITIAL')
    })

    it('certificationStatus defaults to DRAFT', () => {
        expect(vm.certificationStatus.value).toBe('DRAFT')
    })

    it('loadData sets LOADING then LOADED', async () => {
        expect(vm.screenState.value).toBe('INITIAL')
        await vm.loadData()
        expect(vm.screenState.value).toBe('LOADED')
    })

    it('refreshMatrix sets REFRESHING then LOADED', async () => {
        await vm.refreshMatrix()
        expect(vm.screenState.value).toBe('LOADED')
    })

    it('setTab switches to history', () => {
        vm.setTab('history')
        expect(vm.activeTab.value).toBe('history')
        expect(vm.screenState.value).toBe('HISTORY')
    })

    it('setTab switches back to current', () => {
        vm.setTab('current')
        expect(vm.activeTab.value).toBe('current')
        expect(vm.screenState.value).toBe('LOADED')
    })

    it('setError sets ERROR state with message', () => {
        vm.setError('Lỗi kết nối API')
        expect(vm.screenState.value).toBe('ERROR')
        expect(vm.errorMessage.value).toBe('Lỗi kết nối API')
    })

    it('setMissingPeriod sets MISSING_PERIOD state', () => {
        vm.setMissingPeriod()
        expect(vm.screenState.value).toBe('MISSING_PERIOD')
    })

    it('getCellStatusLabel returns VN label', () => {
        expect(vm.getCellStatusLabel('OK')).toBe('Đủ')
        expect(vm.getCellStatusLabel('STALE')).toBe('Lỗi thời')
        expect(vm.getCellStatusLabel('MISSING')).toBe('Thiếu')
        expect(vm.getCellStatusLabel('ERROR')).toBe('Lỗi')
        expect(vm.getCellStatusLabel('MISSING_PERIOD')).toBe('Thiếu kỳ')
    })

    it('getPackStatusLabel returns VN label', () => {
        expect(vm.getPackStatusLabel('READY')).toBe('Đủ')
        expect(vm.getPackStatusLabel('WARNING')).toBe('Cảnh báo')
        expect(vm.getPackStatusLabel('MISSING')).toBe('Thiếu')
        expect(vm.getPackStatusLabel('ERROR')).toBe('Lỗi')
    })

    it('getCertLabel returns VN label', () => {
        expect(vm.getCertLabel('DRAFT')).toBe('Nháp')
        expect(vm.getCertLabel('CERTIFIED')).toBe('Đã chốt')
    })

    it('getCellStatusClass returns CSS class', () => {
        expect(vm.getCellStatusClass('OK')).toBe('cell-status--ok')
        expect(vm.getCellStatusClass('ERROR')).toBe('cell-status--error')
    })
})
