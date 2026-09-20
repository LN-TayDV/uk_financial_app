/**
 * @generated uk-build â€” npm run uk -- sync
 */
/// <reference path="../screen-runtime/types/ambient.d.ts" />
/// <reference path="../screen-runtime/types/screen-bean-ids.d.ts" />

import type {ComputedRef, Ref} from 'vue';
import type {VmView} from '../screen-runtime/src/mvvm/view-model/screen-vm-bindings';

declare global {
    function getModel<K extends keyof UkScreenBeanMap>(screenId: K): VmView<UkScreenBeanMap[K]>;

    function vmModel<T extends object, K extends keyof T>(
        vm: T,
        key: K,
    ): ComputedRef<T[K] extends Ref<infer V> ? V : T[K]> & {readonly value: T[K] extends Ref<infer V> ? V : T[K]};
    function vmModel<T>(source: () => Ref<T>): ComputedRef<T> & {readonly value: T};
    function vmReadonly<T>(source: () => T | Ref<T> | ComputedRef<T>): ComputedRef<T>;

    function i18n(messageId: string, ...params: unknown[]): string;
}

export {};
