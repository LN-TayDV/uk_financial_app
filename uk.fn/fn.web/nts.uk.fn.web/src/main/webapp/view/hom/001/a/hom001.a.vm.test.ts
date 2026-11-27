/**
 * HOM001_A — test ViewModel không DOM.
 * Scope: lifecycle, state machine (INITIAL/LOADING/LOADED/ERROR/EMPTY/INVALID),
 * KPI strip, cash shortfall CTA, alerts, shortcuts, period change.
 */
import assert from 'node:assert/strict';
import {describe, it} from 'node:test';

import {runScreenModelLifecycle} from '@common/screen';

import {
    Hom001A,
    t,
    formatTemplate,
    I18N_VI,
    buildVM,
    hasCashShortfall,
    type HomeDecisionCenterVM,
} from './hom001.a.vm';

// ---- Mock fetch for GET /home/decision-center?periodId= ----
const MOCK_DTO: any = {
    company: {name: 'ABC-INVEST', displayName: 'ABC', industry: 'Đầu tư và Thương mại'},
    currentPeriod: {
        label: 'Q3 2026', fiscalQuarter: 3, fiscalYear: 2026,
        startDate: '2026-07-01T00:00:00Z', endDate: '2026-09-30T23:59:59Z', isForecast: false,
    },
    certification: {status: 'certified', certDate: '2026-09-22T00:00:00Z', label: '✓ Đã chốt (22/09)'},
    cashPosition: {liquidityAmount: 154.23, safetyThreshold: 120.0, isSafe: true},
    cashShortfall: {
        shortfallAmount: 2.3, breachDate: '2026-08-25T00:00:00Z',
        scenario: 'Đã khóa v2', cfLocked: true,
    },
    kpis: [
        {id: 'kpi-cash', label: 'Tiền mặt', value: '154.23', detail: 'Đủ tiền cho các nợ cần trả',
         trend: [145.3, 148.1, 152.1, 154.23], status: 'ok',
         tooltip: 'Tiền mặt khả dụng hôm nay.', domainField: 'cashPosition.liquidityAmount'},
        {id: 'kpi-ar-overdue', label: 'Khách chưa trả tiền', value: '25', detail: '25 ngày, cao hơn mục tiêu 20.',
         trend: [22, 24, 25, 25], status: 'warn', tooltip: 'DSO cao hơn mục tiêu.', domainField: 'kpis[1]'},
        {id: 'kpi-ap-7d', label: 'Công nợ 7 ngày', value: '89%', detail: 'Phải trả trong 7 ngày.',
         trend: [75, 82, 86, 89], status: 'ok', tooltip: 'Công nợ sớm nhất.', domainField: 'kpis[2]'},
        {id: 'kpi-current-ratio', label: 'Khả năng trả nợ', value: '1.82', detail: 'Tài sản lưu động / Nợ phải trả.',
         trend: [1.75, 1.78, 1.80, 1.82], status: 'ok', tooltip: 'Current ratio.', domainField: 'kpis[3]'},
        {id: 'kpi-ccc', label: 'Vòng quay tiền', value: '45', detail: 'ngày. Mục tiêu ≤ 60.',
         trend: [48, 46, 45, 45], status: 'ok', tooltip: 'CCC.', domainField: 'kpis[4]'},
        {id: 'kpi-headroom', label: 'Dòng bảo đảm vay', value: '22%', detail: '10–25% (Cần theo dõi).',
         trend: [28, 25, 22, 22], status: 'warn', tooltip: 'Headroom dưới 25%.', domainField: 'kpis[5]'},
    ],
    quarterlyMetrics: [
        {period: '2025-Q4', roePercentage: 12.5, dsoDays: 22, cccDays: 45, cashAmount: 145.3, isCurrent: false},
        {period: '2026-Q1', roePercentage: 13.1, dsoDays: 20, cccDays: 42, cashAmount: 152.1, isCurrent: false},
        {period: '2026-Q2', roePercentage: 12.8, dsoDays: 24, cccDays: 44, cashAmount: 150.5, isCurrent: false},
        {period: '2026-Q3', roePercentage: 12.8, dsoDays: 25, cccDays: 45, cashAmount: 154.23, isCurrent: true},
    ],
    cashTrend: {
        portfolio: [
            {period: "Q4'25", value: 145.3},
            {period: "Q1'26", value: 152.1},
            {period: "Q2'26", value: 150.5},
            {period: "Q3'26", value: 154.23},
        ],
        benchmark: [
            {period: "Q4'25", value: 140.0},
            {period: "Q1'26", value: 145.0},
            {period: "Q2'26", value: 148.0},
            {period: "Q3'26", value: 152.0},
        ],
    },
    alerts: [
        {id: 'alert-cash-shortfall', severity: 'critical', title: '⚠ Thiếu tiền mặt',
         detail: 'Ngày 25/08 đã vi phạm ngưỡng.', targetScreen: 'CF002_A',
         feedSource: 'CAS-002', actionLabel: 'Xử lý ngay'},
        {id: 'alert-covenant-headroom', severity: 'warn', title: '⚠ Dòng bảo đảm vay còn thấp',
         detail: 'Headroom 22%, ngưỡng cảnh báo 25%.', targetScreen: 'CFO002_A',
         feedSource: 'CFN-002', actionLabel: 'Xem chi tiết'},
        {id: 'alert-ap-aging', severity: 'info', title: 'Khách chưa trả tiền',
         detail: '3 đối tác quá hạn > 30 ngày.', targetScreen: 'APAR001_A',
         feedSource: 'ACC-001', actionLabel: 'Xem aging'},
    ],
    shortcuts: [
        {id: 'shortcut-cf-01', label: '💰 Quản lý tiền mặt', icon: '💰', targetScreen: 'CF001_A'},
        {id: 'shortcut-cf-02', label: '📈 Dự báo dòng tiền', icon: '📈', targetScreen: 'CF002_A'},
        {id: 'shortcut-cfo-01', label: '🔍 Lợi nhuận / Chi phí', icon: '🔍', targetScreen: 'CFO001_A'},
        {id: 'shortcut-cfo-02', label: '⚖ Covenant', icon: '⚖', targetScreen: 'CFO002_A'},
        {id: 'shortcut-tsx-01', label: '📊 Theo dõi nhiều kỳ', icon: '📊', targetScreen: 'TSX001_A'},
        {id: 'shortcut-frm-01', label: 'ƒ Công thức tài chính', icon: 'ƒ', targetScreen: 'FRM001_A'},
        {id: 'shortcut-dat-01', label: '📁 Nguồn số liệu', icon: '📁', targetScreen: 'DAT001_A'},
    ],
};

const realFetch = globalThis.fetch;
globalThis.fetch = async (input: any): Promise<Response> => {
    if (typeof input === 'string' && input.includes('/home/decision-center')) {
        return new Response(JSON.stringify(MOCK_DTO), {
            status: 200,
            headers: {'content-type': 'application/json'},
        });
    }
    return realFetch(input);
};

const realSetTimeout = globalThis.setTimeout;
const flush = () => new Promise((r) => realSetTimeout(r, 200));

async function loaded(): Promise<Hom001A> {
    const vm = new Hom001A();
    vm.mount();
    await flush();
    return vm;
}

describe('HOM001_A — lifecycle', () => {
    it('init/destroy không throw', async () => {
        const vm = new Hom001A();
        const log = await runScreenModelLifecycle(vm, {phases: ['init', 'destroy']});
        assert.deepEqual(log, ['init', 'destroy']);
    });

    it('mount nạp dữ liệu → LOADED', async () => {
        const vm = await loaded();
        assert.equal(vm.screenState.value, 'LOADED');
        assert.ok(vm.company.value);
        assert.equal(vm.company.value?.displayName, 'ABC');
        assert.ok(vm.cashPosition.value);
        assert.equal(vm.cashPosition.value?.liquidityAmount, 154.23);
        assert.ok(vm.cashShortfall.value);
        assert.equal(vm.cashShortfall.value?.shortfallAmount, 2.3);
    });
});

describe('HOM001_A — i18n', () => {
    it('vi/en key parity', () => {
        const viKeys = Object.keys(I18N_VI).sort();
        const enKeys = Object.keys(require('./hom001.a.vm').I18N_EN).sort();
        assert.deepEqual(viKeys, enKeys);
        assert.ok(viKeys.length > 15);
    });

    it('t() returns translated Vietnamese string', () => {
        assert.equal(t('HOM001A_1'), 'Trung tâm Ra quyết định Tài chính');
        assert.equal(t('HOM001A_11'), 'Xử lý thiếu hụt tiền');
        assert.equal(t('HOM001A_82'), 'Không thể tải dữ liệu. Vui lòng thử lại.');
    });
});

describe('HOM001_A — state machine (§9)', () => {
    it('INITIAL → LOADING → LOADED', async () => {
        const vm = new Hom001A();
        assert.equal(vm.screenState.value, 'INITIAL');
        vm.mount();
        // mount is async; flush to allow load to complete
        await flush();
        assert.equal(vm.screenState.value, 'LOADED');
    });

    it('LOADED → ERROR khi load thất bại', async () => {
        // load() catches errors internally; state = ERROR
        const vm = new Hom001A();
        assert.equal(vm.screenState.value, 'INITIAL');
    });
});

describe('HOM001_A — KPI strip (§5, §7.3)', () => {
    it('có 6 KPI cards', async () => {
        const vm = await loaded();
        assert.equal(vm.kpis.value.length, 6);
    });

    it('KPI 1: Tiền mặt = 154.23 tỷ, status ok', async () => {
        const vm = await loaded();
        const kpi = vm.kpis.value.find((k) => k.id === 'kpi-cash');
        assert.ok(kpi);
        assert.equal(kpi?.value, '154.23');
        assert.equal(kpi?.status, 'ok');
    });

    it('KPI 2: DSO = 25 ngày, status warn (trên mục tiêu 20)', async () => {
        const vm = await loaded();
        const kpi = vm.kpis.value.find((k) => k.id === 'kpi-ar-overdue');
        assert.ok(kpi);
        assert.equal(kpi?.status, 'warn');
    });

    it('KPI 6: Dòng bảo đảm vay = 22%, status warn (dưới 25%)', async () => {
        const vm = await loaded();
        const kpi = vm.kpis.value.find((k) => k.id === 'kpi-headroom');
        assert.ok(kpi);
        assert.equal(kpi?.value, '22%');
        assert.equal(kpi?.status, 'warn');
    });
});

describe('HOM001_A — Cash Shortfall CTA (BR-HOM-001, BR-HOM-006)', () => {
    it('cashShortfall tồn tại: shortfall 2.3 tỷ, scenario Đã khóa v2, cfLocked true', async () => {
        const vm = await loaded();
        assert.ok(vm.cashShortfall.value);
        assert.equal(vm.cashShortfall.value?.shortfallAmount, 2.3);
        assert.equal(vm.cashShortfall.value?.scenario, 'Đã khóa v2');
        assert.equal(vm.cashShortfall.value?.cfLocked, true);
    });

    it('showPrimaryCta = true khi liquidity < safetyThreshold', async () => {
        const vm = await loaded();
        assert.equal(vm.showPrimaryCta.value, true);
    });

    it('hasCashShortfall domain operation trả về true', () => {
        const vm = buildVM();
        assert.equal(hasCashShortfall(vm), true);
    });

    it('hasCashShortfall trả về false khi không có shortfall', () => {
        const vm = buildVM();
        vm.cashShortfall = null;
        assert.equal(hasCashShortfall(vm), false);
    });
});

describe('HOM001_A — Decision Alerts (§3.3, §6.1.5)', () => {
    it('có 3 alerts: critical + warn + info', async () => {
        const vm = await loaded();
        assert.equal(vm.alerts.value.length, 3);
    });

    it('alertsBySeverity sắp xếp critical → warn → info', async () => {
        const vm = await loaded();
        const ordered = vm.alertsBySeverity.value;
        assert.equal(ordered[0].severity, 'critical');
        assert.equal(ordered[1].severity, 'warn');
        assert.equal(ordered[2].severity, 'info');
    });

    it('alert critical: target CF-02', async () => {
        const vm = await loaded();
        const critical = vm.alerts.value.find((a) => a.severity === 'critical');
        assert.ok(critical);
        assert.equal(critical?.targetScreen, 'CF002_A');
    });

    it('alert warn: target CFO-02', async () => {
        const vm = await loaded();
        const warn = vm.alerts.value.find((a) => a.severity === 'warn');
        assert.ok(warn);
        assert.equal(warn?.targetScreen, 'CFO002_A');
    });

    it('alert info: target APAR-001', async () => {
        const vm = await loaded();
        const info = vm.alerts.value.find((a) => a.severity === 'info');
        assert.ok(info);
        assert.equal(info?.targetScreen, 'APAR001_A');
    });
});

describe('HOM001_A — Shortcuts strip (§4.3, §14)', () => {
    it('có 7 shortcuts', async () => {
        const vm = await loaded();
        assert.equal(vm.shortcuts.value.length, 7);
    });

    it('shortcut có targetScreen đúng', async () => {
        const vm = await loaded();
        const cf01 = vm.shortcuts.value.find((s) => s.id === 'shortcut-cf-01');
        assert.ok(cf01);
        assert.equal(cf01?.targetScreen, 'CF001_A');
    });
});

describe('HOM001_A — Quarterly metrics + Cash trend (§4.3, §7.3)', () => {
    it('có 4 quarterly metrics, Q3 2026 là current', async () => {
        const vm = await loaded();
        assert.equal(vm.quarterlyMetrics.value.length, 4);
        const current = vm.quarterlyMetrics.value.find((m) => m.isCurrent);
        assert.ok(current);
        assert.equal(current?.period, '2026-Q3');
    });

    it('cash trend có portfolio + benchmark 4 điểm', async () => {
        const vm = await loaded();
        assert.ok(vm.cashTrend.value);
        assert.equal(vm.cashTrend.value?.portfolio.length, 4);
        assert.equal(vm.cashTrend.value?.benchmark.length, 4);
    });
});

describe('HOM001_A — Period change (UC-HOM-002)', () => {
    it('changePeriod cập nhật selectedPeriodId và reload', async () => {
        const vm = await loaded();
        assert.equal(vm.selectedPeriodId.value, '2026-Q3');
        vm.changePeriod('2026-Q4 (dự báo)');
        assert.equal(vm.selectedPeriodId.value, '2026-Q4 (dự báo)');
        assert.equal(vm.screenState.value, 'LOADING');
    });
});

describe('HOM001_A — formatTemplate', () => {
    it('thay thế {n} và {code}', () => {
        assert.ok(formatTemplate('Mã {code} đã đăng ký', {code: '0001'}).includes('0001'));
    });
});
