<script lang="ts" setup>
/** TÆ°Æ¡ng Ä‘Æ°Æ¡ng btn-link / v-button links */
import {computed, ref, useSlots} from 'vue';
import {useI18nText} from '../../composables/useI18n';
import {resolveIconName} from '../../core/types';
import NtsSvgIcon from '../../feedback/NtsSvgIcon.vue';
import {isVButtonSelected, toggleVButtonState} from './v-button-selection';

defineOptions({name: 'NtsButtonLink'});

const props = withDefaults(
    defineProps<{
        modelValue?: any | any[];
        value?: any;
        text?: string;
        icon?: string;
        width?: number;
        height?: number;
        disabled?: boolean;
        /** _button.scss button.link.large */
        large?: boolean;
    }>(),
    {width: 40, height: 32},
);

const emit = defineEmits<{
    'update:modelValue': [value: any | any[]];
    click: [event: MouseEvent];
}>();

const slots = useSlots();
const active = ref(false);
const labelFromProp = useI18nText(() => props.text);
const hasSlot = computed(() => !!slots.default);
const hasIcon = computed(() => !!props.icon);

const selected = computed(() => isVButtonSelected(props.modelValue, props.value));

const iconName = computed(() => {
    if (!props.icon) return '';
    return resolveIconName(props.icon, {
        disabled: props.disabled,
        active: active.value,
        selected: selected.value,
    });
});

const arrowIcon = computed(() =>
    resolveIconName('ARROW_RIGHT', {
        disabled: props.disabled,
        active: active.value,
        selected: selected.value,
    }),
);

/** KO: cÃ³ icon vÃ  khÃ´ng .large thÃ¬ thÃªm .icon */
const showIconLayout = computed(() => hasIcon.value && !props.large);

const applyToggle = () => {
    if (props.disabled) return;
    emit('update:modelValue', toggleVButtonState(props.modelValue, props.value) as any);
};

const onMouseDown = () => {
    if (props.disabled) return;
    active.value = true;
    applyToggle();
};

const onMouseUp = () => {
    active.value = false;
};

const onClick = (e: MouseEvent) => {
    if (props.disabled) return;
    applyToggle();
    emit('click', e as any);
};
</script>

<template>
    <button
        :class="{ selected, icon: showIconLayout, large: large }"
        :disabled="disabled"
        class="link"
        type="button"
        @click="onClick"
        @mousedown="onMouseDown"
        @mouseup="onMouseUp"
    >
        <NtsSvgIcon
            v-if="hasIcon"
            :height="height"
            :name="iconName"
            :width="width"
            class="svg"
        />
        <span>
            <slot v-if="hasSlot"/>
            <template v-else>{{ labelFromProp }}</template>
        </span>
        <NtsSvgIcon :height="10" :name="arrowIcon" :width="10" class="svg"/>
    </button>
</template>
