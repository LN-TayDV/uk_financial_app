/**
 * SYS104_A — test ViewModel không DOM.
 * Scope: lifecycle, BR-SYS104-01 (QTV locked), 04 (cycle), 05 (HOME), save/cancel.
 */
import assert from 'node:assert/strict';
import {afterEach, describe, it} from 'node:test';

import {runScreenModelLifecycle} from '@common/screen';
import {setDialogService} from 'nts.uk.vue.web';

import {CYCLE_ORDER, LOCKED_LEVEL, Sys104A, SYS104_MSG} from './sys104.a.vm';

const FIXTURE = {
    sourceClass: 'D',
    roles: ['KTT', 'CFO', 'GD', 'QTV'],
    matrix: [
        {screen: 'HOME', KTT: 'view', CFO: 'view', GD: 'view', QTV: 'config'},
        {screen: 'CFO-*', KTT: 'view', CFO: 'config', GD: 'view', QTV: 'config'},
        {screen: 'FORM', KTT: 'view', CFO: 'config', GD: 'none', QTV: 'config'},
        {screen: 'SET-*', KTT: 'partial', CFO: 'partial-cfo', GD: 'none', QTV: 'config'},
    ],
};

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

async function loaded(): Promise<Sys104A> {
    stubFetch(FIXTURE);
    const vm = new Sys104A();
    await vm.mount();
    await flush();
    return vm;
}

describe('SYS104_A — lifecycle', () => {
    it('init/mount/unmounted/destroy không throw', async () => {
        stubFetch(FIXTURE);
        const vm = new Sys104A();
        const log = await runScreenModelLifecycle(vm, {phases: ['init', 'destroy']});
        assert.deepEqual(log, ['init', 'destroy']);
    });
});

describe('SYS104_A — load', () => {
    it('mount nạp ma trận → LOADED, đủ 4 dòng', async () => {
        const vm = await loaded();

        assert.equal(vm.state.value, 'LOADED');
        assert.equal(vm.matrix.value.length, 4);
        assert.equal(vm.matrix.value[0].screen, 'HOME');
        assert.equal(vm.hasChanges.value, false);
    });

    it('roles lấy từ BE', async () => {
        const vm = await loaded();
        assert.deepEqual(vm.roles.value, ['KTT', 'CFO', 'GD', 'QTV']);
    });

    it('BE lỗi → ERROR, ma trận rỗng', async () => {
        stubFetch(FIXTURE, false);
        const vm = new Sys104A();
        await vm.mount();
        await flush();

        assert.equal(vm.state.value, 'ERROR');
        assert.equal(vm.loadError.value, SYS104_MSG.error);
        assert.equal(vm.matrix.value.length, 0);
    });
});

describe('SYS104_A — BR-SYS104-01 cột QTV khoá', () => {
    it('cellLevel luôn trả config cho QTV, kể cả khi dữ liệu khác', async () => {
        const vm = await loaded();
        const form = vm.matrix.value.find((r) => r.screen === 'FORM')!;

        assert.equal(vm.cellLevel(form, 'QTV'), LOCKED_LEVEL);
        assert.equal(vm.isLocked('QTV'), true);
    });

    it('setLevel lên QTV bị bỏ qua — không đổi, không dirty', async () => {
        const vm = await loaded();
        const form = vm.matrix.value.find((r) => r.screen === 'FORM')!;

        vm.setLevel(form, 'QTV', 'none');

        assert.equal(vm.cellLevel(form, 'QTV'), 'config');
        assert.equal(vm.hasChanges.value, false);
    });

    it('cyclePermission lên QTV bị bỏ qua', async () => {
        const vm = await loaded();
        const form = vm.matrix.value.find((r) => r.screen === 'FORM')!;

        vm.cyclePermission(form, 'QTV');

        assert.equal(vm.cellLevel(form, 'QTV'), 'config');
        assert.equal(vm.hasChanges.value, false);
    });
});

describe('SYS104_A — BR-SYS104-04 chu kỳ quyền', () => {
    it('none → view → config → none', async () => {
        const vm = await loaded();
        const form = vm.matrix.value.find((r) => r.screen === 'FORM')!;

        vm.setLevel(form, 'GD', 'none');
        assert.equal(vm.cellLevel(form, 'GD'), 'none');

        vm.cyclePermission(form, 'GD');
        assert.equal(vm.cellLevel(form, 'GD'), 'view');

        vm.cyclePermission(form, 'GD');
        assert.equal(vm.cellLevel(form, 'GD'), 'config');

        vm.cyclePermission(form, 'GD');
        assert.equal(vm.cellLevel(form, 'GD'), 'none');
    });

    it('mức đặc biệt (partial) → quay về none theo chu kỳ', async () => {
        const vm = await loaded();
        const setRow = vm.matrix.value.find((r) => r.screen === 'SET-*')!;

        assert.equal(vm.cellLevel(setRow, 'KTT'), 'partial');

        vm.cyclePermission(setRow, 'KTT');
        assert.equal(vm.cellLevel(setRow, 'KTT'), CYCLE_ORDER[0]);
    });

    it('cycle → DIRTY + hasChanges', async () => {
        const vm = await loaded();
        const form = vm.matrix.value.find((r) => r.screen === 'FORM')!;

        vm.cyclePermission(form, 'GD');

        assert.equal(vm.hasChanges.value, true);
        assert.equal(vm.state.value, 'DIRTY');
    });
});

describe('SYS104_A — BR-SYS104-05 HOME luôn view', () => {
    it('normalizeHomeRow đặt view cho mọi vai trò', async () => {
        const vm = await loaded();

        vm.normalizeHomeRow();

        const home = vm.matrix.value.find((r) => r.screen === 'HOME')!;
        // BR-SYS104-05 — HOME luôn view cho mọi vai trò.
        for (const role of ['KTT', 'CFO', 'GD'] as const) {
            assert.equal(vm.cellLevel(home, role), 'view');
        }
        // BR-SYS104-01 — QTV vẫn khoá ở config (không bị normalize ghi đè).
        assert.equal(vm.cellLevel(home, 'QTV'), 'config');
    });
});

describe('SYS104_A — save / cancel', () => {
    it('hợp lệ → PUT thành công, SAVED, sạch thay đổi', async () => {
        const vm = await loaded();
        const form = vm.matrix.value.find((r) => r.screen === 'FORM')!;

        vm.cyclePermission(form, 'GD');
        const ok = await vm.onSave();

        assert.equal(ok, true);
        assert.equal(vm.state.value, 'SAVED');
        assert.equal(vm.hasChanges.value, false);
    });

    it('onCancel → phục hồi ma trận đã nạp', async () => {
        const vm = await loaded();
        const before = vm.cellLevel(
            vm.matrix.value.find((r) => r.screen === 'FORM')!,
            'GD',
        );

        vm.cyclePermission(
            vm.matrix.value.find((r) => r.screen === 'FORM')!,
            'GD',
        );
        assert.equal(
            vm.cellLevel(vm.matrix.value.find((r) => r.screen === 'FORM')!, 'GD'),
            'view',
        );

        await vm.onCancel();

        assert.equal(
            vm.cellLevel(vm.matrix.value.find((r) => r.screen === 'FORM')!, 'GD'),
            before,
        );
        assert.equal(vm.hasChanges.value, false);
        assert.equal(vm.state.value, 'LOADED');
    });

    it('restoreOriginal → về trạng thái lúc nạp', async () => {
        const vm = await loaded();
        // FORM/GD khởi tạo là 'none'; cycle none→view nên sau 1 lần là 'view'.
        vm.cyclePermission(
            vm.matrix.value.find((r) => r.screen === 'FORM')!,
            'GD',
        );
        assert.equal(
            vm.cellLevel(vm.matrix.value.find((r) => r.screen === 'FORM')!, 'GD'),
            'view',
        );

        vm.restoreOriginal();

        assert.equal(vm.hasChanges.value, false);
        assert.equal(
            vm.cellLevel(vm.matrix.value.find((r) => r.screen === 'FORM')!, 'GD'),
            'none',
        );
    });
});