/**
 * Táº§ng Ä‘Äƒng kÃ½ â€” `@Bean(registration)` gáº¯n metadata lÃªn class ViewModel.
 *
 * Side effect khi evaluate *.vm.ts:
 * [1] registry path/screenId
 * [2] createScreenVm (singleton main / placeholder modal)
 * [3] registerScreenView â€” lifecycle cho modal
 * [4] auto-bootstrap náº¿u lÃ  entry HTML mÃ n chÃ­nh
 */
import type { Component } from 'vue';
import type { App } from 'vue';
import { resolveScreenViewInstance, scheduleAutoBootstrapBean } from './screen-bean.bootstrap';
import { createScreenVm } from '../view-model/screen-vm-registry';
import { registerScreenView, ScreenModel, mountScreenView } from '../view-model/screen-model';
import { resolveBeanLayout } from './screen-bean.resolve';
import { resolveBeanConstraints } from '../constraints/define-constraints';
import { screenBeanRegistry } from './screen-bean.registry';
import type {
    DefineScreenBeanOptions,
    ScreenBeanHandle,
    ScreenBeanRegistration,
    ScreenRegistration,
    ScreenViewConstructor,
} from './screen-bean.types';
import {
    defineScreenRegistration,
    isScreenRegistration,
} from './screen-registration';

export type {
    DefineScreenBeanOptions,
    ScreenBeanHandle,
    ScreenBeanRegistration,
    ScreenRegistration,
};
export { defineScreenRegistration, isScreenRegistration };

const BEAN_METADATA_KEY = Symbol('screenBeanMetadata');

/** Láº¥y cáº¥u hÃ¬nh @Bean gáº¯n trÃªn class */
export function getBeanMetadata(ctor: ScreenViewConstructor): ScreenRegistration | undefined {
    return (ctor as any as Record<symbol, ScreenRegistration | undefined>)[BEAN_METADATA_KEY];
}

function attachBeanMetadata(BeanClass: ScreenViewConstructor, options: ScreenRegistration): ScreenBeanRegistration {
    (BeanClass as any as Record<symbol, ScreenRegistration>)[BEAN_METADATA_KEY] = options;
    const registration = screenBeanRegistry.register(BeanClass, options);

    // [2] VM sáºµn sÃ ng â€” getModel(screenId) vÃ  bootstrap dÃ¹ng cÃ¹ng instance
    createScreenVm(BeanClass, options);

    // [3] Modal â€” lifecycle theo path; má»Ÿ qua ntsModal, khÃ´ng auto-mount route
    registerScreenView(options.path, () => resolveScreenViewInstance(BeanClass), {
        constraints: resolveBeanConstraints(options),
        registerOnly: options.registerOnly,
    });

    if (!options.registerOnly) {
        scheduleAutoBootstrapBean(BeanClass, options);
    }

    return registration;
}

/**
 * Class decorator â€” `@Bean(registration)` gáº¯n metadata + bootstrap.
 *
 * @example
 * const FFR003_A = defineScreenRegistration({ path: 'ffr/003/a', layout: { screenTitle: 'FFR 003' } });
 * @Bean(FFR003_A)
 * class Ffr003A extends ScreenModel { init() {} mount() {} destroy() {} }
 */
export function Bean(options: ScreenRegistration) {
    return function <T extends ScreenViewConstructor>(constructor: T): T {
        attachBeanMetadata(constructor, options);
        return constructor;
    };
}

/**
 * ÄÄƒng kÃ½ ViewModel khÃ´ng dÃ¹ng decorator â€” cÃ¹ng pipeline vá»›i @Bean.
 */
export function registerScreenModel(
    BeanClass: ScreenViewConstructor,
    registration: ScreenRegistration,
): ScreenBeanRegistration {
    return attachBeanMetadata(BeanClass, registration);
}

/**
 * Bean kiá»ƒu hÃ m â€” API hiá»‡n Ä‘áº¡i, khÃ´ng cáº§n decorator.
 *
 * @example
 * const ffr003a = defineScreenBean({
 *   path: 'ffr/003/a',
 *   name: 'Ffr003A',
 *   title: 'FFR 003',
 *   init() {},
 *   mount() {},
 *   destroy() {},
 * });
 * void ffr003a.mount(Screen);
 */
export function defineScreenBean(options: DefineScreenBeanOptions): ScreenBeanHandle {
    const { init, mount, destroy, unmounted, ...beanOptions } = options;
    const beanName =
        beanOptions.name ?? `ScreenBean_${beanOptions.path.replace(/[/.]/g, '_')}`;

    class DefinedScreenBean extends ScreenModel {
        init(): void | Promise<void> {
            return init();
        }

        mount(): void | Promise<void> {
            return mount();
        }

        destroy(): void | Promise<void> {
            return destroy();
        }

        override unmounted(): void | Promise<void> {
            return unmounted?.();
        }
    }

    Object.defineProperty(DefinedScreenBean, 'name', { value: beanName });

    attachBeanMetadata(DefinedScreenBean, beanOptions);

    return {
        path: beanOptions.path,
        name: beanName,
        BeanClass: DefinedScreenBean,
        mount: (view: Component) => mountBean(DefinedScreenBean, view),
    };
}

/** Khá»Ÿi Ä‘á»™ng ScreenModel cÃ³ @Bean */
export async function mountBean(
    BeanClass: ScreenViewConstructor,
    rootComponent: Component,
): Promise<App> {
    const meta = getBeanMetadata(BeanClass);
    if (!meta) {
        throw new Error(`[Bean] ${BeanClass.name} has no @Bean / defineScreenBean metadata`);
    }
    if (meta.registerOnly) {
        throw new Error(
            `[Bean] ${BeanClass.name} is registerOnly â€” use import only; do not call mountBean`,
        );
    }

    return mountScreenView(resolveScreenViewInstance(BeanClass), rootComponent, {
        screenPath: meta.path,
        layout: resolveBeanLayout(meta),
        selector: meta.selector,
        constraints: resolveBeanConstraints(meta),
    });
}

/** Danh sÃ¡ch Bean Ä‘Ã£ Ä‘Äƒng kÃ½ */
export function listScreenBeans(): ScreenBeanRegistration[] {
    return screenBeanRegistry.list();
}

/** Láº¥y Ä‘á»‹nh nghÄ©a Bean theo path */
export function getScreenBean(path: string): ScreenBeanRegistration | undefined {
    return screenBeanRegistry.getByPath(path);
}

/** Láº¥y Ä‘á»‹nh nghÄ©a Bean tá»« class */
export function getScreenBeanByClass(
    BeanClass: ScreenViewConstructor,
): ScreenBeanRegistration | undefined {
    return screenBeanRegistry.getByClass(BeanClass);
}
