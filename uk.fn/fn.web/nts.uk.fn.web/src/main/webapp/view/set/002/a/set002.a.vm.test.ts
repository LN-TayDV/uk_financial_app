/**
 * SET002_A — test ViewModel không DOM.
 * Scope: lifecycle, load từ BE fixture, validation BR-SET002-01..04, save/cancel.
 *
 * BE gọi qua `fetch()` — test stub global fetch để không cần Django chạy.
 */
import assert from 'node:assert/strict';
import {afterEach, beforeEach, describe, it} from 'node:test';

import {runScreenModelLifecycle} from '@common/screen';
import {setDialogService} from 'nts.uk.vue.web';

import {Set002A} from './set002.a.vm';

setDialogService({
    info: async () => {},
    caution: async () => {},
    error: async () => {},
    alertError: async () => {},
    confirm: async () => true,
});

const realSetTimeout = globalThis.setTimeout;
const realFetch = globalThis.fetch;

/** Fixture tối giản khớp `sys-enterprise-profile.json` + `sys-locale.json`. */
function jsonResponse(payload: unknown): Response {
    return new Response(JSON.stringify(payload), {
        status: 200,
        headers: {'Content-Type': 'application/json'},
    });
}

function installFetch(handler: (url: string, init?: RequestInit) => Response): void {
    globalThis.fetch = (async (input: RequestInfo | URL, init?: RequestInit) =>
        handler(String(input), init)) as typeof fetch;
}

beforeEach(() => {
    installFetch((url) => {
        if (url.endsWith('/enterprise')) {
            return jsonResponse({
                data: {
                    enterprise: {name: 'Công ty TNHH Demo ABC', taxId: '0123456789'},
                },
            });
        }
        if (url.endsWith('/locale')) {
            return jsonResponse({
                data: {
                    dateFormat: 'dd/MM/yyyy',
                    currencyCode: 'VND',
                    numberFormat: '#.###',
                },
            });
        }
        return jsonResponse({});
    });
});

afterEach(() => {
    globalThis.setTimeout = realSetTimeout;
    globalThis.fetch = realFetch;
});

async function loaded(): Promise<Set002A> {
    const vm = new Set002A();
    await vm.mount();
    // `mount()` gọi `void loadData()` — chờ 2 fetch của `Promise.all` hoàn tất.
    await new Promise((r) => realSetTimeout(r, 60));
    return vm;
}

describe('SET002_A — lifecycle', () => {
    it('init/destroy không throw', async () => {
        const vm = new Set002A();
        const log = await runScreenModelLifecycle(vm, {phases: ['init', 'destroy']});

        assert.deepEqual(log, ['init', 'destroy']);
    });

    it('mount nạp enterprise + locale → LOADED', async () => {
        const vm = await loaded();

        assert.equal(vm.state.value, 'LOADED');
        assert.equal(vm.isDirty.value, false);
        assert.equal(vm.hasErrors.value, false);
    });

    it('ghép đúng field từ 2 nguồn BE', async () => {
        const vm = await loaded();

        assert.equal(vm.form.companyName, 'Công ty TNHH Demo ABC');
        assert.equal(vm.form.taxId, '0123456789');
        assert.equal(vm.form.baseCurrency, 'VND');
        assert.equal(vm.form.dateFormat, 'dd/MM/yyyy');
        assert.equal(vm.form.decimalPlaces, 3, 'numberFormat "#.###" → 3');
        assert.match(vm.form.fiscalYear, /^\d{4}$/);
    });

    it('BE lỗi → ERROR + activeError', async () => {
        installFetch(() => new Response('boom', {status: 500}));

        const vm = await loaded();

        assert.equal(vm.state.value, 'ERROR');
        assert.ok(vm.activeError.value);
    });
});

describe('SET002_A — validation', () => {
    it('dữ liệu BE hợp lệ → không lỗi', async () => {
        const vm = await loaded();
        assert.deepEqual(vm.validate(), {});
    });

    it('BR-SET002-01 — companyName rỗng → lỗi', async () => {
        const vm = await loaded();
        vm.form.companyName = '   ';

        assert.ok(vm.errorFor('companyName') ?? vm.validate().companyName);
    });

    it('BR-SET002-02 — taxId 9 chữ số → lỗi', async () => {
        const vm = await loaded();
        vm.form.taxId = '012345678';
        vm.onFieldChange();

        assert.ok(vm.errorFor('taxId'));
    });

    it('BR-SET002-02 — taxId 10 chữ số hợp lệ', async () => {
        const vm = await loaded();
        vm.form.taxId = '0123456789';
        vm.onFieldChange();

        assert.equal(vm.errorFor('taxId'), undefined);
    });

    it('BR-SET002-02 — taxId 13 chữ số hợp lệ', async () => {
        const vm = await loaded();
        vm.form.taxId = '0123456789012';
        vm.onFieldChange();

        assert.equal(vm.errorFor('taxId'), undefined);
    });

    it('BR-SET002-04 — fiscalYear không phải 4 chữ số → lỗi', async () => {
        const vm = await loaded();
        vm.form.fiscalYear = '24';
        vm.onFieldChange();

        assert.ok(vm.errorFor('fiscalYear'));
    });

    it('BR-SET002-03 — decimalPlaces ngoài 0..4 → lỗi', async () => {
        const vm = await loaded();

        vm.onDecimalPlacesChange('9');
        assert.ok(vm.errorFor('decimalPlaces'));

        vm.onDecimalPlacesChange('4');
        assert.equal(vm.errorFor('decimalPlaces'), undefined);
    });
});

describe('SET002_A — save / cancel', () => {
    it('có lỗi → không gọi PUT', async () => {
        let putCalled = false;
        installFetch((url, init) => {
            if (init?.method === 'PUT') {
                putCalled = true;
                return jsonResponse({});
            }
            return jsonResponse({data: {enterprise: {name: 'A', taxId: '0123456789'}}});
        });

        const vm = await loaded();
        vm.form.companyName = '';
        vm.onFieldChange();

        await vm.onSave();

        assert.equal(putCalled, false);
        assert.equal(vm.state.value, 'ERROR');
    });

    it('hợp lệ → PUT /enterprise, reset dirty', async () => {
        const calls: Array<{url: string; method?: string; body?: string}> = [];
        installFetch((url, init) => {
            calls.push({url, method: init?.method, body: init?.body as string | undefined});
            return jsonResponse({data: {enterprise: {name: 'A', taxId: '0123456789'}}});
        });

        const vm = await loaded();
        vm.form.companyName = 'Công ty Mới';
        vm.onFieldChange();

        await vm.onSave();

        const put = calls.find((c) => c.method === 'PUT');
        assert.ok(put, 'phải gọi PUT');
        assert.match(put!.url, /\/enterprise$/);
        assert.match(put!.body ?? '', /Công ty Mới/);

        assert.equal(vm.isDirty.value, false);
        assert.equal(vm.state.value, 'SUCCESS');
    });

    it('cancel khôi phục ảnh chụp', async () => {
        const vm = await loaded();
        vm.form.companyName = 'Tên khác';
        vm.onFieldChange();

        await vm.onCancel();

        assert.equal(vm.form.companyName, 'Công ty TNHH Demo ABC');
        assert.equal(vm.isDirty.value, false);
        assert.equal(vm.hasErrors.value, false);
    });
});