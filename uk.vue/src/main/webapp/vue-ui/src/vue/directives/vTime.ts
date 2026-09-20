import type {Directive, DirectiveBinding} from 'vue';
import {type MaybeRef, unref, watch} from 'vue';
import {byId} from '@/time/format-by-id';

/** T??ng ???ng date-time-ko-ext time binding */
type TimeType =
    | 'timewd'
    | 'duration'
    | 'timepoint'
    | 'ClockDay_Short_HM'
    | 'Clock_Short_HM';

type TimeBindingValue =
    | number
    | MaybeRef<number | undefined>
    | {
    time: number | MaybeRef<number | undefined>;
    type?: TimeType | MaybeRef<TimeType | undefined>;
};

function resolveBinding(binding: DirectiveBinding<TimeBindingValue>) {
    const v = binding.value;
    if (v !== null && typeof v === 'object' && 'time' in v) {
        return {
            time: v.time,
            type: v.type,
        };
    }
    return {time: v as number | MaybeRef<number | undefined>, type: undefined};
}

function formatTimeValue(value: any, type?: TimeType): string {
    if (value == null || Number.isNaN(Number(value))) return '';
    const minutes = Number(value);
    const t = type ?? 'timepoint';

    if (t === 'timewd' || t === 'ClockDay_Short_HM') {
        return byId('ClockDay_Short_HM', minutes);
    }
    if (t === 'duration' || t === 'Clock_Short_HM') {
        return byId('Clock_Short_HM', minutes);
    }
    return byId('Time_Short_HM', minutes);
}

export const vTime: Directive<HTMLElement, TimeBindingValue> = {
    mounted(el, binding) {
        const {time, type} = resolveBinding(binding);
        const stop = watch(
            () => [unref(time), unref(type)] as const,
            ([t, ty]) => {
                el.textContent = formatTimeValue(t, ty);
            },
            {immediate: true},
        );
        (el as HTMLElement & { _ukTimeStop?: () => void })._ukTimeStop = stop;
    },
    updated(el, binding) {
        const {time, type} = resolveBinding(binding);
        el.textContent = formatTimeValue(unref(time), unref(type));
    },
    unmounted(el) {
        (el as HTMLElement & { _ukTimeStop?: () => void })._ukTimeStop?.();
    },
};

/** Bề mặt global công khai (window.nts.uk — được registerNtsUkGlobals tham chiếu. Không được xóa) */
export const common_ui_directives_vTime = {
    vTime,
} as const;
