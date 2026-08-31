import type { Component, App } from 'vue';
import type { WebAppId } from '../../../../vue-ui/src/request/locator';
import {loadPrimitiveConstraints} from 'nts.uk.vue.web';
import type { ConstraintsDefShape } from '../constraints/define-constraints';
import {
    applyConstraints,
    resolveConstraintFqcnList,
    resolveConstraintsDef,
} from '../constraints/define-constraints';
import { registerScreenMainLifecycle } from '../lifecycle/screen-lifecycle-registry';
import type { ScreenMainLifecycle } from '../lifecycle/screen-lifecycle.types';
import { mountScreen, type MountScreenOptions } from '../shell/mount-screen';
import { normalizeScreenPath } from '../../url/screen-paths';
import { screenRoutingCatalog } from '../../url/screen-routing-catalog';
import { releaseModalScreenVm } from './prepare-modal-screen-vm';

/**
 * Tầng ViewModel — lớp cơ sở ScreenModel + pipeline mount/đăng ký.
 *
 * Ý nghĩa với dev:
 * - Registration (@Bean) gắn metadata → class này
 * - View (index.vue) chỉ bind template, gọi getModel(screenId)
 * - Shell (mount-screen) bọc layout + dialog host
 * - Lifecycle chạy init → mount → unmounted → destroy
 */
export abstract class ScreenModel {
    /** Khi tạo màn hình — trước createApp (main) hoặc trước mount (modal) */
    abstract init(): void | Promise<void>;

    /** Sau khi hiển thị màn hình — tương đương onMounted */
    abstract mount(): void | Promise<void>;

    /** Sau khi hủy màn hình — tương đương onUnmounted */
    abstract destroy(): void | Promise<void>;

    /** Ngay trước khi ẩn màn hình — override tùy chọn */
    unmounted(): void | Promise<void> {
        // Mặc định rỗng
    }

    /**
     * Gọi đầu script setup index.vue — modal inject params qua useScreenModal.
     * registerOnly: setupView() mỗi lần mở; VM mới do prepareModalScreenVm trước render.
     */
    setupView(): void {}

    /** Đối tượng lifecycle truyền cho mountScreen */
    toLifecycle(): ScreenMainLifecycle {
        return {
            init: () => this.init(),
            mount: () => this.mount(),
            unmounted: () => this.unmounted(),
            destroy: () => this.destroy(),
        };
    }
}

export type BuildScreenLifecycleOptions = {
    /** Modal — load BE primitives trong init (main screen dùng mountScreen song song initCommon) */
    loadPrimitiveConstraints?: boolean;
    webAppId?: WebAppId;
    /** Modal registerOnly — release VM sau destroy */
    registerOnly?: boolean;
    viewPath?: string;
};

/** [Lifecycle] Ràng buộc BE + primitives + init của dev — modal thêm release VM khi destroy */
export function buildScreenLifecycle(
    resolve: () => ScreenModel,
    constraints?: string[] | ConstraintsDefShape,
    options?: BuildScreenLifecycleOptions,
): ScreenMainLifecycle {
    const constraintsDef = resolveConstraintsDef(constraints);
    const fqcnList = resolveConstraintFqcnList(constraints);
    const base = () => resolve().toLifecycle();

    if (!constraintsDef && !(options?.loadPrimitiveConstraints && fqcnList.length)) {
        return base();
    }

    return {
        mount: () => base().mount(),
        unmounted: () => base().unmounted?.(),
        destroy: async () => {
            await base().destroy();
            if (options?.registerOnly && options.viewPath) {
                releaseModalScreenVm(options.viewPath);
            }
        },
        init: async () => {
            if (constraintsDef) {
                await applyConstraints(constraintsDef, {
                    webAppId: options?.webAppId,
                });
            } else if (options?.loadPrimitiveConstraints && fqcnList.length) {
                await loadPrimitiveConstraints(fqcnList, options.webAppId);
            }
            await base().init();
        },
    };
}

export type MountScreenViewOptions = Omit<MountScreenOptions, 'lifecycle' | 'constraintCodes'> & {
    constraints?: string[] | ConstraintsDefShape;
};

/** *.vm.ts — khởi động ScreenModel (main screen) */
export async function mountScreenView(
    view: ScreenModel,
    rootComponent: Component,
    options: MountScreenViewOptions,
): Promise<App> {
    return mountScreen(rootComponent, {
        ...options,
        constraintCodes: resolveConstraintFqcnList(options.constraints),
        lifecycle: buildScreenLifecycle(() => view, options.constraints),
    });
}

/** Cho modal màn hình phụ — lifecycle + constraints giống main (không initCommon) */
export function registerScreenView(
    viewPath: string,
    resolve: () => ScreenModel,
    options?: {
        constraints?: string[] | ConstraintsDefShape;
        registerOnly?: boolean;
    },
): void {
    const normalized = normalizeScreenPath(viewPath);
    const webAppId = screenRoutingCatalog.getByPath(normalized)?.webAppId;
    registerScreenMainLifecycle(
        normalized,
        buildScreenLifecycle(() => resolve(), options?.constraints, {
            loadPrimitiveConstraints: true,
            webAppId,
            registerOnly: options?.registerOnly,
            viewPath: normalized,
        }),
    );
}
