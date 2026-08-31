/**
 * GOV001_A — test ViewModel không DOM (P4). Scope: lifecycle, state mock ban đầu (2 tab: Chốt một
 * kỳ / Wizard, spine 10 quý dùng lại fn-data-001), và hành động chính (certifySingle chặn khi
 * checklist thiếu; runBulkCertify chốt hàng loạt có 1 kỳ lỗi (2025-Q4) không rollback các kỳ khác
 * — đúng SPEC §8 rule 4).
 */
import assert from 'node:assert/strict';
import {describe, it} from 'node:test';

import {runScreenModelLifecycle} from '@common/screen';
import {setDialogService} from 'nts.uk.vue.web';

import {Gov001A} from './gov001.a.vm';

setDialogService({
    info: async () => {},
    caution: async () => {},
    error: async () => {},
    alertError: async () => {},
    confirm: async () => true,
});

describe('GOV001_A — Chốt số kỳ phân tích', () => {
    it('lifecycle init/mount/destroy không throw', async () => {
        const vm = new Gov001A();
        const log = await runScreenModelLifecycle(vm);
        assert.deepEqual(log, ['init', 'mount', 'unmounted', 'destroy']);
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

    it('certifySingle — chặn khi checklist thiếu (kỳ 2026-Q1 thiếu BCTC), không đổi trạng thái', async () => {
        const vm = new Gov001A();
        vm.selectedPeriodId.value = '2026-Q1';
        assert.equal(vm.hasBlockingChecklist.value, true);
        await vm.certifySingle(); // không throw, chỉ return sớm vì hasBlockingChecklist
        assert.equal(vm.selectedStatus.value, 'Nháp');
    });

    it('certifySingle — kỳ đủ điều kiện (2026-Q2) chốt thành công, cập nhật audit log', async () => {
        const vm = new Gov001A();
        vm.selectedPeriodId.value = '2026-Q2';
        assert.equal(vm.hasBlockingChecklist.value, false);
        await vm.certifySingle();
        assert.equal(vm.selectedStatus.value, 'Đã chốt');
        assert.ok(vm.auditLogForSelected.value.some((e) => e.action === 'Chốt'));
    });

    it('runBulkCertify — chốt hàng loạt có 1 kỳ lỗi (2025-Q4) không rollback các kỳ khác OK (SPEC §8 rule 4)', async () => {
        const vm = new Gov001A();
        vm.setTab('wizard');
        vm.bulkFrom.value = '2024-Q4';
        vm.bulkTo.value = '2026-Q2';
        vm.acceptStale.value = true; // để 2025-Q2 (NH=Stale) không bị loại khỏi wizardMatrix
        assert.ok(vm.hasEligibleWizardPeriod.value);

        await vm.runBulkCertify();

        const result = vm.lastBulkResult.value;
        assert.ok(result, 'lastBulkResult phải được set sau khi chạy bulk certify');
        // Kỳ 2025-Q4 mock cố định lỗi (đã có CERT hiệu lực từ trước)
        assert.ok(result!.failed.some((f) => f.periodId === '2025-Q4'));
        // Các kỳ khác trong dải vẫn chốt thành công — không rollback theo lỗi của 2025-Q4
        assert.ok(result!.succeeded.length > 0);
        assert.ok(!result!.succeeded.includes('2025-Q4'));
        for (const periodId of result!.succeeded) {
            assert.equal(vm.certifications.value[periodId]?.status, 'Đã chốt');
        }
        // 2025-Q4 vẫn giữ nguyên trạng thái cũ (Đã chốt từ trước) — không bị rollback ngược lại Nháp
        assert.equal(vm.certifications.value['2025-Q4']?.status, 'Đã chốt');
    });
});
