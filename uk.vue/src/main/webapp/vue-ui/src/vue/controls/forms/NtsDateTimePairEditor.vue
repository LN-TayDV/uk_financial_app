<script lang="ts" setup>
/** datetimeeditor-ko.ext ntsDateTimePairEditor */
import {computed} from 'vue';
import NtsDatePicker from './NtsDatePicker.vue';
import NtsTimeEditor from './NtsTimeEditor.vue';
import {combineDateTime, parseDatePart, parseTimePart} from '../../datepicker/datetime-pair-utils';
import {VI_DATE_DISPLAY_FORMAT, VI_DATE_VALUE_FORMAT,} from '../../datepicker/datepicker-config';

defineOptions({name: 'NtsDateTimePairEditor'});

const props = withDefaults(
    defineProps<{
        modelValue?: string;
        enable?: boolean;
        required?: boolean;
        disabled?: boolean;
        name?: string;
        startDate?: string | Date | null;
        endDate?: string | Date | null;
    }>(),
    {modelValue: '', enable: true},
);

const emit = defineEmits<{
    'update:modelValue': [value: string];
    change: [value: string];
}>();

const pickerEnabled = computed(() => props.enable && !props.disabled);
const dateValue = computed(() => parseDatePart(props.modelValue));
const timeValue = computed(() => parseTimePart(props.modelValue));

const emitCombined = (date: string, time: string) => {
    const next = combineDateTime(date, time);
    emit('update:modelValue', next as any);
    emit('change', next as any);
};

const onDateChange = (date: string | Date | null) => {
    emitCombined(date == null ? '' : String(date), timeValue.value);
};

const onTimeChange = (time: string) => {
    emitCombined(dateValue.value, time);
};
</script>

<template>
    <div class="datetime-editor datetimepair-container ntsControl control-container">
        <div class="date-container component-container">
            <NtsDatePicker
                :date-format="VI_DATE_DISPLAY_FORMAT"
                :enable="pickerEnabled"
                :end-date="endDate"
                :model-value="dateValue"
                :name="name"
                :required="required"
                :start-date="startDate"
                :value-format="VI_DATE_VALUE_FORMAT"
                class="date-picker datetimepair-component"
                @update:model-value="onDateChange"
            />
        </div>
        <div class="time-container component-container">
            <NtsTimeEditor
                :enable="pickerEnabled"
                :model-value="timeValue"
                :required="required"
                input-format="H:mm:ss"
                mode="time"
                variant="datetimepair"
                width="88"
                @update:model-value="onTimeChange"
            />
        </div>
    </div>
</template>
