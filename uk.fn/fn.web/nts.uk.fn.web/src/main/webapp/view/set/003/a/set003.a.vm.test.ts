/**
 * SET003_A — test ViewModel không DOM.
 * Scope: lifecycle, load, toggle, dirty-tracking, save/cancel.
 */
import assert from 'node:assert/strict';
import {afterEach, beforeEach, describe, it} from 'node:test';

import {runScreenModelLifecycle} from '@common/screen';
import {setDialogService} from 'nts.uk.vue.web';

import {BASE_PREFERENCES, Set003A, type PreferenceKey} from './set003.a.vm';

setDialogService({
    info: async () => {},
    caution: async () => {},
    error: async () => {},
    alertError: async () => {},
    confirm: async () => true,
});

const realSetTimeout = globalThis.setTimeout;
const realFetch = globalThis.fetch;

const MOCK_PREFERENCES = {
    emailEnabled: true,
    smsEnabled: false,
    pushEnabled: true,
    reportAlert: true,
    periodLockReminder: true,
    reconciliationReminder: true,
};

beforeEach(() => {
    globalThis.fetch = async (input: any): Promise<Response> => {
        const url = typeof input === 'string' ? input : String(input);
        if (url.includes('/api/preferences')) {
            return new Response(JSON.stringify({data: MOCK_PREFERENCES}), {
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

/** `loadData()` có delay 300ms (mock prototype). */
const flush = () => new Promise((r) => realSetTimeout(r, 400));

async function loaded(): Promise<Set003A> {
    const vm = new Set003A();
    await vm.mount();
    await flush();
    return vm;
}

describe('SET003_A — lifecycle', () => {
    it('init/destroy không throw', async () => {
        const vm = new Set003A();
        const log = await runScreenModelLifecycle(vm, {phases: ['init', 'destroy']});

        assert.deepEqual(log, ['init', 'destroy']);
    });

    it('mount nạp preference → LOADED, không dirty', async () => {
        const vm = await loaded();

        assert.equal(vm.state.value, 'LOADED');
        assert.equal(vm.isDirty.value, false);
        assert.equal(vm.activeError.value, null);
    });

    it('nạp đúng giá trị mặc định', async () => {
        const vm = await loaded();

        assert.deepEqual({...vm.preferences}, BASE_PREFERENCES);
        assert.equal(vm.enabledCount.value, 5);
    });
});

describe('SET003_A — toggle', () => {
    it('bật một toggle → dirty, isChanged đúng key đó', async () => {
        const vm = await loaded();

        vm.onToggle('smsEnabled', true);

        assert.equal(vm.preferences.smsEnabled, true);
        assert.equal(vm.isDirty.value, true);
        assert.equal(vm.isChanged('smsEnabled'), true);
        assert.equal(vm.isChanged('emailEnabled'), false);
    });

    it('giá trị không phải true → false (checkbox unknown)', async () => {
        const vm = await loaded();

        vm.onToggle('emailEnabled', 'yes');
        assert.equal(vm.preferences.emailEnabled, false);

        vm.onToggle('emailEnabled', 1);
        assert.equal(vm.preferences.emailEnabled, false);
    });

    it('đổi rồi đổi lại → hết dirty', async () => {
        const vm = await loaded();

        vm.onToggle('pushEnabled', false);
        vm.onToggle('pushEnabled', true);

        assert.equal(vm.isDirty.value, true, 'dirty vẫn bật — chưa save');
        assert.deepEqual(vm.changedKeys(), []);
    });

    it('changedKeys liệt kê đúng các key đã đổi', async () => {
        const vm = await loaded();

        vm.onToggle('smsEnabled', true);
        vm.onToggle('reportAlert', false);

        assert.deepEqual(vm.changedKeys(), [
            {key: 'smsEnabled', value: true},
            {key: 'reportAlert', value: false},
        ]);
    });
});

describe('SET003_A — save / cancel', () => {
    it('không dirty → save không đổi state', async () => {
        const vm = await loaded();

        await vm.onSave();

        assert.equal(vm.state.value, 'LOADED');
    });

    it('dirty → save thành công, reset dirty + snapshot', async () => {
        const vm = await loaded();
        vm.onToggle('smsEnabled', true);

        await vm.onSave();
        await new Promise((r) => realSetTimeout(r, 600));

        assert.equal(vm.isDirty.value, false);
        assert.equal(vm.changedKeys().length, 0);
        assert.equal(vm.preferences.smsEnabled, true);
    });

    it('cancel khôi phục ảnh chụp và hết dirty', async () => {
        const vm = await loaded();
        vm.onToggle('smsEnabled', true);
        vm.onToggle('reportAlert', false);

        await vm.onCancel();

        assert.deepEqual({...vm.preferences}, BASE_PREFERENCES);
        assert.equal(vm.isDirty.value, false);
        assert.equal(vm.changedKeys().length, 0);
    });
});