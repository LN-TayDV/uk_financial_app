import {describe, it, expect, vi} from 'vitest'
import * as vm from './frm002.vm'

globalThis.alert = vi.fn()

describe('FRM002a VM — Formula Editor', () => {
    it('groups has 4 entries', () => {
        expect(vm.groups.value).toHaveLength(4)
        expect(vm.groups.value.map(g => g.id)).toEqual(['profitability', 'liquidity', 'risk', 'financials'])
    })

    it('variables has 7 entries', () => {
        expect(vm.variables.value).toHaveLength(7)
    })

    it('insertVariable appends {code} to expression', () => {
        vm.insertVariable('NI')
        expect(vm.formData.value.expression).toContain('{NI}')
        vm.insertVariable('Revenue')
        expect(vm.formData.value.expression).toContain('{Revenue}')
    })

    it('checkSyntax sets syntaxValid true for valid expression', () => {
        vm.formData.value.expression = 'NI / Revenue'
        vm.checkSyntax()
        expect(vm.syntaxValid.value).toBe(true)
    })

    it('checkSyntax sets syntaxValid false for double braces', () => {
        vm.formData.value.expression = 'NI {{ broken'
        vm.checkSyntax()
        expect(vm.syntaxValid.value).toBe(false)
    })

    it('checkSyntax sets syntaxValid false for empty expression', () => {
        vm.formData.value.expression = ''
        vm.checkSyntax()
        expect(vm.syntaxValid.value).toBe(false)
    })

    it('saveDraft does not change status when name is empty', () => {
        vm.formData.value.name = ''
        vm.saveDraft()
        expect(vm.formData.value.status).toBe('draft')
    })

    it('saveAndActivate sets status to active when name provided', () => {
        vm.formData.value.name = 'Test Formula'
        vm.saveAndActivate()
        expect(vm.formData.value.status).toBe('active')
    })

    it('testRun does nothing when expression is empty', () => {
        vm.formData.value.expression = ''
        vm.testRun()
    })
})