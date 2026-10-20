import {describe, it, expect, beforeEach} from 'vitest'
import * as vm from './frm101.vm'
import {getVariableByCode, systemVariables} from '@/domain/formula/variables'

describe('FRM101a VM — Variable Library', () => {
    beforeEach(async () => {
        await vm.loadData()
        vm.searchQuery.value = ''
        vm.filterLoai.value = 'ALL'
        vm.filterNguon.value = 'ALL'
    })

    it('loads the shared variable catalog', () => {
        expect(vm.screenState.value).toBe('LOADED')
        expect(vm.filteredVariables.value.length).toBe(systemVariables.value.length)
    })

    it('filters by search text on code / name / BCTC code', () => {
        vm.searchQuery.value = 'Revenue'
        expect(vm.filteredVariables.value.every(v => v.maBienSo === 'Revenue')).toBe(true)
        vm.searchQuery.value = '01'
        expect(vm.filteredVariables.value.some(v => v.maChiTieuBCTC === '01')).toBe(true)
    })

    it('filters by variable kind', () => {
        vm.filterLoai.value = 'CALCULATED'
        expect(vm.filteredVariables.value.every(v => v.loaiBienSo === 'CALCULATED')).toBe(true)
    })

    it('filters by data source', () => {
        vm.filterNguon.value = 'WACC_PARAMS'
        expect(vm.filteredVariables.value.every(v => v.nguonDuLieu === 'WACC_PARAMS')).toBe(true)
    })

    it('startAdd opens an empty form, startEdit loads the variable', () => {
        vm.startAdd()
        expect(vm.editingVariable.value).toBeNull()
        expect(vm.screenState.value).toBe('ADDING')

        vm.startEdit(getVariableByCode('Revenue')!)
        expect(vm.editingVariable.value?.maBienSo).toBe('Revenue')
        expect(vm.screenState.value).toBe('EDITING')
    })

    it('saves a new USER variable', () => {
        vm.startAdd()
        const result = vm.saveVariable({
            maBienSo: 'TestVar1',
            tenBienSo: 'Biến thử',
            loaiBienSo: 'USER',
            nguonDuLieu: 'MANUAL',
            donVi: 'VND',
        })
        expect(result.ok).toBe(true)
        expect(getVariableByCode('TestVar1')).not.toBeNull()
        expect(vm.screenState.value).toBe('SAVED')
    })

    it('rejects a duplicate variable code', () => {
        vm.startAdd()
        const result = vm.saveVariable({
            maBienSo: 'Revenue',
            tenBienSo: 'Trùng',
            loaiBienSo: 'USER',
            nguonDuLieu: 'MANUAL',
            donVi: 'VND',
        })
        expect(result.ok).toBe(false)
        expect(vm.formError.value).toBeTruthy()
    })

    it('edits a USER variable freely', () => {
        vm.startEdit(getVariableByCode('TaxRate')!)
        const result = vm.saveVariable({
            maBienSo: 'TaxRate',
            tenBienSo: 'Thuế suất TNDN 20%',
            loaiBienSo: 'USER',
            nguonDuLieu: 'MANUAL',
            donVi: 'PCT',
        })
        expect(result.ok).toBe(true)
        expect(getVariableByCode('TaxRate')!.tenBienSo).toBe('Thuế suất TNDN 20%')
    })

    it('does not allow changing a locked field of a SYSTEM variable', () => {
        vm.startEdit(getVariableByCode('NetIncome')!)
        const result = vm.saveVariable({
            maBienSo: 'NetIncome',
            tenBienSo: 'Lợi nhuận sau thuế',
            loaiBienSo: 'USER', // thử đổi loại → phải bị bỏ qua vì field bị khoá
            nguonDuLieu: 'MANUAL',
            donVi: 'VND',
        })
        expect(result.ok).toBe(true)
        expect(getVariableByCode('NetIncome')!.loaiBienSo).toBe('SYSTEM')
        expect(getVariableByCode('NetIncome')!.nguonDuLieu).toBe('BCTC')
    })

    it('does not allow changing the name of a CALCULATED variable', () => {
        const before = getVariableByCode('EBITDA')!.tenBienSo
        vm.startEdit(getVariableByCode('EBITDA')!)
        vm.saveVariable({
            maBienSo: 'EBITDA',
            tenBienSo: 'Đổi tên',
            loaiBienSo: 'CALCULATED',
            nguonDuLieu: 'BCTC',
            donVi: 'VND',
            congThucNguon: 'EBIT + DepreciationAmortization + Restructure',
        })
        expect(getVariableByCode('EBITDA')!.tenBienSo).toBe(before)
        expect(getVariableByCode('EBITDA')!.congThucNguon).toContain('Restructure')
    })

    it('deletes a USER variable after confirmation', () => {
        vm.startAdd()
        vm.saveVariable({
            maBienSo: 'TempVar',
            tenBienSo: 'Biến tạm',
            loaiBienSo: 'USER',
            nguonDuLieu: 'MANUAL',
            donVi: 'VND',
        })
        vm.requestDelete(getVariableByCode('TempVar')!)
        expect(vm.screenState.value).toBe('DELETE_CONFIRMING')
        const result = vm.confirmDelete()
        expect(result.ok).toBe(true)
        expect(getVariableByCode('TempVar')).toBeNull()
    })

    it('refuses to delete a SYSTEM variable', () => {
        vm.requestDelete(getVariableByCode('NetIncome')!)
        const result = vm.confirmDelete()
        expect(result.ok).toBe(false)
        expect(getVariableByCode('NetIncome')).not.toBeNull()
    })

    it('cancelDelete keeps the variable', () => {
        vm.requestDelete(getVariableByCode('TaxRate')!)
        vm.cancelDelete()
        expect(vm.deletingVariable.value).toBeNull()
        expect(getVariableByCode('TaxRate')).not.toBeNull()
    })

    it('formats the variable kind label with a translated text', () => {
        const label = vm.formatLoaiLabel('SYSTEM')
        expect(label).toBeTruthy()
        expect(label).not.toBe('SYSTEM')
    })
})
