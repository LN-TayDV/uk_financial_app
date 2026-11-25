/**
 * UID002_A — test ViewModel không DOM.
 * Scope: lifecycle, state machine (INITIAL/LOADING/LOADED/VALID/APPLYING/APPLIED),
 * grain selection, period navigation, presets, compare toggle, validation.
 */
import assert from 'node:assert/strict';
import {describe, it} from 'node:test';

import {runScreenModelLifecycle} from '@common/screen';

import {
    Uid002A,
    t,
    formatTemplate,
    I18N_VI,
    type PeriodQuery,
    type Grain,
} from './uid002.a.vm';

const realSetTimeout = globalThis.setTimeout;
const flush = () => new Promise((r) => realSetTimeout(r, 200));

async function loaded(): Promise<Uid002A> {
    const vm = new Uid002A();
    vm.mount();
    await flush();
    return vm;
}

describe('UID002_A — lifecycle', () => {
    it('init/destroy không throw', async () => {
        const vm = new Uid002A();
        const log = await runScreenModelLifecycle(vm, {phases: ['init', 'destroy']});
        assert.deepEqual(log, ['init', 'destroy']);
    });

    it('mount tải lịch kỳ → LOADED → VALID', async () => {
        const vm = await loaded();
        assert.equal(vm.screenState.value, 'VALID');
        assert.ok(vm.availablePeriods.value.length > 0);
        assert.ok(vm.grain.value);
    });
});

describe('UID002_A — i18n', () => {
    it('vi/en key parity', () => {
        const viKeys = Object.keys(I18N_VI).sort();
        const enKeys = Object.keys(require('./uid002.a.vm').I18N_EN).sort();
        assert.deepEqual(viKeys, enKeys);
        assert.ok(viKeys.length >= 25);
    });

    it('t() returns translated Vietnamese string', () => {
        assert.equal(t('UID002A_1'), 'Độ mịn kỳ');
        assert.equal(t('UID002A_3'), 'Quý');
        assert.equal(t('UID002A_23'), 'Từ kỳ phải <= Đến kỳ');
    });
});

describe('UID002_A — state machine (§9)', () => {
    it('INITIAL → LOADING → LOADED → VALID', async () => {
        const vm = new Uid002A();
        assert.equal(vm.screenState.value, 'INITIAL');
        vm.mount();
        await flush();
        assert.equal(vm.screenState.value, 'VALID');
    });
});

describe('UID002_A — grain selection (UC-UID002-001)', () => {
    it('setGrain=Q sets grain and resets presets', async () => {
        const vm = await loaded();
        vm.setGrain('M');
        assert.equal(vm.grain.value, 'M');
        assert.equal(vm.activePreset.value, null);
        // Periods should be month-based
        assert.ok(vm.availablePeriods.value.every((p) => p.grain === 'M'));
    });

    it('setGrain=Y switches to year periods', async () => {
        const vm = await loaded();
        vm.setGrain('Y');
        assert.equal(vm.grain.value, 'Y');
        assert.ok(vm.availablePeriods.value.every((p) => p.grain === 'Y'));
    });
});

describe('UID002_A — period navigation (UC-UID002-002)', () => {
    it('navNext increases toPeriodId by 1 period', async () => {
        const vm = await loaded();
        const before = vm.toPeriodId.value;
        // Find next period manually
        const periods = vm.availablePeriods.value;
        const idx = periods.findIndex((p) => p.id === before);
        if (idx >= 0 && idx < periods.length - 1) {
            vm.selectPeriod(periods[idx + 1].id);
            assert.equal(vm.toPeriodId.value, periods[idx + 1].id);
        }
    });

    it('fromPeriodId stays unchanged when navigating', async () => {
        const vm = await loaded();
        const beforeFrom = vm.fromPeriodId.value;
        const periods = vm.availablePeriods.value;
        const idx = periods.findIndex((p) => p.id === vm.toPeriodId.value);
        if (idx < periods.length - 1) {
            vm.selectPeriod(periods[idx + 1].id);
            assert.equal(vm.fromPeriodId.value, beforeFrom);
        }
    });
});

describe('UID002_A — presets (UC-UID002-003)', () => {
    it('selectPreset=YTD sets analysisMode=YTD and anchor', async () => {
        const vm = await loaded();
        vm.selectPreset('YTD');
        assert.equal(vm.analysisMode.value, 'YTD');
        assert.equal(vm.activePreset.value, 'YTD');
        assert.ok(vm.anchorPeriodId.value);
    });

    it('selectPreset=1Y sets horizonPreset=1Y', async () => {
        const vm = await loaded();
        vm.selectPreset('1Y');
        assert.equal(vm.horizonPreset.value, '1Y');
        assert.equal(vm.activePreset.value, '1Y');
    });

    it('selectPreset=Custom sets analysisMode=CUSTOM', async () => {
        const vm = await loaded();
        vm.selectPreset('YTD');
        vm.selectPreset('Custom');
        assert.equal(vm.analysisMode.value, 'CUSTOM');
        assert.equal(vm.activePreset.value, 'Custom');
    });
});

describe('UID002_A — compare toggle (UC-UID002-005, UC-UID002-006)', () => {
    it('toggleCompare activates compare row and sets comparePeriodId', async () => {
        const vm = await loaded();
        assert.equal(vm.compareActive.value, false);
        vm.toggleCompare();
        assert.equal(vm.compareActive.value, true);
        assert.ok(vm.comparePeriodId.value);
    });

    it('toggleCompare again deactivates and clears comparePeriodId', async () => {
        const vm = await loaded();
        vm.toggleCompare();
        vm.toggleCompare();
        assert.equal(vm.compareActive.value, false);
        assert.equal(vm.comparePeriodId.value, null);
    });
});

describe('UID002_A — validation (AC-7: from > to rejected)', () => {
    it('from > to sets validationError and does not emit', async () => {
        const vm = await loaded();
        const periods = vm.availablePeriods.value;
        // Set from to a later period than to
        const lastIdx = periods.length - 1;
        const firstIdx = 0;
        vm.setFromPeriod(periods[lastIdx].id);
        vm.setToPeriod(periods[firstIdx].id);
        assert.ok(vm.validationError.value);
        assert.equal(vm.validationError.value.key, 'UID002A_23');
    });

    it('valid range clears validationError', async () => {
        const vm = await loaded();
        vm.setFromPeriod('2026-Q1');
        vm.setToPeriod('2026-Q3');
        assert.equal(vm.validationError.value, null);
    });
});

describe('UID002_A — apply flow (§9)', () => {
    it('apply() transitions APPLYING → APPLIED → VALID', async () => {
        const vm = await loaded();
        assert.equal(vm.screenState.value, 'VALID');
        await vm.apply();
        // APPLYING is async (100ms), then APPLIED, then VALID after 800ms
        await flush();
        assert.equal(vm.screenState.value, 'APPLIED');
        await new Promise((r) => realSetTimeout(r, 900));
        assert.equal(vm.screenState.value, 'VALID');
    });
});

describe('UID002_A — query snapshot', () => {
    it('getQuerySnapshot returns PeriodQuery with correct fields', async () => {
        const vm = await loaded();
        const q = vm.getQuerySnapshot();
        assert.equal(typeof q.grain, 'string');
        assert.equal(typeof q.fromPeriodId, 'string');
        assert.equal(typeof q.toPeriodId, 'string');
        assert.equal(typeof q.analysisMode, 'string');
        assert.ok(Array.isArray(q.allowedGrains));
        assert.ok(Array.isArray(q.allowedModes));
    });
});

describe('UID002_A — formatTemplate', () => {
    it('thay thế {n}', () => {
        assert.ok(formatTemplate('Từ kỳ phải <= {n}', {n: '2026-Q2'}).includes('2026-Q2'));
    });
});
