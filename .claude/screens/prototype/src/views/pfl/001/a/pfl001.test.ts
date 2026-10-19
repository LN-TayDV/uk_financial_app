import {describe, it, expect, beforeEach} from 'vitest'
import {readFileSync, existsSync} from 'node:fs'
import path from 'node:path'
import * as vm from './pfl001.vm'

/** Tìm thư mục chứa index.vue của PFL-001a từ cwd (vitest chạy ở root prototype). */
function resolveScreenDir(): string {
    let dir = process.cwd()
    for (let i = 0; i < 6; i++) {
        const candidate = path.join(dir, 'src', 'views', 'pfl', '001', 'a')
        if (existsSync(path.join(candidate, 'index.vue'))) return candidate
        const parent = path.dirname(dir)
        if (parent === dir) break
        dir = parent
    }
    throw new Error('Không tìm thấy thư mục màn hình PFL-001a')
}

const SCREEN_DIR = resolveScreenDir()
const INDEX_VUE_PATH = path.join(SCREEN_DIR, 'index.vue')
const VM_PATH = path.join(SCREEN_DIR, 'pfl001.vm.ts')

function readIndexVue(): string {
    return readFileSync(INDEX_VUE_PATH, 'utf8')
}

function readVmSource(): string {
    return readFileSync(VM_PATH, 'utf8')
}

/** Trích riêng khối `vi: { ... }` hoặc `en: { ... }` trong file VM để đếm key gốc. */
function extractLocaleBlock(source: string, locale: 'vi' | 'en'): string {
    const start = source.indexOf(`${locale}: {`)
    expect(start).toBeGreaterThan(-1)
    const end = source.indexOf('},', start)
    return source.slice(start, end)
}

describe('PFL001 VM — Portfolio List', () => {
    beforeEach(() => {
        vm.resetMockData()
        vm.clearSelection()
        vm.searchQuery.value = ''
        vm.statusFilter.value = ''
        vm.currencyFilter.value = ''
        vm.currentPage.value = 1
        vm.closeDeleteModal()
    })

    describe('data source & summary', () => {
        it('returns the 3 mock portfolios with distinct ids', () => {
            const list = vm.getPortfolioList()
            expect(list.length).toBe(3)
            expect(new Set(list.map(p => p.id)).size).toBe(3)
        })

        it('summary aggregates AUM, P/L and counts over all portfolios', () => {
            const summary = vm.getPortfolioSummary()
            expect(summary.totalAUM).toBe(250000000)
            expect(summary.totalPL).toBe(19500000)
            expect(summary.portfolioCount).toBe(3)
            expect(summary.activeCount).toBe(2)
            expect(summary.inactiveCount).toBe(1)
            expect(summary.pendingOrders).toBe(4)
        })
    })

    describe('filters (SPEC §4.4 search / status / currency)', () => {
        it('filters by name (case-insensitive substring)', () => {
            const result = vm.getPortfolioList({search: 'dài hạn'})
            expect(result.length).toBe(1)
            expect(result[0].id).toBe('pfl-002')
        })

        it('filters by status', () => {
            expect(vm.getPortfolioList({status: 'ACTIVE'}).length).toBe(2)
            expect(vm.getPortfolioList({status: 'INACTIVE'}).length).toBe(1)
        })

        it('filters by currency', () => {
            expect(vm.getPortfolioList({currency: 'VND'}).length).toBe(3)
            expect(vm.getPortfolioList({currency: 'USD'}).length).toBe(0)
        })

        it('searchQuery drives totalFilteredCount and paginatedPortfolios', () => {
            vm.searchQuery.value = 'chính'
            expect(vm.totalFilteredCount.value).toBe(1)
            expect(vm.paginatedPortfolios.value.length).toBe(1)
            expect(vm.paginatedPortfolios.value[0].id).toBe('pfl-001')
        })

        it('statusFilter drives the filtered list', () => {
            vm.statusFilter.value = 'INACTIVE'
            expect(vm.totalFilteredCount.value).toBe(1)
            expect(vm.paginatedPortfolios.value[0].id).toBe('pfl-003')
        })

        it('currencyFilter drives the filtered list', () => {
            vm.currencyFilter.value = 'USD'
            expect(vm.totalFilteredCount.value).toBe(0)
            expect(vm.paginatedPortfolios.value.length).toBe(0)
        })

        it('changing a filter resets pagination to page 1', async () => {
            vm.currentPage.value = 3
            vm.searchQuery.value = 'x'
            await new Promise(r => setTimeout(r, 0))
            expect(vm.currentPage.value).toBe(1)
        })
    })

    describe('row selection (SPEC §4.4 colSelect)', () => {
        it('toggleSelect adds and removes a row id', () => {
            vm.toggleSelect('pfl-001')
            expect(vm.isSelected('pfl-001')).toBe(true)
            expect(vm.selectedCount.value).toBe(1)

            vm.toggleSelect('pfl-001')
            expect(vm.isSelected('pfl-001')).toBe(false)
            expect(vm.selectedCount.value).toBe(0)
        })

        it('toggleSelectAll selects every row on the page and toggles off', () => {
            vm.toggleSelectAll(vm.pageIds.value)
            expect(vm.allPageSelected.value).toBe(true)
            expect(vm.selectedCount.value).toBe(3)

            vm.toggleSelectAll(vm.pageIds.value)
            expect(vm.allPageSelected.value).toBe(false)
            expect(vm.selectedCount.value).toBe(0)
        })

        it('clearSelection empties the selection', () => {
            vm.toggleSelect('pfl-001')
            vm.clearSelection()
            expect(vm.selectedCount.value).toBe(0)
        })
    })

    describe('delete (single + bulk)', () => {
        it('confirmDelete targets exactly one portfolio', () => {
            const target = vm.getPortfolioList()[0]
            vm.confirmDelete(target)
            expect(vm.showDeleteModal.value).toBe(true)
            expect(vm.deleteTargets.value.length).toBe(1)
            expect(vm.deleteTarget.value?.id).toBe(target.id)
            expect(vm.deleteMode.value).toBe('single')
        })

        it('confirmBulkDelete targets all selected portfolios', () => {
            vm.toggleSelect('pfl-001')
            vm.toggleSelect('pfl-002')
            vm.confirmBulkDelete()
            expect(vm.showDeleteModal.value).toBe(true)
            expect(vm.deleteTargets.value.length).toBe(2)
            expect(vm.deleteMode.value).toBe('bulk')
        })

        it('confirmBulkDelete with a single selected row still uses the bulk confirmation', () => {
            vm.toggleSelect('pfl-001')
            vm.confirmBulkDelete()
            expect(vm.deleteTargets.value.length).toBe(1)
            expect(vm.deleteMode.value).toBe('bulk')
        })

        it('confirmBulkDelete does nothing when no row is selected', () => {
            vm.confirmBulkDelete()
            expect(vm.showDeleteModal.value).toBe(false)
            expect(vm.deleteTargets.value.length).toBe(0)
        })

        it('deletePortfolio removes the row and clears its selection', () => {
            const before = vm.getPortfolioList().length
            vm.toggleSelect('pfl-001')
            vm.confirmDelete(vm.getPortfolioList().find(p => p.id === 'pfl-001')!)
            vm.deletePortfolio()

            expect(vm.getPortfolioList().length).toBe(before - 1)
            expect(vm.getPortfolioList().find(p => p.id === 'pfl-001')).toBeUndefined()
            expect(vm.isSelected('pfl-001')).toBe(false)
            expect(vm.showDeleteModal.value).toBe(false)
        })

        it('bulk delete removes every selected portfolio', () => {
            const before = vm.getPortfolioList().length
            vm.toggleSelect('pfl-001')
            vm.toggleSelect('pfl-002')
            vm.confirmBulkDelete()
            vm.deletePortfolio()

            expect(vm.getPortfolioList().length).toBe(before - 2)
            expect(vm.getPortfolioList().map(p => p.id)).not.toContain('pfl-001')
            expect(vm.getPortfolioList().map(p => p.id)).not.toContain('pfl-002')
        })
    })

    describe('mutations from the PFL-002b modal (CREATE / EDIT)', () => {
        it('addPortfolio appends a new ACTIVE portfolio in VND by default', () => {
            const before = vm.getPortfolioList().length
            const created = vm.addPortfolio({id: 'pfl-test-new', name: 'Danh mục test'})
            expect(vm.getPortfolioList().length).toBe(before + 1)
            expect(created.status).toBe('ACTIVE')
            expect(created.currency).toBe('VND')
            expect(created.value).toBe(0)
        })

        it('addPortfolio keeps the currency sent by the modal', () => {
            const created = vm.addPortfolio({id: 'pfl-test-usd', name: 'USD Portfolio', currency: 'USD'})
            expect(created.currency).toBe('USD')
        })

        it('updatePortfolioRow renames the portfolio without touching its currency', () => {
            vm.updatePortfolioRow('pfl-001', {id: 'pfl-001', name: 'Danh mục chính đổi tên'})
            const row = vm.getPortfolioList().find(p => p.id === 'pfl-001')!
            expect(row.name).toBe('Danh mục chính đổi tên')
            expect(row.currency).toBe('VND')
        })

        it('updatePortfolioRow is a no-op for an unknown id', () => {
            const before = vm.getPortfolioList().length
            vm.updatePortfolioRow('pfl-does-not-exist', {id: 'x', name: 'y'})
            expect(vm.getPortfolioList().length).toBe(before)
        })
    })

    describe('format helpers', () => {
        it('formatCurrency groups thousands with vi-VN locale', () => {
            expect(vm.formatCurrency(150000000)).toBe('150.000.000')
        })

        it('formatPercent always shows a sign', () => {
            expect(vm.formatPercent(8.46)).toBe('+8.46%')
            expect(vm.formatPercent(-2.44)).toBe('-2.44%')
        })

        it('formatAllocation renders one decimal', () => {
            expect(vm.formatAllocation(52.3)).toBe('52.3%')
        })

        it('formatAUM switches to tỷ/triệu units', () => {
            expect(vm.formatAUM(250000000)).toContain('triệu')
            expect(vm.formatAUM(2500000000)).toContain('tỷ')
        })
    })

    describe('i18n', () => {
        it('vi and en maps have the same key set', () => {
            const viKeys = Object.keys(vm.i18n.vi).sort()
            const enKeys = Object.keys(vm.i18n.en).sort()
            expect(viKeys).toEqual(enKeys)
        })

        it('has no duplicate key definitions in either locale', () => {
            const source = readVmSource()
            for (const locale of ['vi', 'en'] as const) {
                const block = extractLocaleBlock(source, locale)
                const keys = Array.from(block.matchAll(/'([A-Z0-9_]+)'\s*:/g)).map(m => m[1])
                expect(keys.length).toBeGreaterThan(0)
                expect(new Set(keys).size).toBe(keys.length)
            }
        })

        it('every key used in index.vue exists in vi and en', () => {
            const source = readIndexVue()
            const used = new Set(Array.from(source.matchAll(/\bt\(\s*'([A-Z0-9_]+)'\s*\)/g)).map(m => m[1]))
            expect(used.size).toBeGreaterThan(0)

            const viKeys = Object.keys(vm.i18n.vi)
            const enKeys = Object.keys(vm.i18n.en)
            const missingVi = [...used].filter(k => !viKeys.includes(k))
            const missingEn = [...used].filter(k => !enKeys.includes(k))
            expect(missingVi).toEqual([])
            expect(missingEn).toEqual([])
        })

        it('every key used in index.vue is prefixed with PFL001_', () => {
            const source = readIndexVue()
            const used = Array.from(source.matchAll(/\bt\(\s*'([A-Z0-9_]+)'\s*\)/g)).map(m => m[1])
            const wrong = used.filter(k => !k.startsWith('PFL001_'))
            expect(wrong).toEqual([])
        })
    })
})
