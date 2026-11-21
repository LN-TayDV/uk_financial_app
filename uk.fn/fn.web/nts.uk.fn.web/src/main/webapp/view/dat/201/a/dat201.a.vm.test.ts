/**
 * DAT201_A — test ViewModel không DOM.
 * Scope: lifecycle, tab, BR-DAT201-001 (EMPTY), BR-DAT201-002/003 (đếm lỗi),
 * BR-DAT201-004 (sửa chỉ CRITICAL, bỏ qua chỉ WARNING), BR-DAT201-005 (status),
 * BR-DAT201-006 (chặn khi rỗng), BR-DAT201-007 (đổi tab), BR-DAT201-008 (gợi ý).
 */
import assert from 'node:assert/strict';
import {describe, it} from 'node:test';

import {runScreenModelLifecycle} from '@common/screen';

import {DAT201_MSG, Dat201A, SEVERITIES, TABS} from './dat201.a.vm';

const realSetTimeout = globalThis.setTimeout;

/** Mock delay dài nhất là 120 ms. */
const flush = () => new Promise((r) => realSetTimeout(r, 220));

async function loaded(validationId = 'VAL-201'): Promise<Dat201A> {
    const vm = new Dat201A();
    vm.validationId.value = validationId;
    vm.mount();
    await flush();
    return vm;
}

describe('DAT201_A — lifecycle', () => {
    it('init/destroy không throw', async () => {
        const vm = new Dat201A();
        const log = await runScreenModelLifecycle(vm, {phases: ['init', 'destroy']});

        assert.deepEqual(log, ['init', 'destroy']);
    });

    it('mount nạp validation → LOADED', async () => {
        const vm = await loaded();

        assert.equal(vm.state.value, 'LOADED');
        assert.equal(vm.isError.value, false);
        assert.equal(vm.errorMessage.value, null);
    });

    it('nạp đúng mã kiểm tra', async () => {
        const vm = await loaded();

        assert.equal(vm.validation.value?.code, 'VAL-201');
        assert.equal(vm.validation.value?.maNguon, 'BCTC');
    });

    it('openValidation nạp kết quả khác', async () => {
        const vm = await loaded();

        vm.openValidation('VAL-203');
        await flush();

        assert.equal(vm.validation.value?.code, 'VAL-203');
        assert.equal(vm.errors.value.length, 5);
    });
});

describe('DAT201_A — tab (SPEC §4.2)', () => {
    it('3 tab đúng thứ tự SPEC', () => {
        assert.deepEqual(
            TABS.map((t) => t.id),
            ['SUMMARY', 'ERRORS', 'FIX'],
        );
    });

    it('BR-DAT201-007 — đổi tab không đổi state, không mất dữ liệu', async () => {
        const vm = await loaded();
        const before = vm.errors.value;

        vm.setTab('ERRORS');
        vm.setTab('FIX');
        vm.setTab('SUMMARY');

        assert.equal(vm.state.value, 'LOADED');
        assert.equal(vm.activeTab.value, 'SUMMARY');
        assert.equal(vm.errors.value, before);
    });
});

describe('DAT201_A — BR-DAT201-001 EMPTY', () => {
    it('validationId lạ → LOADED + isEmpty', async () => {
        const vm = await loaded('VAL-999');

        assert.equal(vm.state.value, 'LOADED');
        assert.equal(vm.isEmpty.value, true);
        assert.equal(vm.validation.value, null);
        assert.equal(vm.errors.value.length, 0);
    });

    it('empty chặn sửa/bỏ qua', async () => {
        const vm = await loaded('VAL-999');

        assert.equal(vm.canFix.value, false);
        assert.equal(vm.canSkip.value, false);
    });
});

describe('DAT201_A — BR-DAT201-002/003 đếm lỗi', () => {
    it('VAL-201: 3 CRITICAL + 9 WARNING chưa xử lý', async () => {
        const vm = await loaded();

        assert.equal(vm.criticalErrors.value, 3);
        assert.equal(vm.warningErrors.value, 9);
        assert.equal(vm.totalErrors.value, 12);
        assert.equal(vm.errors.value.length, 12);
    });

    it('VAL-202 không có lỗi → EMPTY lỗi, cert certified', async () => {
        const vm = await loaded('VAL-202');

        assert.equal(vm.errors.value.length, 0);
        assert.equal(vm.totalErrors.value, 0);
        assert.equal(vm.certClass.value, 'cert--certified');
    });

    it('VAL-203 chỉ có WARNING', async () => {
        const vm = await loaded('VAL-203');

        assert.equal(vm.criticalErrors.value, 0);
        assert.equal(vm.warningErrors.value, 5);
        assert.equal(vm.hasCritical.value, false);
        assert.equal(vm.hasWarnings.value, true);
    });

    it('mọi dòng có mucDo thuộc enum', async () => {
        const vm = await loaded();

        for (const row of vm.errors.value) {
            assert.ok(SEVERITIES.includes(row.mucDo));
            assert.equal(typeof row.daXuLy, 'boolean');
        }
    });

    it('summaryRows gồm mã, tổng, nghiêm trọng, cảnh báo, nguồn', async () => {
        const vm = await loaded();

        assert.equal(vm.summaryRows.value.length, 5);
        assert.equal(vm.summaryRows.value[0]?.value, 'VAL-201');
        assert.equal(vm.summaryRows.value[1]?.value, '12');
        assert.equal(vm.summaryRows.value[2]?.value, '3');
        assert.equal(vm.summaryRows.value[3]?.value, '9');
    });
});

describe('DAT201_A — BR-DAT201-004/005 sửa lỗi', () => {
    it('fix chỉ đánh dấu CRITICAL', async () => {
        const vm = await loaded();

        await vm.onFix();
        await flush();

        assert.equal(vm.fixResult, true);
        assert.equal(vm.state.value, 'LOADED');
        assert.equal(vm.criticalErrors.value, 0);
        assert.equal(vm.warningErrors.value, 9);

        const marked = vm.errors.value.filter((e) => e.daXuLy);

        assert.equal(marked.length, 3);
        assert.ok(marked.every((e) => e.mucDo === 'CRITICAL' && e.cachXuLy === 'FIXED'));
    });

    it('BR-DAT201-005 — hết dòng chưa xử lý sau bỏ qua → status SKIPPED', async () => {
        const vm = await loaded();

        await vm.onFix();
        await flush();
        await vm.onSkip();
        await flush();

        assert.equal(vm.totalErrors.value, 0);
        assert.equal(vm.validation.value?.status, 'SKIPPED');
    });

    it('BR-DAT201-005 — còn dòng chưa xử lý → status PENDING', async () => {
        const vm = await loaded();

        await vm.onFix();
        await flush();

        assert.equal(vm.validation.value?.status, 'PENDING');
    });
});

describe('DAT201_A — BR-DAT201-004 bỏ qua', () => {
    it('skip chỉ đánh dấu WARNING', async () => {
        const vm = await loaded();

        await vm.onSkip();
        await flush();

        assert.equal(vm.skipResult, true);
        assert.equal(vm.criticalErrors.value, 3);
        assert.equal(vm.warningErrors.value, 0);

        const marked = vm.errors.value.filter((e) => e.daXuLy);

        assert.equal(marked.length, 9);
        assert.ok(marked.every((e) => e.mucDo === 'WARNING' && e.cachXuLy === 'SKIPPED'));
    });

    it('VAL-203 không có CRITICAL → không fix được', async () => {
        const vm = await loaded('VAL-203');

        await vm.onFix();

        assert.equal(vm.fixResult, null);
        assert.equal(vm.state.value, 'LOADED');
    });
});

describe('DAT201_A — BR-DAT201-006 chặn thao tác rỗng', () => {
    it('VAL-202 không có lỗi → fix/skip bị chặn', async () => {
        const vm = await loaded('VAL-202');

        await vm.onFix();
        await vm.onSkip();

        assert.equal(vm.fixResult, null);
        assert.equal(vm.skipResult, null);
    });

    it('đã xử lý hết → canFix/canSkip false', async () => {
        const vm = await loaded();

        await vm.onFix();
        await flush();
        await vm.onSkip();
        await flush();

        assert.equal(vm.canFix.value, false);
        assert.equal(vm.canSkip.value, false);
    });
});

describe('DAT201_A — BR-DAT201-008 gợi ý', () => {
    it('useSuggestion sao chép giá trị gợi ý', async () => {
        const vm = await loaded();
        const row = vm.errors.value[0];

        assert.ok(row !== undefined);

        vm.onUseSuggestion(row.maLoi);

        assert.equal(vm.errors.value[0]?.giaTriHienTai, row.giaTriDeXuat);
    });

    it('applyFix đánh dấu dòng đã xử lý', async () => {
        const vm = await loaded();
        const target = vm.errors.value.find((e) => e.mucDo === 'WARNING');

        assert.ok(target !== undefined);

        vm.onApplyFix(target.maLoi);

        const after = vm.errors.value.find((e) => e.maLoi === target.maLoi);

        assert.equal(after?.daXuLy, true);
        assert.equal(after?.cachXuLy, 'FIXED');
        assert.equal(vm.warningErrors.value, 8);
    });

    it('gợi ý rỗng → không xử lý', async () => {
        const vm = await loaded();
        vm.errors.value = [
            ...vm.errors.value,
            {
                maLoi: 'ERR-900',
                maTruong: 'X',
                moTa: 'Không có gợi ý',
                mucDo: 'WARNING',
                giaTriHienTai: 'abc',
                giaTriDeXuat: '   ',
                daXuLy: false,
                cachXuLy: null,
            },
        ];

        vm.onUseSuggestion('ERR-900');
        vm.onApplyFix('ERR-900');

        const row = vm.errors.value.find((e) => e.maLoi === 'ERR-900');

        assert.equal(row?.daXuLy, false);
        assert.equal(row?.giaTriHienTai, 'abc');
    });
});

describe('DAT201_A — error + retry', () => {
    it('BE lỗi → ERROR + retry load lại', async () => {
        const vm = await loaded();
        vm.failMode.value = true;

        await vm.loadData();

        assert.equal(vm.state.value, 'ERROR');
        assert.equal(vm.errorMessage.value, DAT201_MSG.error);

        vm.failMode.value = false;
        await vm.onRetry();

        assert.equal(vm.state.value, 'LOADED');
        assert.equal(vm.validation.value?.code, 'VAL-201');
    });
});

describe('DAT201_A — helpers', () => {
    it('severityLabel/severityClass phân biệt CRITICAL', async () => {
        const vm = await loaded();

        assert.equal(vm.severityLabel('CRITICAL'), DAT201_MSG.mucDoCritical);
        assert.equal(vm.severityLabel('WARNING'), DAT201_MSG.mucDoWarning);
        assert.notEqual(vm.severityClass('CRITICAL'), vm.severityClass('WARNING'));
    });

    it('handledLabel/handledClass theo cờ daXuLy', async () => {
        const vm = await loaded();
        const row = vm.errors.value[0];

        assert.ok(row !== undefined);

        assert.equal(vm.handledLabel(row), DAT201_MSG.chuaXuLy);

        row.daXuLy = true;

        assert.equal(vm.handledLabel(row), DAT201_MSG.daXuLy);
        assert.notEqual(vm.handledClass(row), vm.handledClass({...row, daXuLy: false}));
    });

    it('validationStatusLabel phủ 3 trạng thái', async () => {
        const vm = await loaded();

        assert.equal(vm.validationStatusLabel('PENDING'), DAT201_MSG.statusPpending);
        assert.equal(vm.validationStatusLabel('FIXED'), DAT201_MSG.statusFixed);
        assert.equal(vm.validationStatusLabel('SKIPPED'), DAT201_MSG.statusSkipped);
    });

    it('formatDateTime trả dd/MM/yyyy HH:mm', async () => {
        const vm = await loaded();
        const iso = new Date(2026, 10, 10, 2, 0, 0).toISOString();

        assert.equal(vm.formatDateTime(iso), '10/11/2026 02:00');
        assert.equal(vm.formatDateTime('khong-phai-ngay'), '—');
    });

    it('onBack điều hướng về DAT-002', async () => {
        const vm = await loaded();

        vm.onBack();

        assert.equal(vm.lastNavigation, 'dat/002/a');
    });
});