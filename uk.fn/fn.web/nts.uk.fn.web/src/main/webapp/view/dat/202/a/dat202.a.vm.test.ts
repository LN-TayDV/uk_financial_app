/**
 * DAT202_A — test ViewModel không DOM.
 * Scope: lifecycle, tab, BR-DAT202-001 (EMPTY), BR-DAT202-002 (progressPct),
 * BR-DAT202-003 (status/log), BR-DAT202-004 (làm mới lại), BR-DAT202-005 (xem log),
 * BR-DAT202-006 (đổi tab), BR-DAT202-007 (thời lượng).
 */
import assert from 'node:assert/strict';
import {describe, it} from 'node:test';

import {runScreenModelLifecycle} from '@common/screen';

import {DAT202_MSG, Dat202A, REFRESH_STATUSES, TABS} from './dat202.a.vm';

const realSetTimeout = globalThis.setTimeout;

/** Mock delay dài nhất là 120 ms. */
const flush = () => new Promise((r) => realSetTimeout(r, 220));

async function loaded(refreshJobId = 'REF-202'): Promise<Dat202A> {
    const vm = new Dat202A();
    vm.refreshJobId.value = refreshJobId;
    vm.mount();
    await flush();
    return vm;
}

describe('DAT202_A — lifecycle', () => {
    it('init/destroy không throw', async () => {
        const vm = new Dat202A();
        const log = await runScreenModelLifecycle(vm, {phases: ['init', 'destroy']});

        assert.deepEqual(log, ['init', 'destroy']);
    });

    it('mount nạp job → LOADED', async () => {
        const vm = await loaded();

        assert.equal(vm.state.value, 'LOADED');
        assert.equal(vm.isError.value, false);
        assert.equal(vm.errorMessage.value, null);
    });

    it('nạp đúng mã tác vụ', async () => {
        const vm = await loaded();

        assert.equal(vm.job.value?.code, 'REF-202');
        assert.equal(vm.job.value?.status, 'COMPLETED');
    });

    it('openJob nạp tác vụ khác', async () => {
        const vm = await loaded();

        vm.openJob('REF-203');
        await flush();

        assert.equal(vm.job.value?.code, 'REF-203');
        assert.equal(vm.job.value?.status, 'FAILED');
    });
});

describe('DAT202_A — tab (SPEC §4.2)', () => {
    it('3 tab đúng thứ tự SPEC', () => {
        assert.deepEqual(
            TABS.map((t) => t.id),
            ['OVERVIEW', 'PROGRESS', 'LOGS'],
        );
    });

    it('BR-DAT202-006 — đổi tab không đổi state, không mất dữ liệu', async () => {
        const vm = await loaded();
        const before = vm.job.value;

        vm.setTab('PROGRESS');
        vm.setTab('LOGS');
        vm.setTab('OVERVIEW');

        assert.equal(vm.state.value, 'LOADED');
        assert.equal(vm.activeTab.value, 'OVERVIEW');
        assert.equal(vm.job.value, before);
    });
});

describe('DAT202_A — BR-DAT202-001 EMPTY', () => {
    it('refreshJobId lạ → LOADED + isEmpty', async () => {
        const vm = await loaded('REF-999');

        assert.equal(vm.state.value, 'LOADED');
        assert.equal(vm.isEmpty.value, true);
        assert.equal(vm.job.value, null);
        assert.equal(vm.progressPct.value, 0);
    });

    it('empty chặn làm mới lại/xem log', async () => {
        const vm = await loaded('REF-999');

        assert.equal(vm.canRefreshAgain.value, false);
        assert.equal(vm.canViewLog.value, false);

        vm.onViewLog();

        assert.equal(vm.lastNavigation, null);
    });
});

describe('DAT202_A — BR-DAT202-002 tiến độ', () => {
    it('COMPLETED → 100%', async () => {
        const vm = await loaded();

        assert.equal(vm.progressPct.value, 100);
        assert.equal(vm.progressLabel.value, '100.0%');
    });

    it('PENDING → 0%', async () => {
        const vm = await loaded('REF-205');

        assert.equal(vm.job.value?.status, 'PENDING');
        assert.equal(vm.progressPct.value, 0);
    });

    it('RUNNING → 45%', async () => {
        const vm = await loaded('REF-204');

        assert.equal(vm.progressPct.value, 45);
        assert.ok(vm.progressPct.value >= 0 && vm.progressPct.value <= 100);
    });

    it('FAILED giữ tiến độ đã xử lý', async () => {
        const vm = await loaded('REF-203');

        assert.equal(vm.progressPct.value, 35);
    });

    it('soDong = 0 → không chia cho 0', async () => {
        const vm = await loaded();
        vm.job.value = {...vm.job.value!, soDong: 0, status: 'RUNNING'};

        assert.equal(vm.progressPct.value, 0);
    });
});

describe('DAT202_A — BR-DAT202-003 status/log', () => {
    it('mọi status thuộc enum', async () => {
        for (const id of ['REF-202', 'REF-203', 'REF-204', 'REF-205']) {
            const vm = await loaded(id);
            const status = vm.job.value?.status;

            assert.ok(status !== undefined && REFRESH_STATUSES.includes(status));
        }
    });

    it('FAILED có log lỗi', async () => {
        const vm = await loaded('REF-203');

        assert.equal(vm.hasFailureLog(), true);
        assert.equal(vm.job.value?.thongBaoLoi, 'Không kết nối được API ngân hàng (timeout 30s).');
    });

    it('PENDING/RUNNING chưa có log', async () => {
        const pending = await loaded('REF-205');
        const running = await loaded('REF-204');

        assert.equal(pending.logs.value.length, 0);
        assert.equal(running.logs.value.length, 0);
    });

    it('statusLabelOf/statusClassOf phủ 4 trạng thái', async () => {
        const vm = await loaded();

        assert.equal(vm.statusLabelOf('PENDING'), DAT202_MSG.statusPending);
        assert.equal(vm.statusLabelOf('RUNNING'), DAT202_MSG.statusRunning);
        assert.equal(vm.statusLabelOf('COMPLETED'), DAT202_MSG.statusCompleted);
        assert.equal(vm.statusLabelOf('FAILED'), DAT202_MSG.statusFailed);
        assert.equal(new Set(REFRESH_STATUSES.map((s) => vm.statusClassOf(s))).size, 4);
    });
});

describe('DAT202_A — BR-DAT202-004 làm mới lại', () => {
    it('chỉ chạy khi LOADED', async () => {
        const vm = new Dat202A();

        assert.equal(vm.canRefreshAgain.value, false);

        await vm.onRefreshAgain();

        assert.equal(vm.runResult, null);
    });

    it('tạo lượt mới, tăng runCount, status COMPLETED', async () => {
        const vm = await loaded();

        await vm.onRefreshAgain();
        await flush();

        assert.equal(vm.runResult, true);
        assert.equal(vm.runCount.value, 1);
        assert.equal(vm.state.value, 'LOADED');
        assert.equal(vm.job.value?.code, 'REF-202-R1');
        assert.equal(vm.job.value?.status, 'COMPLETED');
        assert.equal(vm.job.value?.soDongLoi, 0);
    });

    it('BR-DAT202-004 — chặn double-submit khi đang REFRESHING', async () => {
        const vm = await loaded();

        const first = vm.onRefreshAgain();
        const second = vm.onRefreshAgain();

        await Promise.all([first, second]);
        await flush();

        assert.equal(vm.runCount.value, 1);
    });
});

describe('DAT202_A — BR-DAT202-005 xem log', () => {
    it('có log → điều hướng tới logUrl', async () => {
        const vm = await loaded();

        vm.onViewLog();

        assert.equal(vm.lastNavigation, 'log:/logs/refresh/REF-202.log');
    });

    it('không có log → không điều hướng', async () => {
        const vm = await loaded('REF-204');

        assert.equal(vm.canViewLog.value, false);

        vm.onViewLog();

        assert.equal(vm.lastNavigation, null);
    });
});

describe('DAT202_A — BR-DAT202-007 thời lượng', () => {
    it('có finishedAt → thời lượng theo phút', async () => {
        const vm = await loaded();

        assert.equal(vm.durationLabel.value, '15 DAT202A_35');
    });

    it('RUNNING chưa có finishedAt → không khả dụng', async () => {
        const vm = await loaded('REF-204');

        assert.equal(vm.durationLabel.value, DAT202_MSG.notAvailable);
    });

    it('finishedAt < startedAt → không khả dụng', async () => {
        const vm = await loaded();
        vm.job.value = {...vm.job.value!, startedAt: '2026-11-10T09:00:00Z', finishedAt: '2026-11-10T08:00:00Z'};

        assert.equal(vm.durationLabel.value, DAT202_MSG.notAvailable);
    });
});

describe('DAT202_A — error + retry', () => {
    it('BE lỗi → ERROR + retry load lại', async () => {
        const vm = await loaded();
        vm.failMode.value = true;

        await vm.loadData();

        assert.equal(vm.state.value, 'ERROR');
        assert.equal(vm.errorMessage.value, DAT202_MSG.error);

        vm.failMode.value = false;
        await vm.onRetry();

        assert.equal(vm.state.value, 'LOADED');
        assert.equal(vm.job.value?.code, 'REF-202');
    });
});

describe('DAT202_A — helpers', () => {
    it('formatDateTime trả dd/MM/yyyy HH:mm', async () => {
        const vm = await loaded();
        const iso = new Date(2026, 10, 10, 8, 0, 0).toISOString();

        assert.equal(vm.formatDateTime(iso), '10/11/2026 08:00');
        assert.equal(vm.formatDateTime('khong-phai-ngay'), '—');
    });

    it('formatNumber dùng vi-VN', async () => {
        const vm = await loaded();

        assert.equal(vm.formatNumber(24_000), '24.000');
    });

    it('certClass certified khi COMPLETED và 0 lỗi', async () => {
        const done = await loaded();

        assert.equal(done.certClass.value, 'cert--certified');

        const failed = await loaded('REF-203');

        assert.equal(failed.certClass.value, 'cert--draft');
    });

    it('onBack điều hướng về DAT-001', async () => {
        const vm = await loaded();

        vm.onBack();

        assert.equal(vm.lastNavigation, 'dat/001/a');
    });
});