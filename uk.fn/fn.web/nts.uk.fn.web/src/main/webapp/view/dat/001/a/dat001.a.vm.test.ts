/**
 * DAT001_A — test ViewModel không DOM.
 * Scope: lifecycle, load ma trận, KPI, BR-DAT001-006/007/008,
 * tab lịch sử + BR-DAT001-009, refresh / publish.
 */
import assert from 'node:assert/strict';
import {describe, it} from 'node:test';

import {runScreenModelLifecycle} from '@common/screen';

import {Dat001A, DEFAULT_PERIOD} from './dat001.a.vm';

const realSetTimeout = globalThis.setTimeout;

const flush = () => new Promise((r) => realSetTimeout(r, 600));

async function loaded(): Promise<Dat001A> {
    const vm = new Dat001A();
    vm.mount();
    await flush();
    return vm;
}

describe('DAT001_A — lifecycle', () => {
    it('init/destroy không throw', async () => {
        const vm = new Dat001A();
        const log = await runScreenModelLifecycle(vm, {phases: ['init', 'destroy']});

        assert.deepEqual(log, ['init', 'destroy']);
    });

    it('mount nạp ma trận → LOADED', async () => {
        const vm = await loaded();

        assert.equal(vm.state.value, 'LOADED');
        assert.equal(vm.isLoading.value, false);
        assert.equal(vm.isError.value, false);
        assert.equal(vm.isEmpty.value, false);
    });

    it('mặc định dùng kỳ DEFAULT_PERIOD', async () => {
        const vm = await loaded();

        assert.equal(vm.periodId.value, DEFAULT_PERIOD);
        assert.equal(vm.accountingStandard.value, 'TT133');
        assert.equal(vm.matrix.value?.periodId, DEFAULT_PERIOD);
    });

    it('mỗi pack có đủ nguồn theo SOURCES', async () => {
        const vm = await loaded();

        for (const pack of vm.packs.value) {
            assert.equal(pack.sources.length, vm.sources.length, `pack ${pack.packId} thiếu nguồn`);
        }
    });
});

describe('DAT001_A — KPI', () => {
    it('readyCount đếm pack READY', async () => {
        const vm = await loaded();
        const expected = vm.packs.value.filter((p) => p.overallStatus === 'READY').length;

        assert.equal(vm.readyCount.value, expected);
        assert.ok(vm.totalPacks.value > 0);
    });

    it('overallReadyPct khớp matrix', async () => {
        const vm = await loaded();

        assert.equal(vm.overallReadyPct.value, vm.matrix.value?.overallReadyPct);
    });

    it('todoList lấy từ matrix', async () => {
        const vm = await loaded();

        assert.ok(vm.todoList.value.length > 0);
        assert.ok(vm.todoList.value.every((t) => ['HIGH', 'MEDIUM', 'LOW'].includes(t.priority)));
    });

    it('certificationStatus mặc định DRAFT', async () => {
        const vm = await loaded();

        assert.equal(vm.certificationStatus.value, 'DRAFT');
    });
});

describe('DAT001_A — BR-DAT001-006/007/008', () => {
    it('có pack MISSING → chốt bị chặn (BR-DAT001-007)', async () => {
        const vm = await loaded();

        assert.equal(vm.hasBlockingCell.value, true);
        assert.equal(vm.canCertify.value, false);
    });

    it('không có ô LOI → publish nháp được', async () => {
        const vm = await loaded();

        assert.equal(vm.hasErrorCell.value, false);
        assert.equal(vm.canPublishDraft.value, true);
    });

    it('BR-DAT001-008: chỉ có STALE → vẫn chốt được', async () => {
        const vm = await loaded();
        const base = vm.matrix.value;
        assert.ok(base);

        vm.matrix.value = {
            ...base,
            packs: [
                {
                    packId: 'Dupont',
                    label: 'Dupont',
                    overallStatus: 'WARNING',
                    sources: [{sourceId: 'BCTC', status: 'STALE'}],
                },
            ],
        };

        assert.equal(vm.hasBlockingCell.value, false);
        assert.equal(vm.hasStaleOnly.value, true);
        assert.equal(vm.canCertify.value, true);
    });

    it('có ô ERROR → publish nháp bị chặn', async () => {
        const vm = await loaded();
        const base = vm.matrix.value;
        assert.ok(base);

        vm.matrix.value = {
            ...base,
            packs: [
                {
                    packId: 'CF-02',
                    label: 'CF-02',
                    overallStatus: 'ERROR',
                    sources: [{sourceId: 'BCTC', status: 'ERROR'}],
                },
            ],
        };

        assert.equal(vm.hasErrorCell.value, true);
        assert.equal(vm.canPublishDraft.value, false);
        assert.equal(vm.canCertify.value, false);
    });

    it('chốt số khi hợp lệ → điều hướng MAIN-GOV-01', async () => {
        const vm = await loaded();
        const base = vm.matrix.value;
        assert.ok(base);

        vm.matrix.value = {
            ...base,
            packs: [{packId: 'Dupont', label: 'Dupont', overallStatus: 'READY', sources: []}],
        };

        vm.onCertifyPeriod();

        assert.equal(vm.lastNavigation, 'MAIN-GOV-01');
    });

    it('chốt số khi bị chặn → không điều hướng', async () => {
        const vm = await loaded();

        vm.onCertifyPeriod();

        assert.equal(vm.lastNavigation, null);
    });
});

describe('DAT001_A — ô ma trận', () => {
    it('cellStatus trả đúng trạng thái nguồn', async () => {
        const vm = await loaded();
        const pack = vm.packs.value[0];

        const status = vm.cellStatus(pack, pack.sources[0].sourceId);

        assert.equal(status, pack.sources[0].status);
    });

    it('cellStatus trả null khi nguồn không tồn tại', async () => {
        const vm = await loaded();
        const pack = vm.packs.value[0];

        assert.equal(vm.cellStatus(pack, 'KHONG-TON-TAI'), null);
        assert.equal(vm.cellClass(null), 'dat001-badge--empty');
    });

    it('cellClass map đủ 4 trạng thái', async () => {
        const vm = await loaded();

        assert.equal(vm.cellClass('OK'), 'dat001-badge--ok');
        assert.equal(vm.cellClass('STALE'), 'dat001-badge--stale');
        assert.equal(vm.cellClass('MISSING'), 'dat001-badge--missing');
        assert.equal(vm.cellClass('ERROR'), 'dat001-badge--error');
    });

    it('openSource dùng deepLink của cell', async () => {
        const vm = await loaded();
        const base = vm.matrix.value;
        assert.ok(base);

        vm.matrix.value = {
            ...base,
            packs: [
                {
                    packId: 'Dupont',
                    label: 'Dupont',
                    overallStatus: 'READY',
                    sources: [{sourceId: 'BCTC', status: 'OK', deepLink: 'dat/002/a'}],
                },
            ],
        };

        vm.openSource(vm.packs.value[0], 'BCTC');

        assert.equal(vm.lastNavigation, 'dat/002/a');
    });

    it('openSource thiếu deepLink → fallback packId/sourceId', async () => {
        const vm = await loaded();

        vm.openSource(vm.packs.value[0], 'NH');

        assert.match(vm.lastNavigation ?? '', /Dupont\/NH$/);
    });
});

describe('DAT001_A — tab lịch sử', () => {
    it('setTab history nạp lịch sử, state = HISTORY', async () => {
        const vm = await loaded();

        vm.setTab('history');
        await flush();

        assert.equal(vm.activeTab.value, 'history');
        assert.equal(vm.isHistory.value, true);
        assert.ok(vm.history.value.length > 0);
    });

    it('missingPeriodCount đếm kỳ thiếu dữ liệu', async () => {
        const vm = await loaded();

        vm.setTab('history');
        await flush();

        const expected = vm.history.value.filter((h) => !h.bctc || !h.arAp || !h.nh).length;
        assert.equal(vm.missingPeriodCount.value, expected);
    });

    it('BR-DAT001-009: có lỗ kỳ → hiện banner', async () => {
        const vm = await loaded();

        vm.setTab('history');
        await flush();

        assert.equal(vm.missingPeriodCount.value > 0, true);
        assert.equal(vm.showMissingPeriodBanner.value, true);
    });

    it('tab hiện tại không hiện banner', async () => {
        const vm = await loaded();

        assert.equal(vm.showMissingPeriodBanner.value, false);
    });

    it('setTab cùng tab → không nạp lại', async () => {
        const vm = await loaded();

        vm.setTab('current');

        assert.equal(vm.state.value, 'LOADED');
    });

    it('isTabActive phản ánh đúng tab', async () => {
        const vm = await loaded();

        assert.equal(vm.isTabActive('current'), true);
        assert.equal(vm.isTabActive('history'), false);
    });
});

describe('DAT001_A — actions', () => {
    it('onRefresh kết thúc LOADED', async () => {
        const vm = await loaded();

        await vm.onRefresh();

        assert.equal(vm.state.value, 'LOADED');
        assert.equal(vm.isRefreshing.value, false);
    });

    it('onRefresh khi đang bận → bỏ qua', async () => {
        const vm = await loaded();

        vm.state.value = 'PUBLISHING';
        await vm.onRefresh();

        assert.equal(vm.state.value, 'PUBLISHING');
    });

    it('onPublishDraft thành công → CERTIFIED', async () => {
        const vm = await loaded();

        await vm.onPublishDraft();

        assert.equal(vm.certificationStatus.value, 'CERTIFIED');
        assert.equal(vm.state.value, 'LOADED');
    });

    it('onPublishDraft khi có ô LOI → không đổi trạng thái', async () => {
        const vm = await loaded();
        const base = vm.matrix.value;
        assert.ok(base);

        vm.matrix.value = {
            ...base,
            packs: [
                {packId: 'CF-02', label: 'CF-02', overallStatus: 'ERROR', sources: []},
            ],
        };

        await vm.onPublishDraft();

        assert.equal(vm.certificationStatus.value, 'DRAFT');
        assert.equal(vm.state.value, 'LOADED');
    });

    it('onOpenSource không có pack → fallback điều hướng chung', async () => {
        const vm = await loaded();
        const base = vm.matrix.value;
        assert.ok(base);

        vm.matrix.value = {...base, packs: []};
        vm.onOpenSource();

        assert.equal(vm.lastNavigation, 'DAT001A_2');
    });

    it('onDownloadTemplate điều hướng mẫu', async () => {
        const vm = await loaded();

        vm.onDownloadTemplate();

        assert.equal(vm.lastNavigation, 'DAT001_TEMPLATE');
    });

    it('onLoadHistoryBulk điều hướng DAT-006', async () => {
        const vm = await loaded();

        vm.onLoadHistoryBulk();

        assert.equal(vm.lastNavigation, 'DAT-006');
    });
});

describe('DAT001_A — đổi kỳ', () => {
    it('onPeriodChange đổi kỳ và nạp lại', async () => {
        const vm = await loaded();

        await vm.onPeriodChange('2026-Q1');
        await flush();

        assert.equal(vm.periodId.value, '2026-Q1');
        assert.equal(vm.matrix.value?.periodId, '2026-Q1');
        assert.equal(vm.state.value, 'LOADED');
    });

    it('giá trị rỗng → quay về DEFAULT_PERIOD', async () => {
        const vm = await loaded();

        await vm.onPeriodChange('');

        assert.equal(vm.periodId.value, DEFAULT_PERIOD);
    });
});