/**
 * APAR101_A — test ViewModel không DOM (P4). Scope: lifecycle, state mock ban đầu (9 đối tác —
 * 5 KH + 4 NCC, tên khớp CHÍNH XÁC `data004.a.vm.ts`) và 2 hành động chính (savePartner validate,
 * addNew/cancelEdit) không throw.
 */
import assert from 'node:assert/strict';
import {describe, it} from 'node:test';

import {runScreenModelLifecycle} from '@common/screen';
import {setDialogService} from 'nts.uk.vue.web';

import {Apar101A} from './apar101.a.vm';

setDialogService({
    info: async () => {
    },
    caution: async () => {
    },
    error: async () => {
    },
    alertError: async () => {
    },
    confirm: async () => true,
});

describe('APAR101_A — Hạn mức tín dụng & kỳ hạn', () => {
    it('lifecycle init/mount/destroy không throw', async () => {
        const vm = new Apar101A();
        const log = await runScreenModelLifecycle(vm);
        assert.deepEqual(log, ['init', 'mount', 'unmounted', 'destroy']);
    });

    it('state mock ban đầu — 9 đối tác (5 KH + 4 NCC), khớp tên data004.a.vm.ts', () => {
        const vm = new Apar101A();
        assert.equal(vm.partners.value.length, 9);
        assert.equal(vm.partners.value.filter((p) => p.loaiDoiTac === 'KH').length, 5);
        assert.equal(vm.partners.value.filter((p) => p.loaiDoiTac === 'NCC').length, 4);
        assert.ok(vm.partners.value.some((p) => p.doiTac === 'Cty CP ABC'));
        assert.ok(vm.partners.value.some((p) => p.doiTac === 'NCC Vật tư Miền Bắc'));
    });

    it('chuẩn aging cố định — 5 bucket readonly (SSOT G3)', () => {
        const vm = new Apar101A();
        assert.equal(vm.agingStandard.length, 5);
        assert.equal(vm.agingStandard[0]?.bucketId, 'CURRENT');
    });

    it('addNew / cancelEdit — không throw, reset form đúng trạng thái', () => {
        const vm = new Apar101A();
        vm.addNew();
        assert.equal(vm.isNew.value, true);
        assert.equal(vm.selectedId.value, null);
        vm.cancelEdit();
        assert.equal(vm.isNew.value, false);
        assert.equal(vm.form.value.doiTac, '');
    });

    it('savePartner — validate hạn mức <= 0 thì báo lỗi, không lưu thêm đối tác', () => {
        const vm = new Apar101A();
        const before = vm.partners.value.length;
        vm.addNew();
        vm.form.value = {...vm.form.value, doiTac: 'Test Co', hanMucTinDung: 0};
        vm.savePartner();
        assert.ok(vm.errorMessage.value);
        assert.equal(vm.partners.value.length, before);
    });

    it('savePartner — sửa hạn mức tín dụng đối tác hiện có thành công', async () => {
        const vm = new Apar101A();
        vm.editPartner('kh-1');
        vm.form.value = {...vm.form.value, hanMucTinDung: 26_000_000_000};
        await assert.doesNotReject(() => vm.savePartner());
        const updated = vm.partners.value.find((p) => p.id === 'kh-1');
        assert.equal(updated?.hanMucTinDung, 26_000_000_000);
        assert.equal(vm.errorMessage.value, null);
    });

    it('importMaster — không throw (P1, chưa có bulk import thật)', async () => {
        const vm = new Apar101A();
        await assert.doesNotReject(() => vm.importMaster());
    });
});
