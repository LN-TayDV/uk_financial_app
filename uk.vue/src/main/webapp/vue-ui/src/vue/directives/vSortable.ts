import type {Directive, DirectiveBinding} from 'vue';
import {nextTick, watch} from 'vue';
import {attachNtsSortable} from '../sortable/nts-sortable-engine';
import {ensureSortable} from '../sortable/load-sortable';
import type {NtsSortableBindingValue} from '../sortable/types';

type SortableBinding = NtsSortableBindingValue | any[] | boolean | undefined;

function resolveBindingValue(value: SortableBinding): NtsSortableBindingValue | null {
    if (value === false) return null;
    if (value === true || value === undefined) return {};
    if (Array.isArray(value)) return {data: value};
    return value;
}

/** sortable-ko-ext ? t??ng ???ng data-bind="ntsSortable: { data, ... }" */
export const vSortable: Directive<HTMLElement, SortableBinding> = {
    mounted(el, binding: DirectiveBinding<SortableBinding>) {
        const opts = resolveBindingValue(binding.value);
        if (!opts) return;

        let api: ReturnType<typeof attachNtsSortable> | null = null;

        const mount = async () => {
            await ensureSortable().catch(() => undefined);
            await nextTick();
            api?.dispose();
            const resolved = resolveBindingValue(binding.value);
            if (!resolved) return;
            api = attachNtsSortable(el, () => resolveBindingValue(binding.value) ?? {});
            api.update();
        };

        void mount();

        const stop = watch(
            () => binding.value,
            () => {
                void mount();
            },
            {deep: true},
        );

        (el as HTMLElement & { _ukSortableDispose?: () => void })._ukSortableDispose = () => {
            api?.dispose();
            stop();
        };
    },
    unmounted(el) {
        (el as HTMLElement & { _ukSortableDispose?: () => void })._ukSortableDispose?.();
    },
};

/** Bề mặt global công khai (window.nts.uk — được registerNtsUkGlobals tham chiếu. Không được xóa) */
export const common_ui_directives_vSortable = {
    vSortable,
} as const;
