<script lang="ts" setup>
/** daterangepicker-ko.ext ntsDateRangePicker â€EDateRangeHelper */
import {computed, onMounted, ref, watch} from 'vue';
import NtsDatePicker from './NtsDatePicker.vue';
import {
    type DateRangeJumpUnit,
    type DateRangeMaxRange,
    jumpDateRange,
    resolveDateRangeFormats,
    resolveEndInitDate,
    validateDateRange,
} from '../../datepicker/date-range-validation';
import {useNtsElementError} from '../../errors/useNtsControlError';
import {getControlName} from '@/resource/get-control-name';
import {viLocale} from '@/locale/vi';

defineOptions({name: 'NtsDateRangePicker'});

export interface DateRangeModel {
    startDate?: string | null;
    endDate?: string | null;
}

type PickerExpose = {
    validate: () => void;
    hasError: () => boolean;
    setInitDate: (date: Date | null) => void;
};

const props = withDefaults(
    defineProps<{
        modelValue?: DateRangeModel | Record<string, string | null | undefined>;
        enable?: boolean;
        required?: boolean;
        disabled?: boolean;
        type?: string;
        name?: string;
        startName?: string;
        endName?: string;
        maxRange?: DateRangeMaxRange | string;
        pickOnly?: boolean;
        showNextPrevious?: boolean;
        jumpUnit?: DateRangeJumpUnit;
        start?: string | null;
        end?: string | null;
        tabindex?: string | number;
    }>(),
    {enable: true, showNextPrevious: false, jumpUnit: 'month'},
);

const emit = defineEmits<{
    'update:modelValue': [value: DateRangeModel];
    change: [value: DateRangeModel];
    'update:start': [v: string | null];
    'update:end': [v: string | null];
}>();

const rangeAreaRef = ref<HTMLElement | null>(null);
const rangeControlRef = ref<HTMLElement | null>(null);
const startPickerRef = ref<PickerExpose | null>(null);
const endPickerRef = ref<PickerExpose | null>(null);

const {setError, clearErrors, hasError: hasRangeControlError} = useNtsElementError(rangeControlRef);

function resolveRangeErrorMessage(messageId: string, params: unknown[] = []): string {
    try {
        return nts.uk.resource.getMessage(messageId, params);
    } catch {
        return messageId;
    }
}

/** Sync .error on range container + child datepicker wrappers (red input border) */
function syncRangeErrorStyle(): void {
    const hasErr = hasRangeControlError();
    const rangeEl = rangeControlRef.value;
    if (rangeEl) {
        rangeEl.classList.toggle('error', hasErr);
    }
    rangeAreaRef.value?.querySelectorAll('.nts-datepicker-wrapper').forEach((el) => {
        el.classList.toggle('error', hasErr);
    });
}

const rangeFormats = computed(() => resolveDateRangeFormats(props.type));
const valueFormat = computed(() => rangeFormats.value.value);

const rangeName = computed(() => {
    const n = props.name;
    if (n == null || n === '') return viLocale.dateRange.label;
    return getControlName(n);
});

const startControlName = computed(() =>
    props.startName != null && props.startName !== ''
        ? getControlName(props.startName)
        : `${rangeName.value} (${viLocale.dateRange.start})`,
);

const endControlName = computed(() =>
    props.endName != null && props.endName !== ''
        ? getControlName(props.endName)
        : `${rangeName.value} (${viLocale.dateRange.end})`,
);

const startDate = computed(() => {
    const m = props.modelValue;
    if (m && typeof m === 'object') {
        return (m.startDate ?? (m as Record<string, any>).start ?? null) as string | null;
    }
    return props.start ?? null;
});

const endDate = computed(() => {
    const m = props.modelValue;
    if (m && typeof m === 'object') {
        return (m.endDate ?? (m as Record<string, any>).end ?? null) as string | null;
    }
    return props.end ?? null;
});

const pickerEnabled = computed(() => props.enable && !props.disabled);

const rangeTabIndex = computed(() => {
    const t = props.tabindex;
    return t != null && t !== '' ? String(t) : '0';
});

const patch = (part: Partial<DateRangeModel>) => {
    const next: DateRangeModel = {startDate: startDate.value, endDate: endDate.value, ...part};
    emit('update:modelValue', next as any);
    emit('change', next as any);
    if ('startDate' in part) emit('update:start', part.startDate ?? null as any);
    if ('endDate' in part) emit('update:end', part.endDate ?? null as any);
};

/** KO validateProcess */
const runRangeValidation = () => {
    if (startPickerRef.value?.hasError() || endPickerRef.value?.hasError()) {
        syncRangeErrorStyle();
        return;
    }
    clearErrors();
    const result = validateDateRange(
        startDate.value,
        endDate.value,
        valueFormat.value,
        rangeName.value,
        props.maxRange,
    );
    if (!result.ok && result.messageId) {
        const params = result.messageParams ?? [];
        setError(
            resolveRangeErrorMessage(result.messageId, params),
            result.messageId,
            false,
            params,
        );
    }
    syncRangeErrorStyle();
};

const syncEndInitDate = () => {
    endPickerRef.value?.setInitDate(
        resolveEndInitDate(startDate.value, endDate.value, valueFormat.value),
    );
};

const onStartChange = (value: string | Date | null) => {
    patch({startDate: value == null ? null : String(value)});
    syncEndInitDate();
    runRangeValidation();
};

const onEndChange = (value: string | Date | null) => {
    patch({endDate: value == null ? null : String(value)});
    syncEndInitDate();
    runRangeValidation();
};

const onRangeJump = (isNext: boolean) => {
    patch(jumpDateRange(startDate.value, endDate.value, valueFormat.value, isNext, props.jumpUnit ?? 'month'));
    syncEndInitDate();
    runRangeValidation();
};

/** KO: input validate â€Erange check only when start/end inputs are valid */
const onPickerValidate = () => {
    if (startPickerRef.value?.hasError() || endPickerRef.value?.hasError()) {
        syncRangeErrorStyle();
        return;
    }
    clearErrors();
    runRangeValidation();
};

watch([startDate, endDate], syncEndInitDate, {immediate: true});

watch(
    [startDate, endDate, () => props.maxRange, valueFormat],
    () => {
        runRangeValidation();
    },
    {flush: 'post'},
);

onMounted(() => {
    validateAll();
});

watch(
    () => pickerEnabled.value,
    (en) => {
        (rangeAreaRef.value as any)?.querySelectorAll('.ntsDateRange_Component').forEach((el: any) => {
            if (!en) el.removeAttribute('tabindex');
            else el.setAttribute('tabindex', rangeTabIndex.value);
        });
    },
    {immediate: true},
);

/** Sau validate riÃªng báº¯t Ä‘áº§u/káº¿t thÃºc má»›i validate khoáº£ng (tÆ°Æ¡ng Ä‘Æ°Æ¡ng KO validateProcess) */
const validateAll = (): void => {
    startPickerRef.value?.validate?.();
    endPickerRef.value?.validate?.();
    onPickerValidate();
};

const hasRangeError = (): boolean =>
    !!(
        startPickerRef.value?.hasError?.()
        || endPickerRef.value?.hasError?.()
        || hasRangeControlError()
    );

defineExpose({validate: validateAll, hasError: hasRangeError});
</script>

<template>
    <div class="ntsDateRangePicker_Container">
        <div ref="rangeAreaRef" class="ntsDateRange_Container">
            <div
                v-if="showNextPrevious"
                class="ntsDateRangeComponent ntsDatePreviousButton_Container ntsRangeButton_Container"
            >
                <button
                    :disabled="!pickerEnabled"
                    :tabindex="pickerEnabled ? rangeTabIndex : undefined"
                    class="ntsDatePrevButton ntsButton ntsDateRangeButton ntsDateRange_Component auto-height"
                    type="button"
                    @click="onRangeJump(false)"
                >
                    â—€
                </button>
            </div>

            <div ref="rangeControlRef" :data-name="name" class="ntsDateRangeComponent ntsControl ntsDateRange">
                <NtsDatePicker
                    ref="startPickerRef"
                    :date-format="rangeFormats.display"
                    :enable="pickerEnabled"
                    :model-value="startDate"
                    :name="startControlName"
                    :pick-only="pickOnly"
                    :required="required"
                    :type="type"
                    :value-format="rangeFormats.value"
                    class="ntsDateRangeComponent ntsStartDate"
                    input-class="ntsStartDatePicker ntsDateRangeComponent ntsDateRange_Component"
                    @validate="onPickerValidate"
                    @update:model-value="onStartChange"
                />
                <div
                    :data-required="required ? 'true' : undefined"
                    class="ntsDateRangeComponent ntsRangeLabel"
                >
                    <label>~</label>
                </div>
                <NtsDatePicker
                    ref="endPickerRef"
                    :date-format="rangeFormats.display"
                    :enable="pickerEnabled"
                    :model-value="endDate"
                    :name="endControlName"
                    :pick-only="pickOnly"
                    :required="required"
                    :type="type"
                    :value-format="rangeFormats.value"
                    class="ntsDateRangeComponent ntsEndDate"
                    input-class="ntsEndDatePicker ntsDateRangeComponent ntsDateRange_Component"
                    @validate="onPickerValidate"
                    @update:model-value="onEndChange"
                />
            </div>

            <div
                v-if="showNextPrevious"
                class="ntsDateRangeComponent ntsDateNextButton_Container ntsRangeButton_Container"
            >
                <button
                    :disabled="!pickerEnabled"
                    :tabindex="pickerEnabled ? rangeTabIndex : undefined"
                    class="ntsDateNextButton ntsButton ntsDateRangeButton ntsDateRange_Component auto-height"
                    type="button"
                    @click="onRangeJump(true)"
                >
                    â–¶
                </button>
            </div>
        </div>
    </div>
</template>
