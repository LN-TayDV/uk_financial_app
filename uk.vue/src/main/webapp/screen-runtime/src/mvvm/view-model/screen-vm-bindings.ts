import { computed, isRef, unref, type ComputedRef, type Ref, type UnwrapRef } from 'vue';

type WritableComputedRef<T> = ComputedRef<T> & { readonly value: T };

/** Kiểu template — tự unwrap Ref trên VM */
export type VmView<T> = {
    [K in keyof T]: T[K] extends Ref<infer V> ? V : T[K] extends (...args: infer A) => infer R ? (...args: A) => R : T[K];
};

const vmViewRaw = new WeakMap<object, object>();

/** Instance gốc từ getModel() — khi script cần Ref thật */
export function getVmRaw<T extends object>(view: T): T {
    return (vmViewRaw.get(view) as T | undefined) ?? view;
}

/** Proxy template — v-model="vm.field" gán trực tiếp không cần .value */
export function createVmView<T extends object>(vm: T): VmView<T> {
    if (vmViewRaw.has(vm)) {
        return vm as VmView<T>;
    }

    const proxy = new Proxy(vm, {
        get(target, prop, receiver) {
            const value = Reflect.get(target, prop, receiver);
            if (isRef(value)) {
                return value.value;
            }
            if (typeof value === 'function') {
                return value.bind(target);
            }
            return value;
        },
        set(target, prop, value, receiver) {
            const existing = Reflect.get(target, prop, receiver);
            if (isRef(existing)) {
                existing.value = value;
                return true;
            }
            return Reflect.set(target, prop, value, receiver);
        },
    });

    vmViewRaw.set(proxy, vm);
    return proxy as VmView<T>;
}

/**
 * v-model hai chiều từ script — template dùng vm.field trực tiếp thì không cần.
 * Truyền xuống con: vmModel(vm, 'fieldName')
 */
export function vmModel<T extends object, K extends keyof T>(
    vm: T,
    key: K,
): WritableComputedRef<UnwrapRef<T[K]>>;
export function vmModel<T>(source: () => Ref<T>): WritableComputedRef<T>;
export function vmModel<T extends object, K extends keyof T>(
    vmOrSource: T | (() => Ref<UnwrapRef<T[K]>>),
    key?: K,
): WritableComputedRef<unknown> {
    if (typeof key === 'string') {
        const raw = () => getVmRaw(vmOrSource as T);
        return computed({
            get: () => unref((raw() as Record<string, unknown>)[key as string] as Ref<unknown>),
            set: (v: unknown) => {
                const field = (raw() as Record<string, unknown>)[key as string];
                if (isRef(field)) {
                    field.value = v;
                }
            },
        }) as WritableComputedRef<UnwrapRef<T[K]>>;
    }

    const source = vmOrSource as () => Ref<T>;
    return computed({
        get: () => source().value,
        set: (v: T) => {
            source().value = v;
        },
    });
}

/** Unwrap Ref/computed cho prop hoặc v-if — dùng được trên proxy getModel */
export function vmReadonly<T>(source: () => T | Ref<T> | ComputedRef<T>): ComputedRef<T> {
    return computed(() => unref(source() as Ref<T>));
}
