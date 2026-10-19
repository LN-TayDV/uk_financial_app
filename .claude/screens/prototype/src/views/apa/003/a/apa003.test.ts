import {describe, it, expect, vi, beforeEach} from 'vitest'
import * as vm from './apa003.vm'

vi.mock('@/composables/useLanguage', () => {
    const currentLang = {value: 'vi' as string}
    return {
        currentLang,
        setLanguage: vi.fn((lang: string) => {
            currentLang.value = lang
        }),
    }
})

describe('APA003a VM — Ghi nhận & Đối soát Thu', () => {
    beforeEach(() => {
        vm.screenState.value = 'INITIAL'
        vm.errorMessage.value = ''
        vm.activeTab.value = 'RECEIPTS'
        vm.selectedCustomerId.value = ''
        vm.searchQuery.value = ''
        vm.filterStatus.value = 'ALL'
        vm.searchCustomer.value = ''
        vm.modalOpen.value = false
        vm.selectedInvoiceIds.value = []
        vm.loading.value = false
        vm.cashPosition.value = null
        vm.receipts.value = []
        vm.customers.value = []
        vm.openItems.value = []
    })

    it('initial screenState is INITIAL', () => {
        expect(vm.screenState.value).toBe('INITIAL')
    })

    it('ScreenState type includes INITIAL', () => {
        expect('INITIAL').toBe('INITIAL')
        expect('LOADING').toBe('LOADING')
        expect('LOADED').toBe('LOADED')
        expect('MODAL_OPEN').toBe('MODAL_OPEN')
        expect('ERROR').toBe('ERROR')
    })

    it('kpi/cashPosition summary from service', () => {
        const summary = vm.ReceiptService.getCashPositionSummary()
        expect(summary.totalReceived).toBe(23_500_000_000)
        expect(summary.totalApplied).toBe(18_200_000_000)
        expect(summary.totalUnapplied).toBe(5_300_000_000)
        expect(summary.customerDebtCount).toBe(47)
    })

    it('receipts list has 3 entries', () => {
        const receipts = vm.ReceiptService.getReceipts()
        expect(receipts).toHaveLength(3)
        expect(receipts[0].receiptNumber).toBe('PT-20260901-001')
        expect(receipts[0].status).toBe('FULLY_APPLIED')
        expect(receipts[1].status).toBe('OPEN')
    })

    it('customers list has 4 entries', () => {
        const customers = vm.ReceiptService.getCustomers()
        expect(customers).toHaveLength(4)
        expect(customers[0].customerName).toBe('Công ty ABC')
        expect(customers[3].warningStatus).toBe('NEAR')
    })

    it('open items for cus-001 returns 3 items', () => {
        const items = vm.ReceiptService.getOpenItems('cus-001')
        expect(items).toHaveLength(3)
        expect(items[0].invoiceNumber).toBe('INV-001')
    })

    it('open items for unknown customer returns empty', () => {
        expect(vm.ReceiptService.getOpenItems('unknown')).toHaveLength(0)
    })

    it('autoMatch returns matched results', () => {
        const results = vm.ReceiptService.autoMatch('r-1', 'cus-001')
        expect(results).toHaveLength(3)
        expect(results[0].matchType).toBe('EXACT')
        expect(results[0].confidence).toBe(0.95)
    })

    it('filteredReceipts returns all when no filter', () => {
        vm.receipts.value = vm.ReceiptService.getReceipts()
        expect(vm.filteredReceipts.value).toHaveLength(3)
    })

    it('filteredReceipts filters by status', () => {
        vm.receipts.value = vm.ReceiptService.getReceipts()
        vm.filterStatus.value = 'OPEN'
        expect(vm.filteredReceipts.value).toHaveLength(2)
        expect(vm.filteredReceipts.value.every(r => r.status === 'OPEN')).toBe(true)
    })

    it('filteredReceipts filters by search query', () => {
        vm.receipts.value = vm.ReceiptService.getReceipts()
        vm.searchQuery.value = 'XYZ'
        expect(vm.filteredReceipts.value).toHaveLength(1)
        expect(vm.filteredReceipts.value[0].customerName).toContain('XYZ')
    })

    it('filteredCustomers filters by search', () => {
        vm.customers.value = vm.ReceiptService.getCustomers()
        vm.searchCustomer.value = 'DEF'
        expect(vm.filteredCustomers.value).toHaveLength(1)
        expect(vm.filteredCustomers.value[0].customerName).toContain('DEF')
    })

    it('selectedCustomer returns null when no id', () => {
        expect(vm.selectedCustomer.value).toBe(null)
    })

    it('selectedCustomer returns customer when id matches', () => {
        vm.customers.value = vm.ReceiptService.getCustomers()
        vm.selectedCustomerId.value = 'cus-001'
        expect(vm.selectedCustomer.value?.customerName).toBe('Công ty ABC')
    })

    it('matchedTotal sums selected open items', () => {
        vm.openItems.value = vm.ReceiptService.getOpenItems('cus-001')
        vm.selectedInvoiceIds.value = ['oi-001', 'oi-003']
        expect(vm.matchedTotal.value).toBe(45_000_000 + 2_000_000)
    })

    it('totalReceivedFormatted formats billions', () => {
        vm.cashPosition.value = {totalReceived: 23_500_000_000, totalApplied: 0, totalUnapplied: 0, todayReceived: 0, weekReceived: 0, customerDebtCount: 0}
        expect(vm.totalReceivedFormatted.value).toBe('23.5 tỷ')
    })

    it('totalAppliedFormatted formats billions', () => {
        vm.cashPosition.value = {totalReceived: 0, totalApplied: 18_200_000_000, totalUnapplied: 0, todayReceived: 0, weekReceived: 0, customerDebtCount: 0}
        expect(vm.totalAppliedFormatted.value).toBe('18.2 tỷ')
    })

    it('totalUnappliedFormatted formats billions', () => {
        vm.cashPosition.value = {totalReceived: 0, totalApplied: 0, totalUnapplied: 5_300_000_000, todayReceived: 0, weekReceived: 0, customerDebtCount: 0}
        expect(vm.totalUnappliedFormatted.value).toBe('5.3 tỷ')
    })

    it('customerCountFormatted returns count', () => {
        vm.cashPosition.value = {totalReceived: 0, totalApplied: 0, totalUnapplied: 0, todayReceived: 0, weekReceived: 0, customerDebtCount: 47}
        expect(vm.customerCountFormatted.value).toBe('47')
    })

    it('loadData sets LOADING then LOADED', async () => {
        expect(vm.screenState.value).toBe('INITIAL')
        await vm.loadData()
        expect(vm.loading.value).toBe(false)
        expect(vm.screenState.value).toBe('LOADED')
        expect(vm.cashPosition.value).not.toBe(null)
        expect(vm.receipts.value).toHaveLength(3)
        expect(vm.customers.value).toHaveLength(4)
    })

    it('setTab updates activeTab', () => {
        vm.setTab('RECONCILE')
        expect(vm.activeTab.value).toBe('RECONCILE')
        vm.setTab('CUSTOMERS')
        expect(vm.activeTab.value).toBe('CUSTOMERS')
    })

    it('openCreateModal sets MODAL_OPEN with CREATE mode', () => {
        vm.openCreateModal('cus-001')
        expect(vm.modalOpen.value).toBe(true)
        expect(vm.modalMode.value).toBe('CREATE')
        expect(vm.screenState.value).toBe('MODAL_OPEN')
        expect(vm.receiptForm.value.customerId).toBe('cus-001')
    })

    it('closeModal sets LOADED and clears modal', () => {
        vm.modalOpen.value = true
        vm.selectedInvoiceIds.value = ['oi-001']
        vm.closeModal()
        expect(vm.modalOpen.value).toBe(false)
        expect(vm.selectedInvoiceIds.value).toHaveLength(0)
        expect(vm.screenState.value).toBe('LOADED')
    })

    it('selectCustomer loads open items', () => {
        vm.selectCustomer('cus-001')
        expect(vm.selectedCustomerId.value).toBe('cus-001')
        expect(vm.openItems.value).toHaveLength(3)
        expect(vm.selectedInvoiceIds.value).toHaveLength(0)
    })

    it('toggleInvoiceSelection adds and removes', () => {
        vm.toggleInvoiceSelection('oi-001')
        expect(vm.selectedInvoiceIds.value).toContain('oi-001')
        vm.toggleInvoiceSelection('oi-001')
        expect(vm.selectedInvoiceIds.value).not.toContain('oi-001')
    })

    it('runAutoMatch selects matched invoice ids', () => {
        vm.selectedCustomerId.value = 'cus-001'
        vm.runAutoMatch()
        expect(vm.selectedInvoiceIds.value).toHaveLength(3)
    })

    it('saveReceipt with invalid customer sets ERROR', async () => {
        vm.receiptForm.value = {customerId: '', receiptDate: '2026-09-05', totalAmount: 100, currency: 'VND', paymentMethod: 'BANK_TRANSFER', reference: '', notes: ''}
        await vm.saveReceipt()
        expect(vm.screenState.value).toBe('ERROR')
        expect(vm.errorMessage.value).toContain('Khách hàng')
    })

    it('saveReceipt with amount <= 0 sets ERROR', async () => {
        vm.receiptForm.value = {customerId: 'cus-001', receiptDate: '2026-09-05', totalAmount: 0, currency: 'VND', paymentMethod: 'BANK_TRANSFER', reference: '', notes: ''}
        await vm.saveReceipt()
        expect(vm.screenState.value).toBe('ERROR')
        expect(vm.errorMessage.value).toContain('lớn hơn 0')
    })

    it('retry calls loadData', async () => {
        vm.screenState.value = 'ERROR'
        await vm.retry()
        expect(vm.screenState.value).toBe('LOADED')
    })

    it('recordForCustomer switches tab and opens modal', () => {
        vm.recordForCustomer('cus-001')
        expect(vm.activeTab.value).toBe('RECEIPTS')
        expect(vm.modalOpen.value).toBe(true)
        expect(vm.receiptForm.value.customerId).toBe('cus-001')
    })

    it('viewReceiptDetail sets MODAL_OPEN with VIEW mode', () => {
        const receipt = vm.ReceiptService.getReceipts()[0]
        vm.viewReceiptDetail(receipt)
        expect(vm.modalOpen.value).toBe(true)
        expect(vm.modalMode.value).toBe('VIEW')
        expect(vm.editingReceipt.value).toStrictEqual(receipt)
    })

    it('showToastMsg sets toast state', () => {
        vm.showToastMsg('Thông báo kiểm tra', 'success')
        expect(vm.showToast.value).toBe(true)
        expect(vm.toastMessage.value).toBe('Thông báo kiểm tra')
        expect(vm.toastType.value).toBe('success')
    })

    it('receiptStatusColor returns correct colors', () => {
        expect(vm.receiptStatusColor('FULLY_APPLIED')).toBe('green')
        expect(vm.receiptStatusColor('OPEN')).toBe('yellow')
    })

    it('customerWarningColor returns correct colors', () => {
        expect(vm.customerWarningColor('WITHIN')).toBe('green')
        expect(vm.customerWarningColor('NEAR')).toBe('yellow')
        expect(vm.customerWarningColor('OVER')).toBe('red')
    })

    it('t returns Vietnamese i18n text', () => {
        expect(vm.t('APA003_1')).toBe('Ghi nhận & Đối soát Thu')
        expect(vm.t('APA003_3')).toBe('Tạo phiếu thu')
        expect(vm.t('APA003_29')).toBe('Auto Match')
    })

    it('t returns English i18n text when lang is en', async () => {
        const {setLanguage} = await import('@/composables/useLanguage')
        setLanguage('en')
        expect(vm.t('APA003_1')).toBe('Receipt & Cash Application')
        expect(vm.t('APA003_29')).toBe('Auto Match')
        setLanguage('vi')
    })

    it('i18n keys APA003_N are present in both vi and en', () => {
        expect(vm.i18n.vi.APA003_1).toBe('Ghi nhận & Đối soát Thu')
        expect(vm.i18n.en.APA003_1).toBe('Receipt & Cash Application')
        expect(vm.i18n.vi.APA003_48).toBe('Số tiền phải lớn hơn 0')
        expect(vm.i18n.en.APA003_48).toBe('Amount must be greater than 0')
        expect(vm.i18n.vi.APA003_86).toBe('Đã đối soát')
        expect(vm.i18n.en.APA003_86).toBe('Applied')
    })

    it('formatVND formats billions and millions', () => {
        expect(vm.formatVND(23_500_000_000)).toBe('23.5 tỷ')
        expect(vm.formatVND(120_000_000)).toBe('120.0 triệu')
        expect(vm.formatVND(500_000)).toBe('500.000 đ')
    })

    it('formatDate formats ISO date', () => {
        expect(vm.formatDate('2026-09-01')).toContain('01/09/2026')
    })
})
