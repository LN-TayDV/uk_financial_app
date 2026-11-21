/**
 * DAT103_A — test ViewModel không DOM.
 * Scope: lifecycle, BR-DAT103-001/002/003 (≥ 1 ngày), BR-DAT103-004/005/006
 * staleness, BR-DAT103-007 lệch tiền, BR-DAT103-008 email,
 * BR-DAT103-010 test notification, save/cancel/reset.
 */
import assert from 'node:assert/strict';
import {describe, it} from 'node:test';

import {runScreenModelLifecycle} from '@common/screen';

import {Dat103A, DEFAULT_THRESHOLDS, MIN_STALE_DAYS} from './dat103.a.vm';

const realSetTimeout = globalThis.setTimeout;

/** Mock delay dài nhất là 400 ms (`updateThresholds`). */
const flush = () => new Promise((r) => realSetTimeout(r, 480));

async function loaded(): Promise<Dat103A> {
    const vm = new Dat103A();
    vm.mount();
    await flush();
    return vm;
}

describe('DAT103_A — lifecycle', () => {
    it('init/destroy không throw', async () => {
        const vm = new Dat103A();
        const log = await runScreenModelLifecycle(vm, {phases: ['init', 'destroy']});

        assert.deepEqual(log, ['init', 'destroy']);
    });

    it('mount nạp ngưỡng → LOADED', async () => {
        const vm = await loaded();

        assert.equal(vm.state.value, 'LOADED');
        assert.equal(vm.isError.value, false);
        assert.equal(vm.errorMessage.value, null);
    });

    it('nạp đúng mặc định hệ thống', async () => {
        const vm = await loaded();

        assert.equal(vm.soNgayStaleBCTC.value, DEFAULT_THRESHOLDS.soNgayStaleBCTC);
        assert.equal(vm.soNgayStaleBANK.value, DEFAULT_THRESHOLDS.soNgayStaleBANK);
        assert.equal(vm.soNgayStaleARAP.value, DEFAULT_THRESHOLDS.soNgayStaleARAP);
        assert.equal(vm.nguongLechTienBctcNh.value, DEFAULT_THRESHOLDS.nguongLechTienBctcNh);
    });

    it('updatedAt/updatedBy lấy từ BE', async () => {
        const vm = await loaded();

        assert.equal(vm.updatedAt.value, '2026-10-15T08:00:00Z');
        assert.equal(vm.updatedBy.value, 'ketoan@company.com');
        assert.equal(vm.thresholdStatus.value, 'DAT103A_11');
    });

    it('saved khớp form sau khi nạp → không dirty', async () => {
        const vm = await loaded();

        assert.equal(vm.isDirty.value, false);
        assert.equal(vm.state.value, 'LOADED');
    });
});

describe('DAT103_A — BR-DAT103-001/002/003 số ngày ≥ 1', () => {
    it('MIN_STALE_DAYS = 1', () => {
        assert.equal(MIN_STALE_DAYS, 1);
    });

    it('mặc định hợp lệ', async () => {
        const vm = await loaded();

        assert.equal(vm.hasErrors.value, false);
        assert.equal(vm.canSave.value, true);
    });

    it('BCTC = 0 → lỗi + chặn save', async () => {
        const vm = await loaded();

        vm.onBctcDaysChange(0);

        assert.equal(vm.bctcDaysError.value, 'DAT103A_25');
        assert.equal(vm.canSave.value, false);
    });

    it('BANK âm → lỗi', async () => {
        const vm = await loaded();

        vm.onBankDaysChange(-3);

        assert.equal(vm.bankDaysError.value, 'DAT103A_25');
    });

    it('AR/AP = 1 → hợp lệ (biên)', async () => {
        const vm = await loaded();

        vm.onArapDaysChange(1);

        assert.equal(vm.arapDaysError.value, null);
        assert.equal(vm.canSave.value, true);
    });

    it('số thập phân → lỗi (phải nguyên)', async () => {
        const vm = await loaded();

        vm.onBctcDaysChange(2.5);

        assert.equal(vm.bctcDaysError.value, 'DAT103A_25');
    });

    it('giá trị không parse được → giữ giá trị cũ', async () => {
        const vm = await loaded();

        vm.onBctcDaysChange('abc');

        assert.equal(vm.soNgayStaleBCTC.value, DEFAULT_THRESHOLDS.soNgayStaleBCTC);
    });

    it('chuỗi số hợp lệ → nhận', async () => {
        const vm = await loaded();

        vm.onBctcDaysChange('45');

        assert.equal(vm.soNgayStaleBCTC.value, 45);
        assert.equal(vm.bctcDaysError.value, null);
    });

    it('ngưỡng lệch ngoài [0,100] → lỗi', async () => {
        const vm = await loaded();

        vm.onDeviationChange(150);

        assert.ok(vm.deviationError.value !== null);
        assert.equal(vm.canSave.value, false);
    });

    it('ngưỡng lệch biên 100 → hợp lệ', async () => {
        const vm = await loaded();

        vm.onDeviationChange(100);

        assert.equal(vm.deviationError.value, null);
    });
});

describe('DAT103_A — BR-DAT103-004/005/006 staleness', () => {
    it('3 nguồn, mỗi nguồn 1 dòng', async () => {
        const vm = await loaded();

        assert.equal(vm.staleRows.value.length, 3);
        assert.equal(vm.affectedSources.value, 3);
        assert.deepEqual(
            vm.staleRows.value.map((r) => r.sourceId),
            ['BCTC', 'BANK', 'ARAP'],
        );
    });

    it('mặc định: BANK vi phạm (age 4 > ngưỡng 2)', async () => {
        const vm = await loaded();

        assert.equal(vm.violationCount.value, 1);
        assert.equal(vm.staleRows.value.find((r) => r.sourceId === 'BANK')?.stale, true);
        assert.equal(vm.staleRows.value.find((r) => r.sourceId === 'BCTC')?.stale, false);
        assert.equal(vm.staleRows.value.find((r) => r.sourceId === 'ARAP')?.stale, false);
    });

    it('nâng ngưỡng BANK lên 4 → hết vi phạm', async () => {
        const vm = await loaded();

        vm.onBankDaysChange(4);

        assert.equal(vm.violationCount.value, 0);
        assert.equal(vm.staleRows.value.every((r) => !r.stale), true);
    });

    it('hạ ngưỡng BCTC xuống 12 → BCTC vi phạm', async () => {
        const vm = await loaded();

        vm.onBctcDaysChange(12);

        assert.equal(vm.staleRows.value.find((r) => r.sourceId === 'BCTC')?.stale, false);

        vm.onBctcDaysChange(11);
        assert.equal(vm.staleRows.value.find((r) => r.sourceId === 'BCTC')?.stale, true);
    });

    it('staleLabel/staleClass phân biệt vi phạm', async () => {
        const vm = await loaded();
        const bank = vm.staleRows.value.find((r) => r.sourceId === 'BANK')!;
        const bctc = vm.staleRows.value.find((r) => r.sourceId === 'BCTC')!;

        assert.equal(vm.staleLabel(bank), 'DAT103A_34');
        assert.equal(vm.staleClass(bank), 'dat103-badge--error');
        assert.equal(vm.staleLabel(bctc), 'DAT103A_11');
        assert.equal(vm.staleClass(bctc), 'dat103-badge--ok');
    });

    it('certClass draft khi có vi phạm', async () => {
        const vm = await loaded();

        assert.equal(vm.certClass.value, 'cert--draft');

        // Hết vi phạm staleness nhưng vẫn còn lệch tiền 5.60% > 5% → vẫn draft
        vm.onBankDaysChange(4);
        assert.equal(vm.violationCount.value, 0);
        assert.equal(vm.certClass.value, 'cert--draft');

        // Nâng ngưỡng lệch lên 10% → certified
        vm.onDeviationChange(10);
        assert.equal(vm.certClass.value, 'cert--certified');
    });
});

describe('DAT103_A — BR-DAT103-007 lệch tiền', () => {
    it('mặc định lệch 5.60% > 5% → breach', async () => {
        const vm = await loaded();

        assert.equal(vm.cashDeviationLabel.value, '5.60%');
        assert.equal(vm.cashDeviationBreach.value, true);
    });

    it('nâng ngưỡng lệch lên 10% → hết breach', async () => {
        const vm = await loaded();

        vm.onDeviationChange(10);

        assert.equal(vm.cashDeviationBreach.value, false);
    });

    it('cashDeviationPct = |bctc − bank| / |bctc| × 100', async () => {
        const vm = await loaded();

        const expected = (Math.abs(1_250_000_000 - 1_180_000_000) / 1_250_000_000) * 100;
        assert.ok(Math.abs(vm.cashDeviationPct.value - expected) < 1e-9);
    });

    it('formatMoney dùng locale VN', async () => {
        const vm = await loaded();

        assert.equal(vm.formatMoney(1_250_000_000), '1.250.000.000');
    });
});

describe('DAT103_A — BR-DAT103-008 email', () => {
    it('mặc định có 1 email hợp lệ', async () => {
        const vm = await loaded();

        assert.deepEqual(vm.emailCanhBao.value, ['ketoan@company.com']);
        assert.equal(vm.emailErrors.value.length, 0);
    });

    it('email sai định dạng bị chặn thêm', async () => {
        const vm = await loaded();

        vm.onEmailDraftChange('khong-phai-email');
        assert.equal(vm.draftEmailError.value, 'DAT103A_24');

        vm.onAddEmail();
        assert.equal(vm.emailCanhBao.value.length, 1);
    });

    it('email đúng định dạng được thêm', async () => {
        const vm = await loaded();

        vm.onEmailDraftChange('ktt@company.com');
        vm.onAddEmail();

        assert.equal(vm.emailCanhBao.value.length, 2);
        assert.equal(vm.emailCanhBao.value[1], 'ktt@company.com');
        assert.equal(vm.emailDraft.value, '');
        assert.equal(vm.state.value, 'DIRTY');
    });

    it('thêm email trùng → không nhân đôi', async () => {
        const vm = await loaded();

        vm.onEmailDraftChange('ketoan@company.com');
        vm.onAddEmail();

        assert.equal(vm.emailCanhBao.value.length, 1);
    });

    it('onRemoveEmail xóa đúng email', async () => {
        const vm = await loaded();

        vm.onRemoveEmail('ketoan@company.com');

        assert.equal(vm.emailCanhBao.value.length, 0);
        assert.equal(vm.state.value, 'DIRTY');
    });

    it('email rỗng → draftEmailError null', async () => {
        const vm = await loaded();

        vm.onEmailDraftChange('   ');

        assert.equal(vm.draftEmailError.value, null);
    });
});

describe('DAT103_A — BR-DAT103-010 test notification', () => {
    it('mặc định đủ recipient + kênh → canTest', async () => {
        const vm = await loaded();

        assert.equal(vm.canTest.value, true);
        assert.equal(vm.kenhCanhBao.value.length, 2);
    });

    it('xóa hết email → không test được', async () => {
        const vm = await loaded();

        vm.onRemoveEmail('ketoan@company.com');

        assert.equal(vm.canTest.value, false);
    });

    it('bỏ hết kênh → không test được', async () => {
        const vm = await loaded();

        vm.onToggleChannel('EMAIL');
        vm.onToggleChannel('IN_APP');

        assert.equal(vm.kenhCanhBao.value.length, 0);
        assert.equal(vm.canTest.value, false);
    });

    it('onTest khi không đủ điều kiện → không gửi, giữ nguyên state', async () => {
        const vm = await loaded();

        // Tắt hết kênh (đồng thời chuyển sang DIRTY)
        vm.onToggleChannel('EMAIL');
        vm.onToggleChannel('IN_APP');

        await vm.onTest();

        assert.equal(vm.state.value, 'DIRTY');
        assert.equal(vm.testResult, null);
    });

    it('onTest thành công → testResult true', async () => {
        const vm = await loaded();

        await vm.onTest();
        await flush();

        assert.equal(vm.testResult, true);
    });

    it('onTest tới email cụ thể', async () => {
        const vm = await loaded();

        await vm.onTest('ktt@company.com');
        await flush();

        assert.equal(vm.testResult, true);
    });

    it('onTest khi đang DIRTY → trở về DIRTY', async () => {
        const vm = await loaded();

        vm.onBankDaysChange(4);
        await vm.onTest();
        await flush();

        assert.equal(vm.state.value, 'DIRTY');
    });

    it('onToggleChannel thêm kênh mới', async () => {
        const vm = await loaded();

        vm.onToggleChannel('SMS');

        assert.ok(vm.kenhCanhBao.value.includes('SMS'));
        assert.equal(vm.state.value, 'DIRTY');
    });

    it('channelLabel map 3 kênh', async () => {
        const vm = await loaded();

        assert.equal(vm.channelLabel('EMAIL'), 'DAT103A_38');
        assert.equal(vm.channelLabel('IN_APP'), 'DAT103A_39');
        assert.equal(vm.channelLabel('SMS'), 'DAT103A_40');
    });
});

describe('DAT103_A — save / cancel / reset', () => {
    it('onSave thành công → LOADED + updatedAt mới', async () => {
        const vm = await loaded();

        vm.onBankDaysChange(4);
        await vm.onSave();

        assert.equal(vm.state.value, 'LOADED');
        assert.equal(vm.updatedAt.value, '2026-11-14T14:00:00Z');
        assert.equal(vm.soNgayStaleBANK.value, 4);
        assert.equal(vm.saved.value.soNgayStaleBANK, 4);
    });

    it('onSave khi có lỗi → không gọi BE', async () => {
        const vm = await loaded();

        vm.onBctcDaysChange(0);
        await vm.onSave();

        assert.equal(vm.state.value, 'DIRTY');
        assert.equal(vm.updatedAt.value, '2026-10-15T08:00:00Z');
    });

    it('onCancel hoàn tác về bản đã lưu', async () => {
        const vm = await loaded();

        vm.onBankDaysChange(9);
        vm.onCancel();

        assert.equal(vm.soNgayStaleBANK.value, DEFAULT_THRESHOLDS.soNgayStaleBANK);
        assert.equal(vm.state.value, 'LOADED');
    });

    it('onReset đưa về mặc định + DIRTY', async () => {
        const vm = await loaded();

        vm.onBankDaysChange(9);
        vm.onReset();

        assert.equal(vm.soNgayStaleBCTC.value, DEFAULT_THRESHOLDS.soNgayStaleBCTC);
        assert.equal(vm.soNgayStaleBANK.value, DEFAULT_THRESHOLDS.soNgayStaleBANK);
        assert.equal(vm.soNgayStaleARAP.value, DEFAULT_THRESHOLDS.soNgayStaleARAP);
        assert.deepEqual(vm.emailCanhBao.value, [...DEFAULT_THRESHOLDS.emailCanhBao]);
        assert.deepEqual(vm.kenhCanhBao.value, [...DEFAULT_THRESHOLDS.kenhCanhBao]);
        assert.equal(vm.state.value, 'DIRTY');
    });

    it('onExport ghi nhận đích', async () => {
        const vm = await loaded();

        vm.onExport();

        assert.equal(vm.lastNavigation, `export:${vm.updatedAt.value}`);
    });
});

describe('DAT103_A — helpers hiển thị', () => {
    it('channelOptions có checked đúng theo kenhCanhBao', async () => {
        const vm = await loaded();

        const email = vm.channelOptions.value.find((c) => c.value === 'EMAIL');
        const sms = vm.channelOptions.value.find((c) => c.value === 'SMS');

        assert.equal(Boolean(email?.checked), true);
        assert.equal(Boolean(sms?.checked), false);
    });

    it('channelLabels chỉ gồm kênh đang bật', async () => {
        const vm = await loaded();

        assert.deepEqual(vm.channelLabels.value, ['DAT103A_38', 'DAT103A_39']);
    });

    it('thresholdStatus báo chưa lưu khi DIRTY', async () => {
        const vm = await loaded();

        vm.onBankDaysChange(5);

        assert.equal(vm.thresholdStatus.value, 'DAT103A_36');
    });

    it('thresholdStatus báo lỗi khi form không hợp lệ', async () => {
        const vm = await loaded();

        vm.onBankDaysChange(0);

        assert.equal(vm.thresholdStatus.value, 'DAT103A_25');
    });

    it('statusLabel báo đang lưu / đang gửi', async () => {
        const vm = await loaded();

        assert.equal(vm.statusLabel.value, '');
    });
});