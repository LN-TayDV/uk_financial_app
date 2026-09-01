/**
 * GOV001_A — test ViewModel không DOM (P4). Scope: lifecycle, state mock ban đầu (2 tab: Chốt một
 * kỳ / Wizard, spine 10 quý dùng lại fn-data-001), và hành động chính.
 *
 * Phase 0 connection fix (Backend↔Frontend Capability & Provenance Audit): certifySingle/
 * confirmReopen/runBulkCertify now call the REAL governance-api.ts client instead of mutating
 * local state directly — these tests mock that client (node:test's built-in `mock.method`) so the
 * VM's success/failure-handling LOGIC is verified without needing a live backend, matching the
 * existing convention of no live network calls in this test tier.
 */
import assert from 'node:assert/strict';
import {describe, it, mock} from 'node:test';

import {runScreenModelLifecycle} from '@common/screen';
import {setDialogService} from 'nts.uk.vue.web';

import {Gov001A} from './gov001.a.vm';
import {governanceApi} from './governance-api';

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

describe('GOV001_A — Chốt số kỳ phân tích', () => {
    it('lifecycle init/mount/destroy không throw (kể cả khi fetchRealPeriods thất bại)', async () => {
        mock.method(governanceApi, 'fetchRealPeriods', async () => {
            throw new Error('no backend in unit test');
        });
        const vm = new Gov001A();
        const log = await runScreenModelLifecycle(vm);
        assert.deepEqual(log, ['init', 'mount', 'unmounted', 'destroy']);
        mock.restoreAll();
    });

    it('state mock ban đầu — 2 tab (single/wizard), spine 10 quý với 2024-Q3 Trống', () => {
        const vm = new Gov001A();
        assert.equal(vm.activeTab.value, 'single');
        vm.setTab('wizard');
        assert.equal(vm.activeTab.value, 'wizard');
        assert.equal(vm.periodMatrix.value.length, 10);
        assert.equal(vm.periodMatrix.value.find((r) => r.periodId === '2024-Q3')?.bctc, 'Trống');
    });

    it('wizard state ban đầu — dải mặc định 2024-Q3 → 2026-Q2, wizardStep = 0', () => {
        const vm = new Gov001A();
        assert.equal(vm.wizardStep.value, 0);
        assert.equal(vm.bulkFrom.value, '2024-Q3');
        assert.equal(vm.bulkTo.value, '2026-Q2');
    });

    it('certifySingle — chặn khi checklist thiếu (kỳ 2026-Q1 thiếu BCTC), không gọi API', async () => {
        const postCertify = mock.method(governanceApi, 'postCertify', async () => {
            throw new Error('KHÔNG được gọi khi checklist chặn');
        });
        const vm = new Gov001A();
        vm.selectedPeriodId.value = '2026-Q1';
        assert.equal(vm.hasBlockingChecklist.value, true);
        await vm.certifySingle();
        assert.equal(vm.selectedStatus.value, 'Nháp');
        assert.equal(postCertify.mock.callCount(), 0);
        mock.restoreAll();
    });

    it('certifySingle — backend xác nhận succeeded, VM cập nhật đúng trạng thái thật', async () => {
        mock.method(governanceApi, 'postCertify', async (periodIds: string[]) => ({
            succeeded: periodIds,
            failed: [],
        }));
        mock.method(governanceApi, 'fetchRealPeriods', async () => [
            {
                periodId: '2026-Q2',
                readiness: 'Đủ',
                certStatus: 'Đã chốt' as const,
                dupontReady: true,
                certifiedBy: 'Bạn (KTT)',
                certifiedAt: '2026-09-01 00:00',
            },
        ]);
        const vm = new Gov001A();
        vm.selectedPeriodId.value = '2026-Q2';
        assert.equal(vm.hasBlockingChecklist.value, false);
        await vm.certifySingle();
        assert.equal(vm.selectedStatus.value, 'Đã chốt');
        assert.ok(vm.auditLogForSelected.value.some((e) => e.action === 'Chốt'));
        assert.equal(vm.hasRealBackendData.value, true);
        mock.restoreAll();
    });

    it('certifySingle — backend từ chối (period không tồn tại), VM KHÔNG tự "làm giả" thành công', async () => {
        mock.method(governanceApi, 'postCertify', async () => ({
            succeeded: [],
            failed: [{periodId: '2026-Q2', reason: 'Không có dữ liệu kỳ'}],
        }));
        const vm = new Gov001A();
        vm.selectedPeriodId.value = '2026-Q2';
        await vm.certifySingle();
        // Vẫn "Nháp" cục bộ — KHÔNG được set 'Đã chốt' khi backend nói failed (chống fake success)
        assert.equal(vm.selectedStatus.value, 'Nháp');
        mock.restoreAll();
    });

    it('runBulkCertify — dùng đúng kết quả succeeded/failed THẬT từ backend, không hard-code 2025-Q4', async () => {
        mock.method(governanceApi, 'postCertify', async (periodIds: string[]) => ({
            succeeded: periodIds.filter((p) => p !== '2025-Q4'),
            failed: periodIds.includes('2025-Q4')
                ? [{periodId: '2025-Q4', reason: 'Xung đột: kỳ đã có CERT hiệu lực, cần Mở lại trước'}]
                : [],
        }));
        mock.method(governanceApi, 'fetchRealPeriods', async () => []);
        const vm = new Gov001A();
        vm.setTab('wizard');
        vm.bulkFrom.value = '2024-Q4';
        vm.bulkTo.value = '2026-Q2';
        vm.acceptStale.value = true;
        assert.ok(vm.hasEligibleWizardPeriod.value);

        await vm.runBulkCertify();

        const result = vm.lastBulkResult.value;
        assert.ok(result, 'lastBulkResult phải được set sau khi chạy bulk certify');
        assert.ok(result!.failed.some((f) => f.periodId === '2025-Q4'));
        assert.ok(result!.succeeded.length > 0);
        assert.ok(!result!.succeeded.includes('2025-Q4'));
        for (const periodId of result!.succeeded) {
            assert.equal(vm.certifications.value[periodId]?.status, 'Đã chốt');
        }
        mock.restoreAll();
    });

    it('runBulkCertify — lỗi mạng không làm vỡ VM, actionError được set thay vì fake success', async () => {
        mock.method(governanceApi, 'postCertify', async () => {
            throw new Error('network down');
        });
        const vm = new Gov001A();
        vm.setTab('wizard');
        vm.bulkFrom.value = '2024-Q4';
        vm.bulkTo.value = '2026-Q2';
        vm.acceptStale.value = true;
        await vm.runBulkCertify();
        assert.equal(vm.lastBulkResult.value, null);
        assert.ok(vm.actionError.value);
        mock.restoreAll();
    });
});
