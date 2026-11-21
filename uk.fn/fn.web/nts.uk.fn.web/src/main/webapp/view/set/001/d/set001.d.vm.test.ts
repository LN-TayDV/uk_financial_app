/**
 * SET001_D — test ViewModel không DOM.
 * Scope: lifecycle, load, validation mật khẩu (BR-SET001D-01/02),
 * OTP (BR-SET001D-03), phiên đăng nhập (BR-SET001D-04/05).
 */
import assert from 'node:assert/strict';
import {afterEach, describe, it} from 'node:test';

import {runScreenModelLifecycle} from '@common/screen';
import {setDialogService} from 'nts.uk.vue.web';

import {
    MAX_SESSIONS,
    OTP_LENGTH,
    PASSWORD_MIN,
    Set001D,
} from './set001.d.vm';

setDialogService({
    info: async () => {},
    caution: async () => {},
    error: async () => {},
    alertError: async () => {},
    confirm: async () => true,
});

const realSetTimeout = globalThis.setTimeout;

afterEach(() => {
    globalThis.setTimeout = realSetTimeout;
});

const flush = () => new Promise((r) => realSetTimeout(r, 600));

async function loaded(): Promise<Set001D> {
    const vm = new Set001D();
    vm.mount();
    await flush();
    return vm;
}

const STRONG = 'Abcdef12';

describe('SET001_D — lifecycle', () => {
    it('init/destroy không throw', async () => {
        const vm = new Set001D();
        const log = await runScreenModelLifecycle(vm, {phases: ['init', 'destroy']});

        assert.deepEqual(log, ['init', 'destroy']);
    });

    it('mount nạp settings + sessions → LOADED', async () => {
        const vm = await loaded();

        assert.equal(vm.state.value, 'LOADED');
        assert.equal(vm.isLoading.value, false);
        assert.equal(vm.isError.value, false);
        assert.equal(vm.twoFactor.value.enabled, true);
        assert.ok(vm.sessions.value.length > 0);
    });

    it('exactly one current session', async () => {
        const vm = await loaded();

        assert.equal(vm.sessions.value.filter((s) => s.isCurrent).length, 1);
        assert.ok(vm.currentSession.value);
    });

    it('sessions không vượt MAX_SESSIONS', async () => {
        const vm = await loaded();

        assert.ok(vm.sessions.value.length <= MAX_SESSIONS);
        assert.equal(vm.sessionsFull.value, false);
    });
});

describe('SET001_D — BR-SET001D-01 độ mạnh mật khẩu', () => {
    it(`dưới ${PASSWORD_MIN} ký tự → yếu`, async () => {
        const vm = await loaded();

        vm.setField('newPassword', 'Ab1');

        assert.equal(vm.weakPassword.value, true);
        assert.equal(vm.canChangePassword.value, false);
    });

    it('thiếu chữ hoa → yếu', async () => {
        const vm = await loaded();

        vm.setField('newPassword', 'abcdef12');

        assert.equal(vm.weakPassword.value, true);
    });

    it('thiếu chữ thường → yếu', async () => {
        const vm = await loaded();

        vm.setField('newPassword', 'ABCDEF12');

        assert.equal(vm.weakPassword.value, true);
    });

    it('thiếu số → yếu', async () => {
        const vm = await loaded();

        vm.setField('newPassword', 'Abcdefgh');

        assert.equal(vm.weakPassword.value, true);
    });

    it('đủ điều kiện → mạnh', async () => {
        const vm = await loaded();

        vm.setField('newPassword', STRONG);

        assert.equal(vm.weakPassword.value, false);
    });

    it('rỗng → yếu', async () => {
        const vm = await loaded();

        vm.setField('newPassword', '');

        assert.equal(vm.weakPassword.value, true);
    });
});

describe('SET001_D — BR-SET001D-02 khớp mật khẩu', () => {
    it('confirm khác new → mismatch', async () => {
        const vm = await loaded();

        vm.setField('newPassword', STRONG);
        vm.setField('confirmPassword', 'Abcdef13');

        assert.equal(vm.passwordMismatch.value, true);
        assert.equal(vm.canChangePassword.value, false);
    });

    it('khớp nhau → hết mismatch', async () => {
        const vm = await loaded();

        vm.setField('newPassword', STRONG);
        vm.setField('confirmPassword', STRONG);

        assert.equal(vm.passwordMismatch.value, false);
    });

    it('chỉ nhập confirm → không tính mismatch', async () => {
        const vm = await loaded();

        vm.setField('confirmPassword', STRONG);

        assert.equal(vm.passwordMismatch.value, false);
    });

    it('thiếu mật khẩu hiện tại → không đổi được', async () => {
        const vm = await loaded();

        vm.setField('newPassword', STRONG);
        vm.setField('confirmPassword', STRONG);

        assert.equal(vm.canChangePassword.value, false);
    });
});

describe('SET001_D — đổi mật khẩu', () => {
    it('hợp lệ → PASSWORD_CHANGED, reset form', async () => {
        const vm = await loaded();

        vm.setField('currentPassword', 'OldPass1');
        vm.setField('newPassword', STRONG);
        vm.setField('confirmPassword', STRONG);

        await vm.onChangePassword();

        assert.equal(vm.password.value.currentPassword, '');
        assert.equal(vm.password.value.newPassword, '');
        assert.equal(vm.lastChangedPassword, STRONG);
        assert.ok(vm.successMessage.value);
    });

    it('BR-SET001D-05: đổi mật khẩu chỉ giữ phiên hiện tại', async () => {
        const vm = await loaded();
        const before = vm.sessions.value.length;
        assert.ok(before > 1);

        vm.setField('currentPassword', 'OldPass1');
        vm.setField('newPassword', STRONG);
        vm.setField('confirmPassword', STRONG);

        await vm.onChangePassword();

        assert.equal(vm.sessions.value.length, 1);
        assert.equal(vm.sessions.value[0].isCurrent, true);
    });

    it('không hợp lệ → không đổi, giữ nguyên form', async () => {
        const vm = await loaded();

        vm.setField('currentPassword', 'OldPass1');
        vm.setField('newPassword', 'weak');
        vm.setField('confirmPassword', 'weak');

        await vm.onChangePassword();

        assert.equal(vm.lastChangedPassword, '');
        assert.equal(vm.password.value.newPassword, 'weak');
    });

    it('setField chuyển sang PASSWORD_DIRTY', async () => {
        const vm = await loaded();

        vm.setField('currentPassword', 'x');

        assert.equal(vm.state.value, 'PASSWORD_DIRTY');
        assert.equal(vm.isPasswordDirty.value, true);
    });

    it('onCancelPassword xóa form, về LOADED', async () => {
        const vm = await loaded();

        vm.setField('currentPassword', 'x');
        vm.setField('newPassword', STRONG);

        vm.onCancelPassword();

        assert.equal(vm.password.value.currentPassword, '');
        assert.equal(vm.state.value, 'LOADED');
    });
});

describe('SET001_D — BR-SET001D-03 OTP', () => {
    it('OTP khác 6 chữ số → không hợp lệ', async () => {
        const vm = await loaded();

        vm.setOtp('12345');

        assert.equal(vm.otpInvalid.value, true);
        assert.equal(vm.canVerifyOtp.value, false);
    });

    it('OTP có chữ → không hợp lệ', async () => {
        const vm = await loaded();

        vm.setOtp('12ab56');

        assert.equal(vm.otpInvalid.value, true);
    });

    it('OTP đúng 6 chữ số → hợp lệ', async () => {
        const vm = await loaded();

        vm.setOtp('123456');

        assert.equal(vm.otpInvalid.value, false);
        assert.equal(vm.canVerifyOtp.value, true);
    });

    it('setOtp chỉ giữ chữ số, giới hạn OTP_LENGTH', async () => {
        const vm = await loaded();

        vm.setOtp('12-34-56-78');

        assert.equal(vm.otp.value, '123456');
        assert.equal(vm.otp.value.length, OTP_LENGTH);
    });

    it('gửi OTP ghi mốc thời gian, xóa mã cũ', async () => {
        const vm = await loaded();

        vm.setOtp('999999');
        await vm.onSendOtp();

        assert.equal(vm.otp.value, '');
        assert.notEqual(vm.otpSentAt.value, null);
        assert.equal(vm.lastOtpPurpose, 'ENABLE_2FA');
        assert.equal(vm.otpExpired.value, false);
    });

    it('xác thực OTP hợp lệ → bật 2FA', async () => {
        const vm = await loaded();

        await vm.onSendOtp();
        vm.setOtp('123456');
        await vm.onVerifyOtp();

        assert.equal(vm.twoFactor.value.enabled, true);
        assert.equal(vm.otp.value, '');
        assert.equal(vm.otpSentAt.value, null);
        assert.equal(vm.state.value, 'LOADED');
    });

    it('xác thực OTP sai → ERROR, không đổi trạng thái 2FA', async () => {
        const vm = await loaded();
        const before = {...vm.twoFactor.value};

        await vm.onSendOtp();
        vm.setOtp('000000');
        assert.equal(vm.canVerifyOtp.value, true);

        await vm.onVerifyOtp();

        assert.equal(vm.state.value, 'ERROR');
        assert.equal(vm.errorMessage.value, 'SET001D_23');
        assert.deepEqual(vm.twoFactor.value, before);
    });

    it('OTP sai định dạng → không gọi verify', async () => {
        const vm = await loaded();

        await vm.onSendOtp();
        vm.setOtp('12');
        await vm.onVerifyOtp();

        assert.equal(vm.state.value, 'LOADED');
    });

    it('OTP hết hạn sau OTP_TTL_MS', async () => {
        const vm = await loaded();

        vm.otpSentAt.value = Date.now() - (6 * 60 * 1000);
        vm.setOtp('123456');

        assert.equal(vm.otpExpired.value, true);
        assert.equal(vm.canVerifyOtp.value, false);
    });
});

describe('SET001_D — tắt 2FA', () => {
    it('thiếu mật khẩu hiện tại → không tắt được', async () => {
        const vm = await loaded();

        assert.equal(vm.canDisable2Fa.value, false);

        await vm.onDisable2Fa();

        assert.equal(vm.twoFactor.value.enabled, true);
    });

    it('có mật khẩu → tắt 2FA, xóa form', async () => {
        const vm = await loaded();

        vm.setField('currentPassword', 'OldPass1');
        assert.equal(vm.canDisable2Fa.value, true);

        await vm.onDisable2Fa();

        assert.equal(vm.twoFactor.value.enabled, false);
        assert.equal(vm.password.value.currentPassword, '');
        assert.equal(vm.state.value, 'LOADED');
    });
});

describe('SET001_D — BR-SET001D-04 thu hồi phiên', () => {
    it('không thu hồi được phiên hiện tại', async () => {
        const vm = await loaded();
        const current = vm.currentSession.value;
        assert.ok(current);

        assert.equal(vm.isSessionCurrent(current.id), true);
        assert.equal(vm.canRevoke(current.id), false);

        await vm.onRevokeSession(current.id);

        assert.equal(vm.sessions.value.some((s) => s.id === current.id), true);
        assert.equal(vm.errorMessage.value, 'SET001D_15');
    });

    it('thu hồi phiên khác → xóa khỏi danh sách', async () => {
        const vm = await loaded();
        const target = vm.otherSessions.value[0];
        assert.ok(target);

        await vm.onRevokeSession(target.id);

        assert.equal(vm.sessions.value.some((s) => s.id === target.id), false);
        assert.deepEqual(vm.revokedIds, [target.id]);
        assert.equal(vm.state.value, 'LOADED');
    });

    it('thu hồi tất cả → chỉ còn phiên hiện tại', async () => {
        const vm = await loaded();

        assert.equal(vm.canRevokeAll.value, true);

        await vm.onRevokeAllSessions();

        assert.equal(vm.sessions.value.length, 1);
        assert.equal(vm.sessions.value[0].isCurrent, true);
    });

    it('không còn phiên nào khác → canRevokeAll = false', async () => {
        const vm = await loaded();

        await vm.onRevokeAllSessions();

        assert.equal(vm.canRevokeAll.value, false);
    });
});

describe('SET001_D — format', () => {
    it('formatDate ISO → dd/MM/yy', async () => {
        const vm = await loaded();

        assert.match(vm.formatDate('2026-09-19T10:30:00Z'), /^\d{2}\/\d{2}\/\d{2}$/);
    });

    it('formatDate chuỗi sai → giữ nguyên', async () => {
        const vm = await loaded();

        assert.equal(vm.formatDate('không-phải-ngày'), 'không-phải-ngày');
    });

    it('formatTime ISO → HH:mm', async () => {
        const vm = await loaded();

        assert.match(vm.formatTime('2026-09-19T10:30:00Z'), /^\d{2}:\d{2}$/);
    });
});