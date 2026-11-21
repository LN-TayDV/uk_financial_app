/**
 * SET001_A — test ViewModel không DOM.
 * Scope: lifecycle, load từ BE (auth/me + sys/locale), tab, validation, save/cancel.
 *
 * BE gọi qua `fetch()` — test stub global fetch để không cần Django chạy.
 */
import assert from 'node:assert/strict';
import {afterEach, beforeEach, describe, it} from 'node:test';

import {runScreenModelLifecycle} from '@common/screen';
import {setDialogService} from 'nts.uk.vue.web';

import {DEFAULT_NOTIFICATIONS, DEFAULT_PREFERENCES, Set001A, TABS} from './set001.a.vm';

setDialogService({
    info: async () => {},
    caution: async () => {},
    error: async () => {},
    alertError: async () => {},
    confirm: async () => true,
});

const realSetTimeout = globalThis.setTimeout;
const realFetch = globalThis.fetch;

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
        if (url.endsWith('/auth/me')) {
            return jsonResponse({
                authenticated: true,
                username: 'demo',
                employeeCode: 'NV001',
            });
        }
        if (url.endsWith('/sys/locale')) {
            return jsonResponse({
                data: {language: 'vi', dateFormat: 'dd/MM/yyyy'},
            });
        }
        return jsonResponse({});
    });
});

afterEach(() => {
    globalThis.setTimeout = realSetTimeout;
    globalThis.fetch = realFetch;
});

async function loaded(): Promise<Set001A> {
    const vm = new Set001A();
    await vm.mount();
    await new Promise((r) => realSetTimeout(r, 60));
    return vm;
}

describe('SET001_A — lifecycle', () => {
    it('init/destroy không throw', async () => {
        const vm = new Set001A();
        const log = await runScreenModelLifecycle(vm, {phases: ['init', 'destroy']});

        assert.deepEqual(log, ['init', 'destroy']);
    });

    it('mount nạp auth/me + sys/locale → LOADED', async () => {
        const vm = await loaded();

        assert.equal(vm.state.value, 'LOADED');
        assert.equal(vm.isDirty.value, false);
        assert.equal(vm.hasErrors.value, false);
    });

    it('ghép profile từ auth/me, preferences từ sys/locale', async () => {
        const vm = await loaded();

        assert.equal(vm.profile.name, 'NV001', 'ưu tiên employeeCode');
        assert.equal(vm.preferences.language, 'vi');
        assert.equal(vm.preferences.dateFormat, 'dd/MM/yyyy');
        assert.deepEqual({...vm.notifications}, DEFAULT_NOTIFICATIONS);
    });

    it('BE lỗi → ERROR + activeError', async () => {
        installFetch(() => new Response('boom', {status: 500}));

        const vm = await loaded();

        assert.equal(vm.state.value, 'ERROR');
        assert.ok(vm.activeError.value);
    });
});

describe('SET001_A — tabs', () => {
    it('mặc định mở tab profile', async () => {
        const vm = await loaded();

        assert.equal(vm.activeTab.value, 'profile');
        assert.equal(vm.isTabActive('profile'), true);
        assert.equal(vm.activeTabTitle.value, 'SET001A_29');
    });

    it('đổi tab không set dirty', async () => {
        const vm = await loaded();

        vm.setTab('security');

        assert.equal(vm.activeTab.value, 'security');
        assert.equal(vm.activeTabTitle.value, 'SET001A_36');
        assert.equal(vm.isDirty.value, false);
    });

    it('TABS đủ 4 tab, id và labelKey khớp', async () => {
        const vm = await loaded();

        assert.deepEqual(
            vm.tabs.map((t) => t.id),
            ['profile', 'preferences', 'notifications', 'security'],
        );
        assert.equal(TABS.length, 4);
        assert.ok(TABS.every((t) => t.labelKey.startsWith('SET001A_')));
    });
});

describe('SET001_A — validation', () => {
    it('dữ liệu BE hợp lệ → không lỗi', async () => {
        const vm = await loaded();
        vm.profile.email = 'a@b.com';

        assert.deepEqual(vm.validate(), {});
    });

    it('name rỗng → lỗi', async () => {
        const vm = await loaded();
        vm.profile.name = '  ';
        vm.onFieldChange();

        assert.ok(vm.errorFor('name'));
    });

    it('email sai định dạng → lỗi', async () => {
        const vm = await loaded();
        vm.profile.email = 'khong-phai-email';
        vm.onFieldChange();

        assert.ok(vm.errorFor('email'));
    });

    it('email đúng định dạng → không lỗi', async () => {
        const vm = await loaded();
        vm.profile.email = 'nguyenvana@company.com';
        vm.onFieldChange();

        assert.equal(vm.errorFor('email'), undefined);
    });
});

describe('SET001_A — field change', () => {
    it('combo box giá trị lạ → về mặc định', async () => {
        const vm = await loaded();

        vm.onThemeChange('neon');
        assert.equal(vm.preferences.theme, 'light');

        vm.onLanguageChange('fr');
        assert.equal(vm.preferences.language, 'vi');

        vm.onTimezoneChange(null);
        assert.equal(vm.preferences.timezone, DEFAULT_PREFERENCES.timezone);
    });

    it('combo box giá trị hợp lệ → nhận đúng', async () => {
        const vm = await loaded();

        vm.onThemeChange('dark');
        vm.onLanguageChange('en');

        assert.equal(vm.preferences.theme, 'dark');
        assert.equal(vm.preferences.language, 'en');
        assert.equal(vm.isDirty.value, true);
    });

    it('checkbox chỉ nhận true', async () => {
        const vm = await loaded();

        vm.onToggleNotification('smsEnabled', 'yes');
        assert.equal(vm.notifications.smsEnabled, false);

        vm.onToggleNotification('smsEnabled', true);
        assert.equal(vm.notifications.smsEnabled, true);
    });
});

describe('SET001_A — save / cancel', () => {
    it('có lỗi → không gọi PUT', async () => {
        let putCalled = false;
        installFetch((url, init) => {
            if (init?.method === 'PUT') {
                putCalled = true;
                return jsonResponse({});
            }
            if (url.endsWith('/auth/me')) {
                return jsonResponse({username: 'demo', employeeCode: 'NV001'});
            }
            return jsonResponse({data: {language: 'vi', dateFormat: 'dd/MM/yyyy'}});
        });

        const vm = await loaded();
        vm.profile.name = '';
        vm.onFieldChange();

        await vm.onSave();

        assert.equal(putCalled, false);
        assert.equal(vm.state.value, 'ERROR');
    });

    it('hợp lệ → PUT /sys/locale, reset dirty', async () => {
        const calls: Array<{url: string; method?: string; body?: string}> = [];
        installFetch((url, init) => {
            calls.push({url, method: init?.method, body: init?.body as string | undefined});
            if (url.endsWith('/auth/me')) {
                return jsonResponse({username: 'demo', employeeCode: 'NV001'});
            }
            return jsonResponse({data: {language: 'vi', dateFormat: 'dd/MM/yyyy'}});
        });

        const vm = await loaded();
        // `auth/me` không trả email → phải nhập để qua validation.
        vm.profile.email = 'nguyenvana@company.com';
        vm.profile.name = 'Nguyễn Văn B';
        vm.onLanguageChange('en');
        vm.onFieldChange();

        await vm.onSave();

        const put = calls.find((c) => c.method === 'PUT');
        assert.ok(put, 'phải gọi PUT');
        assert.match(put!.url, /\/sys\/locale$/);
        assert.match(put!.body ?? '', /"language":"en"/);

        assert.equal(vm.isDirty.value, false);
        assert.equal(vm.state.value, 'SUCCESS');
    });

    it('cancel khôi phục toàn bộ 4 tab', async () => {
        const vm = await loaded();
        vm.profile.name = 'Đổi';
        vm.preferences.theme = 'dark';
        vm.notifications.smsEnabled = true;
        vm.security.sessionTimeout = 60;
        vm.onFieldChange();

        await vm.onCancel();

        assert.equal(vm.profile.name, 'NV001');
        assert.equal(vm.preferences.theme, DEFAULT_PREFERENCES.theme);
        assert.deepEqual({...vm.notifications}, DEFAULT_NOTIFICATIONS);
        assert.equal(vm.security.sessionTimeout, 3600);
        assert.equal(vm.isDirty.value, false);
    });
});
