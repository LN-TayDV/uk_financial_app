/**
 * ANL001_A — test ViewModel không DOM.
 * Scope: lifecycle, i18n vi/en parity, loadData, KPI formatting, alpha 3-tier,
 * drift status, comparison rows, trend matrix, attribution, metric traces,
 * Treynor, evidence labels.
 */
import assert from 'node:assert/strict';
import {describe, it} from 'node:test';

import {runScreenModelLifecycle} from '@common/screen';

import {
    Anl001A,
    computeTreynorRatio,
    DRIFT_THRESHOLD,
    driftStatus,
    evidenceLabel,
    fmtComparisonValue,
    fmtMoney,
    fmtPct,
    periodLabels,
    portfolios,
    RISK_FREE_RATE,
    t,
} from './anl001.a.vm';

const realSetTimeout = globalThis.setTimeout;
const flush = () => new Promise((r) => realSetTimeout(r, 500));

describe('ANL001_A — lifecycle', () => {
    it('init/destroy không throw', async () => {
        const vm = new Anl001A();
        const log = await runScreenModelLifecycle(vm, {phases: ['init', 'destroy']});
        assert.deepEqual(log, ['init', 'destroy']);
    });

    it('mount → loadData → LOADED', async () => {
        const vm = new Anl001A();
        vm.mount();
        assert.equal(vm.screenState.value, 'LOADING');
        await flush();
        assert.equal(vm.screenState.value, 'LOADED');
    });
});

describe('ANL001_A — i18n', () => {
    it('vi/en key parity', () => {
        const viKeys = Object.keys(require('./anl001.a.vm').I18N_VI).sort();
        const enKeys = Object.keys(require('./anl001.a.vm').I18N_EN).sort();
        assert.deepEqual(viKeys, enKeys);
        assert.ok(viKeys.length > 100);
    });

    it('t() returns translated Vietnamese string', () => {
        const vm = new Anl001A();
        assert.equal(t('ANL001A_1'), 'Phân tích danh mục');
        assert.equal(t('ANL001A_4'), 'Làm mới');
        assert.equal(t('ANL001A_18'), 'Alpha');
    });
});

describe('ANL001_A — tab & period', () => {
    it('switchTab changes currentTab', () => {
        const vm = new Anl001A();
        vm.switchTab('allocation');
        assert.equal(vm.currentTab.value, 'allocation');
        vm.switchTab('risk');
        assert.equal(vm.currentTab.value, 'risk');
        vm.switchTab('rebalance');
        assert.equal(vm.currentTab.value, 'rebalance');
        vm.switchTab('performance');
        assert.equal(vm.currentTab.value, 'performance');
    });

    it('changePeriod updates currentPeriod and shows toast', () => {
        const vm = new Anl001A();
        vm.changePeriod('3M');
        assert.equal(vm.currentPeriod.value, '3M');
        assert.ok(vm.toastMessage.value.includes('Kỳ:'));
        assert.ok(vm.toastMessage.value.includes('3M'));
        assert.equal(vm.showToast.value, true);
    });

    it('selectPortfolio sets selected portfolio and starts loading', async () => {
        const vm = new Anl001A();
        vm.selectPortfolio('lt');
        assert.equal(vm.selectedPortfolio.value, 'lt');
        assert.equal(vm.screenState.value, 'LOADING');
        await flush();
        assert.equal(vm.screenState.value, 'LOADED');
        assert.ok(vm.portfolio.value);
        assert.equal(vm.portfolio.value?.id, 'main');
    });

    it('loadData transitions INITIAL → LOADING → LOADED with mock data', async () => {
        const vm = new Anl001A();
        const promise = vm.loadData();
        assert.equal(vm.screenState.value, 'LOADING');
        await promise;
        assert.equal(vm.screenState.value, 'LOADED');
        assert.ok(vm.portfolio.value);
        assert.equal(vm.portfolio.value?.id, 'main');
        assert.equal(vm.portfolio.value?.name, 'Danh mục chính');
        assert.ok(vm.risk.value);
        assert.ok(vm.benchmarkRisk.value);
        assert.ok(vm.holdings.value.length > 0);
        assert.ok(vm.allocations.value.length > 0);
        assert.ok(vm.performanceData.value.length > 0);
    });
});

describe('ANL001_A — formatting', () => {
    it('fmtMoney formats billions as Tỷ', () => {
        const vm = new Anl001A();
        assert.ok(fmtMoney(1_520_000_000).includes('Tỷ'));
        assert.ok(fmtMoney(1_520_000_000).includes('1.52'));
    });

    it('fmtMoney formats millions as Tỷ/Tr', () => {
        const vm = new Anl001A();
        assert.ok(fmtMoney(1_050_000_000).includes('Tỷ'));
        assert.match(fmtMoney(1_500_000), /Tr|M/);
    });

    it('fmtMoney formats small amounts', () => {
        const vm = new Anl001A();
        const result = fmtMoney(123456);
        assert.match(result, /123[.,]456/);
    });

    it('fmtPct formats with sign and one decimal', () => {
        const vm = new Anl001A();
        assert.equal(fmtPct(3.7), '+3.7%');
        assert.equal(fmtPct(-7.9), '-7.9%');
        assert.equal(fmtPct(0), '+0.0%');
    });
});

describe('ANL001_A — alpha 3-tier (UX-ANL001-06)', () => {
    it('alphaClass positive when alpha > 1', () => {
        const vm = new Anl001A();
        vm.portfolio.value = {id: 'main', name: 'Test', alpha: 2.35, beta: 1.24, totalReturn: 18.5, ytd: 8.2, benchmarkReturn: 16.15, currency: 'VND', asOf: '2026-10-31T08:00:00+07:00', evidence: 'MOCK/DERIVED'};
        assert.equal(vm.alphaClass.value, 'positive');
    });

    it('alphaClass warn (amber) for 0 < alpha <= 1', () => {
        const vm = new Anl001A();
        vm.portfolio.value = {id: 'main', name: 'Test', alpha: 0.5, beta: 1.24, totalReturn: 18.5, ytd: 8.2, benchmarkReturn: 16.15, currency: 'VND', asOf: '2026-10-31T08:00:00+07:00', evidence: 'MOCK/DERIVED'};
        assert.equal(vm.alphaClass.value, 'warn');
    });

    it('alphaClass negative when alpha < 0', () => {
        const vm = new Anl001A();
        vm.portfolio.value = {id: 'main', name: 'Test', alpha: -1.5, beta: 1.24, totalReturn: 18.5, ytd: 8.2, benchmarkReturn: 20.0, currency: 'VND', asOf: '2026-10-31T08:00:00+07:00', evidence: 'MOCK/DERIVED'};
        assert.equal(vm.alphaClass.value, 'negative');
    });

    it('alphaValue formats with sign and 2 decimals', () => {
        const vm = new Anl001A();
        vm.portfolio.value = {id: 'main', name: 'Test', alpha: 2.35, beta: 1.24, totalReturn: 18.5, ytd: 8.2, benchmarkReturn: 16.15, currency: 'VND', asOf: '2026-10-31T08:00:00+07:00', evidence: 'MOCK/DERIVED'};
        assert.equal(vm.alphaValue.value, '+2.35%');
    });
});

describe('ANL001_A — beta / total return / ytd', () => {
    it('betaClass positive when beta >= 0', () => {
        const vm = new Anl001A();
        vm.portfolio.value = {id: 'main', name: 'Test', alpha: 2.35, beta: 1.24, totalReturn: 18.5, ytd: 8.2, benchmarkReturn: 16.15, currency: 'VND', asOf: '2026-10-31T08:00:00+07:00', evidence: 'MOCK/DERIVED'};
        assert.equal(vm.betaClass.value, 'positive');
    });

    it('betaClass negative when beta < 0', () => {
        const vm = new Anl001A();
        vm.portfolio.value = {id: 'main', name: 'Test', alpha: 2.35, beta: -0.5, totalReturn: 18.5, ytd: 8.2, benchmarkReturn: 16.15, currency: 'VND', asOf: '2026-10-31T08:00:00+07:00', evidence: 'MOCK/DERIVED'};
        assert.equal(vm.betaClass.value, 'negative');
    });

    it('totalReturnClass positive when totalReturn >= 0', () => {
        const vm = new Anl001A();
        vm.portfolio.value = {id: 'main', name: 'Test', alpha: 2.35, beta: 1.24, totalReturn: 18.5, ytd: 8.2, benchmarkReturn: 16.15, currency: 'VND', asOf: '2026-10-31T08:00:00+07:00', evidence: 'MOCK/DERIVED'};
        assert.equal(vm.totalReturnClass.value, 'positive');
    });

    it('totalReturnClass negative when totalReturn < 0', () => {
        const vm = new Anl001A();
        vm.portfolio.value = {id: 'main', name: 'Test', alpha: 2.35, beta: 1.24, totalReturn: -5.0, ytd: 8.2, benchmarkReturn: 16.15, currency: 'VND', asOf: '2026-10-31T08:00:00+07:00', evidence: 'MOCK/DERIVED'};
        assert.equal(vm.totalReturnClass.value, 'negative');
    });

    it('ytdClass positive when ytd >= 0', () => {
        const vm = new Anl001A();
        vm.portfolio.value = {id: 'main', name: 'Test', alpha: 2.35, beta: 1.24, totalReturn: 18.5, ytd: 8.2, benchmarkReturn: 16.15, currency: 'VND', asOf: '2026-10-31T08:00:00+07:00', evidence: 'MOCK/DERIVED'};
        assert.equal(vm.ytdClass.value, 'positive');
    });

    it('ytdClass negative when ytd < 0', () => {
        const vm = new Anl001A();
        vm.portfolio.value = {id: 'main', name: 'Test', alpha: 2.35, beta: 1.24, totalReturn: 18.5, ytd: -2.5, benchmarkReturn: 16.15, currency: 'VND', asOf: '2026-10-31T08:00:00+07:00', evidence: 'MOCK/DERIVED'};
        assert.equal(vm.ytdClass.value, 'negative');
    });

    it('totalReturnValue formats with sign and 1 decimal', () => {
        const vm = new Anl001A();
        vm.portfolio.value = {id: 'main', name: 'Test', alpha: 2.35, beta: 1.24, totalReturn: 18.5, ytd: 8.2, benchmarkReturn: 16.15, currency: 'VND', asOf: '2026-10-31T08:00:00+07:00', evidence: 'MOCK/DERIVED'};
        assert.equal(vm.totalReturnValue.value, '+18.5%');
    });

    it('ytdValue formats with sign and 1 decimal', () => {
        const vm = new Anl001A();
        vm.portfolio.value = {id: 'main', name: 'Test', alpha: 2.35, beta: 1.24, totalReturn: 18.5, ytd: 8.2, benchmarkReturn: 16.15, currency: 'VND', asOf: '2026-10-31T08:00:00+07:00', evidence: 'MOCK/DERIVED'};
        assert.equal(vm.ytdValue.value, '+8.2%');
    });
});

describe('ANL001_A — actions', () => {
    it('onRefresh starts loading and shows refresh toast', () => {
        const vm = new Anl001A();
        vm.onRefresh();
        assert.equal(vm.screenState.value, 'LOADING');
        assert.ok(vm.toastMessage.value.includes('Làm mới'));
        assert.equal(vm.showToast.value, true);
    });

    it('onExport downloads CSV of holdings (no throw)', () => {
        const vm = new Anl001A();
        assert.doesNotThrow(() => vm.onExport());
    });

    it('onRebalance switches to rebalance tab', () => {
        const vm = new Anl001A();
        vm.currentTab.value = 'performance';
        vm.onRebalance();
        assert.equal(vm.currentTab.value, 'rebalance');
    });

    it('onRebalanceCTA shows toast khi chưa có router', () => {
        const vm = new Anl001A();
        vm.onRebalanceCTA();
        assert.equal(vm.showToast.value, true);
    });
});

describe('ANL001_A — drift (BR-ANL-008)', () => {
    it('driftStatus classifies breach at >= threshold', () => {
        const vm = new Anl001A();
        assert.equal(driftStatus(5), 'breach');
        assert.equal(driftStatus(-5), 'breach');
        assert.equal(driftStatus(4.9), 'ok');
    });

    it('DRIFT_THRESHOLD = 5', () => {
        assert.equal(DRIFT_THRESHOLD, 5);
    });
});

describe('ANL001_A — Treynor (CC-ANL-001-01)', () => {
    it('computeTreynorRatio returns (Rp − Rf) / β', () => {
        assert.equal(computeTreynorRatio(18.5, 1.24), (18.5 - 4) / 1.24);
    });

    it('computeTreynorRatio returns null khi β = 0', () => {
        assert.equal(computeTreynorRatio(18.5, 0), null);
    });

    it('treynorValue exposed within risk mock', async () => {
        const vm = new Anl001A();
        await vm.loadData();
        assert.equal(vm.treynorValue.value, '0.87');
        assert.equal(vm.risk.value?.treynor, 0.87);
    });
});

describe('ANL001_A — portfolios & periods', () => {
    it('portfolios exports main, lt, st portfolios', () => {
        const vm = new Anl001A();
        assert.equal(portfolios.length, 3);
        assert.equal(portfolios[0].value, 'main');
        assert.equal(portfolios[1].value, 'lt');
        assert.equal(portfolios[2].value, 'st');
    });

    it('periodLabels maps all Period values to i18n keys', () => {
        const vm = new Anl001A();
        assert.equal(periodLabels['1W'], 'ANL001A_41');
        assert.equal(periodLabels['1M'], 'ANL001A_42');
        assert.equal(periodLabels['3M'], 'ANL001A_43');
        assert.equal(periodLabels['6M'], 'ANL001A_44');
        assert.equal(periodLabels['1Y'], 'ANL001A_11');
        assert.equal(periodLabels['3Y'], 'ANL001A_12');
        assert.equal(periodLabels['ALL'], 'ANL001A_45');
    });
});

describe('ANL001_A — WP7 analysis layer', () => {
    it('comparisonRows build portfolio vs benchmark matrix with diff + formula + evidence', async () => {
        const vm = new Anl001A();
        await vm.loadData();
        const rows = vm.comparisonRows.value;
        assert.ok(rows.length > 3);
        const sharpe = rows.find((r) => r.id === 'sharpe');
        assert.ok(sharpe);
        assert.equal(sharpe!.portfolio, 1.45);
        assert.equal(sharpe!.benchmark, 1.12);
        assert.ok(sharpe!.diff !== null);
        assert.ok(sharpe!.formula.length > 0);

        const corr = rows.find((r) => r.id === 'correlation');
        assert.ok(corr);
        assert.equal(corr!.benchmark, null);
        assert.equal(corr!.diff, null);
    });

    it('trendMatrix re-derives from performanceSeries and computes per-period alpha', async () => {
        const vm = new Anl001A();
        await vm.loadData();
        vm.currentPeriod.value = '3M';
        const cells = vm.trendMatrix.value;
        assert.deepEqual(cells.map((c) => c.period), ['1W', '1M', '3M']);
        for (const c of cells) {
            assert.ok(c.alpha === +(c.portfolio - c.benchmark).toFixed(2));
        }
    });

    it('attributionRows = weight × P&L% sorted by |contribution|', async () => {
        const vm = new Anl001A();
        await vm.loadData();
        const rows = vm.attributionRows.value;
        assert.equal(rows.length, vm.holdings.value.length);
        const vnm = rows.find((r) => r.symbol === 'VNM');
        assert.ok(vnm);
        assert.equal(vnm!.contribution, +(15.2 * 3.7 / 100).toFixed(3));

        const abs = rows.map((r) => Math.abs(r.contribution));
        assert.deepEqual([...abs], [...abs].sort((a, b) => b - a));

        const sum = rows.reduce((s, r) => s + r.contribution, 0);
        assert.ok(vm.totalAttribution.value === +sum.toFixed(1));
    });

    it('metricTraces cover every KPI + drift: conclusion → data → formula → source', async () => {
        const vm = new Anl001A();
        await vm.loadData();
        const ids = vm.metricTraces.value.map((tr) => tr.id);
        for (const required of ['alpha', 'beta', 'volatility', 'sharpe', 'sortino', 'maxDrawdown', 'var95', 'cvar95', 'treynor', 'trackingError', 'infoRatio', 'drift']) {
            assert.ok(ids.includes(required), `missing trace ${required}`);
        }
        for (const tr of vm.metricTraces.value) {
            assert.ok(tr.formula.length > 0);
            assert.ok(tr.source.length > 0);
            assert.ok(tr.period.length > 0);
            assert.match(tr.evidence, /VERIFIED|DERIVED|FINANCIAL_REFERENCE|MOCK|UNVERIFIED|DOMAIN_GAP/);
        }

        const treynor = vm.metricTraces.value.find((t) => t.id === 'treynor');
        assert.ok(treynor);
        assert.ok(treynor!.bookRef?.includes('elton9-Treynor'));
    });

    it('evidenceLabel renders i18n labels for all evidence tiers', () => {
        const vm = new Anl001A();
        assert.equal(evidenceLabel('MOCK'), t('ANL001A_101'));
        assert.equal(evidenceLabel('DERIVED'), t('ANL001A_102'));
        assert.equal(evidenceLabel('FINANCIAL_REFERENCE'), t('ANL001A_103'));
        assert.equal(evidenceLabel('UNVERIFIED'), t('ANL001A_104'));
        assert.equal(evidenceLabel('DOMAIN_GAP'), t('ANL001A_3'));
        assert.equal(evidenceLabel('VERIFIED'), 'VERIFIED');
    });

    it('asOfLabel renders provenance after load', async () => {
        const vm = new Anl001A();
        await vm.loadData();
        assert.ok(vm.asOfLabel.value.includes('Cập nhật'));
        assert.ok(vm.asOfLabel.value.includes('PFL + SEC'));
    });

    it('loadData populates asOf (provenance) on the portfolio mock', async () => {
        const vm = new Anl001A();
        await vm.loadData();
        assert.match(vm.portfolio.value?.asOf ?? '', /^\d{4}-\d{2}-\d{2}/);
        assert.match(vm.risk.value?.calculatedAt ?? '', /^\d{4}-\d{2}-\d{2}/);
        assert.equal(vm.risk.value?.period, '1Y');
    });

    it('fmtComparisonValue formats per row format', () => {
        const vm = new Anl001A();
        const ratioRow: any = {format: 'ratio', diff: null};
        assert.equal(fmtComparisonValue(ratioRow, 1.45), '1.45');
        assert.equal(fmtComparisonValue(ratioRow, null), '—');

        const pctRow: any = {format: 'percent', diff: null};
        assert.equal(fmtComparisonValue(pctRow, 3.7), '+3.7%');
        assert.equal(fmtComparisonValue(pctRow, -7.9), '-7.9%');

        const numRow: any = {format: 'number', diff: null};
        assert.equal(fmtComparisonValue(numRow, 100), '100.00');
    });

    it('totalAttribution ≈ sum of contributions', async () => {
        const vm = new Anl001A();
        await vm.loadData();
        const rows = vm.attributionRows.value;
        const sum = rows.reduce((s, r) => s + r.contribution, 0);
        assert.ok(vm.totalAttribution.value === +sum.toFixed(1));
    });
});
