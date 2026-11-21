/**
 * DAT005_A — test ViewModel không DOM.
 * Scope: lifecycle, load, BR-DAT005-001 lọc loại driver,
 * BR-DAT005-003 % tăng trưởng + biên [-50, 200], refresh / edit / export.
 */
import assert from 'node:assert/strict';
import {describe, it} from 'node:test';

import {runScreenModelLifecycle} from '@common/screen';

import {
    DAT005_MSG,
    Dat005A,
    DEFAULT_DRIVER_TYPE,
    DEFAULT_PERIOD,
    GROWTH_MAX,
    GROWTH_MIN,
    MOCK_DRIVERS,
    PERIODS,
} from './dat005.a.vm';

const realSetTimeout = globalThis.setTimeout;

const flush = () => new Promise((r) => realSetTimeout(r, 600));

async function loaded(): Promise<Dat005A> {
    const vm = new Dat005A();
    vm.mount();
    await flush();
    return vm;
}

describe('DAT005_A — lifecycle', () => {
    it('init/destroy không throw', async () => {
        const vm = new Dat005A();
        const log = await runScreenModelLifecycle(vm, {phases: ['init', 'destroy']});

        assert.deepEqual(log, ['init', 'destroy']);
    });

    it('mount nạp driver → LOADED', async () => {
        const vm = await loaded();

        assert.equal(vm.state.value, 'LOADED');
        assert.equal(vm.isError.value, false);
        assert.equal(vm.isEmpty.value, false);
    });

    it('mặc định headcount + kỳ hiện tại', async () => {
        const vm = await loaded();

        assert.equal(vm.driverType.value, DEFAULT_DRIVER_TYPE);
        assert.equal(vm.periodId.value, DEFAULT_PERIOD);
        assert.equal(vm.isRefreshed.value, true);
    });

    it('typeOptions có 4 loại driver', async () => {
        const vm = await loaded();

        assert.equal(vm.typeOptions.value.length, 4);
        assert.deepEqual(
            vm.typeOptions.value.map((o) => o.value),
            ['headcount', 'units', 'price', 'capacity'],
        );
    });

    it('unitOptions có "Tất cả đơn vị" ở đầu', async () => {
        const vm = await loaded();
        const first = vm.unitOptions.value[0];

        assert.equal(first.value, '');
        assert.equal(first.text, DAT005_MSG.allUnits);
    });

    it('periodOptions khớp PERIODS', async () => {
        const vm = await loaded();

        assert.equal(vm.periodOptions.value.length, PERIODS.length);
    });
});

describe('DAT005_A — BR-DAT005-001 lọc theo loại', () => {
    it('chỉ hiện driver của loại đang chọn', async () => {
        const vm = await loaded();

        assert.ok(vm.filteredDrivers.value.every((d) => d.loai === 'headcount'));
    });

    it('đổi sang units → nạp lại, chỉ còn units', async () => {
        const vm = await loaded();

        await vm.onDriverTypeChange('units');

        assert.equal(vm.driverType.value, 'units');
        assert.equal(vm.state.value, 'LOADED');
        assert.ok(vm.filteredDrivers.value.every((d) => d.loai === 'units'));
    });

    it('giá trị không hợp lệ → headcount', async () => {
        const vm = await loaded();

        await vm.onDriverTypeChange('xyz');

        assert.equal(vm.driverType.value, 'headcount');
    });

    it('mỗi loại có ít nhất một dòng mock', () => {
        for (const loai of ['headcount', 'units', 'price', 'capacity'] as const) {
            assert.ok(
                MOCK_DRIVERS.some((d) => d.loai === loai),
                `thiếu mock cho ${loai}`,
            );
        }
    });
});

describe('DAT005_A — BR-DAT005-003 % tăng trưởng', () => {
    it('growthPctOf tính đúng', async () => {
        const vm = await loaded();
        const driver = vm.filteredDrivers.value[0];

        assert.equal(driver.kyTruoc, 140);
        assert.equal(vm.growthPctOf(driver), ((145 - 140) / 140) * 100);
    });

    it('growthPctOf trả null khi không có baseline', async () => {
        const vm = await loaded();

        await vm.onDriverTypeChange('capacity');

        const driver = vm.filteredDrivers.value[0];
        assert.equal(driver.kyTruoc, null);
        assert.equal(vm.growthPctOf(driver), null);
    });

    it('changePct = 0 khi không có baseline', async () => {
        const vm = await loaded();

        await vm.onDriverTypeChange('capacity');

        assert.equal(vm.changePct.value, 0);
    });

    it('biên cho phép là [-50, 200]', () => {
        assert.equal(GROWTH_MIN, -50);
        assert.equal(GROWTH_MAX, 200);
    });

    it('growthBreach false với dữ liệu mock', async () => {
        const vm = await loaded();

        assert.equal(vm.growthBreach.value, false);
    });
});

describe('DAT005_A — tổng hợp', () => {
    it('driverValue = tổng giá trị driver đang xem', async () => {
        const vm = await loaded();
        const expected = vm.filteredDrivers.value.reduce((sum, d) => sum + d.giaTri, 0);

        assert.equal(vm.driverValue.value, expected);
    });

    it('changePctLabel có dấu + khi dương', async () => {
        const vm = await loaded();

        assert.ok(vm.changePctLabel.value.startsWith('+'));
        assert.ok(vm.changePctLabel.value.endsWith('%'));
    });

    it('selectedUnit trả tên đơn vị', async () => {
        const vm = await loaded();

        await vm.onUnitChange('u1');

        assert.equal(vm.selectedUnit.value, 'Chi nhánh Hà Nội');
    });

    it('selectedUnit rỗng khi chọn tất cả', async () => {
        const vm = await loaded();

        await vm.onUnitChange('');

        assert.equal(vm.selectedUnit.value, '');
    });
});

describe('DAT005_A — driver lỗi thời', () => {
    it('price có driver stale', async () => {
        const vm = await loaded();

        await vm.onDriverTypeChange('price');

        assert.equal(vm.staleDriver.value, true);
        assert.ok(vm.staleDrivers.value.length > 0);
    });

    it('headcount không có driver stale', async () => {
        const vm = await loaded();

        assert.equal(vm.staleDriver.value, false);
        assert.equal(vm.staleDrivers.value.length, 0);
    });

    it('rowClass đánh dấu dòng stale', async () => {
        const vm = await loaded();
        const stale = vm.drivers.value.find((d) => d.stale);
        const fresh = vm.drivers.value.find((d) => !d.stale);

        if (stale) {
            assert.equal(vm.rowClass(stale), 'dat005-row--stale');
        }
        if (fresh) {
            assert.equal(vm.rowClass(fresh), '');
        }
    });
});

describe('DAT005_A — hành động', () => {
    it('onRefreshDriver kết thúc LOADED + refreshed', async () => {
        const vm = await loaded();

        await vm.onRefreshDriver();

        assert.equal(vm.state.value, 'LOADED');
        assert.equal(vm.isRefreshed.value, true);
        assert.notEqual(vm.refreshedAt.value, null);
    });

    it('onRefreshDriver giữ nguyên số dòng', async () => {
        const vm = await loaded();
        const before = vm.drivers.value.length;

        await vm.onRefreshDriver();

        assert.equal(vm.drivers.value.length, before);
    });

    it('onEditDriver chuyển EDITING, onCancelEdit quay lại LOADED', async () => {
        const vm = await loaded();

        vm.onEditDriver();
        assert.equal(vm.state.value, 'EDITING');
        assert.equal(vm.isEditing.value, true);

        vm.onCancelEdit();
        assert.equal(vm.state.value, 'LOADED');
    });

    it('onExportDriver điều hướng', async () => {
        const vm = await loaded();

        vm.onExportDriver();

        assert.equal(vm.lastNavigation, DAT005_MSG.export);
    });

    it('onPeriodChange rỗng → DEFAULT_PERIOD', async () => {
        const vm = await loaded();

        await vm.onPeriodChange('');

        assert.equal(vm.periodId.value, DEFAULT_PERIOD);
    });
});

describe('DAT005_A — helpers hiển thị', () => {
    it('formatAmount dùng locale vi-VN', async () => {
        const vm = await loaded();

        assert.equal(vm.formatAmount(1_250_000), '1.250.000');
        assert.equal(vm.formatAmount(0), '0');
    });

    it('formatPrior trả — khi không có baseline', async () => {
        const vm = await loaded();

        await vm.onDriverTypeChange('capacity');

        assert.equal(vm.formatPrior(vm.filteredDrivers.value[0]), '—');
    });

    it('formatPrior trả số khi có baseline', async () => {
        const vm = await loaded();
        const driver = vm.filteredDrivers.value[0];

        assert.equal(vm.formatPrior(driver), '140');
    });

    it('certClass theo trạng thái làm mới', async () => {
        const vm = await loaded();

        assert.equal(vm.certLabel.value, DAT005_MSG.refreshed);
        assert.equal(vm.certClass.value, 'cert--certified');
    });
});