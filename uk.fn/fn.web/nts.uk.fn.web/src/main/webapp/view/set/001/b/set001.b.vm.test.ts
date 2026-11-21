/**
 * SET001_B — test ViewModel không DOM.
 * Scope: lifecycle, load, draft/hiệu lực field, validation BR-SET001B-01/02,
 * save / cancel / changeAvatar.
 */
import assert from 'node:assert/strict';
import {afterEach, describe, it} from 'node:test';

import {runScreenModelLifecycle} from '@common/screen';
import {setDialogService} from 'nts.uk.vue.web';

import {
    FULL_NAME_MAX,
    MOCK_PROFILE_ID,
    Set001B,
    USER_STATUS_LABEL,
} from './set001.b.vm';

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

const flush = () => new Promise((r) => realSetTimeout(r, 400));

async function loaded(): Promise<Set001B> {
    const vm = new Set001B();
    await vm.mount();
    await flush();
    return vm;
}

describe('SET001_B — lifecycle', () => {
    it('init/destroy không throw', async () => {
        const vm = new Set001B();
        const log = await runScreenModelLifecycle(vm, {phases: ['init', 'destroy']});

        assert.deepEqual(log, ['init', 'destroy']);
    });

    it('mount nạp hồ sơ → LOADED, không dirty', async () => {
        const vm = await loaded();

        assert.equal(vm.state.value, 'LOADED');
        assert.equal(vm.isDirty.value, false);
        assert.equal(vm.profile.value?.id, MOCK_PROFILE_ID);
    });

    it('nhãn dẫn xuất từ profile', async () => {
        const vm = await loaded();

        assert.equal(vm.statusLabel.value, USER_STATUS_LABEL.ACTIVE);
        assert.match(vm.joinDateLabel.value, /^\d{2}\/\d{2}\/\d{4}$/);
    });
});

describe('SET001_B — getField / setField', () => {
    it('chưa sửa → trả giá trị gốc', async () => {
        const vm = await loaded();

        assert.equal(vm.getField('fullName'), 'Nguyễn Văn A');
        assert.equal(vm.getField('phone'), '0901234567');
    });

    it('đã sửa → trả giá trị draft', async () => {
        const vm = await loaded();

        vm.setField('phone', '0999888777');

        assert.equal(vm.getField('phone'), '0999888777');
        assert.equal(vm.isDirty.value, true);
        assert.equal(vm.state.value, 'DIRTY');
    });

    it('setField field khác fullName không validate fullName', async () => {
        const vm = await loaded();

        vm.setField('address', 'Địa chỉ mới');

        assert.equal(vm.fullNameError.value, null);
    });

    it('đặt lại đúng giá trị gốc → hết dirty', async () => {
        const vm = await loaded();

        vm.setField('phone', '0999888777');
        assert.equal(vm.isDirty.value, true);

        vm.setField('phone', '0901234567');
        assert.equal(vm.isDirty.value, false);
    });
});

describe('SET001_B — validation fullName', () => {
    it('rỗng → BR-SET001B-01', async () => {
        const vm = await loaded();

        vm.setField('fullName', '   ');

        assert.ok(vm.fullNameError.value);
        assert.equal(vm.canSave.value, false);
    });

    it('1 ký tự → BR-SET001B-02', async () => {
        const vm = await loaded();

        vm.setField('fullName', 'A');

        assert.ok(vm.fullNameError.value);
    });

    it('đủ 2 ký tự → hợp lệ', async () => {
        const vm = await loaded();

        vm.setField('fullName', 'An');

        assert.equal(vm.fullNameError.value, null);
    });

    it(`vượt ${FULL_NAME_MAX} ký tự → BR-SET001B-02`, async () => {
        const vm = await loaded();

        vm.setField('fullName', 'A'.repeat(FULL_NAME_MAX + 1));

        assert.ok(vm.fullNameError.value);
    });
});

describe('SET001_B — save / cancel', () => {
    it('không dirty → không lưu', async () => {
        const vm = await loaded();
        const before = vm.profile.value?.updatedAt;

        await vm.onSave();

        assert.equal(vm.profile.value?.updatedAt, before);
        assert.equal(vm.state.value, 'LOADED');
    });

    it('có lỗi fullName → không lưu', async () => {
        const vm = await loaded();
        vm.setField('fullName', '');

        await vm.onSave();

        assert.equal(vm.state.value, 'DIRTY');
        assert.equal(vm.savedIndicator.value, false);
    });

    it('hợp lệ → lưu, reset draft, SAVED', async () => {
        const vm = await loaded();

        vm.setField('fullName', 'Nguyễn Văn B');
        vm.setField('phone', '0912345678');

        await vm.onSave();

        assert.equal(vm.state.value, 'SAVED');
        assert.equal(vm.savedIndicator.value, true);
        assert.equal(vm.isDirty.value, false);
        assert.equal(vm.profile.value?.fullName, 'Nguyễn Văn B');
        assert.equal(vm.profile.value?.phone, '0912345678');
        assert.equal(vm.getField('fullName'), 'Nguyễn Văn B');
    });

    it('cancel xóa draft, quay về giá trị gốc', async () => {
        const vm = await loaded();

        vm.setField('fullName', 'Tên Khác');
        vm.setField('address', 'Địa chỉ khác');

        await vm.onCancel();

        assert.equal(vm.getField('fullName'), 'Nguyễn Văn A');
        assert.equal(vm.getField('address'), '123 Nguyễn Huệ, Quận 1, TP.HCM');
        assert.equal(vm.isDirty.value, false);
        assert.equal(vm.state.value, 'LOADED');
    });
});

describe('SET001_B — avatar', () => {
    it('changeAvatar cập nhật URL, kết thúc LOADED', async () => {
        const vm = await loaded();
        const before = vm.profile.value?.avatarUrl;

        vm.changeAvatar();
        await new Promise((r) => realSetTimeout(r, 900));

        assert.notEqual(vm.profile.value?.avatarUrl, before);
        assert.match(vm.profile.value?.avatarUrl ?? '', /^https:\/\/cdn\.example\.com\/avatars\//);
        assert.equal(vm.state.value, 'LOADED');
    });

    it('removeAvatar đặt undefined và chuyển DIRTY', async () => {
        const vm = await loaded();

        vm.removeAvatar();

        assert.equal(vm.profile.value?.avatarUrl, undefined);
        assert.equal(vm.state.value, 'DIRTY');
    });
});

describe('SET001_B — formatDate', () => {
    it('ISO → dd/MM/yyyy', () => {
        const vm = new Set001B();
        assert.equal(vm.formatDate('1990-01-01T00:00:00Z'), '01/01/1990');
    });

    it('chuỗi không phải ngày → giữ nguyên', () => {
        const vm = new Set001B();
        assert.equal(vm.formatDate('không-phải-ngày'), 'không-phải-ngày');
    });
});