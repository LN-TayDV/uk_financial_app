import {describe, it, expect} from 'vitest'
import * as vm from './dat003.vm'

describe('DAT003a VM — Bank Account Reconciliation', () => {
    it('fmtMoney formats with locale', () => {
        expect(vm.fmtMoney(1000000)).toContain('1')
        expect(vm.fmtMoney(0)).toContain('0')
    })

    it('accounts has entries', () => {
        expect(vm.accounts.value.length).toBeGreaterThan(0)
    })

    it('transactions has entries', () => {
        expect(vm.transactions.value.length).toBeGreaterThan(0)
    })
})