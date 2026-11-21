import {describe, it, expect, beforeEach} from 'vitest'
import * as vm from './frm001.vm'
import {formulas, getFormulaById} from '@/domain/formula/catalog'

describe('FRM001a VM — Formula Library', () => {
    beforeEach(async () => {
        await vm.loadData()
    })

    it('loads the shared catalog', () => {
        expect(vm.screenState.value).toBe('LOADED')
        expect(vm.filteredFormulas.value.length).toBe(formulas.value.length)
        expect(vm.filteredFormulas.value.length).toBeGreaterThan(0)
    })

    it('filters by search text', async () => {
        vm.searchQuery.value = 'ROE'
        expect(vm.filteredFormulas.value.every(f => /roe/i.test(f.tenCongThuc + f.maCongThuc))).toBe(true)
        vm.searchQuery.value = ''
    })

    it('filters by status', async () => {
        vm.selectedStatus.value = 'DEPRECATED'
        expect(vm.filteredFormulas.value.every(f => f.trangThai === 'DEPRECATED')).toBe(true)
        vm.selectedStatus.value = 'ALL'
    })

    it('selectFormula opens the detail panel', () => {
        const formula = vm.filteredFormulas.value[0]
        vm.selectFormula(formula)
        expect(vm.selectedFormula.value?.id).toBe(formula.id)
        expect(vm.screenState.value).toBe('SELECTED')
    })

    it('evaluates a formula through the calculation engine', async () => {
        const roe = getFormulaById('DERIVED-roe-simple')!
        await vm.evaluateFormula(roe)
        expect(vm.evaluateResult.value).not.toBeNull()
        expect(vm.evaluateResult.value).toBeCloseTo(
            roe.exampleInputs!.NetIncome / roe.exampleInputs!.ShareholdersEquity,
        )
        expect(vm.evaluateErrors.value).toHaveLength(0)
    })

    it('reports an explainable error when a formula cannot be evaluated', async () => {
        const broken = {...getFormulaById('DERIVED-roe-simple')!, bieuThuc: 'NetIncome / MissingVariable'}
        await vm.evaluateFormula(broken)
        expect(vm.evaluateResult.value).toBeNull()
        expect(vm.evaluateErrors.value.length).toBeGreaterThan(0)
    })

    it('clone does not mutate the source formula', () => {
        const source = getFormulaById('DERIVED-roe-simple')!
        const clone = vm.cloneFormula(source)
        expect(clone.id).not.toBe(source.id)
        expect(clone.bieuThuc).toBe(source.bieuThuc)
        expect(getFormulaById('DERIVED-roe-simple')!.bieuThuc).toBe(source.bieuThuc)
        expect(getFormulaById('DERIVED-roe-simple')!.trangThai).toBe('ACTIVE')
    })

    it('cloneAndNavigate navigates to FRM-002 with the formulaId contract param', () => {
        const source = getFormulaById('DERIVED-roe-simple')!
        const paths: string[] = []
        vm.cloneAndNavigate(source, p => paths.push(p))
        expect(paths[0]).toContain('/view/frm/002/a')
        expect(paths[0]).toContain('formulaId=DERIVED-roe-simple')
        expect(paths[0]).toContain('mode=clone')
    })

    it('deprecateFormula sets DEPRECATED on the catalog entity', () => {
        const source = getFormulaById('DERIVED-ebitda-margin')!
        vm.deprecateFormula(source)
        expect(getFormulaById('DERIVED-ebitda-margin')!.trangThai).toBe('DEPRECATED')
    })

    it('exposes the dependency graph of the selected formula', async () => {
        const wacc = getFormulaById('DERIVED-wacc')!
        await vm.viewDependencyGraph(wacc)
        expect(vm.dependencyGraph.value.map(d => d.variable)).toContain('CostOfEquity')
    })

    it('formats the provenance label with a translated text', () => {
        const label = vm.formatProvenanceLabel('VERIFIED')
        expect(label).toBeTruthy()
        expect(label).not.toBe('VERIFIED')
    })

    it('formats variable labels with the BCTC indicator', () => {
        const label = vm.formatVariableLabel('Revenue')
        expect(label).toContain('Revenue')
        expect(label).toContain('01')
    })
})
