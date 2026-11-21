/**
 * SYS106_A — test ViewModel + pure helpers không DOM.
 * Scope: parse/compose number format, preview, BR-SYS106-01/04/12, save/cancel.
 */
import assert from 'node:assert/strict';
import {afterEach, describe, it} from 'node:test';

import {runScreenModelLifecycle} from '@common/screen';
import {setDialogService} from 'nts.uk.vue.web';

import {
    Sys106A,
    SYS106_MSG,
    composeNumberFormat,
    formatDate,
    formatNumber,
    parseNumberFormat,
} from './sys106.a.vm';

const FIXTURE = {
    sourceClass: 'D',
    locale: 'vi-VN',
    language: 'Tiếng Việt',
    dateFormat: 'dd/MM/yyyy',
    numberFormat: '#.###',
    currencySymbol: '₫',
    currencyCode: 'VND',
};

function stubFetch(body: Record<string, unknown>, ok = true): void {
    (globalThis as {fetch: unknown}).fetch = async () =>
        ({
            ok,
            status: ok ? 200 : 500,
            statusText: ok ? 'OK' : 'ERR',
            text: async () => JSON.stringify(body),
        }) as unknown as Response;
}

setDialogService({
    info: async () => {},
    caution: async () => {},
    error: async () => {},
    alertError: async () => {},
    confirm: async () => true,
});

const realFetch = globalThis.fetch;
afterEach(() => {
    globalThis.fetch = realFetch;
});

const flush = () => new Promise((r) => setTimeout(r, 0));

async function loaded(body: Record<string, unknown> = FIXTURE): Promise<Sys106A> {
    stubFetch(body);
    const vm = new Sys106A();
    await vm.mount();
    await flush();
    return vm;
}

describe('SYS106_A — lifecycle', () => {
    it('init/mount/unmounted/destroy không throw', async () => {
        stubFetch(FIXTURE);
        const vm = new Sys106A();
        const log = await runScreenModelLifecycle(vm, {phases: ['init', 'destroy']});
        assert.deepEqual(log, ['init', 'destroy']);
    });
});

describe('parseNumberFormat — DOMAIN_GAP-12', () => {
    it('pattern #.### → phân nghìn ".", thập phân mặc định ","', () => {
        const parsed = parseNumberFormat('#.###');
        assert.equal(parsed.thousands, '.');
        assert.equal(parsed.decimal, ',');
        assert.equal(parsed.hasDecimalPart, false);
    });

    it('pattern #,###.## → theo VỊ TRÍ: phẩy phân nghìn, chấm thập phân', () => {
        const parsed = parseNumberFormat('#,###.##');
        assert.equal(parsed.thousands, ',');
        assert.equal(parsed.decimal, '.');
        assert.equal(parsed.hasDecimalPart, true);
    });

    it('pattern #.###,## → chấm phân nghìn, phẩy thập phân', () => {
        const parsed = parseNumberFormat('#.###,##');
        assert.equal(parsed.thousands, '.');
        assert.equal(parsed.decimal, ',');
        assert.equal(parsed.hasDecimalPart, true);
    });

    it('pattern không có dấu phân cách → mặc định . và ,', () => {
        const parsed = parseNumberFormat('####');
        assert.equal(parsed.thousands, '.');
        assert.equal(parsed.decimal, ',');
        assert.equal(parsed.hasDecimalPart, false);
    });
});

describe('composeNumberFormat — DOMAIN_GAP-12', () => {
    it('không thập phân → #.###', () => {
        assert.equal(composeNumberFormat('.', ',', false), '#.###');
    });

    it('có thập phân → #.###,##', () => {
        assert.equal(composeNumberFormat('.', ',', true), '#.###,##');
    });

    it('compose rồi parse lại cho ra cùng giá trị (round-trip)', () => {
        const pattern = composeNumberFormat('.', ',', true);
        const parsed = parseNumberFormat(pattern);
        assert.equal(parsed.thousands, '.');
        assert.equal(parsed.decimal, ',');
        assert.equal(parsed.hasDecimalPart, true);
    });
});

describe('formatNumber / formatDate — preview', () => {
    it('formatNumber nhóm nghìn', () => {
        assert.equal(formatNumber(1234567.89, '.', ',', false), '1.234.568');
    });

    it('formatNumber giữ thập phân', () => {
        assert.equal(formatNumber(1234567.89, '.', ',', true), '1.234.567,89');
    });

    it('formatDate dd/MM/yyyy', () => {
        assert.equal(formatDate('dd/MM/yyyy'), '20/10/2026');
    });
});

describe('SYS106_A — load', () => {
    it('mount nạp locale từ BE → LOADED', async () => {
        const vm = await loaded();

        assert.equal(vm.state.value, 'LOADED');
        assert.equal(vm.form.locale, 'vi-VN');
        assert.equal(vm.form.currencyCode, 'VND');
        assert.equal(vm.hasChanges.value, false);
    });

    it('tách numberFormat thành 3 control', async () => {
        const vm = await loaded();

        assert.equal(vm.thousandsSeparator.value, '.');
        assert.equal(vm.decimalSeparator.value, ',');
        assert.equal(vm.showDecimal.value, false);
    });

    it('BE lỗi → ERROR', async () => {
        const vm = await loaded();
        stubFetch(FIXTURE, false);
        await vm.loadData();
        await flush();

        assert.equal(vm.state.value, 'ERROR');
        assert.equal(vm.loadError.value, SYS106_MSG.error);
    });
});

describe('SYS106_A — BR-SYS106-01/12 locale', () => {
    it('vi-VN hợp lệ', async () => {
        const vm = await loaded();

        vm.form.locale = 'vi-VN';
        vm.onFieldChange();
        assert.equal(vm.errorFor('locale'), undefined);
    });

    it('vi-vn sai (quốc gia phải HOA) → lỗi', async () => {
        const vm = await loaded();

        vm.form.locale = 'vi-vn';
        vm.onFieldChange();
        assert.equal(vm.errorFor('locale'), SYS106_MSG.errLocale);
    });

    it('thiếu phần quốc gia → lỗi', async () => {
        const vm = await loaded();

        vm.form.locale = 'vi';
        vm.onFieldChange();
        assert.equal(vm.errorFor('locale'), SYS106_MSG.errLocale);
    });
});

describe('SYS106_A — BR-SYS106-04 dấu phân cách', () => {
    it('hai dấu giống nhau → lỗi', async () => {
        const vm = await loaded();

        vm.onDecimalChange('.');

        assert.equal(vm.errorFor('separators'), SYS106_MSG.errSeparators);
    });

    it('hai dấu khác nhau → sạch lỗi', async () => {
        const vm = await loaded();

        vm.onDecimalChange(',');

        assert.equal(vm.errorFor('separators'), undefined);
    });
});

describe('SYS106_A — currency + number format', () => {
    it('mã tiền tệ phải 3 chữ HOA', async () => {
        const vm = await loaded();

        vm.form.currencyCode = 'vnd';
        vm.onFieldChange();
        assert.equal(vm.errorFor('currencyCode'), SYS106_MSG.errCurrencyCode);

        vm.form.currencyCode = 'VND';
        vm.onFieldChange();
        assert.equal(vm.errorFor('currencyCode'), undefined);
    });

    it('ký hiệu tiền tệ không được rỗng', async () => {
        const vm = await loaded();

        vm.form.currencySymbol = '   ';
        vm.onFieldChange();
        assert.equal(vm.errorFor('currencySymbol'), SYS106_MSG.errSymbol);
    });

    it('pattern không chứa # → lỗi', async () => {
        const vm = await loaded();

        vm.form.numberFormat = 'abc';
        vm.onFieldChange();
        assert.equal(vm.errorFor('numberFormat'), SYS106_MSG.errNumberFormat);
    });
});

describe('SYS106_A — separator controls cập nhật pattern', () => {
    it('đổi dấu phân nghìn → pattern cập nhật + dirty', async () => {
        const vm = await loaded();

        vm.onThousandsChange(',');

        assert.equal(vm.form.numberFormat, '#,###');
        assert.equal(vm.hasChanges.value, true);
        assert.equal(vm.state.value, 'DIRTY');
    });

    it('bật phần thập phân → pattern có 2 dấu', async () => {
        const vm = await loaded();

        vm.onShowDecimalChange(true);

        assert.equal(vm.form.numberFormat, '#.###,##');
        assert.equal(vm.showDecimal.value, true);
    });
});

describe('SYS106_A — save / cancel', () => {
    it('hợp lệ → PUT thành công, SAVED, sạch thay đổi', async () => {
        const vm = await loaded();

        vm.form.currencySymbol = 'đ';
        vm.onFieldChange();
        const ok = await vm.onSave();

        assert.equal(ok, true);
        assert.equal(vm.state.value, 'SAVED');
        assert.equal(vm.hasChanges.value, false);
    });

    it('validate fail → không gọi BE, ERROR', async () => {
        const vm = await loaded();

        vm.form.locale = 'bad';
        vm.onFieldChange();
        vm.hasChanges.value = true;
        const ok = await vm.onSave();

        assert.equal(ok, false);
        assert.equal(vm.state.value, 'ERROR');
    });

    it('onCancel → phục hồi form + 3 control', async () => {
        const vm = await loaded();

        vm.onThousandsChange(',');
        vm.onShowDecimalChange(true);
        await vm.onCancel();

        assert.equal(vm.form.numberFormat, '#.###');
        assert.equal(vm.thousandsSeparator.value, '.');
        assert.equal(vm.showDecimal.value, false);
        assert.equal(vm.hasChanges.value, false);
        assert.equal(vm.state.value, 'LOADED');
    });
});