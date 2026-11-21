/**
 * SET001_C — test ViewModel không DOM.
 * Scope: lifecycle, load, toggle theo nhóm, BR-SET001C-01 (smsOtp luôn bật),
 * restore defaults, retry.
 */
import assert from 'node:assert/strict';
import {afterEach, describe, it} from 'node:test';

import {runScreenModelLifecycle} from '@common/screen';
import {setDialogService} from 'nts.uk.vue.web';

import {
    DEFAULT_PREFS,
    EMAIL_KEYS,
    PUSH_KEYS,
    Set001C,
    SMS_KEYS,
    TOGGLE_DESC_KEY,
    TOGGLE_LABEL_KEY,
} from './set001.c.vm';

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

const flush = () => new Promise((r) => realSetTimeout(r, 500));

async function loaded(): Promise<Set001C> {
    const vm = new Set001C();
    vm.mount();
    await flush();
    return vm;
}

describe('SET001_C — lifecycle', () => {
    it('init/destroy không throw', async () => {
        const vm = new Set001C();
        const log = await runScreenModelLifecycle(vm, {phases: ['init', 'destroy']});

        assert.deepEqual(log, ['init', 'destroy']);
    });

    it('mount nạp prefs → LOADED', async () => {
        const vm = await loaded();

        assert.equal(vm.state.value, 'LOADED');
        assert.equal(vm.isLoading.value, false);
        assert.equal(vm.isError.value, false);
        assert.ok(vm.prefs.value);
    });

    it('tất cả 11 toggle được sinh đủ 3 nhóm', async () => {
        const vm = await loaded();

        assert.equal(vm.emailRows.value.length, EMAIL_KEYS.length);
        assert.equal(vm.pushRows.value.length, PUSH_KEYS.length);
        assert.equal(vm.smsRows.value.length, SMS_KEYS.length);
        assert.equal(
            vm.emailRows.value.length + vm.pushRows.value.length + vm.smsRows.value.length,
            11,
        );
    });

    it('mỗi row có nhãn + mô tả i18n', async () => {
        const vm = await loaded();
        const row = vm.emailRows.value[0];

        assert.ok(row.label);
        assert.ok(row.description);
        assert.match(TOGGLE_LABEL_KEY[row.key], /^SET001C_\d+$/);
        assert.match(TOGGLE_DESC_KEY[row.key], /^SET001C_\d+$/);
        assert.notEqual(TOGGLE_LABEL_KEY[row.key], TOGGLE_DESC_KEY[row.key]);
    });
});

describe('SET001_C — BR-SET001C-01 smsOtp', () => {
    it('smsOtp được đánh dấu disabled', async () => {
        const vm = await loaded();
        const smsOtpRow = vm.smsRows.value.find((r) => r.key === 'smsOtp');

        assert.ok(smsOtpRow);
        assert.equal(smsOtpRow.disabled, true);
        assert.equal(vm.isToggleDisabled('smsOtp'), true);
    });

    it('onToggle smsOtp=false bị bỏ qua, giá trị không đổi', async () => {
        const vm = await loaded();

        await vm.onToggle('smsOtp', false);

        assert.equal(vm.isEnabled('smsOtp'), true);
        assert.equal(vm.state.value, 'LOADED');
        assert.equal(vm.lastToggledKey.value, null);
    });

    it('smsSecurity vẫn tắt được', async () => {
        const vm = await loaded();
        assert.equal(vm.isEnabled('smsSecurity'), true);

        await vm.onToggle('smsSecurity', false);

        assert.equal(vm.isEnabled('smsSecurity'), false);
        assert.equal(vm.lastToggledKey.value, 'smsSecurity');
    });
});

describe('SET001_C — toggle', () => {
    it('bật emailPromotions (mặc định tắt)', async () => {
        const vm = await loaded();
        assert.equal(vm.isEnabled('emailPromotions'), false);

        await vm.onToggle('emailPromotions', true);

        assert.equal(vm.isEnabled('emailPromotions'), true);
        assert.equal(vm.state.value, 'LOADED');
        assert.equal(vm.lastToggledKey.value, 'emailPromotions');
    });

    it('tắt emailOrder (mặc định bật)', async () => {
        const vm = await loaded();
        assert.equal(vm.isEnabled('emailOrder'), true);

        await vm.onToggle('emailOrder', false);

        assert.equal(vm.isEnabled('emailOrder'), false);
    });

    it('giá trị không phải boolean → coi là false', async () => {
        const vm = await loaded();
        assert.equal(vm.isEnabled('pushOrder'), true);

        await vm.onToggle('pushOrder', 'yes');

        assert.equal(vm.isEnabled('pushOrder'), false);
    });

    it('toggle không ảnh hưởng toggle khác', async () => {
        const vm = await loaded();
        const before = {...DEFAULT_PREFS};

        await vm.onToggle('pushNews', true);

        assert.equal(vm.isEnabled('pushNews'), true);
        assert.equal(vm.isEnabled('emailWeeklyReport'), before.emailWeeklyReport);
        assert.equal(vm.isEnabled('smsOtp'), before.smsOtp);
    });

    it('enabledCount đếm đúng số toggle đang bật', async () => {
        const vm = await loaded();
        const expected = Object.values(DEFAULT_PREFS).filter(Boolean).length;

        assert.equal(vm.enabledCount.value, expected);
    });
});

describe('SET001_C — restore defaults', () => {
    it('khôi phục đúng DEFAULT_PREFS', async () => {
        const vm = await loaded();

        await vm.onToggle('emailOrder', false);
        await vm.onToggle('pushNews', true);
        assert.equal(vm.isEnabled('emailOrder'), false);

        await vm.onRestoreDefaults();

        for (const key of [...EMAIL_KEYS, ...PUSH_KEYS, ...SMS_KEYS]) {
            assert.equal(vm.isEnabled(key), DEFAULT_PREFS[key], `sai giá trị cho ${key}`);
        }
        assert.equal(vm.state.value, 'LOADED');
        assert.equal(vm.lastToggledKey.value, 'defaults');
    });
});

describe('SET001_C — retry', () => {
    it('onRetry nạp lại, kết thúc LOADED', async () => {
        const vm = await loaded();

        await vm.onRetry();

        assert.equal(vm.state.value, 'LOADED');
        assert.ok(vm.prefs.value);
    });
});