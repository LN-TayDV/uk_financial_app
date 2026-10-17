import {describe, it, expect} from 'vitest'
import * as vm from './set004.vm'

describe('SET004a VM — Security Settings', () => {
    it('fmtMoney formats billions as Tỷ', () => {
        expect(vm.fmtMoney(1_500_000_000)).toContain('Tỷ')
    })

    it('fmtMoney formats millions as M', () => {
        expect(vm.fmtMoney(5_000_000)).toContain('M')
    })

    it('fmtMoney formats small with locale', () => {
        expect(vm.fmtMoney(50000)).not.toContain('Tỷ')
    })

    it('securitySettings has expected keys', () => {
        expect(vm.securitySettings.value).toHaveProperty('twoFactorEnabled')
        expect(vm.securitySettings.value).toHaveProperty('sessionTimeout')
        expect(vm.securitySettings.value).toHaveProperty('passwordExpiry')
    })

    it('onSave sets toast', () => {
        vm.onSave()
        expect(vm.showToast.value).toBe(true)
    })
})