/**
 * SYS101_A — test ViewModel không DOM.
 * Scope: lifecycle, validation BR-SYS101-01/04/06/07, state machine, dirty/cancel.
 */
import assert from 'node:assert/strict';
import {afterEach, describe, it} from 'node:test';

import {runScreenModelLifecycle} from '@common/screen';
import {setDialogService} from 'nts.uk.vue.web';

import {Sys101A, SYS101_MSG} from './sys101.a.vm';

/**
 * Stub fetch.
 * `ok` — BE trả 200/500.
 * `putBody` — khi PUT, BE `putFixtureData()` thay thế toàn bộ `data` bằng payload;
 *   mặc định mô phỏng đúng hành vi đó (response chứa chính payload đã gửi lên).
 */
function stubFetch(profile: Record<string, unknown>, ok = true, putBody?: unknown): void {
    (globalThis as {fetch: unknown}).fetch = async (_url: string, init?: {method?: string}) => {
        const method = init?.method ?? 'GET';
        const body = method === 'PUT' ? (putBody ?? profile) : profile;
        return {
            ok,
            status: ok ? 200 : 500,
            statusText: ok ? 'OK' : 'ERR',
            text: async () => JSON.stringify({enterprise: body}),
        } as unknown as Response;
    };
}

const PROFILE = {
    name: 'Công ty TNHH Demo ABC',
    taxId: '0123456789',
    address: '123 Nguyễn Huệ, Q.1, TP.HCM',
    industryCode: '6201',
    industryLabel: 'Lập trình máy vi tính',
    entityType: 'SME',
    bctcCircular: 'TT99',
    fiscalYearStartMonth: 1,
};

/** Form rỗng — dùng cho response PUT khi BE replace toàn bộ data. */
const EMPTY_PROFILE = {
    name: '',
    taxId: '',
    address: '',
    industryCode: '',
    industryLabel: '',
    entityType: '',
    bctcCircular: '',
    fiscalYearStartMonth: 1,
};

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

describe('SYS101_A — lifecycle', () => {
    it('init/mount/unmounted/destroy không throw', async () => {
        stubFetch(PROFILE);
        const vm = new Sys101A();
        const log = await runScreenModelLifecycle(vm, {phases: ['init', 'destroy']});
        assert.deepEqual(log, ['init', 'destroy']);
    });
});

describe('SYS101_A — load', () => {
    it('mount nạp profile từ BE → state LOADED, form khớp contract', async () => {
        stubFetch(PROFILE);
        const vm = new Sys101A();
        await vm.mount();
        await new Promise((r) => setTimeout(r, 0));

        assert.equal(vm.state.value, 'LOADED');
        assert.equal(vm.form.taxId, '0123456789');
        assert.equal(vm.form.bctcCircular, 'TT99');
        assert.equal(vm.hasChanges.value, false);
    });

    it('BE lỗi → state ERROR, không bịa dữ liệu', async () => {
        stubFetch(PROFILE, false);
        const vm = new Sys101A();
        await vm.mount();
        await new Promise((r) => setTimeout(r, 0));

        assert.equal(vm.state.value, 'ERROR');
        assert.equal(vm.loadError.value, SYS101_MSG.error);
        assert.equal(vm.form.name, '');
    });
});

describe('SYS101_A — BR-SYS101 validation', () => {
    it('BR-SYS101-04 — tên pháp lý bắt buộc, tối đa 200 ký tự', () => {
        const vm = new Sys101A();
        vm.form.name = '';
        assert.equal(vm.validate().name, SYS101_MSG.errName);

        vm.form.name = 'x'.repeat(201);
        assert.equal(vm.validate().name, SYS101_MSG.errName);

        vm.form.name = 'Công ty ABC';
        assert.equal(vm.validate().name, undefined);
    });

    it('BR-SYS101-01 — MST phải 10 hoặc 13 chữ số', () => {
        const vm = new Sys101A();
        vm.form.name = 'Công ty ABC';

        vm.form.taxId = '123';
        assert.equal(vm.validate().taxId, SYS101_MSG.errTaxId);

        vm.form.taxId = '0123456789';
        assert.equal(vm.validate().taxId, undefined);

        vm.form.taxId = '0123456789012';
        assert.equal(vm.validate().taxId, undefined);

        vm.form.taxId = '0123456789012X';
        assert.equal(vm.validate().taxId, SYS101_MSG.errTaxId);
    });

    it('BR-SYS101-06 — mã ngành 4 hoặc 5 chữ số nếu có', () => {
        const vm = new Sys101A();
        vm.form.name = 'Công ty ABC';
        vm.form.taxId = '0123456789';

        vm.form.industryCode = '';
        assert.equal(vm.validate().industryCode, undefined);

        vm.form.industryCode = '620';
        assert.equal(vm.validate().industryCode, SYS101_MSG.errIndustryCode);

        vm.form.industryCode = '6201';
        assert.equal(vm.validate().industryCode, undefined);
    });

    it('BR-SYS101-07 — tháng bắt đầu năm tài chính 1–12', () => {
        const vm = new Sys101A();
        vm.form.name = 'Công ty ABC';
        vm.form.taxId = '0123456789';

        vm.form.fiscalYearStartMonth = 0;
        assert.equal(vm.validate().fiscalYearStartMonth, SYS101_MSG.errFiscalMonth);

        vm.form.fiscalYearStartMonth = 13;
        assert.equal(vm.validate().fiscalYearStartMonth, SYS101_MSG.errFiscalMonth);

        vm.form.fiscalYearStartMonth = 12;
        assert.equal(vm.validate().fiscalYearStartMonth, undefined);
    });
});

describe('SYS101_A — dirty / cancel', () => {
    it('onFieldChange → DIRTY + hasChanges, canSave bật', async () => {
        stubFetch(PROFILE);
        const vm = new Sys101A();
        await vm.mount();
        await new Promise((r) => setTimeout(r, 0));

        assert.equal(vm.canSave.value, false);

        vm.form.name = 'Công ty Mới';
        vm.onFieldChange();

        assert.equal(vm.hasChanges.value, true);
        assert.equal(vm.state.value, 'DIRTY');
        assert.equal(vm.canSave.value, true);
    });

    it('onCancel → phục hồi giá trị đã lưu, sạch thay đổi', async () => {
        stubFetch(PROFILE);
        const vm = new Sys101A();
        await vm.mount();
        await new Promise((r) => setTimeout(r, 0));

        vm.form.name = 'Tạm thời';
        vm.onFieldChange();
        await vm.onCancel();

        assert.equal(vm.form.name, PROFILE.name);
        assert.equal(vm.hasChanges.value, false);
        assert.equal(vm.state.value, 'LOADED');
    });
});

describe('SYS101_A — BR-SYS101-02 đổi chế độ BCTC', () => {
    it('đổi Thông tư → confirm được chấp nhận → áp dụng giá trị mới', async () => {
        stubFetch(PROFILE);
        const vm = new Sys101A();
        await vm.mount();
        await new Promise((r) => setTimeout(r, 0));

        await vm.onCircularChange('TT200');
        assert.equal(vm.form.bctcCircular, 'TT200');
        assert.equal(vm.circularConfirmOpen.value, false);
    });

    it('đổi Thông tư → confirm bị huỷ → giữ giá trị cũ', async () => {
        setDialogService({
            info: async () => {},
            caution: async () => {},
            error: async () => {},
            alertError: async () => {},
            confirm: async () => false,
        });
        stubFetch(PROFILE);
        const vm = new Sys101A();
        await vm.mount();
        await new Promise((r) => setTimeout(r, 0));

        await vm.onCircularChange('TT200');
        assert.equal(vm.form.bctcCircular, 'TT99');
    });
});

describe('SYS101_A — save', () => {
    it('validate fail → không gọi BE, state ERROR', async () => {
        const vm = new Sys101A();
        vm.form.name = '';
        vm.form.taxId = '';

        const ok = await vm.onSave();
        assert.equal(ok, false);
        assert.equal(vm.state.value, 'ERROR');
        assert.equal(vm.errors.name, SYS101_MSG.errName);
    });

    it('hợp lệ → PUT thành công, state SAVED, sạch thay đổi', async () => {
        stubFetch(PROFILE);
        const vm = new Sys101A();
        await vm.mount();
        await new Promise((r) => setTimeout(r, 0));

        vm.form.name = 'Công ty Cổ phần XYZ';
        vm.onFieldChange();

        const ok = await vm.onSave();
        assert.equal(ok, true);
        assert.equal(vm.state.value, 'SAVED');
        assert.equal(vm.hasChanges.value, false);
    });

    it('BE replace toàn bộ data → VM giữ giá trị đã nhập (không mất field)', async () => {
        // `putFixtureData()` thay thế cả `data` bằng payload (DOMAIN_GAP-01), nên response
        // không chứa field vừa nhập. VM phải giữ giá trị đang có, không lấy lại từ response.
        const vm = new Sys101A();
        // GET → profile gốc; PUT → trả payload rỗng (BE đã replace, không echo lại field).
        stubFetch(PROFILE, true, {
            ...EMPTY_PROFILE,
            name: '',
            taxId: '',
        });
        vm.form.name = 'Công ty Cổ phần XYZ';
        vm.form.taxId = '0123456789';
        vm.form.bctcCircular = 'TT99';
        vm.form.fiscalYearStartMonth = 3;
        vm.onFieldChange();

        const ok = await vm.onSave();
        assert.equal(ok, true);
        assert.equal(vm.form.name, 'Công ty Cổ phần XYZ');
    });
});