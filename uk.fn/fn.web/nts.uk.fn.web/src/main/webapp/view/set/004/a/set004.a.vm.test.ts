/**
 * SET004_A — test ViewModel không DOM.
 * Scope: lifecycle, load, validation (timeout/expiry/IP), save/cancel.
 */
import assert from 'node:assert/strict';
import {afterEach, beforeEach, describe, it} from 'node:test';

import {runScreenModelLifecycle} from '@common/screen';
import {setDialogService} from 'nts.uk.vue.web';

import {BASE_SECURITY, LIMITS, Set004A} from './set004.a.vm';

setDialogService({
    info: async () => {},
    caution: async () => {},
    error: async () => {},
    alertError: async () => {},
    confirm: async () => true,
});

const realSetTimeout = globalThis.setTimeout;
const realFetch = globalThis.fetch;

const MOCK_SECURITY = {
    twoFactorEnabled: false,
    activityLogging: true,
    sessionTimeout: 30,
    passwordExpiry: 90,
    ipWhitelist: '',
};

beforeEach(() => {
    globalThis.fetch = async (input: any): Promise<Response> => {
        const url = typeof input === 'string' ? input : String(input);
        if (url.includes('/api/security')) {
            return new Response(JSON.stringify({data: MOCK_SECURITY}), {
                status: 200,
                headers: {'content-type': 'application/json'},
            });
        }
        return realFetch(input);
    };
});

afterEach(() => {
    globalThis.setTimeout = realSetTimeout;
    globalThis.fetch = realFetch;
});

const flush = () => new Promise((r) => realSetTimeout(r, 400));

async function loaded(): Promise<Set004A> {
    const vm = new Set004A();
    await vm.mount();
    await flush();
    return vm;
}

describe('SET004_A — lifecycle', () => {
    it('init/destroy không throw', async () => {
        const vm = new Set004A();
        const log = await runScreenModelLifecycle(vm, {phases: ['init', 'destroy']});

        assert.deepEqual(log, ['init', 'destroy']);
    });

    it('mount nạp cấu hình → LOADED, không dirty, không lỗi', async () => {
        const vm = await loaded();

        assert.equal(vm.state.value, 'LOADED');
        assert.equal(vm.isDirty.value, false);
        assert.deepEqual({...vm.form}, BASE_SECURITY);
        assert.equal(vm.hasErrors.value, false);
    });
});

describe('SET004_A — validation số', () => {
    it('giá trị mặc định hợp lệ', async () => {
        const vm = await loaded();
        assert.deepEqual(vm.validate(), {});
    });

    it('sessionTimeout dưới ngưỡng → lỗi', async () => {
        const vm = await loaded();
        vm.form.sessionTimeout = LIMITS.sessionTimeoutMin - 1;
        vm.onFieldChange();

        assert.ok(vm.errorFor('sessionTimeout'));
        assert.equal(vm.canSave.value, false);
    });

    it('sessionTimeout vượt ngưỡng → lỗi', async () => {
        const vm = await loaded();
        vm.form.sessionTimeout = LIMITS.sessionTimeoutMax + 1;
        vm.onFieldChange();

        assert.ok(vm.errorFor('sessionTimeout'));
    });

    it('sessionTimeout không nguyên → lỗi', async () => {
        const vm = await loaded();
        vm.form.sessionTimeout = 12.5;
        vm.onFieldChange();

        assert.ok(vm.errorFor('sessionTimeout'));
    });

    it('passwordExpiry = 0 → lỗi', async () => {
        const vm = await loaded();
        vm.form.passwordExpiry = 0;
        vm.onFieldChange();

        assert.ok(vm.errorFor('passwordExpiry'));
    });
});

describe('SET004_A — validation IP whitelist', () => {
    it('rỗng hợp lệ (không giới hạn)', async () => {
        const vm = await loaded();
        vm.form.ipWhitelist = '   ';
        vm.onFieldChange();

        assert.equal(vm.errorFor('ipWhitelist'), undefined);
        assert.deepEqual(vm.parseIpWhitelist(), []);
    });

    it('một IPv4 hợp lệ', async () => {
        const vm = await loaded();
        vm.form.ipWhitelist = '192.168.1.10';
        vm.onFieldChange();

        assert.equal(vm.errorFor('ipWhitelist'), undefined);
        assert.deepEqual(vm.parseIpWhitelist(), ['192.168.1.10']);
        assert.equal(vm.ipCount.value, 1);
    });

    it('nhiều IP phân tách bởi dấu phẩy', async () => {
        const vm = await loaded();
        vm.form.ipWhitelist = '10.0.0.1, 10.0.0.2 ,10.0.0.3';
        vm.onFieldChange();

        assert.equal(vm.errorFor('ipWhitelist'), undefined);
        assert.equal(vm.ipCount.value, 3);
    });

    it('octet > 255 → lỗi', async () => {
        const vm = await loaded();
        vm.form.ipWhitelist = '10.0.0.300';
        vm.onFieldChange();

        assert.ok(vm.errorFor('ipWhitelist'));
    });

    it('thiếu octet → lỗi', async () => {
        const vm = await loaded();
        vm.form.ipWhitelist = '10.0.0';
        vm.onFieldChange();

        assert.ok(vm.errorFor('ipWhitelist'));
    });

    it('IP không hợp lệ trong danh sách → lỗi cả danh sách', async () => {
        const vm = await loaded();
        vm.form.ipWhitelist = '10.0.0.1,abc';
        vm.onFieldChange();

        assert.ok(vm.errorFor('ipWhitelist'));
    });
});

describe('SET004_A — toggle', () => {
    it('bật 2FA → dirty', async () => {
        const vm = await loaded();

        vm.onToggle('twoFactorEnabled', true);

        assert.equal(vm.form.twoFactorEnabled, true);
        assert.equal(vm.isDirty.value, true);
    });

    it('giá trị không phải true → false', async () => {
        const vm = await loaded();

        vm.onToggle('activityLogging', 'on');

        assert.equal(vm.form.activityLogging, false);
    });
});

describe('SET004_A — save / cancel', () => {
    it('có lỗi → save không đổi state', async () => {
        const vm = await loaded();
        vm.form.sessionTimeout = 1;
        vm.onFieldChange();

        await vm.onSave();

        assert.equal(vm.state.value, 'ERROR');
        assert.equal(vm.isDirty.value, true);
    });

    it('hợp lệ → save thành công, reset dirty', async () => {
        const vm = await loaded();
        vm.form.sessionTimeout = 60;
        vm.onFieldChange();

        await vm.onSave();

        // `onSave` giữ SUCCESS 1.5s trước khi về LOADED (prototype).
        assert.equal(vm.state.value, 'SUCCESS');
        assert.equal(vm.isDirty.value, false);
        assert.equal(vm.form.sessionTimeout, 60);

        await new Promise((r) => realSetTimeout(r, 1700));
        assert.equal(vm.state.value, 'LOADED');
    });

    it('save trim whitelist và ép kiểu số', async () => {
        const vm = await loaded();
        vm.form.sessionTimeout = '45' as unknown as number;
        vm.form.ipWhitelist = '  10.0.0.1 , 10.0.0.2  ';
        vm.onFieldChange();

        await vm.onSave();
        await new Promise((r) => realSetTimeout(r, 600));

        assert.equal(vm.form.sessionTimeout, 45);
        assert.equal(vm.form.ipWhitelist, '10.0.0.1 , 10.0.0.2');
    });

    it('cancel khôi phục ảnh chụp', async () => {
        const vm = await loaded();
        vm.form.sessionTimeout = 120;
        vm.form.ipWhitelist = '10.0.0.1';
        vm.onFieldChange();

        await vm.onCancel();

        assert.deepEqual({...vm.form}, BASE_SECURITY);
        assert.equal(vm.isDirty.value, false);
        assert.equal(vm.hasErrors.value, false);
    });
});
