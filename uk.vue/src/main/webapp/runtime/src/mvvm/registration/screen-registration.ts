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

/**
 * Hợp đồng ngữ cảnh cho một quan hệ điều hướng.
 * Khai báo dữ liệu/ngữ cảnh cần truyền giữa màn nguồn và màn đích.
 * Không truyền toàn bộ state của màn cha một cách máy móc.
 */
export type ContextContract = {
    /** Context key được kế thừa từ màn nguồn (ví dụ: 'portfolioId', 'securityFilter'). */
    inherits?: string[];
    /** Tham số bắt buộc phải có trước khi mở màn đích. */
    requiredParams?: string[];
    /** Trạng thái cần khôi phục khi quay lại màn nguồn. */
    restoreOnBack?: string[];
};

/**
 * Loại quan hệ điều hướng giữa hai màn hình.
 * - 'hierarchy': màn đích là màn con (phân cấp) của màn nguồn.
 * - 'cross-link': liên kết chéo nghiệp vụ, KHÔNG tự biến đích thành con của nguồn.
 */
export type NavigationRelationship = 'hierarchy' | 'cross-link';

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

    /* ---- Navigation model (bổ sung theo điều phối màn hình phân cấp/lồng nhau) ---- */

    /**
     * Screen ID của màn hình cha trong cây phân cấp.
     * Chỉ có giá trị khi màn này là màn con. Màn gốc/điểm vào cấp chính để trống.
     * Hỗ trợ lồng nhau nhiều cấp (A → B → C → …).
     */
    parentScreen?: string;
    /**
     * Đánh dấu màn là điểm vào nghiệp vụ cấp chính.
     * Chỉ màn có `isMainEntry === true` mới được phép xuất hiện trên thanh điều hướng chính.
     * Màn con ở bất kỳ độ sâu nào KHÔNG được để true.
     */
    isMainEntry?: boolean;
    /**
     * Loại quan hệ điều hướng từ màn nguồn đến màn này.
     * 'hierarchy' = phân cấp cha–con; 'cross-link' = liên kết chéo nghiệp vụ.
     * Mặc định: 'hierarchy' khi có parentScreen, ngược lại 'cross-link'.
     */
    navigationRelationship?: NavigationRelationship;
    /**
     * Hợp đồng ngữ cảnh cho quan hệ điều hướng vào màn này.
     * Xác định context kế thừa, tham số bắt buộc, trạng thái khôi phục khi quay về.
     */
    contextContract?: ContextContract;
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
