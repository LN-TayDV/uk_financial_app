<script lang="ts" setup>
/**
 * Slider kÃ©o real-time (v-model number) â€” chÆ°a cÃ³ control nÃ o tÆ°Æ¡ng Ä‘Æ°Æ¡ng trọng catalog cÅ©,
 * dÃ¹ng cho khá»‘i "thá»­ giáº£ Ä‘á»‹nh" (thay input[type=range] thuáº§n tá»± viáº¿t tay á»Ÿ tá»«ng mÃ n).
 */
import {computed} from 'vue';

defineOptions({name: 'NtsSlider'});

const props = withDefaults(
    defineProps<{
        modelValue: number;
        min?: number;
        max?: number;
        step?: number;
        enable?: boolean;
        label?: string;
        showValue?: boolean;
        formatValue?: (value: number) => string;
    }>(),
    {
        min: 0,
        max: 100,
        step: 1,
        enable: true,
        label: undefined,
        showValue: true,
        formatValue: undefined,
    },
);

const emit = defineEmits<{
    'update:modelValue': [value: number];
    change: [value: number];
}>();

const displayValue = computed(() =>
    props.formatValue ? props.formatValue(props.modelValue) : String(props.modelValue),
);

function onInput(event: Event) {
    const value = Number((event.target as HTMLInputElement).value);
    emit('update:modelValue', value);
}

function onChange(event: Event) {
    emit('change', Number((event.target as HTMLInputElement).value));
}
</script>

<template>
    <div class="nts-slider" :class="{'nts-slider--disabled': !enable}">
        <label v-if="label || $slots.label" class="nts-slider__label">
            <slot name="label">{{ label }}</slot>
        </label>
        <div class="nts-slider__row">
            <input
                class="nts-slider__input"
                type="range"
                :min="min"
                :max="max"
                :step="step"
                :value="modelValue"
                :disabled="!enable"
                @input="onInput"
                @change="onChange"
            />
            <span v-if="showValue" class="nts-slider__value">
                <slot name="value" :value="modelValue">{{ displayValue }}</slot>
            </span>
        </div>
    </div>
</template>

<style scoped>
.nts-slider {
    display: flex;
    flex-direction: column;
    gap: 6px;
}

.nts-slider__label {
    font-size: 13px;
    color: var(--uk-app-text-muted, #6b7280);
}

.nts-slider__row {
    display: flex;
    align-items: center;
    gap: 12px;
}

.nts-slider__value {
    min-width: 3.5em;
    font-weight: 600;
    color: var(--uk-app-text, #1f2937);
    font-variant-numeric: tabular-nums;
}

.nts-slider__input {
    flex: 1 1 auto;
    min-width: 0;
    appearance: none;
    -webkit-appearance: none;
    height: 4px;
    border-radius: 999px;
    background: var(--uk-app-border, #d0d5dd);
    outline: none;
}

.nts-slider__input::-webkit-slider-thumb {
    appearance: none;
    -webkit-appearance: none;
    width: 16px;
    height: 16px;
    border-radius: 50%;
    background: var(--uk-app-primary, #007c58);
    cursor: pointer;
    border: 2px solid var(--uk-app-surface, #fff);
    box-shadow: 0 0 0 1px var(--uk-app-primary, #007c58);
}

.nts-slider__input::-moz-range-thumb {
    width: 16px;
    height: 16px;
    border-radius: 50%;
    background: var(--uk-app-primary, #007c58);
    cursor: pointer;
    border: 2px solid var(--uk-app-surface, #fff);
    box-shadow: 0 0 0 1px var(--uk-app-primary, #007c58);
}

.nts-slider--disabled .nts-slider__input {
    opacity: 0.5;
    cursor: not-allowed;
}

.nts-slider--disabled .nts-slider__input::-webkit-slider-thumb {
    cursor: not-allowed;
}
</style>
