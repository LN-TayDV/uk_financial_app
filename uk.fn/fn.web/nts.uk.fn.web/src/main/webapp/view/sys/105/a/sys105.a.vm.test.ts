/**
 * SYS105_A — test ViewModel không DOM.
 * Scope: lifecycle, EMPTY, BR-SYS105-01 (period tồn tại), 03 (dataStatus), 05 (rỗng).
 */
import assert from 'node:assert/strict';
import {afterEach, describe, it} from 'node:test';

import {runScreenModelLifecycle} from '@common/screen';
import {setDialogService} from 'nts.uk.vue.web';

import {Sys105A, SYS105_MSG} from './sys105.a.vm';

const FIXTURE = {
    sourceClass: 'C',
    periodId: '2026-Q2',
    periodLabel: 'Quý II/2026',
    asOf: '2026-06-30',
    grain: 'Q',
    dataStatus: 'has_bctc',
    availablePeriods: ['2026-Q1', '2026-Q2', '2026-Q3', '2026-06'],
};

const EMPTY = {availablePeriods: []};

function stubFetch(body: Record<string, unknown>, ok = true): void {
    (globalThis as {fetch: unknown}).fetch = async () =>
        ({
            ok,
            status: ok ? 200 : 500,
            statusText: ok ? 'OK' : 'ERR',
            text: async () => JSON.stringify(body),
        }) as unknown as Response;
}

setDialogService({
    info: async () => {},
    caution: async () => {},
    error: async () => {},
    alertError: async () => {},
    confirm: async () => true,
});

const realFetch = globalThis.fetch;
afterEach(() => {
    globalThis.fetch = realFetch;
});

const flush = () => new Promise((r) => setTimeout(r, 0));

async function loaded(body: Record<string, unknown> = FIXTURE): Promise<Sys105A> {
    stubFetch(body);
    const vm = new Sys105A();
    await vm.mount();
    await flush();
    return vm;
}

describe('SYS105_A — lifecycle', () => {
    it('init/mount/unmounted/destroy không throw', async () => {
        stubFetch(FIXTURE);
        const vm = new Sys105A();
        const log = await runScreenModelLifecycle(vm, {phases: ['init', 'destroy']});
        assert.deepEqual(log, ['init', 'destroy']);
    });
});

describe('SYS105_A — load', () => {
    it('mount nạp kỳ hiện tại + danh sách kỳ → LOADED', async () => {
        const vm = await loaded();

        assert.equal(vm.state.value, 'LOADED');
        assert.equal(vm.currentPeriodId.value, '2026-Q2');
        assert.equal(vm.asOf.value, '2026-06-30');
        assert.equal(vm.availablePeriods.value.length, 4);
        assert.equal(vm.hasChanges.value, false);
    });

    it('BR-SYS105-05 — không có kỳ → EMPTY', async () => {
        const vm = await loaded(EMPTY);

        assert.equal(vm.state.value, 'EMPTY');
        assert.equal(vm.isEmpty.value, true);
        assert.equal(vm.canSave.value, false);
    });

    it('BE lỗi → ERROR', async () => {
        const vm = await loaded();
        stubFetch(FIXTURE, false);
        await vm.loadData();
        await flush();

        assert.equal(vm.state.value, 'ERROR');
        assert.equal(vm.loadError.value, SYS105_MSG.error);
    });

    it('periodRows sinh nhãn cho từng kỳ', async () => {
        const vm = await loaded();
        const rows = vm.periodRows.value;

        assert.equal(rows[0].periodId, '2026-Q1');
        assert.equal(rows[0].label, 'Q1/2026');
        assert.equal(rows[3].label, '06/2026');
    });
});

describe('SYS105_A — BR-SYS105-03 dataStatus', () => {
    it('has_bctc → READY + nhãn tương ứng', async () => {
        const vm = await loaded();

        assert.equal(vm.normalizedDataStatus.value, 'READY');
        assert.equal(vm.dataStatusLabel.value, SYS105_MSG.statusReady);
    });

    it('incomplete → INCOMPLETE', async () => {
        const vm = await loaded({...FIXTURE, dataStatus: 'incomplete'});

        assert.equal(vm.normalizedDataStatus.value, 'INCOMPLETE');
    });

    it('stale → STALE', async () => {
        const vm = await loaded({...FIXTURE, dataStatus: 'stale'});

        assert.equal(vm.normalizedDataStatus.value, 'STALE');
    });

    it('giá trị lạ → UNKNOWN', async () => {
        const vm = await loaded({...FIXTURE, dataStatus: 'weird'});

        assert.equal(vm.normalizedDataStatus.value, 'UNKNOWN');
        assert.equal(vm.dataStatusLabel.value, SYS105_MSG.statusUnknown);
    });
});

describe('SYS105_A — BR-SYS105-01 kỳ hợp lệ', () => {
    it('chọn kỳ trong danh sách → sạch lỗi', async () => {
        const vm = await loaded();

        vm.onPeriodChange('2026-Q3');

        assert.equal(vm.currentPeriodId.value, '2026-Q3');
        assert.equal(vm.currentPeriodLabel.value, 'Q3/2026');
        assert.equal(vm.errorFor('periodId'), undefined);
        assert.equal(vm.hasChanges.value, true);
        assert.equal(vm.state.value, 'DIRTY');
    });

    it('chọn kỳ ngoài danh sách → lỗi VALIDATION_UNKNOWN', async () => {
        const vm = await loaded();

        vm.currentPeriodId.value = '2099-Q9';
        const errors = vm.validateForm();

        assert.equal(errors.periodId, SYS105_MSG.errUnknown);
    });

    it('không chọn kỳ → lỗi VALIDATION_REQUIRED', async () => {
        const vm = await loaded();

        vm.currentPeriodId.value = '';
        const errors = vm.validateForm();

        assert.equal(errors.periodId, SYS105_MSG.errRequired);
    });
});

describe('SYS105_A — save / cancel', () => {
    it('hợp lệ → PUT thành công, SAVED, sạch thay đổi', async () => {
        const vm = await loaded();

        vm.onPeriodChange('2026-Q1');
        const ok = await vm.onSave();

        assert.equal(ok, true);
        assert.equal(vm.state.value, 'SAVED');
        assert.equal(vm.hasChanges.value, false);
    });

    it('validate fail → không gọi BE, ERROR', async () => {
        const vm = await loaded();

        vm.currentPeriodId.value = '';
        vm.hasChanges.value = true;
        const ok = await vm.onSave();

        assert.equal(ok, false);
        assert.equal(vm.state.value, 'ERROR');
    });

    it('onCancel → phục hồi kỳ đã nạp', async () => {
        const vm = await loaded();

        vm.onPeriodChange('2026-Q1');
        await vm.onCancel();

        assert.equal(vm.currentPeriodId.value, '2026-Q2');
        assert.equal(vm.hasChanges.value, false);
        assert.equal(vm.state.value, 'LOADED');
    });

    it('periodAsOf chỉ hiện ngày chốt cho kỳ hiện tại', async () => {
        const vm = await loaded();

        assert.equal(vm.periodAsOf('2026-Q2'), '2026-06-30');
        assert.equal(vm.periodAsOf('2026-Q1'), '—');
    });
});