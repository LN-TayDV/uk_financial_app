/**
 * DAT101_A — test ViewModel không DOM.
 * Scope: lifecycle, load mock, filter, derived counts, actions.
 */
import assert from 'node:assert/strict';
import {afterEach, describe, it} from 'node:test';

import {runScreenModelLifecycle} from '@common/screen';
import {setDialogService} from 'nts.uk.vue.web';

import {Dat101A, DAT101_MSG} from './dat101.a.vm';

setDialogService({
    info: async () => {},
    caution: async () => {},
    error: async () => {},
    alertError: async () => {},
    confirm: async () => true,
});

const realSetTimeout = globalThis.setTimeout;

afterEach(() => {
    globalThis.setTimeout = realSetTimeout;
});

/** `loadData()` có delay 400ms (mock prototype) — chờ đủ để state chuyển LOADED. */
const flush = () => new Promise((r) => realSetTimeout(r, 500));

async function loaded(): Promise<Dat101A> {
    const vm = new Dat101A();
    await vm.mount();
    await flush();
    return vm;
}

describe('DAT101_A — lifecycle', () => {
    it('init/destroy không throw', async () => {
        const vm = new Dat101A();
        const log = await runScreenModelLifecycle(vm, {phases: ['init', 'destroy']});

        assert.deepEqual(log, ['init', 'destroy']);
    });
});

describe('DAT101_A — load', () => {
    it('mount nạp danh sách mock → LOADED', async () => {
        const vm = await loaded();

        assert.equal(vm.state.value, 'LOADED');
        assert.equal(vm.connections.value.length, 4);
        assert.equal(vm.isEmpty.value, false);
    });

    it('đếm ACTIVE / ERROR từ danh sách', async () => {
        const vm = await loaded();

        assert.equal(vm.activeCount.value, 2);
        assert.equal(vm.errorCount.value, 1);
        assert.equal(vm.certClass.value, 'cert--draft');
        assert.equal(vm.connSummary.value, DAT101_MSG.summaryStale);
    });
});

describe('DAT101_A — filter', () => {
    it('lọc theo loại kết nối', async () => {
        const vm = await loaded();

        vm.onConnTypeChange('api');

        assert.equal(vm.connType.value, 'api');
        assert.equal(vm.filteredConnections.value.length, 1);
        assert.equal(vm.filteredConnections.value[0].id, 'c1');
    });

    it('lọc theo trạng thái error', async () => {
        const vm = await loaded();

        vm.onConnStatusChange('error');

        assert.equal(vm.filteredConnections.value.length, 1);
        assert.equal(vm.filteredConnections.value[0].id, 'c3');
    });

    it('kết hợp loại + trạng thái', async () => {
        const vm = await loaded();

        vm.onConnTypeChange('sftp');
        vm.onConnStatusChange('error');

        assert.equal(vm.filteredConnections.value.length, 0);
    });

    it('giá trị null → về all', async () => {
        const vm = await loaded();

        vm.onConnTypeChange('api');
        vm.onConnTypeChange(null);

        assert.equal(vm.connType.value, 'all');
        assert.equal(vm.filteredConnections.value.length, 4);
    });
});

describe('DAT101_A — nhãn hiển thị', () => {
    it('kindLabel / statusLabel theo enum', async () => {
        const vm = await loaded();

        assert.equal(vm.kindLabel('database'), 'Cơ sở dữ liệu');
        assert.equal(vm.statusLabel('INACTIVE'), 'Không hoạt động');
    });

    it('statusBadgeClass ánh xạ đúng lớp badge', async () => {
        const vm = await loaded();

        assert.equal(vm.statusBadgeClass('ACTIVE'), 'badge--ok');
        assert.equal(vm.statusBadgeClass('ERROR'), 'badge--error');
        assert.equal(vm.statusBadgeClass('INACTIVE'), 'badge--outline');
    });
});

describe('DAT101_A — actions', () => {
    it('addConnection không kẹt ở ADDING', async () => {
        const vm = await loaded();

        vm.addConnection();

        assert.equal(vm.state.value, 'LOADED');
        assert.equal(vm.toastList.value.length, 1);
    });

    it('testAll chuyển mọi kết nối sang ACTIVE', async () => {
        const vm = await loaded();

        vm.testAll();
        assert.equal(vm.state.value, 'TESTING_ALL');

        await new Promise((r) => realSetTimeout(r, 700));

        assert.equal(vm.state.value, 'LOADED');
        assert.equal(vm.errorCount.value, 0);
        assert.equal(vm.certClass.value, 'cert--certified');
        assert.equal(vm.connSummary.value, DAT101_MSG.summaryOk);
    });

    it('testConnection đẩy toast có id', async () => {
        const vm = await loaded();

        vm.testConnection('c2');

        assert.equal(vm.toastList.value.length, 1);
        assert.match(vm.toastList.value[0].message, /c2/);
    });
});