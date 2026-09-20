/// <reference path="../../../types/ambient.d.ts" />
/**
 * Registry ViewModel runtime — cầu nối @Bean và index.vue (`getModel`).
 *
 * [Main] Một screenId = một singleton — sống suốt phiên màn chính.
 * [Modal] registerOnly — recreate mỗi lần mở, release khi destroy (không singleton).
 */
import type { ScreenModel } from './screen-model';
import type { ScreenViewConstructor } from '../registration/screen-bean.types';
import { resolveBeanScreenId } from '../registration/resolve-bean-screen-id';
import type { ScreenRegistration } from '../registration/screen-bean.types';
import { screenBeanRegistry } from '../registration/screen-bean.registry';
import { normalizeScreenPath } from '../../url/screen-paths';
import { createVmView, type VmView } from './screen-vm-bindings';

const screenVmByClass = new WeakMap<ScreenViewConstructor, ScreenModel>();
/** screenId → instance — getModel() O(1) */
const screenVmById = new Map<string, ScreenModel>();

/** [Main] Lần đầu @Bean evaluate — tạo singleton cho màn chính. */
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
        // HMR — class reference đổi nhưng screenId giữ nguyên
        if (existingById.constructor.name !== ModelClass.name) {
            throw new Error(
                `[Bean] screenId "${screenId}" is already registered — duplicate @Bean on ${ModelClass.name}`,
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

/** [Modal] Thay instance cũ — gọi trước render index.vue mỗi lần ntsModal mở. */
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

/** [Modal destroy] Gỡ registry — lần mở sau bắt buộc recreate. */
export function releaseScreenVmByPath(viewPath: string): void {
    const reg = screenBeanRegistry.getByPath(normalizeScreenPath(viewPath));
    if (!reg?.options.registerOnly) {
        return;
    }
    screenVmByClass.delete(reg.BeanClass);
    screenVmById.delete(resolveBeanScreenId(reg.options));
}

/** Lifecycle resolve — lấy VM hiện tại theo class @Bean. */
export function resolveRegisteredScreenVm(BeanClass: ScreenViewConstructor): ScreenModel | undefined {
    return screenVmByClass.get(BeanClass);
}

/**
 * API View dùng — `const vm = getModel('FFR001_A')` trong index.vue.
 * Kiểu UkScreenBeanMap do uk-build sync sinh (screen-bean-ids.d.ts).
 */
export function getModel<K extends keyof UkScreenBeanMap>(screenId: K): VmView<UkScreenBeanMap[K]>;
export function getModel(screenId: string): VmView<ScreenModel> {
    const vm = screenVmById.get(screenId);
    if (!vm) {
        throw new Error(
            `[Bean] screenId "${screenId}" is not registered — check @Bean screenId and *.vm.ts entry load`,
        );
    }
    return createVmView(vm);
}

export function listBeanScreenIds(): string[] {
    return [...screenVmById.keys()].sort();
}

/** Test / HMR — xóa toàn bộ registry VM */
export function clearScreenVmRegistry(): void {
    screenVmById.clear();
}

export function clearScreenVmForScreenId(screenId: string): void {
    screenVmById.delete(screenId);
}
