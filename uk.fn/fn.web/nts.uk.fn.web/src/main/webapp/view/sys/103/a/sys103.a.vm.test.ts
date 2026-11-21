/**
 * SYS103_A — test ViewModel không DOM.
 * Scope: lifecycle, EMPTY_ACCOUNTS, BR-SYS103-01/02, dirty/cancel/save.
 */
import assert from 'node:assert/strict';
import {afterEach, describe, it} from 'node:test';

import {runScreenModelLifecycle} from '@common/screen';
import {setDialogService} from 'nts.uk.vue.web';

import {Sys103A, SYS103_MSG} from './sys103.a.vm';

const FIXTURE = {
    sourceClass: 'C',
    defaultCf01AccountId: 'VCB-0123456789',
    coaTemplate: 'VN-TT99-SME',
    cashAccounts: [
        {accountId: 'VCB-0123456789', bank: 'VCB', glCode: '1121', currency: 'VND', isDefault: true},
        {accountId: 'TCB-9876543210', bank: 'TCB', glCode: '1121', currency: 'VND', isDefault: false},
    ],
};

const EMPTY = {
    defaultCf01AccountId: '',
    cashAccounts: [],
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

async function loaded(body: Record<string, unknown> = FIXTURE): Promise<Sys103A> {
    stubFetch(body);
    const vm = new Sys103A();
    await vm.mount();
    await flush();
    return vm;
}

describe('SYS103_A — lifecycle', () => {
    it('init/mount/unmounted/destroy không throw', async () => {
        stubFetch(FIXTURE);
        const vm = new Sys103A();
        const log = await runScreenModelLifecycle(vm, {phases: ['init', 'destroy']});
        assert.deepEqual(log, ['init', 'destroy']);
    });
});

describe('SYS103_A — load', () => {
    it('mount nạp danh sách tài khoản → LOADED, chọn mặc định từ BE', async () => {
        const vm = await loaded();

        assert.equal(vm.state.value, 'LOADED');
        assert.equal(vm.cashFlowAccounts.value.length, 2);
        assert.equal(vm.defaultAccountId.value, 'VCB-0123456789');
        assert.equal(vm.coaTemplate.value, 'VN-TT99-SME');
        assert.equal(vm.hasChanges.value, false);
    });

    it('BR-SYS103-02 — không có tài khoản → EMPTY_ACCOUNTS, không cho lưu', async () => {
        const vm = await loaded(EMPTY);

        assert.equal(vm.state.value, 'EMPTY_ACCOUNTS');
        assert.equal(vm.isEmptyAccounts.value, true);
        assert.equal(vm.canSave.value, false);
    });

    it('BE lỗi → ERROR, không bịa dữ liệu', async () => {
        const vm = await loaded(FIXTURE);
        stubFetch(FIXTURE, false);
        await vm.loadData();
        await flush();

        assert.equal(vm.state.value, 'ERROR');
        assert.equal(vm.loadError.value, SYS103_MSG.error);
    });

    it('accountLabel ghép ngân hàng + số tài khoản', async () => {
        const vm = await loaded();
        const first = vm.cashFlowAccounts.value[0];
        assert.equal(vm.accountLabel(first), 'VCB · VCB-0123456789');
    });
});

describe('SYS103_A — BR-SYS103-01 tài khoản tồn tại', () => {
    it('chọn tài khoản hợp lệ → sạch lỗi', async () => {
        const vm = await loaded();

        vm.onAccountChange('TCB-9876543210');

        assert.equal(vm.defaultAccountId.value, 'TCB-9876543210');
        assert.equal(vm.errorFor('defaultAccountId'), undefined);
        assert.equal(vm.hasChanges.value, true);
        assert.equal(vm.state.value, 'DIRTY');
    });

    it('chọn tài khoản không tồn tại → lỗi VALIDATION_UNKNOWN', async () => {
        const vm = await loaded();

        vm.defaultAccountId.value = 'GHOST-000';
        const errors = vm.validateForm();

        assert.equal(errors.defaultAccountId, SYS103_MSG.errUnknown);
    });

    it('không chọn gì → lỗi VALIDATION_REQUIRED', async () => {
        const vm = await loaded();

        vm.defaultAccountId.value = '';
        const errors = vm.validateForm();

        assert.equal(errors.defaultAccountId, SYS103_MSG.errRequired);
    });
});

describe('SYS103_A — save / cancel', () => {
    it('hợp lệ → PUT thành công, SAVED, sạch thay đổi', async () => {
        const vm = await loaded();

        vm.onAccountChange('TCB-9876543210');
        const ok = await vm.onSave();

        assert.equal(ok, true);
        assert.equal(vm.state.value, 'SAVED');
        assert.equal(vm.hasChanges.value, false);
    });

    it('validate fail → không gọi BE, ERROR', async () => {
        const vm = await loaded();

        vm.defaultAccountId.value = '';
        vm.hasChanges.value = true;
        const ok = await vm.onSave();

        assert.equal(ok, false);
        assert.equal(vm.state.value, 'ERROR');
    });

    it('EMPTY_ACCOUNTS → onCancel giữ trạng thái EMPTY', async () => {
        const vm = await loaded(EMPTY);

        await vm.onCancel();

        assert.equal(vm.state.value, 'EMPTY_ACCOUNTS');
        assert.equal(vm.hasChanges.value, false);
    });

    it('onCancel → phục hồi tài khoản đã nạp', async () => {
        const vm = await loaded();

        vm.onAccountChange('TCB-9876543210');
        await vm.onCancel();

        assert.equal(vm.defaultAccountId.value, 'VCB-0123456789');
        assert.equal(vm.hasChanges.value, false);
        assert.equal(vm.state.value, 'LOADED');
    });
});