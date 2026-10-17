import {describe, it, expect} from 'vitest'
import * as vm from './sys102.vm'

describe('SYS102a VM — Tax Rate Model', () => {
    it('onFieldChange sets hasChanges to true', () => {
        vm.hasChanges.value = false
        vm.onFieldChange()
        expect(vm.hasChanges.value).toBe(true)
    })

    it('onSave returns true and clears hasChanges', () => {
        vm.taxRate.value = 25
        vm.vatMethod.value = 'direct'
        vm.vatPeriod.value = 'quarterly'
        vm.hasChanges.value = true
        const result = vm.onSave()
        expect(result).toBe(true)
        expect(vm.hasChanges.value).toBe(false)
        expect(vm.originalData.taxRate).toBe(25)
        expect(vm.originalData.vatMethod).toBe('direct')
        expect(vm.originalData.vatPeriod).toBe('quarterly')
    })

    it('restoreOriginal resets values', () => {
        vm.taxRate.value = 30
        vm.vatMethod.value = 'direct'
        vm.vatPeriod.value = 'quarterly'
        vm.hasChanges.value = true
        vm.restoreOriginal()
        expect(vm.taxRate.value).toBe(20)
        expect(vm.vatMethod.value).toBe('deduction')
        expect(vm.vatPeriod.value).toBe('monthly')
        expect(vm.hasChanges.value).toBe(false)
    })
})