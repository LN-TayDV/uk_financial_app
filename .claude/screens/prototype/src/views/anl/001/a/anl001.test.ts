import {describe, it, expect, vi, beforeEach, afterEach} from 'vitest'
import * as vm from './anl001.vm'

/** Mock PortfolioData phù hợp type (bao gồm asOf — provenance WP7). */
function mockPortfolio(over: Partial<vm.PortfolioData> = {}): vm.PortfolioData {
    return {
        id: 'main', name: 'Test', alpha: 2.35, beta: 1.24, totalReturn: 18.5,
        ytd: 8.2, benchmarkReturn: 16.15, currency: 'VND',
        asOf: '2026-10-31T08:00:00+07:00', evidence: 'MOCK/DERIVED',
        ...over,
    }
}

describe('ANL-001a VM — Portfolio Analytics Dashboard', () => {
    beforeEach(() => {
        vm.screenState.value = 'INITIAL'
        vm.currentTab.value = 'performance'
        vm.currentPeriod.value = '1Y'
        vm.selectedPortfolio.value = 'main'
        vm.portfolio.value = null
        vm.risk.value = null
        vm.benchmarkRisk.value = null
        vm.holdings.value = []
        vm.allocations.value = []
        vm.performanceData.value = []
        vm.toastMessage.value = ''
        vm.toastType.value = 'success'
        vm.showToast.value = false
    })

    afterEach(() => {
        vi.restoreAllMocks()
    })

    it('has i18n keys for vi and en with parity', () => {
        const viKeys = Object.keys(vm.i18n.vi).sort()
        const enKeys = Object.keys(vm.i18n.en).sort()
        expect(viKeys).toEqual(enKeys)
        expect(viKeys.length).toBeGreaterThan(100)
    })

    it('t() returns translated Vietnamese string by default', () => {
        expect(vm.t('ANL001_1')).toBe('Phân tích danh mục')
        expect(vm.t('ANL001_4')).toBe('Làm mới')
        expect(vm.t('ANL001_20')).toBe('Alpha')
        expect(vm.t('ANL001_21')).toBe('Beta')
    })

    it('switchTab changes currentTab', () => {
        vm.switchTab('allocation')
        expect(vm.currentTab.value).toBe('allocation')
        vm.switchTab('risk')
        expect(vm.currentTab.value).toBe('risk')
        vm.switchTab('rebalance')
        expect(vm.currentTab.value).toBe('rebalance')
        vm.switchTab('performance')
        expect(vm.currentTab.value).toBe('performance')
    })

    it('changePeriod updates currentPeriod and shows toast', () => {
        vm.changePeriod('3M')
        expect(vm.currentPeriod.value).toBe('3M')
        expect(vm.toastMessage.value).toContain('Kỳ:')
        expect(vm.toastMessage.value).toContain('3M')
        expect(vm.showToast.value).toBe(true)
    })

    it('selectPortfolio sets selected portfolio and starts loading', async () => {
        vm.selectPortfolio('lt')
        expect(vm.selectedPortfolio.value).toBe('lt')
        expect(vm.screenState.value).toBe('LOADING')
        await vm.loadData()
        expect(vm.screenState.value).toBe('LOADED')
        expect(vm.portfolio.value?.id).toBe('main')
    })

    it('loadData transitions INITIAL → LOADING → LOADED with mock data', async () => {
        const promise = vm.loadData()
        expect(vm.screenState.value).toBe('LOADING')
        await promise

        expect(vm.screenState.value).toBe('LOADED')
        expect(vm.portfolio.value).not.toBeNull()
        expect(vm.portfolio.value?.id).toBe('main')
        expect(vm.portfolio.value?.name).toBe('Danh mục chính')
        expect(vm.risk.value).not.toBeNull()
        expect(vm.benchmarkRisk.value).not.toBeNull()
        expect(vm.holdings.value.length).toBeGreaterThan(0)
        expect(vm.allocations.value.length).toBeGreaterThan(0)
        expect(vm.performanceData.value.length).toBeGreaterThan(0)
    })

    it('fmtMoney formats billions as Tỷ', () => {
        expect(vm.fmtMoney(1_520_000_000)).toContain('Tỷ')
        expect(vm.fmtMoney(1_520_000_000)).toContain('1.52')
    })

    it('fmtMoney formats millions as M/Tr', () => {
        expect(vm.fmtMoney(1_050_000_000)).toContain('Tỷ')
        expect(vm.fmtMoney(1_500_000)).toMatch(/Tr|M/)
    })

    it('fmtMoney formats small amounts', () => {
        const result = vm.fmtMoney(123456)
        expect(result).toMatch(/123[.,]456/)
    })

    it('fmtPct formats with sign and one decimal', () => {
        expect(vm.fmtPct(3.7)).toBe('+3.7%')
        expect(vm.fmtPct(-7.9)).toBe('-7.9%')
        expect(vm.fmtPct(0)).toBe('+0.0%')
    })

    it('alphaClass returns positive when alpha > 1 (3-tier, UX-ANL001-06)', () => {
        vm.portfolio.value = mockPortfolio({alpha: 2.35})
        expect(vm.alphaClass.value).toBe('positive')
    })

    it('alphaClass returns warn (amber) for 0 < alpha <= 1', () => {
        vm.portfolio.value = mockPortfolio({alpha: 0.5})
        expect(vm.alphaClass.value).toBe('warn')
    })

    it('alphaClass returns negative when alpha < 0', () => {
        vm.portfolio.value = mockPortfolio({alpha: -1.5, benchmarkReturn: 20.0})
        expect(vm.alphaClass.value).toBe('negative')
    })

    it('betaClass returns positive when beta >= 0', () => {
        vm.portfolio.value = mockPortfolio()
        expect(vm.betaClass.value).toBe('positive')
    })

    it('betaClass returns negative when beta < 0', () => {
        vm.portfolio.value = mockPortfolio({beta: -0.5})
        expect(vm.betaClass.value).toBe('negative')
    })

    it('totalReturnClass returns positive when totalReturn >= 0', () => {
        vm.portfolio.value = mockPortfolio()
        expect(vm.totalReturnClass.value).toBe('positive')
    })

    it('totalReturnClass returns negative when totalReturn < 0', () => {
        vm.portfolio.value = mockPortfolio({totalReturn: -5.0})
        expect(vm.totalReturnClass.value).toBe('negative')
    })

    it('ytdClass returns positive when ytd >= 0', () => {
        vm.portfolio.value = mockPortfolio()
        expect(vm.ytdClass.value).toBe('positive')
    })

    it('ytdClass returns negative when ytd < 0', () => {
        vm.portfolio.value = mockPortfolio({ytd: -2.5})
        expect(vm.ytdClass.value).toBe('negative')
    })

    it('alphaValue formats with sign and 2 decimals', () => {
        vm.portfolio.value = mockPortfolio()
        expect(vm.alphaValue.value).toBe('+2.35%')
    })

    it('betaValue formats with 2 decimals', () => {
        vm.portfolio.value = mockPortfolio()
        expect(vm.betaValue.value).toBe('1.24')
    })

    it('totalReturnValue formats with sign and 1 decimal', () => {
        vm.portfolio.value = mockPortfolio()
        expect(vm.totalReturnValue.value).toBe('+18.5%')
    })

    it('ytdValue formats with sign and 1 decimal', () => {
        vm.portfolio.value = mockPortfolio()
        expect(vm.ytdValue.value).toBe('+8.2%')
    })

    it('onRefresh starts loading and shows refresh toast', () => {
        vm.onRefresh()
        expect(vm.screenState.value).toBe('LOADING')
        expect(vm.toastMessage.value).toContain('Làm mới')
        expect(vm.showToast.value).toBe(true)
    })

    it('onExport downloads CSV of holdings (fix UX-ANL001-03, no throw in jsdom)', () => {
        // jsdom không hỗ trợ Blob download đầy đủ — đảm bảo không ném lỗi (như APA001).
        expect(() => vm.onExport()).not.toThrow()
    })

    it('onRebalance switches to rebalance tab', () => {
        vm.currentTab.value = 'performance'
        vm.onRebalance()
        expect(vm.currentTab.value).toBe('rebalance')
    })

    it('onRebalanceCTA (VM fallback) shows toast khi chưa có router', () => {
        vm.onRebalanceCTA()
        expect(vm.showToast.value).toBe(true)
    })

    it('periodLabels maps all Period values to i18n keys', () => {
        expect(vm.periodLabels['1W']).toBe('ANL001_41')
        expect(vm.periodLabels['1M']).toBe('ANL001_42')
        expect(vm.periodLabels['3M']).toBe('ANL001_43')
        expect(vm.periodLabels['6M']).toBe('ANL001_44')
        expect(vm.periodLabels['1Y']).toBe('ANL001_11')
        expect(vm.periodLabels['3Y']).toBe('ANL001_12')
        expect(vm.periodLabels['ALL']).toBe('ANL001_45')
    })

    it('portfolios exports main, lt, st portfolios', () => {
        expect(vm.portfolios.length).toBe(3)
        expect(vm.portfolios[0].value).toBe('main')
        expect(vm.portfolios[1].value).toBe('lt')
        expect(vm.portfolios[2].value).toBe('st')
    })

    it('driftStatus classifies breach at >= threshold (BR-ANL-008)', () => {
        expect(vm.driftStatus(5)).toBe('breach')
        expect(vm.driftStatus(-5)).toBe('breach')
        expect(vm.driftStatus(4.9)).toBe('ok')
    })
})

describe('ANL-001a WP7 — Analysis layer (synthesis: comparison / trend / attribution / traceability)', () => {
    beforeEach(async () => {
        await vm.loadData()
    })

    it('treynor KPI exposed (CC-ANL-001-01) and within risk mock', () => {
        expect(vm.treynorValue.value).toBe('0.87')
        expect(vm.risk.value?.treynor).toBe(0.87)
    })

    it('correlation (Benninga Ch10) is unit-free and in [−1,1]', () => {
        const c = vm.risk.value?.correlation
        expect(c).not.toBeNull()
        expect(c).toBeGreaterThanOrEqual(-1)
        expect(c).toBeLessThanOrEqual(1)
    })

    it('comparisonRows build portfolio vs benchmark matrix with diff + formula + evidence', () => {
        const rows = vm.comparisonRows.value
        expect(rows.length).toBeGreaterThan(3)
        const sharpe = rows.find(r => r.id === 'sharpe')
        expect(sharpe).toBeDefined()
        expect(sharpe!.portfolio).toBe(1.45)
        expect(sharpe!.benchmark).toBe(1.12)
        // diff = portfolio − benchmark
        expect(sharpe!.diff).toBeCloseTo(0.33, 2)
        expect(sharpe!.formula).toBeTruthy()
        // metric chỉ có portfolio (không có benchmark counterpart) → benchmark null
        const corr = rows.find(r => r.id === 'correlation')
        expect(corr!.benchmark).toBeNull()
        expect(corr!.diff).toBeNull()
    })

    it('trendMatrix re-derives from performanceSeries (period-aware) and computes per-period alpha', () => {
        vm.currentPeriod.value = '3M'
        const cells = vm.trendMatrix.value
        // normalizeSeries: các period 1W→1M→3M (≤ 3M)
        expect(cells.map(c => c.period)).toEqual(['1W', '1M', '3M'])
        for (const c of cells) {
            expect(c.alpha).toBeCloseTo(c.portfolio - c.benchmark, 10)
        }
    })

    it('attributionRows = weight × P&L% sorted by |contribution|; total ≈ sum of contributions', () => {
        const rows = vm.attributionRows.value
        expect(rows.length).toBe(vm.holdings.value.length)
        const vnm = rows.find(r => r.symbol === 'VNM')
        expect(vnm).toBeDefined()
        expect(vnm!.contribution).toBeCloseTo(+(15.2 * 3.7 / 100).toFixed(3), 3)
        // sorted desc by |contribution|
        const abs = rows.map(r => Math.abs(r.contribution))
        expect([...abs]).toEqual([...abs].sort((a, b) => b - a))
        const sum = rows.reduce((s, r) => s + r.contribution, 0)
        expect(vm.totalAttribution.value).toBeCloseTo(+sum.toFixed(1), 1)
    })

    it('metricTraces cover every KPI + drift: conclusion → data → formula → source (SPEC §4.3)', () => {
        const ids = vm.metricTraces.map(tr => tr.id)
        for (const required of ['alpha', 'beta', 'volatility', 'sharpe', 'sortino', 'maxDrawdown', 'var95', 'cvar95', 'treynor', 'trackingError', 'infoRatio', 'drift']) {
            expect(ids, `missing trace ${required}`).toContain(required)
        }
        for (const tr of vm.metricTraces) {
            expect(tr.formula.length).toBeGreaterThan(0)
            expect(tr.source.length).toBeGreaterThan(0)
            expect(tr.period.length).toBeGreaterThan(0)
            expect(tr.evidence).toMatch(/VERIFIED|DERIVED|FINANCIAL_REFERENCE|MOCK|UNVERIFIED|DOMAIN_GAP/)
        }
        // Treynor trace gắn evidence book (CC-ANL-001-01)
        const treynor = vm.metricTraces.find(t => t.id === 'treynor')
        expect(treynor!.bookRef).toContain('elton9-Treynor')
    })

    it('evidenceLabel renders i18n labels for all evidence tiers', () => {
        expect(vm.evidenceLabel('MOCK')).toBe('MOCK')
        expect(vm.evidenceLabel('DERIVED')).toBe('DERIVED')
        expect(vm.evidenceLabel('FINANCIAL_REFERENCE')).toBe('FIN_REF')
        expect(vm.evidenceLabel('UNVERIFIED')).toBe('UNVERIFIED')
        expect(vm.evidenceLabel('DOMAIN_GAP')).toBe('DOMAIN_GAP')
        expect(vm.evidenceLabel('VERIFIED')).toBe('VERIFIED')
    })

    it('asOfLabel renders provenance (fix UX-ANL001-07) after load', () => {
        expect(vm.asOfLabel.value).toContain('Cập nhật')
        expect(vm.asOfLabel.value).toContain('PFL + SEC')
    })

    it('loadData populates asOf (provenance) on the portfolio mock', () => {
        expect(vm.portfolio.value?.asOf).toMatch(/^\d{4}-\d{2}-\d{2}/)
        expect(vm.risk.value?.calculatedAt).toMatch(/^\d{4}-\d{2}-\d{2}/)
        expect(vm.risk.value?.period).toBe('1Y')
    })
})
