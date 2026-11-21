import {describe, it, expect, beforeEach} from 'vitest'
import * as vm from './pfl002b.vm'

describe('PFL002b VM — Create/Edit Portfolio modal (MOCK)', () => {
    beforeEach(() => {
        // reset key state
        vm.screenState.value = 'CLOSED'
        vm.mode.value = 'CREATE'
        vm.editing.value = null
        vm.name.value = ''
        vm.description.value = ''
        vm.currency.value = 'VND'
        vm.status.value = 'ACTIVE'
        vm.cashBalance.value = 0
        vm.positionCount.value = 0
        vm.errorMessage.value = ''
        vm.nameError.value = ''
        vm.depositDialogOpen.value = false
        vm.withdrawalDialogOpen.value = false
        vm.depositAmount.value = 0
        vm.withdrawalAmount.value = 0
        vm.lastSavedToast.value = ''
    })

    it('validates required name and max length', () => {
        vm.name.value = ''
        vm.validateName()
        expect(vm.nameError.value).toBeTruthy()
        expect(vm.canSubmit.value).toBe(false)

        vm.name.value = 'a'.repeat(256)
        vm.validateName()
        expect(vm.nameError.value).toBeTruthy()

        vm.name.value = 'Danh mục A'
        vm.validateName()
        expect(vm.nameError.value).toBe('')
        vm.screenState.value = 'LOADED'
        expect(vm.canSubmit.value).toBe(true)
    })

    it('submit in CREATE mode saves and sets SAVED state/toast', () => {
        vm.mode.value = 'CREATE'
        vm.screenState.value = 'LOADED'
        vm.name.value = 'Danh mục mới'
        vm.currency.value = 'VND'
        vm.submit()
        expect(vm.screenState.value).toBe('SAVED')
        expect(vm.lastSavedToast.value).toBeTruthy()
    })

    it('submit in EDIT mode saves via service', () => {
        vm.mode.value = 'EDIT'
        vm.screenState.value = 'LOADED'
        vm.editing.value = {id: 'pf-001', name: 'X', currency: 'VND', status: 'ACTIVE', cashBalance: 0, positionCount: 0}
        vm.name.value = 'Đã sửa'
        vm.submit()
        expect(vm.screenState.value).toBe('SAVED')
    })

    it('deposit/withdraw dialogs update cash balance and toasts', () => {
        vm.mode.value = 'EDIT'
        vm.screenState.value = 'LOADED'
        vm.editing.value = {id: 'pf-001', name: 'X', currency: 'VND', status: 'ACTIVE', cashBalance: 1_250_000_000, positionCount: 0}
        vm.cashBalance.value = 1_250_000_000

        vm.openDepositDialog()
        expect(vm.depositDialogOpen.value).toBe(true)
        expect(vm.screenState.value).toBe('DEPOSITING')
        vm.depositAmount.value = 100_000
        expect(vm.canConfirmDeposit.value).toBe(true)
        vm.confirmDeposit()
        expect(vm.cashBalance.value).toBe(1_250_100_000)
        expect(vm.depositDialogOpen.value).toBe(false)
        expect(vm.lastSavedToast.value).toBeTruthy()

        vm.openWithdrawalDialog()
        expect(vm.withdrawalDialogOpen.value).toBe(true)
        expect(vm.screenState.value).toBe('WITHDRAWING')
        vm.withdrawalAmount.value = 50_000
        expect(vm.canConfirmWithdrawal.value).toBe(true)
        vm.confirmWithdrawal()
        // MOCK: PortfolioService.recordCashWithdrawal returns 1_250_000_000 - amount (fixed base)
        expect(vm.cashBalance.value).toBe(1_249_950_000)
        expect(vm.withdrawalDialogOpen.value).toBe(false)
    })

    it('prevents withdrawal above cash balance', () => {
        vm.cashBalance.value = 1_000
        vm.withdrawalAmount.value = 2_000
        expect(vm.canConfirmWithdrawal.value).toBe(false)
    })

    it('PortfolioService mock operations return deterministic shapes', () => {
        const created = vm.PortfolioService.createPortfolio({name: 'N', currency: 'USD'})
        expect(created.status).toBe('ACTIVE')
        expect(created.currency).toBe('USD')

        const dep = vm.PortfolioService.recordCashDeposit('pf-001', {amount: 100})
        expect(dep.newCashBalance).toBe(1_250_000_100)
        const wd = vm.PortfolioService.recordCashWithdrawal('pf-001', {amount: 100})
        expect(wd.newCashBalance).toBe(1_249_999_900)
    })

    it('status ARCHIVED with positions sets error message', () => {
        vm.status.value = 'ARCHIVED'
        vm.positionCount.value = 2
        vm.onStatusChange()
        expect(vm.errorMessage.value).toBeTruthy()
    })
})
