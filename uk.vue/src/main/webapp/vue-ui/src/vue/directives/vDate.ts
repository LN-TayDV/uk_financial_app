import type {Directive, DirectiveBinding} from 'vue';
import {type MaybeRef, unref, watch} from 'vue';
import dayjs from 'dayjs';
import {VI_DATE_DISPLAY_FORMAT} from '@/vue/datepicker/datepicker-config';

/** T??ng ???ng date-time-ko-ext date binding */
type DateBindingValue =
    | Date
    | MaybeRef<Date | undefined>
    | {
    date: Date | MaybeRef<Date | undefined>;
    format?: string | MaybeRef<string | undefined>;
};

function resolveBinding(binding: DirectiveBinding<DateBindingValue>) {
    const v = binding.value;
    if (v !== null && typeof v === 'object' && 'date' in v) {
        return {
            date: v.date,
            format: v.format,
        };
    }
    return {date: v as Date | MaybeRef<Date | undefined>, format: undefined};
}

function renderDate(el: HTMLElement, date: any, format?: string) {
    const fmt = format ?? VI_DATE_DISPLAY_FORMAT;
    if (date == null) {
        el.textContent = '';
        return;
    }
    el.textContent = dayjs(date as Date).format(fmt);
}

export const vDate: Directive<HTMLElement, DateBindingValue> = {
    mounted(el, binding) {
        const {date, format} = resolveBinding(binding);
        const stop = watch(
            () => [unref(date), unref(format)] as const,
            ([d, f]) => renderDate(el, d, f),
            {immediate: true},
        );
        (el as HTMLElement & { _ukDateStop?: () => void })._ukDateStop = stop;
    },
    updated(el, binding) {
        const {date, format} = resolveBinding(binding);
        renderDate(el, unref(date), unref(format));
    },
    unmounted(el) {
        (el as HTMLElement & { _ukDateStop?: () => void })._ukDateStop?.();
    },
};

/** Bề mặt global công khai (window.nts.uk — được registerNtsUkGlobals tham chiếu. Không được xóa) */
export const common_ui_directives_vDate = {
    vDate,
} as const;
