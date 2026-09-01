/**
 * CF002_A — test ViewModel không DOM (P4). Scope: lifecycle, mount() phải tự chạy runForecast()
 * và sinh ra tuần vi phạm ngưỡng an toàn (BASE_CHI tuần 6 cố ý lớn — xem SPEC comment đầu vm.ts),
 * hành động chính saveVersion() lưu snapshot đúng theo kịch bản hiện tại.
 */
import assert from 'node:assert/strict';
import {describe, it} from 'node:test';

import {runScreenModelLifecycle} from '@common/screen';
import {setDialogService} from 'nts.uk.vue.web';

import {Cf002A} from './cf002.a.vm';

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

describe('CF002_A — Dự báo Dòng tiền', () => {
    it('lifecycle init/mount/destroy không throw', async () => {
        const vm = new Cf002A();
        const log = await runScreenModelLifecycle(vm);
        assert.deepEqual(log, ['init', 'mount', 'unmounted', 'destroy']);
    });

    it('mount() tự chạy runForecast — sinh 13 tuần, có tuần vi phạm ngưỡng an toàn (breach)', async () => {
        const vm = new Cf002A();
        await vm.mount();
        assert.equal(vm.weeklyRows.value.length, 13);
        assert.notEqual(vm.ngayChamNguong.value, null);
        assert.ok(vm.tienThieuHutToiDa.value > 0);
        assert.ok(vm.dayThapNhat.value < vm.nguongTienMatAnToan.value);
    });

    it('runForecast theo kịch bản Thận trọng — chi cao hơn → đáy thấp hơn kịch bản Cơ sở', () => {
        const vmCoso = new Cf002A();
        vmCoso.runForecast();
        const dayCoso = vmCoso.dayThapNhat.value;

        const vmThanTrong = new Cf002A();
        vmThanTrong.kichBan.value = 'thantrong';
        vmThanTrong.runForecast();
        const dayThanTrong = vmThanTrong.dayThapNhat.value;

        assert.ok(dayThanTrong < dayCoso, `Thận trọng (${dayThanTrong}) phải thấp hơn Cơ sở (${dayCoso})`);
    });

    it('saveVersion — lưu đúng snapshot kịch bản + số dư cuối kỳ hiện tại', () => {
        const vm = new Cf002A();
        vm.runForecast();
        const soDuCuoiKyTruoc = vm.soDuCuoiKyDuKien.value;
        vm.saveVersion();
        assert.equal(vm.versions.value.length, 1);
        const v = vm.versions.value[0];
        assert.equal(v.kichBan, 'Cơ sở');
        assert.equal(v.soDuCuoiKyDuKien, soDuCuoiKyTruoc);
        assert.equal(v.dayThapNhat, vm.dayThapNhat.value);
    });

    it('toggleLock — khóa khi có breach hiện cảnh báo homeAlertActive, không throw', async () => {
        const vm = new Cf002A();
        vm.runForecast();
        assert.equal(vm.homeAlertActive.value, false); // UNLOCKED ban đầu
        await vm.toggleLock();
        assert.equal(vm.lockStatus.value, 'LOCKED');
        assert.equal(vm.homeAlertActive.value, vm.ngayChamNguong.value !== null);
    });
});
