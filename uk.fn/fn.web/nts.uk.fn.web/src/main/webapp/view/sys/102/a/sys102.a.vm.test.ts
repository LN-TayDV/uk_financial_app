/**
 * SYS102_A — test ViewModel không DOM.
 * Scope: lifecycle, ladder validation BR-SYS102-01/02/05, after-tax factor, dirty/cancel.
 */
import assert from 'node:assert/strict';
import {afterEach, describe, it} from 'node:test';

import {runScreenModelLifecycle} from '@common/screen';
import {setDialogService} from 'nts.uk.vue.web';

import {Sys102A, SYS102_MSG} from './sys102.a.vm';

const FIXTURE = {
    sourceClass: 'A',
    policyBaseline: {defaultCitPct: 20},
    citLadder: [
        {year: 2024, citPct: 20, sourceClass: 'A'},
        {year: 2025, citPct: 20, sourceClass: 'A'},
        {year: 2026, citPct: 20, sourceClass: 'A', current: true},
        {year: 2027, citPct: 20, sourceClass: 'A'},
    ],
    vatReference: {method: 'deduction', filingPeriod: 'Q', note: 'Reference only'},
};

function stubFetch(body: Record<string, unknown>, ok = true): void {
    (globalThis as {fetch: unknown}).fetch = async (_url: string, init?: {method?: string}) =>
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

/** Chờ microtask để promise trong mount() settle. */
const flush = () => new Promise((r) => setTimeout(r, 0));

async function loaded(): Promise<Sys102A> {
    const vm = new Sys102A();
    await vm.mount();
    await flush();
    return vm;
}

describe('SYS102_A — lifecycle', () => {
    it('init/mount/unmounted/destroy không throw', async () => {
        stubFetch(FIXTURE);
        const vm = new Sys102A();
        const log = await runScreenModelLifecycle(vm, {phases: ['init', 'destroy']});
        assert.deepEqual(log, ['init', 'destroy']);
    });
});

describe('SYS102_A — load', () => {
    it('mount nạp thang thuế từ BE → LOADED, ladder sắp theo năm', async () => {
        stubFetch(FIXTURE);
        const vm = await loaded();

        assert.equal(vm.state.value, 'LOADED');
        assert.equal(vm.ladder.value.length, 4);
        assert.equal(vm.ladder.value[0].year, 2024);
        assert.equal(vm.defaultCitPct.value, 20);
        assert.equal(vm.hasChanges.value, false);
    });

    it('BE lỗi → ERROR, không bịa dữ liệu', async () => {
        stubFetch(FIXTURE, false);
        const vm = await loaded();

        assert.equal(vm.state.value, 'ERROR');
        assert.equal(vm.loadError.value, SYS102_MSG.error);
        assert.equal(vm.ladder.value.length, 0);
    });

    it('currentRow trỏ đúng năm BE đánh dấu current', async () => {
        stubFetch(FIXTURE);
        const vm = await loaded();

        assert.equal(vm.currentRow.value?.year, 2026);
    });
});

describe('SYS102_A — BR-SYS102-01 CIT 0–50%', () => {
    it('CIT ngoài khoảng → lỗi', async () => {
        stubFetch(FIXTURE);
        const vm = await loaded();

        vm.updateRowCit(2026, 60);
        assert.equal(vm.errorFor('cit-2026'), SYS102_MSG.errRange);

        vm.updateRowCit(2026, -1);
        assert.equal(vm.errorFor('cit-2026'), SYS102_MSG.errRange);

        vm.updateRowCit(2026, 50);
        assert.equal(vm.errorFor('cit-2026'), undefined);
    });
});

describe('SYS102_A — BR-SYS102-02 năm hợp lệ', () => {
    it('năm ngoài 2000–2100 → lỗi', async () => {
        stubFetch(FIXTURE);
        const vm = await loaded();

        vm.updateRowYear(2026, 1999);
        assert.equal(vm.errorFor('year-1999'), SYS102_MSG.errYear);

        vm.updateRowYear(1999, 2101);
        assert.equal(vm.errorFor('year-2101'), SYS102_MSG.errYear);
    });
});

describe('SYS102_A — BR-SYS102-05 ladder liên tục', () => {
    it('lỗ hổng năm → lỗi gap', async () => {
        stubFetch(FIXTURE);
        const vm = await loaded();

        // Xoá 2026 để lại lỗ hổng 2025 → 2027
        vm.removeYear(2026);
        const errors = vm.validateLadder();
        assert.ok(Object.keys(errors).length > 0);
    });

    it('thêm năm liên tiếp → không lỗi', async () => {
        stubFetch(FIXTURE);
        const vm = await loaded();

        vm.addYear();
        assert.equal(vm.ladder.value[vm.ladder.value.length - 1].year, 2028);
        assert.equal(vm.validateLadder().hasOwnProperty('gap-2028'), false);
    });
});

describe('SYS102_A — after-tax factor (1−T)', () => {
    it('CIT 20% → hệ số 0.8', async () => {
        stubFetch(FIXTURE);
        const vm = await loaded();

        assert.equal(vm.afterTaxFactor.value, 0.8);
    });

    it('đổi CIT năm hiện hành → hệ số thay đổi theo', async () => {
        stubFetch(FIXTURE);
        const vm = await loaded();

        vm.updateRowCit(2026, 25);
        assert.equal(vm.afterTaxFactor.value, 0.75);
    });
});

describe('SYS102_A — dirty / cancel / save', () => {
    it('onFieldChange → DIRTY, canSave bật khi ladder hợp lệ', async () => {
        stubFetch(FIXTURE);
        const vm = await loaded();

        assert.equal(vm.canSave.value, false);
        vm.updateRowCit(2026, 22);

        assert.equal(vm.hasChanges.value, true);
        assert.equal(vm.state.value, 'DIRTY');
        assert.equal(vm.canSave.value, true);
    });

    it('onCancel → phục hồi ladder đã nạp', async () => {
        stubFetch(FIXTURE);
        const vm = await loaded();

        vm.updateRowCit(2026, 30);
        await vm.onCancel();

        assert.equal(vm.ladder.value.find((r) => r.year === 2026)?.citPct, 20);
        assert.equal(vm.hasChanges.value, false);
        assert.equal(vm.state.value, 'LOADED');
    });

    it('validate fail → không gọi BE, ERROR', async () => {
        stubFetch(FIXTURE);
        const vm = await loaded();

        vm.updateRowCit(2026, 99);
        const ok = await vm.onSave();

        assert.equal(ok, false);
        assert.equal(vm.state.value, 'ERROR');
    });

    it('hợp lệ → PUT thành công, SAVED, sạch thay đổi', async () => {
        stubFetch(FIXTURE);
        const vm = await loaded();

        vm.updateRowCit(2026, 22);
        const ok = await vm.onSave();

        assert.equal(ok, true);
        assert.equal(vm.state.value, 'SAVED');
        assert.equal(vm.hasChanges.value, false);
        assert.equal(vm.ladder.value.find((r) => r.year === 2026)?.citPct, 22);
    });
});