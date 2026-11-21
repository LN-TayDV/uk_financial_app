/**
 * ACC003_A — test ViewModel không DOM.
 * Scope: lifecycle/open-close, BR-ACC003A-001 (mặc định PDF + ước tính 9),
 * BR-ACC003A-002 (INV-EXP-001 format), BR-ACC003A-003 (INV-EXP-002 ngày),
 * BR-ACC003A-004 (ước tính theo khoảng ngày), BR-ACC003A-005 (INV-EXP-006 no data),
 * BR-ACC003A-006 (INV-EXP-004 quá lớn), BR-ACC003A-007 (GENERATING khoá form),
 * BR-ACC003A-008 (SUCCESS payload + link 1 giờ), BR-ACC003A-009 (ERROR + retry),
 * BR-ACC003A-010 (download + hết hạn), BR-ACC003A-011 (đóng reset),
 * BR-ACC003A-012 (đổi format/ngày tính lại ngay).
 */
import assert from 'node:assert/strict';
import {describe, it} from 'node:test';

import {runScreenModelLifecycle} from '@common/screen';

import {ACC003_MSG, Acc003A, LINK_TTL_MS, MAX_RECORDS} from './acc003.a.vm';

const realSetTimeout = globalThis.setTimeout;

/** Mock delay dài nhất là 120 ms. */
const flush = () => new Promise((r) => realSetTimeout(r, 200));

async function opened(): Promise<Acc003A> {
    const vm = new Acc003A();
    vm.mount();
    await flush();
    return vm;
}

function freezeClock(vm: Acc003A): void {
    vm.nowSource.value = () => new Date('2026-09-30T14:30:25.000Z');
    vm.randomSource.value = () => 0.1234;
}

describe('ACC003_A — lifecycle', () => {
    it('init/destroy không throw', async () => {
        const vm = new Acc003A();
        const log = await runScreenModelLifecycle(vm, {phases: ['init', 'destroy']});

        assert.deepEqual(log, ['init', 'destroy']);
    });

    it('mount → mở modal → LOADING → IDLE', async () => {
        const vm = await opened();

        assert.equal(vm.isOpen.value, true);
        assert.equal(vm.state.value, 'IDLE');
        assert.equal(vm.fetchCount.value, 1);
    });

    it('BR-ACC003A-001 — mặc định PDF, khoảng ngày rỗng, ước tính 9', async () => {
        const vm = await opened();

        assert.equal(vm.format.value, 'PDF');
        assert.equal(vm.dateFrom.value, '');
        assert.equal(vm.dateTo.value, '');
        assert.equal(vm.recordEstimate.value, 9);
        assert.equal(vm.response.value, null);
    });

    it('BE lỗi khi mở → ERROR, dialog vẫn mở', async () => {
        const vm = new Acc003A();
        vm.failMode.value = true;
        vm.mount();
        await flush();

        assert.equal(vm.state.value, 'ERROR');
        assert.ok(vm.errorMessage.value);
        assert.equal(vm.isOpen.value, true);
    });
});

describe('ACC003_A — BR-ACC003A-002 INV-EXP-001 format', () => {
    it('format hợp lệ được giữ', async () => {
        const vm = await opened();

        for (const f of ['PDF', 'EXCEL', 'CSV', 'JSON'] as const) {
            vm.setFormat(f);
            assert.equal(vm.format.value, f);
        }
    });

    it('format lạ → về PDF', async () => {
        const vm = await opened();
        vm.setFormat('EXCEL');

        vm.setFormat('DOCX');

        assert.equal(vm.format.value, 'PDF');
    });

    it('extOf map đúng đuôi file', async () => {
        const vm = await opened();

        assert.equal(vm.extOf('PDF'), 'pdf');
        assert.equal(vm.extOf('EXCEL'), 'xlsx');
        assert.equal(vm.extOf('CSV'), 'csv');
        assert.equal(vm.extOf('JSON'), 'json');
    });
});

describe('ACC003_A — BR-ACC003A-003/004 khoảng ngày', () => {
    it('dateFrom > dateTo → lỗi inline, chặn export', async () => {
        const vm = await opened();

        vm.setDateFrom('2026-09-30');
        vm.setDateTo('2026-07-01');

        assert.equal(vm.dateError.value, ACC003_MSG.dateInvalid);
        assert.equal(vm.isFormValid.value, false);
        assert.equal(vm.canExport.value, false);
    });

    it('chỉ có dateFrom → lọc từ ngày đó', async () => {
        const vm = await opened();

        vm.setDateFrom('2026-09-01');

        assert.equal(vm.dateError.value, null);
        assert.equal(vm.recordEstimate.value, 4);
    });

    it('chỉ có dateTo → lọc đến ngày đó', async () => {
        const vm = await opened();

        vm.setDateTo('2026-07-31');

        assert.equal(vm.recordEstimate.value, 2);
    });

    it('khoảng Q3-2026 → 9 dòng', async () => {
        const vm = await opened();

        vm.setDateFrom('2026-07-01');
        vm.setDateTo('2026-09-30');

        assert.equal(vm.recordEstimate.value, 9);
        assert.equal(vm.isFormValid.value, true);
    });

    it('khoảng không có dữ liệu → chặn (INV-EXP-006)', async () => {
        const vm = await opened();

        vm.setDateFrom('2026-01-01');
        vm.setDateTo('2026-01-31');

        assert.equal(vm.recordEstimate.value, 0);
        assert.equal(vm.noData.value, true);
        assert.equal(vm.blockReason.value, ACC003_MSG.noData);
        assert.equal(vm.canExport.value, false);
    });

    it('khoảng ngày khác năm tài chính → soft warning, không chặn', async () => {
        const vm = await opened();
        vm.rawRows.value.unshift({
            id: 'CF900',
            date: '2025-12-31',
            reference: 'WIT-900',
            description: 'Dòng cũ',
        });

        vm.setDateFrom('2025-12-01');
        vm.setDateTo('2025-12-31');

        assert.equal(vm.isOutsideFiscalYear.value, true);
        assert.equal(vm.isFormValid.value, true);
        assert.equal(vm.canExport.value, true);
    });
});

describe('ACC003_A — BR-ACC003A-006 INV-EXP-004 quá lớn', () => {
    it('vượt MAX_RECORDS → chặn', async () => {
        const vm = await opened();
        for (let i = 0; i < MAX_RECORDS; i += 1) {
            vm.rawRows.value.push({
                id: `X${i}`,
                date: '2026-07-05',
                reference: `REF-${i}`,
                description: 'bulk',
            });
        }

        assert.ok(vm.recordEstimate.value > MAX_RECORDS);
        assert.equal(vm.isTooLarge.value, true);
        assert.equal(vm.blockReason.value, ACC003_MSG.tooLarge);
        assert.equal(vm.canExport.value, false);
    });
});

describe('ACC003_A — BR-ACC003A-007/008 export', () => {
    it('GENERATING khoá form + đổi nhãn nút', async () => {
        const vm = await opened();

        const pending = vm.startExport();

        assert.equal(vm.isGenerating.value, true);
        assert.equal(vm.isLocked.value, true);
        assert.equal(vm.confirmLabel.value, ACC003_MSG.generating);

        vm.setFormat('CSV');
        vm.setDateFrom('2026-08-01');
        assert.equal(vm.format.value, 'PDF');
        assert.equal(vm.dateFrom.value, '');

        await pending;
    });

    it('SUCCESS → payload đúng, fileName theo format + khoảng ngày', async () => {
        const vm = await opened();
        freezeClock(vm);
        vm.setFormat('EXCEL');
        vm.setDateFrom('2026-07-01');
        vm.setDateTo('2026-09-30');

        await vm.startExport();

        assert.equal(vm.state.value, 'SUCCESS');
        assert.equal(vm.submitCount.value, 1);

        const res = vm.response.value;
        assert.ok(res);
        assert.equal(res?.format, 'EXCEL');
        assert.equal(res?.fileName, 'cashflow_2026-07-01_2026-09-30.xlsx');
        assert.equal(res?.recordCount, 9);
        assert.equal(res?.generatedAt, '2026-09-30T14:30:25.000Z');
        assert.equal(res?.expiresAt, new Date(Date.parse('2026-09-30T14:30:25.000Z') + LINK_TTL_MS).toISOString());
        assert.match(res?.exportId ?? '', /^EXP-\d+$/);
        assert.match(res?.downloadUrl ?? '', /\.xlsx$/);
    });

    it('fileName không khoảng ngày → scope = all', async () => {
        const vm = await opened();

        await vm.startExport();

        assert.equal(vm.response.value?.fileName, 'cashflow_all.pdf');
    });

    it('fileInfo dùng template ACC003A_10 — {0}=fileName, {1}=recordCount', async () => {
        const vm = await opened();
        await vm.startExport();

        assert.equal(vm.response.value?.fileName, 'cashflow_all.pdf');
        assert.equal(vm.response.value?.recordCount, 9);
    });
});

describe('ACC003_A — BR-ACC003A-009 error + retry', () => {
    it('BE lỗi → ERROR + giữ modal', async () => {
        const vm = await opened();
        vm.failMode.value = true;

        await vm.startExport();

        assert.equal(vm.state.value, 'ERROR');
        assert.equal(vm.errorMessage.value, ACC003_MSG.generateError);
        assert.equal(vm.isOpen.value, true);
        assert.equal(vm.response.value, null);
    });

    it('retry sau lỗi → SUCCESS', async () => {
        const vm = await opened();
        vm.failMode.value = true;
        await vm.startExport();
        assert.equal(vm.state.value, 'ERROR');

        vm.failMode.value = false;
        await vm.retry();

        assert.equal(vm.state.value, 'SUCCESS');
        assert.equal(vm.submitCount.value, 2);
    });

    it('retry khi GENERATING bị chặn', async () => {
        const vm = await opened();
        vm.state.value = 'GENERATING';

        await vm.retry();

        assert.equal(vm.submitCount.value, 0);
    });
});

describe('ACC003_A — BR-ACC003A-010 download', () => {
    it('download khi SUCCESS → ghi URL', async () => {
        const vm = await opened();
        await vm.startExport();

        const ok = vm.downloadFile();

        assert.equal(ok, true);
        assert.equal(vm.downloadedUrl, vm.response.value?.downloadUrl ?? null);
    });

    it('download khi chưa có file → false', async () => {
        const vm = await opened();

        assert.equal(vm.downloadFile(), false);
        assert.equal(vm.downloadedUrl, null);
    });

    it('link hết hạn → download bị chặn (INV-EXP-005)', async () => {
        const vm = await opened();
        freezeClock(vm);
        await vm.startExport();
        assert.equal(vm.isExpired.value, false);

        vm.nowSource.value = () => new Date(Date.parse('2026-09-30T14:30:25.000Z') + LINK_TTL_MS + 1);

        assert.equal(vm.isExpired.value, true);
        assert.equal(vm.downloadFile(), false);
    });
});

describe('ACC003_A — BR-ACC003A-011 đóng modal', () => {
    it('đóng reset về CLOSED, xoá ngày + kết quả', async () => {
        const vm = await opened();
        await vm.startExport();
        vm.setDateFrom('2026-08-01');

        vm.closeModal();

        assert.equal(vm.isOpen.value, false);
        assert.equal(vm.state.value, 'CLOSED');
        assert.equal(vm.response.value, null);
        assert.equal(vm.dateFrom.value, '');
        assert.equal(vm.dateTo.value, '');
    });

    it('mở lại → về IDLE, giữ format PDF', async () => {
        const vm = await opened();
        vm.setFormat('CSV');
        vm.closeModal();

        await vm.reopen();

        assert.equal(vm.state.value, 'IDLE');
        assert.equal(vm.format.value, 'PDF');
        assert.equal(vm.isOpen.value, true);
    });
});

describe('ACC003_A — BR-ACC003A-012 validate lại ngay', () => {
    it('đổi format chạy qua VALIDATING rồi về IDLE', async () => {
        const vm = await opened();

        vm.setFormat('JSON');

        assert.equal(vm.state.value, 'IDLE');
        assert.equal(vm.format.value, 'JSON');
    });

    it('recordEstimate bám số bản ghi (template gọi i18n ACC003A_4)', async () => {
        const vm = await opened();

        assert.equal(vm.recordEstimate.value, 9);

        vm.setDateFrom('2026-09-01');
        assert.equal(vm.recordEstimate.value, 4);
    });

    it('field khoá khi GENERATING → setDateTo bị bỏ qua', async () => {
        const vm = await opened();
        vm.state.value = 'GENERATING';

        vm.setDateTo('2026-08-01');

        assert.equal(vm.dateTo.value, '');
    });
});

describe('ACC003_A — helpers', () => {
    it('fileName format theo scope + ext', async () => {
        const vm = await opened();

        assert.equal(vm.buildFileName('PDF'), 'cashflow_all.pdf');

        vm.setDateFrom('2026-07-01');
        vm.setDateTo('2026-09-30');
        assert.equal(vm.buildFileName('EXCEL'), 'cashflow_2026-07-01_2026-09-30.xlsx');

        vm.setDateFrom('2026-08-01');
        assert.equal(vm.buildFileName('CSV'), 'cashflow_2026-08-01_2026-09-30.csv');
    });

    it('formatDateTime + formatLabelOf', async () => {
        const vm = await opened();

        assert.equal(vm.formatDateTime('2026-09-30T14:30:25.000Z').length, 16);
        assert.equal(vm.formatDateTime(''), '—');
        assert.equal(vm.formatLabelOf('EXCEL'), ACC003_MSG.formatExcel);
        assert.equal(vm.formatOptions.value.length, 4);
    });
});