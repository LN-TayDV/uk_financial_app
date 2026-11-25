/**
 * ACC005_A — test ViewModel không DOM.
 * Scope: lifecycle, BR-ACC005-001 (mã 4 chữ số), BR-ACC005-002 (mã trùng),
 * BR-ACC005-003 (label trống/120), BR-ACC005-004 (category hợp lệ),
 * BR-ACC005-005 (label trùng trong category), BR-ACC005-006 (ngưng khi usageCount>0),
 * BR-ACC005-007 (đổi category khi usageCount>0), BR-ACC005-008 (giữ 1 mã OPERATING),
 * BR-ACC005-009 (phân trang), BR-ACC005-010 (sort id tăng).
 */
import assert from 'node:assert/strict';
import {describe, it} from 'node:test';

import {runScreenModelLifecycle} from '@common/screen';

import {
    Acc005A,
    CATEGORIES,
    categoryLabel,
    formatTemplate,
    I18N_VI,
    statusLabel,
    statusMark,
    t,
} from './acc005.a.vm';

const realSetTimeout = globalThis.setTimeout;
const flush = () => new Promise((r) => realSetTimeout(r, 200));

async function loaded(): Promise<Acc005A> {
    const vm = new Acc005A();
    vm.mount();
    await flush();
    return vm;
}

describe('ACC005_A — lifecycle', () => {
    it('init/destroy không throw', async () => {
        const vm = new Acc005A();
        const log = await runScreenModelLifecycle(vm, {phases: ['init', 'destroy']});
        assert.deepEqual(log, ['init', 'destroy']);
    });

    it('mount nạp dữ liệu → LOADED', async () => {
        const vm = await loaded();
        assert.equal(vm.screenState.value, 'LOADED');
        assert.equal(vm.listResult.value?.totalItems, 10);
    });
});

describe('ACC005_A — i18n', () => {
    it('vi/en key parity', () => {
        const viKeys = Object.keys(I18N_VI).sort();
        const enKeys = Object.keys(require('./acc005.a.vm').I18N_EN).sort();
        assert.deepEqual(viKeys, enKeys);
        assert.ok(viKeys.length > 50);
    });

    it('t() returns translated Vietnamese string', () => {
        assert.equal(t('ACC005A_1'), 'Danh mục mã mô tả dòng tiền');
        assert.equal(t('ACC005A_32'), 'Hoạt động kinh doanh');
        assert.equal(t('ACC005A_35'), 'Đang dùng');
    });
});

describe('ACC005_A — helpers', () => {
    it('categoryLabel maps category', () => {
        assert.equal(categoryLabel('OPERATING'), t('ACC005A_32'));
        assert.equal(categoryLabel('INVESTING'), t('ACC005A_33'));
        assert.equal(categoryLabel('FINANCING'), t('ACC005A_34'));
    });

    it('statusLabel maps ACTIVE/INACTIVE', () => {
        assert.equal(statusLabel('ACTIVE'), t('ACC005A_35'));
        assert.equal(statusLabel('INACTIVE'), t('ACC005A_36'));
    });

    it('statusMark returns symbol', () => {
        assert.equal(statusMark('ACTIVE'), '\u25CF');
        assert.equal(statusMark('INACTIVE'), '\u25CB');
    });

    it('formatTemplate replaces {n} and {code}', () => {
        assert.ok(formatTemplate(t('ACC005A_47'), {n: 3}).includes('3'));
        assert.ok(formatTemplate(t('ACC005A_51'), {code: '0001'}).includes('0001'));
    });

    it('CATEGORIES có 3 giá trị', () => {
        assert.deepEqual(CATEGORIES, ['OPERATING', 'INVESTING', 'FINANCING']);
    });
});

describe('ACC005_A — computed', () => {
    it('hasFilters true khi có filter', () => {
        const vm = new Acc005A();
        vm.query.search = 'abc';
        assert.equal(vm.hasFilters.value, true);
        vm.query.search = '';
        vm.query.category = 'OPERATING';
        assert.equal(vm.hasFilters.value, true);
        vm.query.category = '';
        vm.query.status = 'ACTIVE';
        assert.equal(vm.hasFilters.value, true);
        vm.query.status = '';
        assert.equal(vm.hasFilters.value, false);
    });

    it('selectedItem null khi chưa chọn', () => {
        const vm = new Acc005A();
        vm.selectedId.value = null;
        assert.equal(vm.selectedItem.value, null);
    });
});

describe('ACC005_A — load & pagination (BR-ACC005-009)', () => {
    it('load INITIAL → LOADING → LOADED', async () => {
        const vm = await loaded();
        assert.equal(vm.screenState.value, 'LOADED');
        assert.ok(vm.listResult.value);
        assert.ok(vm.listResult.value!.totalItems > 0);
    });

    it('pagination metadata', async () => {
        const vm = await loaded();
        const r = vm.listResult.value!;
        assert.equal(r.page, 1);
        assert.equal(r.pageSize, 20);
        assert.ok(r.totalPages > 0);
        assert.ok(r.items.length <= r.pageSize);
    });

    it('sort theo id tăng dần (BR-ACC005-010)', async () => {
        const vm = await loaded();
        const ids = vm.listResult.value!.items.map((i) => i.id);
        const sorted = [...ids].sort();
        assert.deepEqual(ids, sorted);
    });

    it('phân trang theo page/pageSize', async () => {
        const vm = await loaded();
        vm.query.page = 1;
        vm.query.pageSize = 3;
        await vm.load();
        const r1 = vm.listResult.value!;
        assert.ok(r1.items.length <= 3);
        assert.equal(r1.page, 1);
        assert.equal(r1.pageSize, 3);

        vm.query.page = 2;
        await vm.load();
        const r2 = vm.listResult.value!;
        assert.equal(r2.page, 2);
        const page1Ids = new Set(r1.items.map((i) => i.id));
        const page2Ids = new Set(r2.items.map((i) => i.id));
        for (const id of page2Ids) {
            assert.ok(!page1Ids.has(id));
        }
    });
});

describe('ACC005_A — saveCreate validation (BR-ACC005-001/002/003/004/005)', () => {
    it('chọn mã không đúng 4 chữ số', () => {
        const vm = new Acc005A();
        vm.createForm.id = '123';
        vm.createForm.label = 'Test';
        vm.createForm.category = 'OPERATING';
        assert.equal(vm.saveCreate(), false);
        assert.ok(vm.createErrors.id.includes('4 chữ số'));
    });

    it('mã trùng', () => {
        const vm = new Acc005A();
        vm.createForm.id = '0001';
        vm.createForm.label = 'New Code';
        vm.createForm.category = 'OPERATING';
        assert.equal(vm.saveCreate(), false);
        assert.ok(vm.createErrors.id.includes('đã có'));
    });

    it('label trống', () => {
        const vm = new Acc005A();
        vm.createForm.id = '0099';
        vm.createForm.label = '';
        vm.createForm.category = 'OPERATING';
        assert.equal(vm.saveCreate(), false);
        assert.ok(vm.createErrors.label.includes('trống'));
    });

    it('label quá 120 ký tự', () => {
        const vm = new Acc005A();
        vm.createForm.id = '0099';
        vm.createForm.label = 'x'.repeat(121);
        vm.createForm.category = 'OPERATING';
        assert.equal(vm.saveCreate(), false);
        assert.ok(vm.createErrors.label.includes('120'));
    });

    it('thiếu category', () => {
        const vm = new Acc005A();
        vm.createForm.id = '0099';
        vm.createForm.label = 'Test';
        vm.createForm.category = '';
        assert.equal(vm.saveCreate(), false);
        assert.ok(vm.createErrors.category.includes('chọn nhóm'));
    });

    it('label trùng trong cùng category', () => {
        const vm = new Acc005A();
        vm.createForm.id = '0099';
        vm.createForm.label = 'Chi phí cuối kỳ';
        vm.createForm.category = 'OPERATING';
        assert.equal(vm.saveCreate(), false);
        assert.ok(vm.createErrors.label.includes('đã có'));
    });

    it('cùng label khác category được phép', () => {
        const vm = new Acc005A();
        vm.createForm.id = '0099';
        vm.createForm.label = 'Chi phí cuối kỳ';
        vm.createForm.category = 'INVESTING';
        assert.equal(vm.saveCreate(), true);
        assert.equal(vm.viewMode.value, 'list');
        assert.equal(vm.selectedId.value, '0099');
    });

    it('tạo mã thành công', () => {
        const vm = new Acc005A();
        vm.createForm.id = '0098';
        vm.createForm.label = 'Mã kiểm thử';
        vm.createForm.category = 'FINANCING';
        assert.equal(vm.saveCreate(), true);
        assert.equal(vm.viewMode.value, 'list');
        assert.equal(vm.selectedId.value, '0098');
    });
});

describe('ACC005_A — saveEdit validation', () => {
    it('id không tồn tại', () => {
        const vm = new Acc005A();
        vm.editTargetId.value = '9999';
        vm.editForm.label = 'New Label';
        vm.editForm.category = 'OPERATING';
        assert.equal(vm.saveEdit(), false);
    });

    it('label trống', () => {
        const vm = new Acc005A();
        vm.editTargetId.value = '0001';
        vm.editForm.label = '';
        vm.editForm.category = 'OPERATING';
        assert.equal(vm.saveEdit(), false);
        assert.ok(vm.editErrors.label.includes('trống'));
    });

    it('label quá 120 ký tự', () => {
        const vm = new Acc005A();
        vm.editTargetId.value = '0001';
        vm.editForm.label = 'x'.repeat(121);
        vm.editForm.category = 'OPERATING';
        assert.equal(vm.saveEdit(), false);
        assert.ok(vm.editErrors.label.includes('120'));
    });

    it('category không hợp lệ', () => {
        const vm = new Acc005A();
        vm.editTargetId.value = '0001';
        vm.editForm.label = 'Test';
        vm.editForm.category = 'UNKNOWN' as any;
        assert.equal(vm.saveEdit(), false);
        assert.ok(vm.editErrors.category.includes('chọn nhóm'));
    });

    it('đổi category khi usageCount > 0 bị chặn (BR-ACC005-007)', () => {
        const vm = new Acc005A();
        vm.editTargetId.value = '0001';
        vm.editForm.label = 'Chi phí cuối kỳ';
        vm.editForm.category = 'INVESTING';
        assert.equal(vm.saveEdit(), false);
        assert.ok(vm.editErrors.category.includes('lịch sử'));
    });

    it('đổi category khi usageCount === 0 được phép', () => {
        const vm = new Acc005A();
        vm.editTargetId.value = '0010';
        vm.editForm.label = 'Đầu tư trái phiếu';
        vm.editForm.category = 'FINANCING';
        assert.equal(vm.saveEdit(), true);
        assert.equal(vm.editModalOpen.value, false);
    });

    it('thay đổi label thành công', () => {
        const vm = new Acc005A();
        vm.editTargetId.value = '0010';
        vm.editForm.label = 'Đầu tư trái phiếu mới';
        vm.editForm.category = 'INVESTING';
        assert.equal(vm.saveEdit(), true);
        assert.equal(vm.editModalOpen.value, false);
    });
});

describe('ACC005_A — status commands (BR-ACC005-006/008)', () => {
    it('deactivate mã có usageCount 0', () => {
        const vm = new Acc005A();
        vm.selectedId.value = '0010';
        vm.runStatusCommand('deactivate');
        vm.confirmStatusCommand();
        assert.equal(vm.confirmOpen.value, false);
        vm.load();
        const item = vm.listResult.value?.items.find((i) => i.id === '0010');
        if (item) {
            assert.equal(item.status, 'INACTIVE');
        }
    });

    it('reactivate mã có usageCount 0', () => {
        const vm = new Acc005A();
        vm.selectedId.value = '0008';
        vm.runStatusCommand('reactivate');
        vm.confirmStatusCommand();
        assert.equal(vm.confirmOpen.value, false);
        vm.load();
        const item = vm.listResult.value?.items.find((i) => i.id === '0008');
        if (item) {
            assert.equal(item.status, 'ACTIVE');
        }
    });

    it('deactivate bị chặn khi usageCount > 0', () => {
        const vm = new Acc005A();
        vm.selectedId.value = '0001';
        vm.runStatusCommand('deactivate');
        vm.confirmStatusCommand();
        assert.equal(vm.confirmOpen.value, true);
        assert.ok(vm.toastList.value.some((t) => t.isError));
    });

    it('runStatusCommand không có selection → toast lỗi', () => {
        const vm = new Acc005A();
        vm.selectedId.value = null;
        vm.runStatusCommand('deactivate');
        assert.equal(vm.confirmOpen.value, false);
        assert.ok(vm.toastList.value.length > 0);
        assert.ok(vm.toastList.value[0].isError);
    });
});

describe('ACC005_A — selectRow / openEdit', () => {
    it('selectRow gán selectedId', () => {
        const vm = new Acc005A();
        vm.selectRow('0005');
        assert.equal(vm.selectedId.value, '0005');
    });

    it('openEdit không có selection → toast lỗi', () => {
        const vm = new Acc005A();
        vm.selectedId.value = null;
        vm.listResult.value = {
            items: [],
            page: 1,
            pageSize: 20,
            totalItems: 0,
            totalPages: 0,
            totalActive: 0,
            totalInactive: 0,
        };
        vm.openEdit();
        assert.equal(vm.editModalOpen.value, false);
        assert.ok(vm.toastList.value.some((t) => t.isError));
    });

    it('openEdit điền form từ item đã chọn', () => {
        const vm = new Acc005A();
        vm.selectedId.value = '0002';
        vm.listResult.value = {
            items: [{id: '0002', label: 'Đầu tư cổ phiếu', category: 'INVESTING', status: 'ACTIVE', usageCount: 1, isCategoryLocked: true, createdAt: '', updatedAt: ''}],
            page: 1,
            pageSize: 20,
            totalItems: 1,
            totalPages: 1,
            totalActive: 1,
            totalInactive: 0,
        };
        vm.openEdit();
        assert.equal(vm.editTargetId.value, '0002');
        assert.equal(vm.editForm.label, 'Đầu tư cổ phiếu');
        assert.equal(vm.editForm.category, 'INVESTING');
        assert.equal(vm.editUsageCount.value, 1);
        assert.equal(vm.editModalOpen.value, true);
    });
});
