import type { ScreenLayoutOptions } from '../../layout/screen-layout.types';
import type { ConstraintsDefShape } from '../constraints/define-constraints';

/**
 * Screen registration metadata — **không phải ViewModel**.
 *
 * Khai báo path màn hình, shell, constraints, modal flag.
 * **Program routing** (programId, pPath, webAppId) — chỉ trong ProgramsManager.java;
 * sync (`npm run uk -- sync`) tự link khi screenId khớp program (vd. FFR001_A ↔ FFR001A).
 * Logic/state nằm trong class `ScreenModel`.
 * `@Bean(options)` nhận cùng shape `ScreenRegistration`.
 */
export type ScreenRegistration = {
    /**
     * ID màn hình — `getModel('FFR001_A')` trong index.vue.
     * Bỏ qua → tự sinh từ path (`ffr/001/a` → `FFR001_A`).
     */
    screenId?: string;
    /** Path màn hình — ví dụ: `ffr/003/a` */
    path: string;
    /** Tên registry / debug */
    name?: string;
    /** Catalog / tài liệu */
    description?: string;
    /** Shell ScreenLayout — `false` = tự layout (catalog hub) */
    layout?: ScreenLayoutOptions | false;
    /** Rút gọn `layout.screenTitle` */
    title?: string | boolean;
    /** `false` = không shell */
    shell?: boolean;
    fixedHeight?: boolean;
    showErrorButton?: boolean;
    selector?: string;
    /** Modal phụ — không auto-mount main route */
    registerOnly?: boolean;
    /** Auto bootstrap từ HTML entry *.vm.ts (mặc định main = true) */
    autoMount?: boolean;
    /** BE constraints → view-context trước init */
    constraints?: string[] | ConstraintsDefShape;
};

/**
 * SSOT const ở đầu `*.vm.ts` — tách registration khỏi class ViewModel.
 *
 * @example
 * const FFR001_A = defineScreenRegistration({ path: 'ffr/001/a', layout: { screenTitle: '…' } });
 * @Bean(FFR001_A)
 * export class Ffr001A extends ScreenModel { … }
 */
export function defineScreenRegistration(meta: ScreenRegistration): Readonly<ScreenRegistration> {
    if (!meta.path?.trim()) {
        throw new Error('[ScreenRegistration] path is required');
    }
    return Object.freeze({ ...meta });
}

/** Kiểm tra object có field registration tối thiểu */
export function isScreenRegistration(value: unknown): value is ScreenRegistration {
    return (
        typeof value === 'object'
        && value !== null
        && typeof (value as ScreenRegistration).path === 'string'
        && (value as ScreenRegistration).path.length > 0
    );
}
