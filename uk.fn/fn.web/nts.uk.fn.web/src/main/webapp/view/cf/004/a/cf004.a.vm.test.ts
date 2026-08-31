/**
 * CF004_A — test ViewModel không DOM (P4). Scope: lifecycle, state mock ban đầu (đúng 1 hợp đồng
 * — hd-03 — có TCTD đối tác KHÔNG nằm trong APPROVED_TCTD, xem E-CF004-01), và logic dẫn xuất
 * chính (hedgeRatio, bannerMessage) tính đúng theo mock.
 */
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {describe, it} from 'node:test';

import {runScreenModelLifecycle} from '@common/screen';

import {Cf004A} from './cf004.a.vm';

describe('CF004_A — Phòng ngừa Rủi ro Tỷ giá', () => {
    it('lifecycle init/mount/destroy không throw', async () => {
        const vm = new Cf004A();
        const log = await runScreenModelLifecycle(vm);
        assert.deepEqual(log, ['init', 'mount', 'unmounted', 'destroy']);
    });

    it('state mock ban đầu — đúng 1 hợp đồng (hd-03) với TCTD chưa xác minh', () => {
        const vm = new Cf004A();
        assert.equal(vm.contracts.value.length, 4);
        const invalid = vm.contractsWithStatus.value.filter((c) => c.trangThaiTCTD === 'Chưa xác minh');
        assert.equal(invalid.length, 1);
        assert.equal(invalid[0].id, 'hd-03');
        assert.equal(invalid[0].tctdDoiTac, 'Ngân hàng Đầu tư Toàn cầu ABC');
        assert.equal(vm.invalidCount.value, 1);
        assert.ok(vm.bannerMessage.value?.includes('1 hợp đồng'));
    });

    it('hedgeRatio tính đúng theo mock (daHedge/exposureRong) — UAT-CF04-02: 45% < mục tiêu 60% → cảnh báo', () => {
        const vm = new Cf004A();
        assert.equal(vm.exposureRong.value, 1_250_000);
        assert.equal(vm.daHedge.value, 562_500);
        assert.equal(vm.hedgeRatio.value, 45.0);
        assert.ok(vm.hedgeRatio.value < 60, 'phải < mục tiêu chính sách 60% để KPI hiện cảnh báo vàng');
    });

    it('contractsWithStatus — hd-03 lệch biên độ giao dịch >5% (SPEC §8 rule 3)', () => {
        const vm = new Cf004A();
        const hd03 = vm.contractsWithStatus.value.find((c) => c.id === 'hd-03');
        assert.ok(hd03?.lechBienDo, 'hd-03 phải bị flag lệch biên độ');
        assert.ok((hd03 as any).lechPercent > 5);
    });

    it('bannerMessage null khi mọi hợp đồng đều hợp lệ (kịch bản đối chứng)', () => {
        const vm = new Cf004A();
        vm.contracts.value = vm.contracts.value.map((c) => ({...c, tctdDoiTac: 'Vietcombank'}));
        assert.equal(vm.invalidCount.value, 0);
        assert.equal(vm.bannerMessage.value, null);
    });

    it('View↔VM desk contract — viewModeOptions / donVi / toDisplayUsd luôn defined', () => {
        const vm = new Cf004A();
        assert.ok(Array.isArray(vm.viewModeOptions));
        assert.ok(vm.viewModeOptions.length > 0);
        assert.equal(vm.viewMode.value, 'overview');
        assert.ok(Array.isArray(vm.donViTienTeOptions));
        assert.ok(Array.isArray(vm.donViHienThiOptions));
        assert.equal(typeof vm.displayDecimals.value, 'number');
        assert.ok(String(vm.moneyUnitLabel.value).length > 0);
        assert.ok(Number.isFinite(vm.toDisplayUsd(vm.exposureRong.value)));
        assert.ok(Array.isArray(vm.contractsWithStatus.value));
        assert.equal(typeof vm.exportExcel, 'function');
        assert.equal(typeof vm.goToForecast, 'function');
        assert.equal(typeof vm.goToB03Report, 'function');
        assert.equal(typeof vm.goToCashPosition, 'function');
        assert.equal(typeof vm.goToApprovedList, 'function');
    });

    it('index.vue chỉ bind identifier có trên Cf004A (static contract)', () => {
        let dir = process.cwd();
        let vuePath = '';
        for (let i = 0; i < 8; i++) {
            const cand = path.join(
                dir,
                'uk.fn/fn.web/nts.uk.fn.web/src/main/webapp/view/cf/004/a/index.vue',
            );
            if (fs.existsSync(cand)) {
                vuePath = cand;
                break;
            }
            dir = path.dirname(dir);
        }
        assert.ok(vuePath, 'không tìm thấy view/cf/004/a/index.vue từ cwd');
        // Bỏ comment/string path kiểu *.vm.ts — tránh false positive `vm.ts`
        const vueSrc = fs
            .readFileSync(vuePath, 'utf8')
            .replace(/\/\*[\s\S]*?\*\//g, '')
            .replace(/\/\/[^\n]*/g, '');
        const ids = new Set<string>();
        for (const m of vueSrc.matchAll(/(?:^|[\s(,=?:!&|[\]{])vm\.([A-Za-z_][\w]*)/gm)) {
            ids.add(m[1]!);
        }
        const allowed = new Set([
            'viewMode',
            'viewModeOptions',
            'donViTienTe',
            'donViTienTeOptions',
            'donViHienThi',
            'donViHienThiOptions',
            'displayDecimals',
            'moneyUnitLabel',
            'toDisplayUsd',
            'exposureRong',
            'hedgeRatio',
            'chiPhiHedgeKy',
            'tyGiaThamChieu',
            'exposureChartOption',
            'bannerMessage',
            'contractsWithStatus',
            'exportExcel',
            'goToCashPosition',
            'goToForecast',
            'goToB03Report',
            'goToApprovedList',
        ]);
        const missing = [...ids].filter((id) => !allowed.has(id)).sort();
        assert.deepEqual(missing, [], `index.vue binds unknown vm.*: ${missing.join(', ')}`);
    });
});
