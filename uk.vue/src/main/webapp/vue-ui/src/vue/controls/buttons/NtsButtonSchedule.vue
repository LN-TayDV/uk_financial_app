<script lang="ts" setup>
/** v-button btn-schedule */
import {computed, ref} from 'vue';
import {useI18nText} from '../../composables/useI18n';
import {resolveIconName} from '../../core/types';
import NtsSvgIcon from '../../feedback/NtsSvgIcon.vue';
import {isVButtonSelected, toggleVButtonState} from './v-button-selection';

defineOptions({name: 'NtsButtonSchedule'});

const props = withDefaults(
    defineProps<{
        modelValue?: any | any[];
        value?: any;
        label?: string;
        text?: string;
        icon?: string;
        width?: number;
        height?: number;
        enable?: boolean;
        disabled?: boolean;
    }>(),
    {enable: true, width: 40, height: 32},
);

const emit = defineEmits<{
    'update:modelValue': [value: any | any[]];
    click: [e: MouseEvent];
}>();

const active = ref(false);
const label = useI18nText(() => props.text ?? props.label);
const isDisabled = computed(() => props.disabled || !props.enable);

const selected = computed(() => isVButtonSelected(props.modelValue, props.value));

const iconName = computed(() => {
    if (!props.icon) return '';
    return resolveIconName(props.icon, {
        disabled: isDisabled.value,
        active: active.value,
        selected: selected.value,
    });
});

/** KO: khÃ´ng cÃ³ text â†E.icon */
const isIconOnly = computed(() => !label.value?.trim());

const onMouseDown = () => {
    if (isDisabled.value) return;
    active.value = true;
    emit('update:modelValue', toggleVButtonState(props.modelValue, props.value) as any);
};

const onMouseUp = () => {
    active.value = false;
};
</script>

<template>
    <button
        :class="{ selected, icon: isIconOnly || !!icon }"
        :disabled="isDisabled"
        class="proceed schedule"
        type="button"
        @mousedown="onMouseDown"
        @mouseup="onMouseUp"
    >
        <NtsSvgIcon
            v-if="icon"
            :height="height"
            :name="iconName"
            :width="width"
            class="svg"
        />
        <span v-if="label">{{ label }}</span>
        <slot v-else/>
    </button>
</template>
