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
 * Táº§ng ViewModel â€” lá»›p cÆ¡ sá»Ÿ ScreenModel + pipeline mount/Ä‘Äƒng kÃ½.
 *
 * Ã nghÄ©a vá»›i dev:
 * - Registration (@Bean) gáº¯n metadata â†’ class nÃ y
 * - View (index.vue) chá»‰ bind template, gá»i getModel(screenId)
 * - Shell (mount-screen) bá»c layout + dialog host
 * - Lifecycle cháº¡y init â†’ mount â†’ unmounted â†’ destroy
 */
export abstract class ScreenModel {
    /** Khi táº¡o mÃ n hÃ¬nh â€” trÆ°á»›c createApp (main) hoáº·c trÆ°á»›c mount (modal) */
    abstract init(): void | Promise<void>;

    /** Sau khi hiá»ƒn thá»‹ mÃ n hÃ¬nh â€” tÆ°Æ¡ng Ä‘Æ°Æ¡ng onMounted */
    abstract mount(): void | Promise<void>;

    /** Sau khi há»§y mÃ n hÃ¬nh â€” tÆ°Æ¡ng Ä‘Æ°Æ¡ng onUnmounted */
    abstract destroy(): void | Promise<void>;

    /** Ngay trÆ°á»›c khi áº©n mÃ n hÃ¬nh â€” override tÃ¹y chá»n */
    unmounted(): void | Promise<void> {
        // Máº·c Ä‘á»‹nh rá»—ng
    }

    /**
     * Gá»i Ä‘áº§u script setup index.vue â€” modal inject params qua useScreenModal.
     * registerOnly: setupView() má»—i láº§n má»Ÿ; VM má»›i do prepareModalScreenVm trÆ°á»›c render.
     */
    setupView(): void {}

    /** Äá»‘i tÆ°á»£ng lifecycle truyá»n cho mountScreen */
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
    /** Modal â€” load BE primitives trong init (main screen dÃ¹ng mountScreen song song initCommon) */
    loadPrimitiveConstraints?: boolean;
    webAppId?: WebAppId;
    /** Modal registerOnly â€” release VM sau destroy */
    registerOnly?: boolean;
    viewPath?: string;
};

/** [Lifecycle] RÃ ng buá»™c BE + primitives + init cá»§a dev â€” modal thÃªm release VM khi destroy */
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

/** *.vm.ts â€” khá»Ÿi Ä‘á»™ng ScreenModel (main screen) */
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

/** Cho modal mÃ n hÃ¬nh phá»¥ â€” lifecycle + constraints giá»‘ng main (khÃ´ng initCommon) */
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
