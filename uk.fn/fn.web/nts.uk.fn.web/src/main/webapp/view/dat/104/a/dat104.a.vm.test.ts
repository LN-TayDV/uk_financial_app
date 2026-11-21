/**
 * DAT104_A — test ViewModel không DOM.
 * Scope: lifecycle, lịch sử lượt chạy, BR-DAT104-001 phạm vi lượt,
 * BR-DAT104-002/003/004/005 hành động, BR-DAT104-006 bulk,
 * BR-DAT104-007 idempotent, filter, summary.
 */
import assert from 'node:assert/strict';
import {describe, it} from 'node:test';

import {runScreenModelLifecycle} from '@common/screen';

import {Dat104A} from './dat104.a.vm';

const realSetTimeout = globalThis.setTimeout;

/** Mock delay dài nhất là 120 ms — 70 test phải xong dưới 30 s (timeout runner). */
const flush = () => new Promise((r) => realSetTimeout(r, 220));

async function loaded(): Promise<Dat104A> {
    const vm = new Dat104A();
    vm.mount();
    await flush();
    return vm;
}

describe('DAT104_A — lifecycle', () => {
    it('init/destroy không throw', async () => {
        const vm = new Dat104A();
        const log = await runScreenModelLifecycle(vm, {phases: ['init', 'destroy']});

        assert.deepEqual(log, ['init', 'destroy']);
    });

    it('mount nạp lịch sử → LOADED', async () => {
        const vm = await loaded();

        assert.equal(vm.state.value, 'LOADED');
        assert.equal(vm.isError.value, false);
    });

    it('nạp 3 lượt chạy + 9 lỗi', async () => {
        const vm = await loaded();

        assert.equal(vm.totalRuns.value, 3);
        assert.equal(vm.errors.value.length, 9);
    });

    it('chọn lượt FAIL gần nhất làm mặc định', async () => {
        const vm = await loaded();

        assert.equal(vm.selectedRunId.value, 'VAL-002');
        assert.equal(vm.selectedRun.value?.ketQua, 'FAIL');
    });

    it('runOptions có nhãn mã + kết quả + số lỗi', async () => {
        const vm = await loaded();

        assert.equal(vm.runOptions.value.length, 3);
        assert.equal(vm.runOptions.value[0].value, 'VAL-001');
        assert.ok(String(vm.runOptions.value[1].text).includes('FAIL'));
    });
});

describe('DAT104_A — lịch sử KPI', () => {
    it('passCount / failCount / totalRuns nhất quán', async () => {
        const vm = await loaded();

        assert.equal(vm.passCount.value, 1);
        assert.equal(vm.failCount.value, 2);
        assert.equal(vm.totalRuns.value, vm.passCount.value + vm.failCount.value);
    });

    it('historyClass draft khi còn lượt fail', async () => {
        const vm = await loaded();

        assert.equal(vm.historyClass.value, 'cert--draft');
    });

    it('onClearHistory xóa toàn bộ lịch sử', async () => {
        const vm = await loaded();

        await vm.onClearHistory();

        assert.equal(vm.totalRuns.value, 0);
        assert.equal(vm.errors.value.length, 0);
        assert.equal(vm.hasHistory.value, false);
        assert.equal(vm.state.value, 'LOADED');
        assert.equal(vm.historyStatus.value, 'DAT104A_8');
    });

    it('onRerun nạp lại lịch sử', async () => {
        const vm = await loaded();

        vm.onClearHistory();
        await flush();
        assert.equal(vm.totalRuns.value, 0);

        await vm.onRerun();
        await flush();

        assert.equal(vm.totalRuns.value, 3);
        assert.equal(vm.state.value, 'LOADED');
    });
});

describe('DAT104_A — BR-DAT104-001 phạm vi lượt', () => {
    it('runErrors chỉ gồm lỗi của lượt đang chọn', async () => {
        const vm = await loaded();

        assert.equal(vm.runErrors.value.length, 6);
        assert.ok(vm.runErrors.value.every((e) => e.runId === 'VAL-002'));
    });

    it('đổi lượt → đổi tập lỗi', async () => {
        const vm = await loaded();

        vm.onSelectRun('VAL-003');

        assert.equal(vm.runErrors.value.length, 3);
        assert.ok(vm.runErrors.value.every((e) => e.runId === 'VAL-003'));
    });

    it('đổi lượt reset chi tiết + selection', async () => {
        const vm = await loaded();

        vm.onSelectError('ERR-001');
        vm.onToggleSelect('ERR-001');
        vm.onSelectRun('VAL-003');

        assert.equal(vm.selectedErrorId.value, '');
        assert.equal(vm.selectionCount.value, 0);
    });

    it('lượt PASS không có lỗi → danh sách rỗng', async () => {
        const vm = await loaded();

        vm.onSelectRun('VAL-001');

        assert.equal(vm.runErrors.value.length, 0);
        assert.equal(vm.isEmpty.value, true);
    });

    it('hành động lên id của lượt khác bị bỏ qua', async () => {
        const vm = await loaded();

        // ERR-007 thuộc VAL-003 nhưng đang chọn VAL-002
        await vm.onAccept('ERR-007');

        const target = vm.errors.value.find((e) => e.id === 'ERR-007');
        assert.equal(target?.actionTaken, undefined);
    });
});

describe('DAT104_A — filter', () => {
    it('mặc định không lọc', async () => {
        const vm = await loaded();

        assert.equal(vm.filteredErrors.value.length, 6);
        assert.equal(vm.filterDataType.value, 'all');
        assert.equal(vm.filterSeverity.value, 'all');
        assert.equal(vm.filterSourceSystem.value, 'all');
        assert.equal(vm.filterTimeRange.value, 'all');
    });

    it('lọc theo dataType', async () => {
        const vm = await loaded();

        vm.onFilterDataType('POSITION');

        assert.equal(vm.filteredErrors.value.length, 1);
        assert.ok(vm.filteredErrors.value.every((e) => e.dataType === 'POSITION'));
    });

    it('lọc theo severity ERROR', async () => {
        const vm = await loaded();

        vm.onFilterSeverity('ERROR');

        assert.equal(vm.filteredErrors.value.length, 3);
    });

    it('lọc theo source', async () => {
        const vm = await loaded();

        vm.onFilterSource('BCTCInternal');

        assert.equal(vm.filteredErrors.value.length, 2);
    });

    it('kết hợp severity + source thu hẹp', async () => {
        const vm = await loaded();

        vm.onFilterSeverity('ERROR');
        vm.onFilterSource('BCTCInternal');

        assert.equal(vm.filteredErrors.value.length, 1);
    });

    it('onResetFilters xóa toàn bộ', async () => {
        const vm = await loaded();

        vm.onFilterSeverity('INFO');
        vm.onFilterSource('BankFeed');
        vm.onResetFilters();

        assert.equal(vm.filterSeverity.value, 'all');
        assert.equal(vm.filterSourceSystem.value, 'all');
        assert.equal(vm.filteredErrors.value.length, 6);
    });

    it('lọc không khớp → EMPTY, không ERROR', async () => {
        const vm = await loaded();

        vm.onFilterSource('ApiPartner');
        vm.onFilterSeverity('INFO');

        assert.equal(vm.isEmpty.value, true);
        assert.equal(vm.state.value, 'LOADED');
    });

    it('dataTypeOptions có "Tất cả" ở đầu', async () => {
        const vm = await loaded();

        assert.equal(vm.dataTypeOptions.value[0].value, 'all');
        assert.equal(vm.severityOptions.value[0].value, 'all');
        assert.equal(vm.sourceOptions.value[0].value, 'all');
        assert.equal(vm.timeRangeOptions.value[0].value, 'all');
    });
});

describe('DAT104_A — summary', () => {
    it('totalRows/validRows/errorRows nhất quán', async () => {
        const vm = await loaded();
        const s = vm.summary.value;

        assert.equal(s.totalRows, 15000);
        assert.equal(s.errorRows, 6);
        assert.equal(s.validRows, 15000 - 6);
    });

    it('đếm theo severity', async () => {
        const vm = await loaded();
        const s = vm.summary.value;

        assert.equal(s.errorCount, 3);
        assert.equal(s.warningCount, 2);
        assert.equal(s.infoCount, 1);
        assert.equal(s.errorCount + s.warningCount + s.infoCount, s.errorRows);
    });

    it('unprocessedCount giảm sau khi xử lý', async () => {
        const vm = await loaded();

        assert.equal(vm.unprocessedCount.value, 6);

        await vm.onAccept('ERR-001');
        assert.equal(vm.unprocessedCount.value, 5);
    });
});

describe('DAT104_A — BR-DAT104-002/003/004/005 hành động đơn lẻ', () => {
    it('accept đánh dấu ACCEPTED + processedBy/At', async () => {
        const vm = await loaded();

        vm.onSelectError('ERR-001');
        await vm.onAccept('ERR-001');

        const row = vm.errors.value.find((e) => e.id === 'ERR-001');
        assert.equal(row?.actionTaken, 'ACCEPTED');
        assert.equal(row?.processedBy, 'KTT');
        assert.ok(row?.processedAt);
        assert.equal(vm.state.value, 'LOADED');
    });

    it('correct ghi correctedValue từ ô nhập', async () => {
        const vm = await loaded();

        vm.onSelectError('ERR-001');
        vm.onCorrectionDraftChange('777');
        await vm.onCorrect('ERR-001');

        const row = vm.errors.value.find((e) => e.id === 'ERR-001');
        assert.equal(row?.actionTaken, 'CORRECTED');
        assert.equal(row?.correctedValue?.amount, 777);
        assert.equal(row?.correctedValue?.currency, 'VND');
    });

    it('correct khi ô nhập không phải số → không xử lý', async () => {
        const vm = await loaded();

        vm.onSelectError('ERR-001');
        vm.onCorrectionDraftChange('abc');
        await vm.onCorrect('ERR-001');

        assert.equal(vm.errors.value.find((e) => e.id === 'ERR-001')?.actionTaken, undefined);
    });

    it('skip đánh dấu SKIPPED', async () => {
        const vm = await loaded();

        await vm.onSkip('ERR-002');

        assert.equal(vm.errors.value.find((e) => e.id === 'ERR-002')?.actionTaken, 'SKIPPED');
    });

    it('applyRule cần ruleId khác rỗng', async () => {
        const vm = await loaded();

        await vm.onApplyRule('ERR-001', '');
        assert.equal(vm.errors.value.find((e) => e.id === 'ERR-001')?.actionTaken, undefined);

        await vm.onApplyRule('ERR-001', 'ABS');
        assert.equal(vm.errors.value.find((e) => e.id === 'ERR-001')?.actionTaken, 'RULE_APPLIED');
    });

    it('soLoi của lượt cập nhật sau khi xử lý', async () => {
        const vm = await loaded();

        const before = vm.selectedRun.value?.soLoi ?? 0;
        await vm.onSkip('ERR-002');

        assert.equal(vm.selectedRun.value?.soLoi, before - 1);
    });

    it('xử lý xong xóa khỏi selection', async () => {
        const vm = await loaded();

        vm.onToggleSelect('ERR-003');
        await vm.onAccept('ERR-003');

        assert.equal(vm.isSelected('ERR-003'), false);
    });
});

describe('DAT104_A — BR-DAT104-006 bulk', () => {
    it('không chọn dòng → canBulk false', async () => {
        const vm = await loaded();

        assert.equal(vm.canBulk.value, false);
        assert.equal(vm.hasSelection.value, false);
    });

    it('bulk khi không có selection → không xử lý', async () => {
        const vm = await loaded();

        await vm.onBulkAccept();

        assert.equal(vm.unprocessedCount.value, 6);
        assert.equal(vm.state.value, 'LOADED');
    });

    it('bulk accept xử lý toàn bộ dòng đã chọn', async () => {
        const vm = await loaded();

        vm.onSelectAll();
        assert.equal(vm.selectionCount.value, 6);
        assert.equal(vm.allSelected.value, true);

        await vm.onBulkAccept();

        assert.equal(vm.unprocessedCount.value, 0);
        assert.ok(vm.runErrors.value.every((e) => e.actionTaken === 'ACCEPTED'));
        assert.equal(vm.selectionCount.value, 0);
    });

    it('bulk skip xử lý các dòng đã chọn', async () => {
        const vm = await loaded();

        vm.onToggleSelect('ERR-004');
        vm.onToggleSelect('ERR-005');
        await vm.onBulkSkip();

        assert.equal(vm.errors.value.find((e) => e.id === 'ERR-004')?.actionTaken, 'SKIPPED');
        assert.equal(vm.errors.value.find((e) => e.id === 'ERR-005')?.actionTaken, 'SKIPPED');
        assert.equal(vm.errors.value.find((e) => e.id === 'ERR-001')?.actionTaken, undefined);
    });

    it('bulk correct cần giá trị hợp lệ', async () => {
        const vm = await loaded();

        vm.onToggleSelect('ERR-001');
        vm.onCorrectionDraftChange('abc');
        await vm.onBulkCorrect();

        assert.equal(vm.errors.value.find((e) => e.id === 'ERR-001')?.actionTaken, undefined);
    });

    it('bulk applyRule cần ruleId', async () => {
        const vm = await loaded();

        vm.onToggleSelect('ERR-001');
        await vm.onBulkApplyRule('');

        assert.equal(vm.errors.value.find((e) => e.id === 'ERR-001')?.actionTaken, undefined);
    });

    it('allSelected false khi chưa chọn đủ', async () => {
        const vm = await loaded();

        vm.onToggleSelect('ERR-001');

        assert.equal(vm.allSelected.value, false);
    });

    it('onClearSelection xóa selection', async () => {
        const vm = await loaded();

        vm.onSelectAll();
        vm.onClearSelection();

        assert.equal(vm.selectionCount.value, 0);
    });
});

describe('DAT104_A — BR-DAT104-007 idempotent', () => {
    it('xử lý lại lỗi đã ACCEPTED → giữ nguyên', async () => {
        const vm = await loaded();

        await vm.onAccept('ERR-001');
        const firstAt = vm.errors.value.find((e) => e.id === 'ERR-001')?.processedAt;

        await vm.onSkip('ERR-001');

        const row = vm.errors.value.find((e) => e.id === 'ERR-001');
        assert.equal(row?.actionTaken, 'ACCEPTED');
        assert.equal(row?.processedAt, firstAt);
    });

    it('isProcessed đúng sau khi xử lý', async () => {
        const vm = await loaded();

        const row = vm.errors.value.find((e) => e.id === 'ERR-001');
        assert.equal(vm.isProcessed(row!), false);

        await vm.onAccept('ERR-001');
        assert.equal(vm.isProcessed(vm.errors.value.find((e) => e.id === 'ERR-001')!), true);
    });

    it('detailProcessed bật sau khi xử lý', async () => {
        const vm = await loaded();

        vm.onSelectError('ERR-001');
        assert.equal(vm.detailProcessed.value, false);

        await vm.onAccept('ERR-001');
        assert.equal(vm.detailProcessed.value, true);
    });
});

describe('DAT104_A — helpers hiển thị', () => {
    it('severityLabel map 3 mức', async () => {
        const vm = await loaded();

        assert.equal(vm.severityLabel('ERROR'), 'DAT104A_36');
        assert.equal(vm.severityLabel('WARNING'), 'DAT104A_37');
        assert.equal(vm.severityLabel('INFO'), 'DAT104A_38');
    });

    it('severityClass cho 3 class khác nhau', async () => {
        const vm = await loaded();
        const set = new Set([
            vm.severityClass('ERROR'),
            vm.severityClass('WARNING'),
            vm.severityClass('INFO'),
        ]);

        assert.equal(set.size, 3);
    });

    it('actionLabel map 4 hành động + chưa xử lý', async () => {
        const vm = await loaded();

        assert.equal(vm.actionLabel('ACCEPTED'), 'DAT104A_50');
        assert.equal(vm.actionLabel('CORRECTED'), 'DAT104A_51');
        assert.equal(vm.actionLabel('SKIPPED'), 'DAT104A_52');
        assert.equal(vm.actionLabel('RULE_APPLIED'), 'DAT104A_53');
        assert.equal(vm.actionLabel(undefined), '—');
    });

    it('actionClass phân biệt đã xử lý / chưa', async () => {
        const vm = await loaded();

        assert.equal(vm.actionClass(undefined), 'dat104-badge--muted');
        assert.equal(vm.actionClass('ACCEPTED'), 'dat104-badge--ok');
        assert.equal(vm.actionClass('SKIPPED'), 'dat104-badge--warn');
    });

    it('formatValue định dạng tiền VN', async () => {
        const vm = await loaded();

        assert.equal(vm.formatValue(undefined), '—');
        assert.equal(vm.formatValue({amount: 500000, currency: 'VND', unit: 'VND'}), '500.000 VND');
    });

    it('onSelectError nạp giá trị gợi ý vào ô sửa', async () => {
        const vm = await loaded();

        vm.onSelectError('ERR-001');
        assert.equal(vm.correctionDraft.value, '500000');

        vm.onSelectError('ERR-002');
        assert.equal(vm.correctionDraft.value, '');
    });

    it('detailRecordJson là JSON của recordData', async () => {
        const vm = await loaded();

        vm.onSelectError('ERR-001');

        assert.ok(vm.detailRecordJson.value.includes('soTien'));
        assert.equal(vm.detailVisible.value, true);
    });

    it('onExport ghi nhận đích', async () => {
        const vm = await loaded();

        vm.onExport('history');
        assert.equal(vm.lastNavigation, 'export:history:VAL-002');

        vm.onExport('errors');
        assert.equal(vm.lastNavigation, 'export:errors:VAL-002');
    });
});