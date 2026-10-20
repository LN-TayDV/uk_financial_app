import {describe, it, expect, beforeEach} from 'vitest'
import * as vm from './frm002.vm'
import {formulas, getFormulaById} from '@/domain/formula/catalog'

describe('FRM002a VM — Formula Editor', () => {
    beforeEach(async () => {
        await vm.loadData(null, null)
    })

    it('loads an empty editor when no formulaId is provided', async () => {
        await vm.loadData(null, null)
        expect(vm.sourceFormula.value).toBeNull()
        expect(vm.formData.value.name).toBe('')
        expect(vm.screenState.value).toBe('LOADED')
    })

    it('loads the catalog formula referenced by formulaId', async () => {
        await vm.loadData('30', 'edit')
        expect(vm.sourceFormula.value?.maCongThuc).toBe('#30')
        expect(vm.formData.value.name).toBe('ROE — Lợi nhuận trên vốn chủ sở hữu')
        expect(vm.formData.value.expression).toContain('NetIncome')
    })

    it('reports NOT_FOUND for an unknown formulaId', async () => {
        await vm.loadData('does-not-exist', 'edit')
        expect(vm.screenState.value).toBe('NOT_FOUND')
        expect(vm.errorMessage.value).toBeTruthy()
    })

    it('clone mode produces an independent draft with a new version and DRAFT status', async () => {
        await vm.loadData('30', 'clone')
        expect(vm.isClone.value).toBe(true)
        expect(vm.draft.value?.id).not.toBe('30')
        expect(vm.draft.value?.phienBan).toBe('v1.1')
        expect(vm.draft.value?.trangThai).toBe('DRAFT')
        // source formula untouched
        expect(getFormulaById('30')!.trangThai).toBe('ACTIVE')
        expect(getFormulaById('30')!.phienBan).toBe('1.0')
    })

    it('editing the clone and saving does not change the source formula', async () => {
        await vm.loadData('30', 'clone')
        vm.formData.value.name = 'ROE bản sao'
        vm.formData.value.expression = 'NetIncome / TotalAssets'
        const result = vm.saveAndActivate()
        expect(result.ok).toBe(true)

        const source = getFormulaById('30')!
        expect(source.tenCongThuc).toBe('ROE — Lợi nhuận trên vốn chủ sở hữu')
        expect(source.bieuThuc).toBe('NetIncome / ShareholdersEquity')

        const saved = formulas.value.find(f => f.id === vm.draft.value!.id)!
        expect(saved.tenCongThuc).toBe('ROE bản sao')
        expect(saved.trangThai).toBe('ACTIVE')
    })

    it('rejects a save when the name is missing', async () => {
        await vm.loadData('30', 'clone')
        vm.formData.value.name = ''
        const result = vm.saveDraft()
        expect(result.ok).toBe(false)
        expect(result.errors.length).toBeGreaterThan(0)
    })

    it('rejects a save when the expression is invalid', async () => {
        await vm.loadData('30', 'clone')
        vm.formData.value.expression = 'NetIncome / '
        const result = vm.saveDraft()
        expect(result.ok).toBe(false)
    })

    it('checkSyntax reports an invalid expression', async () => {
        await vm.loadData('30', 'clone')
        vm.formData.value.expression = 'NetIncome / '
        const validation = vm.checkSyntax()
        expect(validation.isValid).toBe(false)
        expect(validation.errors.length).toBeGreaterThan(0)
    })

    it('checkSyntax reports a valid expression and lists used variables', async () => {
        await vm.loadData('30', 'clone')
        vm.formData.value.expression = 'NetIncome / ShareholdersEquity'
        const validation = vm.checkSyntax()
        expect(validation.isValid).toBe(true)
        expect(validation.variables).toEqual(['NetIncome', 'ShareholdersEquity'])
    })

    it('cancel restores the values loaded from the source formula', async () => {
        await vm.loadData('30', 'edit')
        const original = vm.formData.value.expression
        vm.formData.value.expression = 'Revenue / TotalAssets'
        vm.cancelEdit()
        expect(vm.formData.value.expression).toBe(original)
    })

    it('insertVariable appends the variable code to the expression', async () => {
        await vm.loadData(null, null)
        vm.insertVariable('NetIncome')
        expect(vm.formData.value.expression).toContain('NetIncome')
    })

    it('exposes the FRM-101 variable library (shared catalog)', () => {
        expect(vm.variableLibrary.value.length).toBeGreaterThan(0)
        expect(vm.variableLibrary.value.some(v => v.maBienSo === 'NetIncome')).toBe(true)
        expect(vm.variableLibrary.value.some(v => v.maChiTieuBCTC)).toBe(true)
    })

    it('saves a draft as DRAFT in the catalog', async () => {
        await vm.loadData('30', 'clone')
        vm.formData.value.name = 'Bản nháp'
        const result = vm.saveDraft()
        expect(result.ok).toBe(true)
        expect(vm.draft.value?.trangThai).toBe('DRAFT')
    })
})
