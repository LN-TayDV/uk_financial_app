/**
 * DAT004_A — test ViewModel không DOM.
 * Scope: lifecycle, load, BR-DAT004-002 số tiền không âm,
 * BR-DAT004-005 bucket, BR-DAT004-006 earTag, lọc, aging / mark paid.
 */
import assert from 'node:assert/strict';
import {describe, it} from 'node:test';

import {runScreenModelLifecycle} from '@common/screen';

import {
    DAT004_MSG,
    Dat004A,
    DEFAULT_AS_OF,
    DEFAULT_PERIOD,
    MOCK_ARAP_ITEMS,
    PERIODS,
} from './dat004.a.vm';

const realSetTimeout = globalThis.setTimeout;

const flush = () => new Promise((r) => realSetTimeout(r, 600));

async function loaded(): Promise<Dat004A> {
    const vm = new Dat004A();
    vm.mount();
    await flush();
    return vm;
}

describe('DAT004_A — lifecycle', () => {
    it('init/destroy không throw', async () => {
        const vm = new Dat004A();
        const log = await runScreenModelLifecycle(vm, {phases: ['init', 'destroy']});

        assert.deepEqual(log, ['init', 'destroy']);
    });

    it('mount nạp open items → LOADED', async () => {
        const vm = await loaded();

        assert.equal(vm.state.value, 'LOADED');
        assert.equal(vm.isError.value, false);
        assert.equal(vm.isEmpty.value, false);
    });

    it('mặc định tab AR + kỳ hiện tại', async () => {
        const vm = await loaded();

        assert.equal(vm.loaiCongNo.value, 'AR');
        assert.equal(vm.periodId.value, DEFAULT_PERIOD);
        assert.equal(vm.asOf.value, DEFAULT_AS_OF);
        assert.equal(vm.isAr.value, true);
    });

    it('chỉ nạp dòng của loại đang chọn (AR)', async () => {
        const vm = await loaded();

        assert.ok(vm.items.value.length > 0);
        assert.ok(vm.items.value.every((i) => i.loaiCongNo === 'AR'));
    });

    it('partnerOptions có "Tất cả đối tác" ở đầu', async () => {
        const vm = await loaded();
        const first = vm.partnerOptions.value[0];

        assert.equal(first.value, '');
        assert.equal(first.text, DAT004_MSG.allPartners);
    });

    it('periodOptions khớp PERIODS', async () => {
        const vm = await loaded();

        assert.equal(vm.periodOptions.value.length, PERIODS.length);
    });
});

describe('DAT004_A — BR-DAT004-005 bucket', () => {
    it('bucketOf phân 5 mức', () => {
        const vm = new Dat004A();

        assert.equal(vm.bucketOf(-5), 'CURRENT');
        assert.equal(vm.bucketOf(0), 'CURRENT');
        assert.equal(vm.bucketOf(1), 'BUCKET_1_30');
        assert.equal(vm.bucketOf(30), 'BUCKET_1_30');
        assert.equal(vm.bucketOf(31), 'BUCKET_31_60');
        assert.equal(vm.bucketOf(60), 'BUCKET_31_60');
        assert.equal(vm.bucketOf(61), 'BUCKET_61_90');
        assert.equal(vm.bucketOf(90), 'BUCKET_61_90');
        assert.equal(vm.bucketOf(91), 'BUCKET_90P');
    });

    it('bucket dẫn xuất khớp dữ liệu mock', async () => {
        const vm = await loaded();

        for (const item of vm.items.value) {
            assert.equal(item.bucket, vm.bucketOf(item.soNgayQuaHan), `sai bucket cho ${item.openItemId}`);
        }
    });
});

describe('DAT004_A — BR-DAT004-006 earTag', () => {
    it('earTagOf phân 3 mức', () => {
        const vm = new Dat004A();

        assert.equal(vm.earTagOf(-1), 'ON_TIME');
        assert.equal(vm.earTagOf(0), 'ON_TIME');
        assert.equal(vm.earTagOf(1), 'WARNING');
        assert.equal(vm.earTagOf(30), 'WARNING');
        assert.equal(vm.earTagOf(31), 'OVERDUE');
    });

    it('earTag dẫn xuất khớp dữ liệu mock', async () => {
        const vm = await loaded();

        for (const item of vm.items.value) {
            assert.equal(item.earTag, vm.earTagOf(item.soNgayQuaHan), `sai earTag cho ${item.openItemId}`);
        }
    });
});

describe('DAT004_A — BR-DAT004-002 số tiền / quá hạn', () => {
    it('daysPastDue kẹp về 0 khi chưa tới hạn', () => {
        const vm = new Dat004A();

        assert.equal(vm.daysPastDue('2026-07-01', '2026-06-30'), 0);
        assert.equal(vm.daysPastDue('2026-06-30', '2026-06-30'), 0);
    });

    it('daysPastDue đếm đúng số ngày', () => {
        const vm = new Dat004A();

        assert.equal(vm.daysPastDue('2026-06-20', '2026-06-30'), 10);
        assert.equal(vm.daysPastDue('2026-03-31', '2026-06-30'), 91);
    });

    it('daysPastDue ngày không hợp lệ → 0', () => {
        const vm = new Dat004A();

        assert.equal(vm.daysPastDue('không-phải-ngày', '2026-06-30'), 0);
    });

    it('mọi dòng có soTienConNo >= 0 (BR-DAT004-002)', async () => {
        const vm = await loaded();

        for (const item of vm.items.value) {
            assert.ok(item.soTienConNo >= 0, `số tiền âm ở ${item.openItemId}`);
        }
    });
});

describe('DAT004_A — lọc', () => {
    it('mặc định hiện tất cả dòng của loại', async () => {
        const vm = await loaded();

        assert.equal(vm.showOverdueOnly.value, false);
        assert.equal(vm.filteredItems.value.length, vm.typedItems.value.length);
    });

    it('bật lọc → chỉ còn OVERDUE', async () => {
        const vm = await loaded();

        vm.toggleOverdueOnly();
        await flush();

        assert.equal(vm.showOverdueOnly.value, true);
        assert.ok(vm.filteredItems.value.every((i) => i.earTag === 'OVERDUE'));
    });

    it('lọc theo đối tác', async () => {
        const vm = await loaded();

        await vm.onPartnerChange('p2');

        assert.equal(vm.partnerId.value, 'p2');
        assert.ok(vm.filteredItems.value.every((i) => i.maKhachHang === 'p2'));
    });

    it('bỏ chọn đối tác → trở lại đầy đủ', async () => {
        const vm = await loaded();

        await vm.onPartnerChange('p2');
        await vm.onPartnerChange('');

        assert.equal(vm.partnerId.value, '');
        assert.equal(vm.filteredItems.value.length, vm.typedItems.value.length);
    });

    it('onOverdueFilterChange chỉ nhận true', async () => {
        const vm = await loaded();

        vm.onOverdueFilterChange('yes');
        assert.equal(vm.showOverdueOnly.value, false);

        vm.onOverdueFilterChange(true);
        assert.equal(vm.showOverdueOnly.value, true);
    });
});

describe('DAT004_A — tổng hợp', () => {
    it('summary khớp dữ liệu đang xem', async () => {
        const vm = await loaded();
        const s = vm.summary.value;

        assert.equal(s.loaiCongNo, 'AR');
        assert.equal(s.itemCount, vm.typedItems.value.length);
        assert.equal(s.overdueCount, vm.typedItems.value.filter((i) => i.earTag === 'OVERDUE').length);
    });

    it('totalOutstanding = tổng còn nợ', async () => {
        const vm = await loaded();
        const expected = vm.typedItems.value.reduce((sum, i) => sum + i.soTienConNo, 0);

        assert.equal(vm.totalOutstanding.value, expected);
        assert.equal(vm.openAmount.value, expected);
    });

    it('đổi tab AP → KPI theo AP', async () => {
        const vm = await loaded();

        await vm.onLoaiChange('AP');

        assert.equal(vm.loaiCongNo.value, 'AP');
        assert.equal(vm.isAr.value, false);
        assert.equal(vm.totalLabel.value, DAT004_MSG.totalApOpen);
        assert.ok(vm.items.value.every((i) => i.loaiCongNo === 'AP'));
        assert.equal(vm.totalApOpen.value, vm.totalOutstanding.value);
    });

    it('giá trị loại không hợp lệ → AR', async () => {
        const vm = await loaded();

        await vm.onLoaiChange('XYZ');

        assert.equal(vm.loaiCongNo.value, 'AR');
    });
});

describe('DAT004_A — hành động', () => {
    it('onComputeAging giữ nguyên số dòng, kết thúc LOADED', async () => {
        const vm = await loaded();
        const before = vm.items.value.length;

        await vm.onComputeAging();

        assert.equal(vm.state.value, 'LOADED');
        assert.equal(vm.items.value.length, before);
    });

    it('onMarkPaid loại các dòng đang lọc', async () => {
        const vm = await loaded();
        const before = vm.items.value.length;
        const filtered = vm.filteredItems.value.length;
        assert.ok(filtered > 0);

        await vm.onMarkPaid();

        assert.equal(vm.state.value, 'LOADED');
        assert.equal(vm.items.value.length, before - filtered);
    });

    it('onMarkPaid không có dòng → bỏ qua', async () => {
        const vm = await loaded();

        vm.showOverdueOnly.value = true;
        vm.items.value = [];
        await flush();

        await vm.onMarkPaid();

        assert.equal(vm.state.value, 'LOADED');
    });

    it('onExportAging điều hướng', async () => {
        const vm = await loaded();

        vm.onExportAging();

        assert.equal(vm.lastNavigation, DAT004_MSG.exportAging);
    });
});

describe('DAT004_A — helpers hiển thị', () => {
    it('earTagClass map 3 mức', async () => {
        const vm = await loaded();

        assert.equal(vm.earTagClass('ON_TIME'), 'dat004-badge--ok');
        assert.equal(vm.earTagClass('WARNING'), 'dat004-badge--warn');
        assert.equal(vm.earTagClass('OVERDUE'), 'dat004-badge--error');
    });

    it('rowClass chỉ đánh dấu OVERDUE', async () => {
        const vm = await loaded();
        const overdue = vm.items.value.find((i) => i.earTag === 'OVERDUE');
        const onTime = vm.items.value.find((i) => i.earTag !== 'OVERDUE');

        if (overdue) {
            assert.equal(vm.rowClass(overdue), 'dat004-row--overdue');
        }
        if (onTime) {
            assert.equal(vm.rowClass(onTime), '');
        }
    });

    it('formatAmount dùng locale vi-VN', async () => {
        const vm = await loaded();

        assert.equal(vm.formatAmount(1_500_000), '1.500.000');
        assert.equal(vm.formatAmount(0), '0');
    });

    it('mock data có đủ 2 loại', () => {
        const ar = MOCK_ARAP_ITEMS.filter((i) => i.loaiCongNo === 'AR');
        const ap = MOCK_ARAP_ITEMS.filter((i) => i.loaiCongNo === 'AP');

        assert.ok(ar.length > 0);
        assert.ok(ap.length > 0);
    });
});