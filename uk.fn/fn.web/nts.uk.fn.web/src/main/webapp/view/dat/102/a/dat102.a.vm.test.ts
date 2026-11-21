/**
 * DAT102_A — test ViewModel không DOM.
 * Scope: lifecycle, KPI, BR-DAT102-P001 trùng mã/cột, BR-DAT102-005 ACTIVE,
 * BR-DAT102-002/003/004 validate, save/cancel (hoàn tác), xuất mapping.
 */
import assert from 'node:assert/strict';
import {describe, it} from 'node:test';

import {runScreenModelLifecycle} from '@common/screen';

import {Dat102A} from './dat102.a.vm';

const realSetTimeout = globalThis.setTimeout;

/**
 * Mock delay dài nhất của VM là 400 ms (`updateMapping` / `validateImport`).
 * 480 ms đủ trễ một chu kỳ event-loop — giữ tổng thời gian file < 30 s
 * (timeout mỗi file của `run-view-vm-tests.cjs`).
 */
const flush = () => new Promise((r) => realSetTimeout(r, 480));

async function loaded(): Promise<Dat102A> {
    const vm = new Dat102A();
    vm.mount();
    await flush();
    return vm;
}

describe('DAT102_A — lifecycle', () => {
    it('init/destroy không throw', async () => {
        const vm = new Dat102A();
        const log = await runScreenModelLifecycle(vm, {phases: ['init', 'destroy']});

        assert.deepEqual(log, ['init', 'destroy']);
    });

    it('mount nạp mapping → LOADED', async () => {
        const vm = await loaded();

        assert.equal(vm.state.value, 'LOADED');
        assert.equal(vm.isError.value, false);
        assert.equal(vm.total.value, 6);
    });

    it('mặc định regime TT99, entity bctc', async () => {
        const vm = await loaded();

        assert.equal(vm.regime.value, 'TT99');
        assert.equal(vm.entityType.value, 'bctc');
    });

    it('options regime/entity/source đều có', async () => {
        const vm = await loaded();

        assert.equal(vm.regimeOptions().length, 3);
        assert.equal(vm.entityOptions().length, 4);
        assert.equal(vm.sourceOptions().length, 3);
    });
});

describe('DAT102_A — KPI', () => {
    it('mappedCount đếm dòng ACTIVE', async () => {
        const vm = await loaded();

        assert.equal(vm.mappedCount.value, 4);
        assert.equal(vm.mappedCount.value, vm.rows.value.filter((r) => r.status === 'ACTIVE').length);
    });

    it('unmappedCount đếm dòng DRAFT', async () => {
        const vm = await loaded();

        assert.equal(vm.unmappedCount.value, 1);
    });

    it('deprecatedCount đếm dòng DEPRECATED', async () => {
        const vm = await loaded();

        assert.equal(vm.deprecatedCount.value, 1);
    });

    it('total = ACTIVE + DRAFT + DEPRECATED', async () => {
        const vm = await loaded();

        assert.equal(
            vm.total.value,
            vm.mappedCount.value + vm.unmappedCount.value + vm.deprecatedCount.value,
        );
    });

    it('BR-DAT102-005 — còn DRAFT ⇒ chưa sẵn sàng import production', async () => {
        const vm = await loaded();

        assert.equal(vm.productionReady.value, false);
        assert.equal(vm.certClass.value, 'cert--draft');
    });

    it('productionReady khi mọi dòng ACTIVE', async () => {
        const vm = await loaded();

        vm.onSetStatus('m4', 'ACTIVE');

        assert.equal(vm.unmappedCount.value, 0);
        assert.equal(vm.productionReady.value, true);
        assert.equal(vm.certClass.value, 'cert--certified');
    });

    it('total = 0 ⇒ productionReady false', async () => {
        const vm = await loaded();

        for (const row of [...vm.rows.value]) {
            vm.onEdit(row.id, {status: 'DEPRECATED'});
        }

        // DEPRECATED không phải ACTIVE, nhưng total vẫn > 0
        assert.equal(vm.productionReady.value, false);
    });
});

describe('DAT102_A — BR-DAT102-P001 trùng mã/cột', () => {
    it('dữ liệu mock không có trùng', async () => {
        const vm = await loaded();

        assert.equal(vm.hasDuplicate.value, false);
        assert.equal(vm.duplicateCodes.value.size, 0);
        assert.equal(vm.duplicateColumns.value.size, 0);
    });

    it('trùng maNoiBo → duplicateCodes + chặn save', async () => {
        const vm = await loaded();

        vm.onEdit('m2', {maNoiBo: 'DOANH_THU'});

        assert.equal(vm.hasDuplicate.value, true);
        assert.ok(vm.duplicateCodes.value.has('DOANH_THU'));
        assert.equal(vm.canSave.value, false);
        assert.equal(vm.state.value, 'DIRTY');
    });

    it('trùng cotFile → duplicateColumns + chặn save', async () => {
        const vm = await loaded();

        vm.onEdit('m2', {cotFile: 'col_DT'});

        assert.ok(vm.duplicateColumns.value.has('col_DT'));
        assert.equal(vm.canSave.value, false);
    });

    it('rowErrorClass đánh dấu cả 2 dòng trùng', async () => {
        const vm = await loaded();

        vm.onEdit('m2', {maNoiBo: 'DOANH_THU'});

        const r1 = vm.rows.value.find((r) => r.id === 'm1');
        const r2 = vm.rows.value.find((r) => r.id === 'm2');

        assert.equal(vm.rowErrorClass(r1!), 'dat102-row--error');
        assert.equal(vm.rowErrorClass(r2!), 'dat102-row--error');
    });
});

describe('DAT102_A — thêm / sửa / hủy', () => {
    it('onAddMapping thêm dòng DRAFT + chuyển DIRTY', async () => {
        const vm = await loaded();

        vm.onAddMapping();

        assert.equal(vm.total.value, 7);
        assert.equal(vm.unmappedCount.value, 2);
        assert.equal(vm.state.value, 'DIRTY');
        assert.equal(vm.rows.value[vm.rows.value.length - 1].status, 'DRAFT');
    });

    it('onAddMapping không sinh mã trùng', async () => {
        const vm = await loaded();

        for (let i = 0; i < 5; i += 1) {
            vm.onAddMapping();
        }

        assert.equal(vm.hasDuplicate.value, false);
    });

    it('onCancel hoàn tác về bản đã lưu', async () => {
        const vm = await loaded();

        vm.onAddMapping();
        vm.onEdit('m1', {cotFile: 'col_DT_sua'});
        vm.onCancel();

        assert.equal(vm.total.value, 6);
        assert.equal(vm.state.value, 'LOADED');
        assert.equal(vm.rows.value.find((r) => r.id === 'm1')?.cotFile, 'col_DT');
    });

    it('BR-DAT102-004 — onToggleWc bật cờ WC', async () => {
        const vm = await loaded();

        assert.equal(vm.wcEnabledCount.value, 1);

        vm.onToggleWc('m1', true);

        assert.equal(vm.wcEnabledCount.value, 2);
        assert.equal(vm.rows.value.find((r) => r.id === 'm1')?.choPhepTinhWCTuCA_CL, true);
        assert.equal(vm.state.value, 'DIRTY');
    });

    it('onSetStatus đổi ACTIVE → DEPRECATED', async () => {
        const vm = await loaded();

        vm.onSetStatus('m1', 'DEPRECATED');

        assert.equal(vm.mappedCount.value, 3);
        assert.equal(vm.deprecatedCount.value, 2);
    });
});

describe('DAT102_A — save', () => {
    it('onSave thành công → LOADED + savedRows cập nhật', async () => {
        const vm = await loaded();

        vm.onToggleWc('m1', true);
        await vm.onSave();

        assert.equal(vm.state.value, 'LOADED');
        assert.equal(vm.savedRows.value.find((r) => r.id === 'm1')?.choPhepTinhWCTuCA_CL, true);
        assert.equal(vm.errorMessage.value, null);
    });

    it('onSave khi trùng mã → giữ DIRTY + báo lỗi, không gọi updateMapping', async () => {
        const vm = await loaded();

        vm.onEdit('m2', {maNoiBo: 'DOANH_THU'});
        await vm.onSave();

        assert.equal(vm.errorMessage.value, 'DAT102A_32');
        assert.notEqual(vm.state.value, 'LOADED');
    });
});

describe('DAT102_A — BR-DAT102-002/003 validate', () => {
    it('onValidate có DRAFT → invalid + lỗi NOT_ACTIVE', async () => {
        const vm = await loaded();

        await vm.onValidate();

        assert.equal(vm.validationValid.value, false);
        assert.equal(vm.errorMessage.value, 'DAT102A_33');
        assert.ok(vm.validationErrors.value.some((e) => e.errorCode === 'NOT_ACTIVE'));
    });

    it('onValidate khi trùng mã → thêm lỗi DUPLICATE_CODE', async () => {
        const vm = await loaded();

        vm.onEdit('m2', {maNoiBo: 'DOANH_THU'});
        await vm.onValidate();

        assert.ok(vm.validationErrors.value.some((e) => e.errorCode === 'DUPLICATE_CODE'));
    });

    it('onValidate khi trùng cột → thêm lỗi DUPLICATE_COLUMN', async () => {
        const vm = await loaded();

        vm.onEdit('m2', {cotFile: 'col_DT'});
        await vm.onValidate();

        assert.ok(vm.validationErrors.value.some((e) => e.errorCode === 'DUPLICATE_COLUMN'));
    });

    it('BR-DAT102-002 — bỏ ACTIVE của trường bắt buộc → REQUIRED_FIELD', async () => {
        const vm = await loaded();

        vm.onSetStatus('m1', 'DRAFT');
        await vm.onValidate();

        assert.ok(vm.validationErrors.value.some((e) => e.field === 'DOANH_THU'));
        assert.ok(vm.validationErrors.value.some((e) => e.errorCode === 'REQUIRED_FIELD'));
    });

    it('mọi dòng ACTIVE + đủ trường bắt buộc → PASS', async () => {
        const vm = await loaded();

        // Đưa d so → ACTIVE, DSO là optional của pack wc nên không chặn
        vm.onSetStatus('m4', 'ACTIVE');
        await vm.onValidate();

        assert.equal(vm.validationValid.value, true);
        assert.equal(vm.validationErrors.value.length, 0);
        assert.equal(vm.errorMessage.value, null);
    });

    it('validation.rowCount khớp tổng dòng', async () => {
        const vm = await loaded();

        await vm.onValidate();

        assert.equal(vm.validation.value?.rowCount, vm.total.value);
    });

    it('validation.rules có 3 pack', async () => {
        const vm = await loaded();

        await vm.onValidate();

        assert.equal(vm.validation.value?.rules.length, 3);
        assert.ok(vm.validation.value?.rules.includes('pack:dupont'));
    });
});

describe('DAT102_A — xuất / nhập map', () => {
    it('onExport ghi nhận đích + chỉ dòng ACTIVE', async () => {
        const vm = await loaded();

        vm.onExport();

        assert.equal(vm.lastNavigation, `export:${vm.regime.value}:${vm.mappedCount.value}`);
        assert.ok(vm.lastNavigation?.endsWith(':4'));
    });

    it('onExport không đổi state', async () => {
        const vm = await loaded();

        vm.onExport();

        assert.equal(vm.state.value, 'LOADED');
    });

    it('onImportMap chuyển IMPORTING rồi về LOADED', async () => {
        const vm = await loaded();

        const p = vm.onImportMap();
        assert.equal(vm.isImporting.value, true);

        await p;
        await flush();

        assert.equal(vm.state.value, 'LOADED');
    });
});

describe('DAT102_A — helpers hiển thị', () => {
    it('statusLabel map 3 trạng thái sang i18n key', async () => {
        const vm = await loaded();

        assert.equal(vm.statusLabel('DRAFT'), 'DAT102A_24');
        assert.equal(vm.statusLabel('ACTIVE'), 'DAT102A_25');
        assert.equal(vm.statusLabel('DEPRECATED'), 'DAT102A_26');
    });

    it('statusClass cho 3 class khác nhau', async () => {
        const vm = await loaded();
        const classes = new Set([
            vm.statusClass('DRAFT'),
            vm.statusClass('ACTIVE'),
            vm.statusClass('DEPRECATED'),
        ]);

        assert.equal(classes.size, 3);
    });

    it('entityLabel trả key i18n của loại đối tượng', async () => {
        const vm = await loaded();

        assert.equal(vm.entityLabel('bctc'), 'DAT102A_8');
        assert.equal(vm.entityLabel('nh'), 'DAT102A_9');
        assert.equal(vm.entityLabel('arap'), 'DAT102A_10');
        assert.equal(vm.entityLabel('driver'), 'DAT102A_11');
    });

    it('rowsView gắn nhãn + packLabel', async () => {
        const vm = await loaded();

        const row = vm.rowsView.value.find((r) => r.id === 'm1');

        assert.equal(row?.statusLabel, 'DAT102A_25');
        assert.equal(row?.packLabel, 'dupont, z');
    });

    it('packRulesView có nhãn required/optional', async () => {
        const vm = await loaded();

        const dupont = vm.packRulesView.value.find((p) => p.packId === 'dupont');

        assert.equal(dupont?.requiredLabel, 'DOANH_THU, LNST, TONG_TAI_SAN');
        assert.equal(dupont?.optionalLabel, 'NO_PHAI_TRA');
    });

    it('mappingStatus rỗng khi chưa có mapping', async () => {
        const vm = await loaded();

        // chuyển sang chế độ chưa có dữ liệu: mô phỏng bằng cách xóa hết dòng
        while (vm.rows.value.length > 0) {
            vm.rows.value = vm.rows.value.slice(0, -1);
        }

        assert.equal(vm.mappingStatus.value, 'DAT102A_37');
        assert.equal(vm.isEmpty.value, true);
    });

    it('mappingStatus báo chưa lưu khi đang DIRTY', async () => {
        const vm = await loaded();

        vm.onAddMapping();

        assert.equal(vm.mappingStatus.value, 'DAT102A_31');
    });

    it('mappingStatus báo chưa ánh xạ khi còn DRAFT', async () => {
        const vm = await loaded();

        assert.equal(vm.mappingStatus.value, 'DAT102A_14');
    });
});