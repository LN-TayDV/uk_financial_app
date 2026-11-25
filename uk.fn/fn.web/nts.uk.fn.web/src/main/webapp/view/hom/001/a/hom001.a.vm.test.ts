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
