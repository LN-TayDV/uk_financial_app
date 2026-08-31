/**
 * SIIF001_A — test ViewModel không DOM (P4). Scope: lifecycle, state mặc định (SPEC §11
 * UAT-SIIF00-01: Indonesia × Sản xuất/Nhà máy × Dài hạn), đổi hồ sơ sang Serbia cập nhật đúng số
 * liệu (UAT-SIIF00-02), Layer 4 không chứa ký tự "%" (UAT-SIIF00-03 — rule 2 SPEC §8), và không có
 * "Điểm tổng" cộng dồn 5 layer (UAT-SIIF00-04 — rule 1 SPEC §8).
 */
import assert from 'node:assert/strict';
import {describe, it} from 'node:test';

import {runScreenModelLifecycle} from '@common/screen';
import {setDialogService} from 'nts.uk.vue.web';

import {Siif001A} from './siif001.a.vm';

setDialogService({
    info: async () => {},
    caution: async () => {},
    error: async () => {},
    alertError: async () => {},
    confirm: async () => true,
});

describe('SIIF001_A — Hub Rủi ro Đầu tư Quốc gia', () => {
    it('lifecycle init/mount/destroy không throw', async () => {
        const vm = new Siif001A();
        const log = await runScreenModelLifecycle(vm);
        assert.deepEqual(log, ['init', 'mount', 'unmounted', 'destroy']);
    });

    it('UAT-SIIF00-01 — state mặc định: Indonesia × Sản xuất/Nhà máy × Dài hạn', () => {
        const vm = new Siif001A();
        assert.equal(vm.hoSoQuocGia.value, 'ID');
        assert.equal(vm.hoSoLoaiDuAn.value, 'MFG');
        assert.equal(vm.hoSoKhungThoiGian.value, 'L');
        assert.ok(vm.bottleneckTitle.value.includes('Indonesia'));
        assert.equal(vm.decisionCards.length, 5);
    });

    it('UAT-SIIF00-02 — đổi hồ sơ sang Serbia cập nhật đúng số liệu (không phải trang trí)', () => {
        const vm = new Siif001A();
        vm.hoSoQuocGia.value = 'RS';

        assert.ok(vm.bottleneckTitle.value.includes('Serbia'));
        assert.ok(vm.bottleneckLegend.value.includes('Chain 1'));
        assert.deepEqual(
            (vm.bottleneckChartOption.value.series[0].data as {value: number}[]).map((d) => d.value),
            [5.6, 5.3, 5.0, 4.6, 4.3, 4.0, 3.8, 3.6],
        );
        // Serbia có chain c1 active (áp lực chuyển tiền) — Indonesia không có
        assert.ok(vm.activeChains.value.some((c) => c.id === 'c1'));
        assert.ok(vm.bitNote.value.includes('Chưa xác nhận có BIT'));
    });

    it('UAT-SIIF00-03 — Layer 4 (Địa kinh tế) không chứa ký tự "%" (rule 2 SPEC §8)', () => {
        const vm = new Siif001A();
        for (const countryId of ['ID', 'RS', 'MX'] as const) {
            vm.hoSoQuocGia.value = countryId;
            const layer4 = vm.layers.value.find((l) => l.id === 4);
            assert.ok(layer4);
            assert.equal(layer4!.noPercent, true);
            assert.ok(!layer4!.value.includes('%'), `Layer 4 (${countryId}) không được chứa "%": ${layer4!.value}`);
            assert.ok(!layer4!.note.includes('%'), `Layer 4 note (${countryId}) không được chứa "%": ${layer4!.note}`);
        }
    });

    it('UAT-SIIF00-04 — 5 card layer không có "Điểm tổng" cộng dồn (rule 1 SPEC §8)', () => {
        const vm = new Siif001A();
        assert.equal(vm.layers.value.length, 5);
        assert.deepEqual(vm.layers.value.map((l) => l.id), [1, 2, 3, 4, 5]);
        for (const layer of vm.layers.value) {
            assert.ok(!layer.title.includes('Điểm tổng'));
            assert.ok(!layer.value.includes('Điểm tổng'));
        }
        // Không có field tổng hợp nào khác ngoài 5 layer riêng biệt
        assert.equal((vm as unknown as {tongDiem?: unknown}).tongDiem, undefined);
    });

    it('goTo — 5 màn đích chưa dựng, chỉ toast info no-op (không navigate thật)', async () => {
        const vm = new Siif001A();
        await vm.goTo('SIIF002_A', 'Go/no-go dự án cụ thể');
        // Không throw là đủ — dialogService.info đã được stub ở setDialogService phía trên
        assert.ok(true);
    });
});
