/**
 * HOME001_A — test ViewModel không DOM (P4). Scope: lifecycle, state mock ban đầu (Operating Pulse
 * 4 thẻ tái tạo đúng số canonical từ CFO-01/CFO-02/CF-02/DATA-01, GOV-001 kỳ hiện tại) và hành động
 * chính `goTo` (điều hướng screenId hợp lệ vs no-op khi screenId undefined — module chưa bootstrap).
 */
import assert from 'node:assert/strict';
import {describe, it} from 'node:test';

import {runScreenModelLifecycle} from '@common/screen';
import {setDialogService} from 'nts.uk.vue.web';

import {Home001A} from './home001.a.vm';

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

describe('HOME001_A — Trung tâm điều hành & Radar rủi ro', () => {
    it('lifecycle init/mount/destroy không throw', async () => {
        const vm = new Home001A();
        const log = await runScreenModelLifecycle(vm);
        assert.deepEqual(log, ['init', 'mount', 'unmounted', 'destroy']);
    });

    it('state mock ban đầu — kỳ hiện tại GOV-001 = 2026-Q2, chứng thực Nháp', () => {
        const vm = new Home001A();
        assert.equal(vm.kyHienTai, '2026-Q2');
        assert.equal(vm.certStatus, 'Nháp');
        assert.equal(vm.certStatusTone.value, 'neutral');
    });

    it('Operating Pulse — ROE 18.5% (CFO-01), Z-Score 2.71 (CFO-02), sẵn sàng dữ liệu 63% (DATA-01)', () => {
        const vm = new Home001A();
        const roe = vm.pulseCards.value.find((c) => c.id === 'roe');
        assert.equal(roe?.value, '18.5%');
        assert.equal(roe?.targetScreenId, 'CFO001_A');

        const zscore = vm.pulseCards.value.find((c) => c.id === 'zscore');
        assert.equal(zscore?.value, '2.71');
        assert.equal(zscore?.targetScreenId, 'CFO002_A');

        const readiness = vm.pulseCards.value.find((c) => c.id === 'readiness');
        assert.equal(readiness?.value, '63%');
        assert.equal(readiness?.targetScreenId, 'DATA001_A');
    });

    it('notificationFeeds — 4 cột cố định (Công nợ/Dòng tiền/CFO/Dữ liệu), đọc thật từ notificationServiceState, không mảng giả lập', () => {
        const vm = new Home001A();
        const feeds = vm.notificationFeeds.value;
        assert.equal(feeds.length, 4);
        assert.deepEqual(feeds.map((f) => f.id), ['apar', 'cf', 'cfo', 'data']);
        // Không màn nguồn nào publish trong tiến trình test này (chạy tách biệt per-file) → rỗng thật,
        // không phải minh hoạ tĩnh — đúng contract "HOME không tự tạo fake notification".
        for (const f of feeds) {
            assert.deepEqual(f.widgets, []);
        }
    });

    it('goTo — screenId hợp lệ không throw (giữ nguyên contract navigateToScreenId cho môi trường không có window thật)', () => {
        const vm = new Home001A();
        // navigateToScreenId → dispatchNavigateToViewPath tự bảo vệ SSR-safe khi
        // typeof window === 'undefined' (return sớm) — bỏ window tạm thời để test action
        // không đụng vào hardNavigateToViewPath/happy-dom thật (test lifecycle, không test DOM).
        const savedWindow = (globalThis as { window?: unknown }).window;
        delete (globalThis as { window?: unknown }).window;
        try {
            assert.doesNotThrow(() => vm.goTo('CFO002_A'));
        } finally {
            (globalThis as { window?: unknown }).window = savedWindow;
        }
    });

    it('goTo — screenId undefined (module chưa bootstrap) là no-op, không throw', () => {
        const vm = new Home001A();
        assert.doesNotThrow(() => vm.goTo(undefined));
    });
});
