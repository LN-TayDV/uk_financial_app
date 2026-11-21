import {describe, it, expect, beforeEach} from 'vitest'
import * as vm from './frm102.vm'

describe('FRM102a VM — Formula Test Environment', () => {
    beforeEach(async () => {
        vm.testCases.value = []
        await vm.loadData('DERIVED-roe-simple', null)
    })

    it('loads the formula referenced by the formulaId contract param', () => {
        expect(vm.screenState.value).toBe('LOADED')
        expect(vm.selectedFormula.value?.maCongThuc).toBe('DERIVED-roe-simple')
        expect(vm.testCases.value.length).toBeGreaterThan(0)
    })

    it('reports an empty state when no formula is selected', async () => {
        await vm.loadData(null, null)
        expect(vm.screenState.value).toBe('EMPTY')
        expect(vm.errorMessage.value).toBeTruthy()
    })

    it('seeds a test case from the formula example inputs', () => {
        const tc = vm.testCases.value[0]
        expect(tc.formulaId).toBe('DERIVED-roe-simple')
        expect(tc.inputValues.NetIncome).toBeGreaterThan(0)
        expect(tc.status).toBe('pending')
    })

    it('runs a test case and produces a PASS when the result matches the expectation', async () => {
        const tc = vm.testCases.value[0]
        await vm.runTest(tc)
        expect(tc.status).toBe('pass')
        expect(tc.actual).toBeCloseTo(tc.expected, 2)
        expect(tc.errors).toHaveLength(0)
    })

    it('produces a FAIL when the expected value is wrong', async () => {
        const tc = vm.testCases.value[0]
        tc.expected = 999
        await vm.runTest(tc)
        expect(tc.status).toBe('fail')
        expect(tc.actual).not.toBeNull()
    })

    it('produces an ERROR with an explainable message when an input is missing', async () => {
        const tc = vm.testCases.value[0]
        tc.inputValues = {}
        await vm.runTest(tc)
        expect(tc.status).toBe('error')
        expect(tc.errors.length).toBeGreaterThan(0)
        expect(tc.actual).toBeNull()
    })

    it('records the lineage of the inputs used for the run', async () => {
        const tc = vm.testCases.value[0]
        await vm.runTest(tc)
        expect(tc.lineage.length).toBe(2)
        expect(tc.lineage.map(l => l.code)).toContain('NetIncome')
        expect(tc.lineage[0].source).toBeTruthy()
    })

    it('runAllTests executes every test case and updates the summary', async () => {
        vm.addTestCase({
            formulaId: 'DERIVED-roe-simple',
            formulaCode: 'DERIVED-roe-simple',
            formulaName: 'ROE (case 2)',
            expected: 0,
            tolerance: 0.01,
            inputValues: {NetIncome: 100, ShareholdersEquity: 200},
        })
        expect(vm.testCases.value.length).toBe(2)
        await vm.runAllTests()
        expect(vm.summary.value.total).toBe(2)
        expect(vm.summary.value.pass + vm.summary.value.fail + vm.summary.value.error).toBe(2)
    })

    it('adds a test case', () => {
        const result = vm.addTestCase({
            formulaId: 'DERIVED-roe-simple',
            formulaCode: 'DERIVED-roe-simple',
            formulaName: 'ROE (case mới)',
            expected: 0.5,
            inputValues: {NetIncome: 100, ShareholdersEquity: 200},
        })
        expect(result.ok).toBe(true)
        expect(vm.testCases.value.length).toBe(2)
    })

    it('rejects a test case without a formula code', () => {
        const result = vm.addTestCase({
            formulaId: '30',
            formulaCode: '  ',
            formulaName: '',
            expected: 1,
        })
        expect(result.ok).toBe(false)
    })

    it('rejects a test case with a NaN expectation', () => {
        const result = vm.addTestCase({
            formulaId: 'DERIVED-roe-simple',
            formulaCode: 'DERIVED-roe-simple',
            formulaName: '',
            expected: Number.NaN,
        })
        expect(result.ok).toBe(false)
    })

    it('updates a test case and resets its run state', async () => {
        const tc = vm.testCases.value[0]
        await vm.runTest(tc)
        expect(tc.status).toBe('pass')
        vm.updateTestCase(tc.id, {expected: 42})
        expect(vm.testCases.value[0].expected).toBe(42)
        expect(vm.testCases.value[0].status).toBe('pending')
        expect(vm.testCases.value[0].actual).toBeNull()
    })

    it('deletes a test case', () => {
        const id = vm.testCases.value[0].id
        vm.deleteTestCase(id)
        expect(vm.testCases.value.find(tc => tc.id === id)).toBeUndefined()
    })

    it('formats the test status with a translated text', () => {
        expect(vm.formatStatusLabel('pass')).toBeTruthy()
        expect(vm.formatStatusLabel('pass')).not.toBe('pass')
    })

    it('exposes the non-deprecated formulas of the catalog', () => {
        expect(vm.availableFormulas.value.length).toBeGreaterThan(0)
        expect(vm.availableFormulas.value.every(f => f.trangThai !== 'DEPRECATED')).toBe(true)
    })
})
