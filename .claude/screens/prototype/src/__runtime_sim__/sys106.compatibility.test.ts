/**
 * sys106.compatibility.test.ts — T12 Group B (PHẦN B): Pilot compatibility test.
 *
 * Mục tiêu: chứng minh màn SYS-106 (VM là plain-function + reactive(), KHÔNG có
 * `@Bean`/`ScreenModel`, siehe F-4) có thể được bao bọc vào một artifact mô phỏng
 * contract runtime và chạy được chu kỳ:
 *    đăng ký → resolve → init → mount → thực hiện hành động → destroy.
 *
 * ⚠ Đây là COMPATIBILITY TEST (adapter mô phỏng), KHÔNG phải runtime integration.
 * Artifact nằm độc lập trong .claude/screens/prototype/src, KHÔNG sửa production
 * (uk.fn / uk.vue). Không claims L3/L4 (xem B-0/B-3 của T12).
 */

import {describe, it, expect, beforeEach, afterEach} from 'vitest'
import {
    state as sys106State,
    form as sys106Form,
    loadData as sys106LoadData,
    onSave as sys106OnSave,
    validateForm as sys106ValidateForm,
} from '@/views/sys/106/a/sys106.vm'
import {resetSysApiOverlay, sysApiMode} from '@/services/sysApi'

// ============================================================
// 1. Mô phỏng contract runtime (tương đương uk.vue runtime)
//    — TẠO ĐỘC LẬP trong .claude/screens, không đụng production.
// ============================================================

/** Trạng thái vòng đời màn hình (tương đương ScreenModel lifecycle). */
export type ScreenLifecycle = 'unmounted' | 'mounted' | 'destroyed'

/** Base class mô phỏng `@Bean(...) class X extends ScreenModel` của runtime thật. */
export class ScreenModel {
    readonly screenId: string
    readonly path: string
    private lifecycle: ScreenLifecycle = 'unmounted'

    constructor(screenId: string, path: string) {
        this.screenId = screenId
        this.path = path
    }

    async init(): Promise<void> {
        // hook: nạp dữ liệu ban đầu (override ở subclass)
    }

    async mount(): Promise<void> {
        this.lifecycle = 'mounted'
    }

    async destroy(): Promise<void> {
        this.lifecycle = 'destroyed'
    }

    get isMounted(): boolean {
        return this.lifecycle === 'mounted'
    }
}

/** Registry mô phỏng `ROUTING_GRAPH` / `UkScreenBeanMap` (id → bean). */
const beanRegistry = new Map<string, {screenId: string; path: string; bean: ScreenModel}>()

export function registerBean(screenId: string, path: string, bean: ScreenModel): void {
    beanRegistry.set(screenId, {screenId, path, bean})
}

export function resolveBean(screenId: string): ScreenModel | undefined {
    return beanRegistry.get(screenId)?.bean
}

export function clearRegistry(): void {
    beanRegistry.clear()
}

/** Decorator `@Bean` mô phỏng: runtime thật quét `@Bean` để điền ROUTING_GRAPH.
 *  Ở đây định nghĩa để giữ cấu trúc tương đương contract; test tự gọi registerBean.
 */
export function Bean(_options: {screenId: string; path: string}): ClassDecorator {
    return (_target: any): void => {
        // intentionally no-op: registry được quản lý bởi test harness độc lập
    }
}

// ============================================================
// 2. Bean adapter cho SYS-106: bao bọc VM plain-function thành ScreenModel
// ============================================================

class Sys106Bean extends ScreenModel {
    loadError = ''
    saveError = ''
    saved = false

    constructor() {
        super('SYS106A', '/view/sys/106/a')
    }

    async init(): Promise<void> {
        await sys106LoadData()
        this.syncFromVM()
    }

    async mount(): Promise<void> {
        await super.mount()
    }

    async destroy(): Promise<void> {
        // trả VM về trạng thái sạch trước khi hủy bean
        sys106State.value = 'INITIAL'
        this.syncFromVM()
        await super.destroy()
    }

    private syncFromVM(): void {
        this.loadError = sys106State.value === 'ERROR' ? 'load error' : ''
        this.saveError = ''
        this.saved = sys106State.value === 'SAVED'
    }

    async save(): Promise<boolean> {
        const ok = await sys106OnSave()
        this.syncFromVM()
        this.saved = sys106State.value === 'SAVED'
        return ok
    }
}

// ============================================================
// 3. Test compatibility
// ============================================================

describe('T12-B — Pilot compatibility: SYS-106 qua adapter mô phỏng runtime', () => {
    beforeEach(() => {
        clearRegistry()
        resetSysApiOverlay()
        expect(sysApiMode()).toBe('mock') // mặc định mock, không fall back âm thầm sang live
    })

    afterEach(() => {
        clearRegistry()
        resetSysApiOverlay()
    })

    it('B-5/6: đăng ký bean → resolve theo screenId → path khớp contract router', () => {
        const bean = new Sys106Bean()
        registerBean(bean.screenId, bean.path, bean)

        const resolved = resolveBean('SYS106A')
        expect(resolved).toBe(bean)
        expect(resolved!.screenId).toBe('SYS106A')
        expect(resolved!.path).toBe('/view/sys/106/a')
    })

    it('B-6: init → mount → loadData nạp form (INITIAL → LOADING → LOADED)', async () => {
        const bean = new Sys106Bean()
        registerBean(bean.screenId, bean.path, bean)

        expect(bean.isMounted).toBe(false)

        await bean.init()
        expect(sys106State.value).toBe('LOADED')
        expect(bean.loadError).toBe('')

        await bean.mount()
        expect(bean.isMounted).toBe(true)

        // form đã được nạp từ fixture mock (contract GET /api/v1/sys/locale)
        expect(sys106Form.locale).toBe('vi-VN')
        expect(sys106Form.currencyCode).toBe('VND')
    })

    it('B-9: thực hiện hành động lưu (onSave) → SAVED', async () => {
        const bean = new Sys106Bean()
        await bean.init() // nạp form gốc từ fixture

        const ok = await bean.save()
        expect(ok).toBe(true)
        expect(sys106State.value).toBe('SAVED')
        expect(bean.saved).toBe(true)
    })

    it('B-10: validation chặn lưu khi dữ liệu lỗi (currencyCode không ISO 4217)', async () => {
        const bean = new Sys106Bean()
        await bean.init()

        sys106Form.currencyCode = 'VN' // sai: phải 3 chữ cái theo ISO 4217
        const errors = sys106ValidateForm()
        expect(errors.length).toBeGreaterThan(0)

        const ok = await bean.save()
        expect(ok).toBe(false)
        expect(sys106State.value).toBe('ERROR')
    })

    it('B-10b: destroy → lifecycle destroyed, không để lại state orphan', async () => {
        const bean = new Sys106Bean()
        registerBean(bean.screenId, bean.path, bean)

        await bean.init()
        await bean.mount()
        expect(bean.isMounted).toBe(true)

        await bean.destroy()
        expect(bean.isMounted).toBe(false)
    })
})
