import {describe, it, expect, vi, beforeEach, afterEach} from 'vitest'
import * as vm from './acc001.vm'

describe('ACC-001a VM — Cash Flow & Liquidity Detail', () => {
    beforeEach(() => {
        vm.screenState.value = 'LOADING'
        vm.errorMessage.value = null
        vm.activeTab.value = 'list'
        vm.period.value = 'ACC001_PERIOD_Q3'
        vm.filterCategory.value = ''
        vm.filterStatus.value = ''
        vm.filterType.value = ''
        vm.appliedFilters.value = {category: [], status: [], type: []}
        vm.sortField.value = 'date'
        vm.sortOrder.value = 'desc'
        vm.currentPage.value = 1
    })

    afterEach(() => {
        vi.restoreAllMocks()
    })

    it('has i18n keys for vi and en', () => {
        expect(vm.i18n.vi['ACC001_1']).toBe('ACC-001 — Chi tiết Dòng tiền & Thanh khoản')
        expect(vm.i18n.en['ACC001_1']).toBe('ACC-001 — Cash Flow & Liquidity Detail')
        expect(Object.keys(vm.i18n.vi).length).toBeGreaterThan(80)
        expect(Object.keys(vm.i18n.en).length).toBe(Object.keys(vm.i18n.vi).length)
    })

    it('t() returns translated string by current language', () => {
        expect(vm.t('ACC001_2')).toBeTruthy()
    })

    it('loads movements data', () => {
        const resp = vm.movementsData.value
        expect(resp.statements.length).toBeGreaterThan(0)
        expect(resp.totalInflow?.value).toBeGreaterThan(0)
        expect(resp.totalOutflow?.value).toBeGreaterThan(0)
    })

    it('category and trend data are loaded', () => {
        expect(vm.categoryData.value.categories.length).toBeGreaterThan(0)
        expect(vm.trendData.value.points.length).toBeGreaterThan(0)
    })

    it('applyFilters and clearFilters work', () => {
        vm.filterCategory.value = 'OPERATING'
        vm.applyFilters()
        expect(vm.appliedFilters.value.category).toContain('OPERATING')
        vm.clearFilters()
        expect(vm.appliedFilters.value.category.length).toBe(0)
        expect(vm.filterCategory.value).toBe('')
    })

    it('sortBy toggles order', () => {
        vm.sortField.value = 'amount'
        vm.sortOrder.value = 'desc'
        vm.sortBy('amount')
        expect(vm.sortOrder.value).toBe('asc')
        vm.sortBy('amount')
        expect(vm.sortOrder.value).toBe('desc')
    })

    it('pagination works', () => {
        vm.currentPage.value = 1
        vm.nextPage()
        expect(vm.currentPage.value).toBe(1) // only 1 page
        vm.prevPage()
        expect(vm.currentPage.value).toBe(1)
    })

    it('switchTab changes activeTab', () => {
        vm.switchTab('category')
        expect(vm.activeTab.value).toBe('category')
        vm.switchTab('trend')
        expect(vm.activeTab.value).toBe('trend')
        vm.switchTab('list')
        expect(vm.activeTab.value).toBe('list')
    })

    it('fmtNum formats numbers', () => {
        expect(vm.fmtNum(1000)).toMatch(/1[.,]000/)
        expect(vm.fmtSigned(100)).toContain('+')
        expect(vm.fmtSigned(-50)).toContain('-')
    })

    it('exportData and refreshData do not throw', () => {
        // Mock useNavigation to avoid router dependency in unit test
        vi.mock('@/composables/useNavigation', () => ({
            useNavigation: () => ({navigateTo: vi.fn(), navigateByName: vi.fn(), goBack: vi.fn(), route: {}, router: {}})
        }))
        expect(() => vm.exportData()).not.toThrow()
        expect(() => vm.refreshData()).not.toThrow()
    })

    it('navigation functions are callable', () => {
        vi.mock('@/composables/useNavigation', () => ({
            useNavigation: () => ({navigateTo: vi.fn(), navigateByName: vi.fn(), goBack: vi.fn(), route: {}, router: {}})
        }))
        expect(typeof vm.viewStatement).toBe('function')
        expect(typeof vm.viewAccountCodes).toBe('function')
        expect(typeof vm.viewAccountSettings).toBe('function')
        expect(typeof vm.viewPeriodClose).toBe('function')
    })
})
