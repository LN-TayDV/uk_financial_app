<script lang="ts" setup>
/**
 * monthdays-ko.ext ntsMonthDays
 * value = month * 100 + day (API legacy, vd: 15/3 â†’ 315). UI VN: chá»n NgÃ y rá»“i ThÃ¡ng.
 */
import {computed, ref, watch} from 'vue';
import NtsComboBox from './NtsComboBox.vue';
import {viLocale} from '@/locale/vi';

defineOptions({name: 'NtsMonthDays'});

const props = withDefaults(
    defineProps<{
        modelValue?: number;
        enable?: boolean;
        required?: boolean;
        name?: string;
    }>(),
    {modelValue: 0, enable: true, required: false},
);

const emit = defineEmits<{
    'update:modelValue': [value: number];
    change: [value: number];
}>();

const monthVal = ref<number | string>('');
const dayVal = ref<number | string>('');

const syncFromModel = (raw: number) => {
    if (!raw) {
        monthVal.value = '';
        dayVal.value = '';
        return;
    }
    monthVal.value = Math.floor(Number(raw) / 100) || '';
    dayVal.value = Math.floor(Number(raw) % 100) || '';
};

watch(() => props.modelValue, syncFromModel, {immediate: true});

const daysInMonth = (month: number) => {
    if (!month) return 0;
    return new Date(2000, month, 0).getDate();
};

const monthOptions = computed(() =>
    Array.from({length: 13}, (_, i) => ({
        text: i === 0 ? '' : viLocale.common.monthNames[i - 1],
        value: i === 0 ? '' : i,
    })),
);

const dayOptions = computed(() => {
    const month = Number(monthVal.value) || 0;
    if (!month) return [{text: '', value: ''}];
    const max = daysInMonth(month);
    return Array.from({length: max + 1}, (_, i) => ({
        text: i === 0 ? '' : String(i),
        value: i === 0 ? '' : i,
    }));
});

const emitCombined = () => {
    const month = Number(monthVal.value) || 0;
    const day = Number(dayVal.value) || 0;
    const next = month && day ? month * 100 + day : 0;
    if (next === (props.modelValue ?? 0)) return;
    emit('update:modelValue', next as any);
    emit('change', next as any);
};

watch(monthVal, (m) => {
    if (!m) {
        dayVal.value = '';
        emitCombined();
        return;
    }
    const max = daysInMonth(Number(m));
    if (Number(dayVal.value) > max) dayVal.value = max;
    emitCombined();
});

watch(dayVal, emitCombined);
</script>

<template>
    <div class="ntsControl ntsMonthDays_Container">
        <NtsComboBox
            v-model="dayVal"
            :enable="enable"
            :options="dayOptions"
            :required="required"
            :width="60"
            class="ntsDayPicker ntsComboBox ntsMonthDays_Component"
            options-text="text"
            options-value="value"
        />
        <div class="ntsDayLabel ntsLabel ntsMonthDays_Component">
            <label>{{ viLocale.common.day }}</label>
        </div>
        <NtsComboBox
            v-model="monthVal"
            :enable="enable"
            :options="monthOptions"
            :required="required"
            :width="88"
            class="ntsMonthPicker ntsComboBox ntsMonthDays_Component"
            options-text="text"
            options-value="value"
        />
        <div class="ntsMonthLabel ntsLabel ntsMonthDays_Component">
            <label>{{ viLocale.common.month }}</label>
        </div>
    </div>
</template>
