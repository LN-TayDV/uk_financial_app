<script lang="ts" setup>
/** Editor khoáº£ng ngÃ y-giá» â€” port datetimerangeeditor-ko.ext */
import {computed, ref} from 'vue';
import NtsDateTimePairEditor from './NtsDateTimePairEditor.vue';
import {validateDateTimeRange} from '../../datepicker/datetime-pair-range-validation';
import {useNtsElementError} from '../../errors/useNtsControlError';
import {viLocale} from '@/locale/vi';

defineOptions({name: 'NtsDateTimePairRangeEditor'});

export interface DateTimeRange {
    start?: string;
    end?: string;
}

const props = withDefaults(
    defineProps<{
        modelValue?: DateTimeRange;
        enable?: boolean;
        required?: boolean;
        disabled?: boolean;
        name?: string;
        startName?: string;
        endName?: string;
        rangeUnit?: string;
        maxRange?: number;
        startDate?: string | Date | null;
        endDate?: string | Date | null;
    }>(),
    {modelValue: () => ({}), enable: true, rangeUnit: 'years', maxRange: 0},
);

const emit = defineEmits<{
    'update:modelValue': [value: DateTimeRange];
    change: [value: DateTimeRange];
}>();

const containerRef = ref<HTMLElement | null>(null);
const {setError, clearErrors} = useNtsElementError(containerRef);

const rangeName = computed(() => props.name ?? viLocale.dateRange.input);
const startControlName = computed(() => props.startName ?? viLocale.dateRange.startDate);
const endControlName = computed(() => props.endName ?? viLocale.dateRange.endDate);
const editorEnabled = computed(() => props.enable && !props.disabled);
const rangeSeparator = computed(() => viLocale.dateRange.rangeSeparator);

/** KO EditorConstructSite.validate */
const runValidation = (start: string | undefined, end: string | undefined): boolean => {
    clearErrors();
    const result = validateDateTimeRange(start, end, rangeName.value, props.maxRange, props.rangeUnit);
    if (result.ok) return true;
    if (!result.messageId && !result.customMessage) return false;
    if (result.messageId) {
        const params = result.messageParams ?? [];
        setError(
            nts.uk.resource.getMessage(result.messageId, params),
            result.messageId,
            false,
            params,
        );
    } else if (result.customMessage) {
        setError(result.customMessage, viLocale.errors.undefinedCode, false);
    }
    return false;
};

const patch = (part: Partial<DateTimeRange>) => {
    const next = {...props.modelValue, ...part};
    runValidation(next.start, next.end);
    emit('update:modelValue', next);
    emit('change', next);
};

defineExpose({
    validate: () => runValidation(props.modelValue?.start, props.modelValue?.end),
});
</script>

<template>
    <div ref="containerRef" :data-name="name"
         class="datetimerange-editor datetimepairrange-container ntsControl control-container">
        <div class="start-datetime-editor datetimepairrange-component ntsControl">
            <NtsDateTimePairEditor
                :enable="editorEnabled"
                :end-date="endDate"
                :model-value="modelValue?.start ?? ''"
                :name="startControlName"
                :required="required"
                :start-date="startDate"
                @update:model-value="patch({ start: $event })"
            />
        </div>
        <div class="seperator datetimepairrange-component ntsRangeLabel">
            <label>{{ rangeSeparator }}</label>
        </div>
        <div class="end-datetime-editor datetimepairrange-component ntsControl">
            <NtsDateTimePairEditor
                :enable="editorEnabled"
                :end-date="endDate"
                :model-value="modelValue?.end ?? ''"
                :name="endControlName"
                :required="required"
                :start-date="startDate"
                @update:model-value="patch({ end: $event })"
            />
        </div>
    </div>
</template>
