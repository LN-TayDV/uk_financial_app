<script lang="ts" setup>
/**
 * editor-ko-ext ntsTimeWithDayEditor
 * Sá»EngÃ y + giá»EphÃºt (Ä‘Æ¡n vá»EphÃºt)
 */
import {computed} from 'vue';
import {viLocale} from '@/locale/vi';

defineOptions({name: 'NtsTimeWithDayEditor'});

const props = withDefaults(
    defineProps<{
        modelValue?: number;
        enable?: boolean;
        readonly?: boolean;
        minutesPerDay?: number;
        error?: boolean;
    }>(),
    {modelValue: 0, enable: true, minutesPerDay: 1440},
);

const emit = defineEmits<{
    'update:modelValue': [value: number];
    change: [value: number];
}>();

const days = computed(() => Math.floor((props.modelValue ?? 0) / props.minutesPerDay));
const minutesInDay = computed(() => (props.modelValue ?? 0) % props.minutesPerDay);
const hours = computed(() => Math.floor(minutesInDay.value / 60));
const minutes = computed(() => minutesInDay.value % 60);

const displayText = computed(() => {
    const d = days.value;
    const h = String(hours.value).padStart(2, '0');
    const m = String(minutes.value).padStart(2, '0');
    if (d > 0) return viLocale.common.formatTimeWithDay(d, h, m);
    return `${h}:${m}`;
});

const setTotal = (d: number, h: number, m: number) => {
    const total = d * props.minutesPerDay + h * 60 + m;
    emit('update:modelValue', total as any);
    emit('change', total as any);
};

const onInput = (e: Event) => {
    const raw = (e.target as HTMLInputElement).value.trim();
    const dayMatch = raw.match(/^(\d+)\s*ngÃ y\s*(\d{1,2}):(\d{2})$/i);
    const timeMatch = raw.match(/^(\d{1,2}):(\d{2})$/);
    if (dayMatch) {
        setTotal(Number(dayMatch[1]), Number(dayMatch[2]), Number(dayMatch[3]));
    } else if (timeMatch) {
        setTotal(0, Number(timeMatch[1]), Number(timeMatch[2]));
    }
};
</script>

<template>
    <span :class="{ error }" class="nts-editor-wrapped ntsControl">
        <input
            :disabled="!enable"
            :readonly="readonly"
            :value="displayText"
            autocomplete="off"
            class="nts-editor nts-input"
            type="text"
            @change="onInput"
        />
    </span>
</template>
