import {describe, it, expect, beforeEach, vi} from 'vitest'
import * as vm from './pfl002.vm'

describe('PFL002a VM — Portfolio Detail', () => {
    beforeEach(() => {
        vm.initPortfolioData('pfl-001')
        vm.activeTab.value = 'overview'
        vm.activePeriod.value = '1y'
        vm.closeDeleteConfirm()
    })

    it('fmtMoney formats billions with Tỷ', () => {
        expect(vm.fmtMoney(150000000000)).toContain('Tỷ')
        expect(vm.fmtMoney(57500000000)).toContain('Tỷ')
    })

    it('fmtMoney formats millions with triệu', () => {
        expect(vm.fmtMoney(5000000)).toContain('triệu')
    })

    it('fmtMoney formats thousands', () => {
        expect(vm.fmtMoney(1500)).toContain('nghìn')
    })

    it('formatQuantity formats with locale', () => {
        expect(vm.formatQuantity(1000)).toBe('1.000')
        expect(vm.formatQuantity(0)).toBe('0')
    })

    it('positionGainPct computes gain percentage', () => {
        const pos = {symbol: 'VCB', quantity: 1000, avgCost: 50000, currentPrice: 57500, unrealizedGain: 7500000} as any
        const pct = vm.positionGainPct(pos)
        expect(pct).toBeCloseTo(15, 0)
    })

    it('positionGainPct returns 0 when costBasis is 0', () => {
        const pos = {symbol: 'X', quantity: 0, avgCost: 0, currentPrice: 100, unrealizedGain: 0} as any
        expect(vm.positionGainPct(pos)).toBe(0)
    })

    it('addPosition appends to livePositions', () => {
        const before = vm.livePositions.value.length
        vm.addPosition({symbol: 'TESTSYM', name: 'Test', quantity: 1, avgCost: 100, currentPrice: 100, marketValue: 100, unrealizedGain: 0, weight: 0, dayPct: 0, sector: 'X'} as any)
        expect(vm.livePositions.value.length).toBe(before + 1)
        expect(vm.livePositions.value[vm.livePositions.value.length - 1].symbol).toBe('TESTSYM')
    })

    it('deletePosition removes by symbol', () => {
        const before = vm.livePositions.value.length
        vm.addPosition({symbol: 'DELSYM', name: 'Test', quantity: 1, avgCost: 100, currentPrice: 100, marketValue: 100, unrealizedGain: 0, weight: 0, dayPct: 0, sector: 'X'} as any)
        expect(vm.livePositions.value.length).toBe(before + 1)

        vm.deletePosition('DELSYM')
        expect(vm.livePositions.value.length).toBe(before)
        expect(vm.livePositions.value.find(p => p.symbol === 'DELSYM')).toBeUndefined()
    })

    it('setTab updates activeTab', () => {
        vm.setTab('positions')
        expect(vm.activeTab.value).toBe('positions')
    })

    it('setPeriod updates activePeriod', () => {
        vm.setPeriod('3y')
        expect(vm.activePeriod.value).toBe('3y')
    })

    describe('portfolio loading (SPEC §9 state machine)', () => {
        it('loads the portfolio referenced by portfolioId', () => {
            vm.initPortfolioData('pfl-002')
            expect(vm.livePortfolio.value.id).toBe('pfl-002')
            expect(vm.livePortfolio.value.name).toBe('Danh mục dài hạn')
            expect(vm.notFound.value).toBe(false)
            expect(vm.error.value).toBe(false)
        })

        it('flags NOT_FOUND (not ERROR) for an unknown portfolioId', () => {
            vm.initPortfolioData('pfl-does-not-exist')
            expect(vm.notFound.value).toBe(true)
            // ERROR state phải còn khả dụng → không được set đồng thời với NOT_FOUND
            expect(vm.error.value).toBe(false)
        })

        it('retry reloads the portfolio and clears the not-found flag', () => {
            vm.initPortfolioData('pfl-does-not-exist')
            vm.retry('pfl-003')
            expect(vm.notFound.value).toBe(false)
            expect(vm.livePortfolio.value.id).toBe('pfl-003')
        })
    })

    describe('delete portfolio (soft delete — MOCK)', () => {
        it('confirmDeletePortfolio sets the portfolio INACTIVE and closes the confirm dialog', () => {
            vm.openDeletePortfolio()
            expect(vm.deleteConfirmOpen.value).toBe(true)

            vm.confirmDeletePortfolio()
            expect(vm.livePortfolio.value.status).toBe('INACTIVE')
            expect(vm.deleteConfirmOpen.value).toBe(false)
            expect(vm.toast.value?.message).toBe(vm.t('PFL002A_98'))
        })
    })

    describe('export Excel', () => {
        it('downloads an .xls file and shows the success toast', () => {
            const createObjectURL = vi.fn(() => 'blob:mock')
            const revokeObjectURL = vi.fn()
            const click = vi.fn()
            vi.stubGlobal('URL', {...URL, createObjectURL, revokeObjectURL})
            const createElement = vi.spyOn(document, 'createElement').mockReturnValue({
                href: '',
                download: '',
                click
            } as unknown as HTMLAnchorElement)

            vm.exportExcel()

            expect(createObjectURL).toHaveBeenCalledTimes(1)
            expect(click).toHaveBeenCalledTimes(1)
            expect(createElement.mock.results[0].value.download).toContain('.xls')
            expect(vm.toast.value?.message).toBe(vm.t('PFL002A_99'))
            expect(vm.exporting.value).toBe(false)

            createElement.mockRestore()
            vi.unstubAllGlobals()
        })
    })

    describe('i18n', () => {
        it('vi and en maps have the same key set', () => {
            expect(Object.keys(vm.i18n.vi).sort()).toEqual(Object.keys(vm.i18n.en).sort())
        })

        it('has no duplicate key definitions in either locale', () => {
            for (const locale of ['vi', 'en'] as const) {
                const keys = Object.keys(vm.i18n[locale])
                expect(new Set(keys).size).toBe(keys.length)
            }
        })

        it('exposes the delete-confirm and not-found copy in both locales', () => {
            const viMap = vm.i18n.vi as Record<string, string>
            const enMap = vm.i18n.en as Record<string, string>
            for (const key of ['PFL002A_93', 'PFL002A_96', 'PFL002A_97', 'PFL002A_98', 'PFL002A_99', 'PFL002A_100']) {
                expect(viMap[key]).toBeTruthy()
                expect(enMap[key]).toBeTruthy()
            }
        })

        it('maps transaction types to localised labels', () => {
            expect(vm.transactionTypeLabel('BUY')).toBe('Mua')
            expect(vm.transactionTypeLabel('SELL')).toBe('Bán')
            expect(vm.transactionTypeLabel('DIV')).toBe('Cổ tức')
            expect(vm.transactionTypeLabel('FEE')).toBe('Phí')
        })
    })
})