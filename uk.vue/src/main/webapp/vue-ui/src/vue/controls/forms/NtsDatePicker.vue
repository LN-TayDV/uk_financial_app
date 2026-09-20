<script lang="ts" setup>
/** datepicker-ko-ext / ntsDatePicker */
import {computed, ref, toRef} from 'vue';
import type {DatePickerValueType} from '../../datepicker/datepicker-config';
import {resolveDatePickerFormats} from '../../datepicker/datepicker-config';
import type {CssRanger, FuncChangeYearOnTooltip} from '../../datepicker/datepicker-normalizer';
import {useNtsDatepicker} from '../../datepicker/useNtsDatepicker';
import {viLocale} from '@/locale/vi';

defineOptions({name: 'NtsDatePicker'});

const props = withDefaults(
    defineProps<{
        modelValue?: string | Date | null;
        enable?: boolean;
        required?: boolean;
        name?: string;
        constraint?: string;
        /** KO type â€Eyearmonth / year / fiscalYear / dateWeek / dateWeekFull */
        type?: string;
        dateFormat?: string;
        valueFormat?: string;
        valueType?: DatePickerValueType;
        startDate?: string | Date | null;
        endDate?: string | Date | null;
        autoHide?: boolean;
        pickOnly?: boolean;
        showJumpButtons?: boolean;
        fiscalMonthsMode?: boolean;
        fiscalYear?: boolean;
        cssRanger?: CssRanger;
        defaultClass?: string;
        acceptJapaneseCalendar?: boolean;
        clickTimeButtons?: number;
        funcChangeYearOnTooltip?: FuncChangeYearOnTooltip;
        /** range: ntsStartDatePicker / ntsEndDatePicker v.v. */
        inputClass?: string;
        error?: boolean;
    }>(),
    {enable: true, dateFormat: 'DD/MM/YYYY', valueFormat: 'YYYY/MM/DD', autoHide: true, acceptJapaneseCalendar: true},
);

const emit = defineEmits<{
    'update:modelValue': [value: string | Date | null];
    change: [value: string | Date | null];
    validate: [];
}>();

const inputRef = ref<any>(null);
const wrapperRef = ref<any>(null);
const prevButtonRef = ref<any>(null);
const nextButtonRef = ref<any>(null);

const formatCfg = computed(() =>
    resolveDatePickerFormats({
        type: props.type,
        dateFormat: props.dateFormat,
        valueFormat: props.valueFormat,
        fiscalYear: props.fiscalYear,
    }),
);

/** KO: isoFormat === YYYY â€” prefix NÄƒm / NÄƒm tÃ i chÃ­nh (Ä‘á»c trÃ¡i â†’ pháº£i) */
const showYearPrefix = computed(() => formatCfg.value.yearOnlyPicker);
const yearPrefix = computed(() =>
    formatCfg.value.fiscalYear ? viLocale.datepicker.fiscalYearSuffix : viLocale.datepicker.yearSuffix,
);
const yearLabelStyle = computed(() => ({
    left: props.showJumpButtons ? '40px' : '8px',
}));

const {inputId, dayOfWeekLabel, validate, hasError, setInitDate, jumpDate} = useNtsDatepicker({
    inputRef,
    wrapperRef,
    prevButtonRef,
    nextButtonRef,
    modelValue: toRef(props, 'modelValue'),
    enable: toRef(props, 'enable'),
    required: toRef(props, 'required'),
    name: toRef(props, 'name'),
    constraint: toRef(props, 'constraint'),
    type: toRef(props, 'type'),
    format: toRef(props, 'dateFormat'),
    valueFormat: toRef(props, 'valueFormat'),
    valueType: toRef(props, 'valueType'),
    startDate: toRef(props, 'startDate'),
    endDate: toRef(props, 'endDate'),
    autoHide: props.autoHide,
    pickOnly: toRef(props, 'pickOnly'),
    fiscalYear: toRef(props, 'fiscalYear'),
    fiscalMonthsMode: toRef(props, 'fiscalMonthsMode'),
    cssRanger: toRef(props, 'cssRanger'),
    defaultClass: toRef(props, 'defaultClass'),
    acceptJapaneseCalendar: toRef(props, 'acceptJapaneseCalendar'),
    clickTimeButtons: toRef(props, 'clickTimeButtons'),
    funcChangeYearOnTooltip: props.funcChangeYearOnTooltip,
    onUpdate: (v) => emit('update:modelValue', v as any),
    onChange: (v) => emit('change', v as any),
    onValidate: () => emit('validate'),
});

const inputClasses = computed(() => {
    const classes = ['ntsDatepicker', 'nts-input', 'reset-element'];
    if (props.inputClass) {
        classes.push(...props.inputClass.split(/\s+/).filter(Boolean));
    }
    if (formatCfg.value.yearMonthPicker) classes.push('yearmonth-picker');
    if (formatCfg.value.yearOnlyPicker) classes.push('year-only-picker');
    if (formatCfg.value.fiscalYear) classes.push('fiscal-year-picker');
    if (formatCfg.value.dayOfWeekInputClass) classes.push(formatCfg.value.dayOfWeekInputClass);
    return classes;
});

/** KO ntsDateNextButton / ntsDatePrevButton â€EVue @click (cháº¯c cháº¯n hÆ¡n jQuery bind) */
const onPrevJump = (): void => {
    jumpDate(-1);
};
const onNextJump = (): void => {
    jumpDate(1);
};

defineExpose({validate, hasError, setInitDate});
</script>

<template>
    <div ref="wrapperRef" :class="{ error }" class="ntsControl nts-datepicker-wrapper">
        <button
            v-if="showJumpButtons"
            ref="prevButtonRef"
            :disabled="!enable"
            class="ntsDateNextButton ntsButton ntsDatePickerButton ntsDatePicker_Component auto-height"
            tabindex="0"
            type="button"
            @click.stop="onPrevJump"
        >
            {{ viLocale.datepicker.prev }}
        </button>
        <input
            :id="inputId"
            ref="inputRef"
            :class="inputClasses"
            :disabled="!enable"
            :required="required"
            :aria-label="viLocale.datepicker.formatMonthYear(new Date().getMonth() + 1, new Date().getFullYear())"
            :aria-describedby="formatCfg.hasDayOfWeek ? `${inputId}-label` : undefined"
            autocomplete="off"
            tabindex="0"
            type="text"
        />
        <button
            v-if="showJumpButtons"
            ref="nextButtonRef"
            :disabled="!enable"
            class="ntsDatePrevButton ntsButton ntsDatePickerButton ntsDatePicker_Component auto-height"
            tabindex="0"
            type="button"
            @click.stop="onNextJump"
        >
            {{ viLocale.datepicker.next }}
        </button>
        <label
            v-if="showYearPrefix"
            :for="inputId"
            :style="yearLabelStyle"
            class="nts-date-year-prefix"
        >
            {{ yearPrefix }}
        </label>
        <label
            v-if="formatCfg.hasDayOfWeek"
            :id="`${inputId}-label`"
            :for="inputId"
            class="dayofweek-label"
        >
            {{ dayOfWeekLabel }}
        </label>
    </div>
</template>
