/// <reference path="../../../types/ambient.d.ts" />
/**
 * Registry ViewModel runtime â€” cáº§u ná»‘i @Bean vÃ  index.vue (`getModel`).
 *
 * [Main] Má»™t screenId = má»™t singleton â€” sá»‘ng suá»‘t phiÃªn mÃ n chÃ­nh.
 * [Modal] registerOnly â€” recreate má»—i láº§n má»Ÿ, release khi destroy (khÃ´ng singleton).
 */
import type { ScreenModel } from './screen-model';
import type { ScreenViewConstructor } from '../registration/screen-bean.types';
import { resolveBeanScreenId } from '../registration/resolve-bean-screen-id';
import type { ScreenRegistration } from '../registration/screen-bean.types';
import { screenBeanRegistry } from '../registration/screen-bean.registry';
import { normalizeScreenPath } from '../../url/screen-paths';
import { createVmView, type VmView } from './screen-vm-bindings';

const screenVmByClass = new WeakMap<ScreenViewConstructor, ScreenModel>();
/** screenId â†’ instance â€” getModel() O(1) */
const screenVmById = new Map<string, ScreenModel>();

/** [Main] Láº§n Ä‘áº§u @Bean evaluate â€” táº¡o singleton cho mÃ n chÃ­nh. */
export function createScreenVm<T extends ScreenModel>(
    ModelClass: ScreenViewConstructor & (new () => T),
    options: ScreenRegistration,
): T {
    const cached = screenVmByClass.get(ModelClass) as T | undefined;
    if (cached) {
        return cached;
    }
    const screenId = resolveBeanScreenId(options);
    const existingById = screenVmById.get(screenId);
    if (existingById) {
        // HMR â€” class reference Ä‘á»•i nhÆ°ng screenId giá»¯ nguyÃªn
        if (existingById.constructor.name !== ModelClass.name) {
            throw new Error(
                `[Bean] screenId "${screenId}" is already registered â€” duplicate @Bean on ${ModelClass.name}`,
            );
        }
        const instance = new ModelClass();
        screenVmByClass.set(ModelClass, instance);
        screenVmById.set(screenId, instance);
        return instance as T;
    }

    const instance = new ModelClass();
    screenVmByClass.set(ModelClass, instance);
    screenVmById.set(screenId, instance);

    return instance as T;
}

/** [Modal] Thay instance cÅ© â€” gá»i trÆ°á»›c render index.vue má»—i láº§n ntsModal má»Ÿ. */
export function recreateScreenVm<T extends ScreenModel>(
    ModelClass: ScreenViewConstructor & (new () => T),
    options: ScreenRegistration,
): T {
    const screenId = resolveBeanScreenId(options);
    const instance = new ModelClass();
    screenVmByClass.set(ModelClass, instance);
    screenVmById.set(screenId, instance);
    return instance as T;
}

/** [Modal destroy] Gá»¡ registry â€” láº§n má»Ÿ sau báº¯t buá»™c recreate. */
export function releaseScreenVmByPath(viewPath: string): void {
    const reg = screenBeanRegistry.getByPath(normalizeScreenPath(viewPath));
    if (!reg?.options.registerOnly) {
        return;
    }
    screenVmByClass.delete(reg.BeanClass);
    screenVmById.delete(resolveBeanScreenId(reg.options));
}

/** Lifecycle resolve â€” láº¥y VM hiá»‡n táº¡i theo class @Bean. */
export function resolveRegisteredScreenVm(BeanClass: ScreenViewConstructor): ScreenModel | undefined {
    return screenVmByClass.get(BeanClass);
}

/**
 * API View dÃ¹ng â€” `const vm = getModel('FFR001_A')` trong index.vue.
 * Kiá»ƒu UkScreenBeanMap do uk-build sync sinh (screen-bean-ids.d.ts).
 */
export function getModel<K extends keyof UkScreenBeanMap>(screenId: K): VmView<UkScreenBeanMap[K]>;
export function getModel(screenId: string): VmView<ScreenModel> {
    const vm = screenVmById.get(screenId);
    if (!vm) {
        throw new Error(
            `[Bean] screenId "${screenId}" is not registered â€” check @Bean screenId and *.vm.ts entry load`,
        );
    }
    return createVmView(vm);
}

export function listBeanScreenIds(): string[] {
    return [...screenVmById.keys()].sort();
}

/** Test / HMR â€” xÃ³a toÃ n bá»™ registry VM */
export function clearScreenVmRegistry(): void {
    screenVmById.clear();
}

export function clearScreenVmForScreenId(screenId: string): void {
    screenVmById.delete(screenId);
}
