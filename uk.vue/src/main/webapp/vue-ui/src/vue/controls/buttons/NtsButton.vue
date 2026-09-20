<script lang="ts" setup>
/**
 * NÃºt hÃ nh Ä‘á»™ng thÆ°á»ng (khÃ´ng pháº£i link/toggle) â€” dÃ¹ng class native sáºµn cÃ³ á»Ÿ _button.scss
 * (proceed/green, danger/red, transparent, small/large/x-large) thay vÃ¬ .link (min-width 393px).
 */
import {computed, useSlots} from 'vue';
import {useI18nText} from '../../composables/useI18n';

defineOptions({name: 'NtsButton'});

const props = withDefaults(
    defineProps<{
        text?: string;
        variant?: 'default' | 'primary' | 'danger' | 'transparent';
        size?: 'small' | 'normal' | 'large' | 'x-large';
        block?: boolean;
        disabled?: boolean;
    }>(),
    {variant: 'default', size: 'normal'},
);

const emit = defineEmits<{
    click: [event: MouseEvent];
}>();

const slots = useSlots();
const hasSlot = computed(() => !!slots.default);
const labelFromProp = useI18nText(() => props.text);

const variantClass = computed(() => {
    switch (props.variant) {
        case 'primary':
            return 'proceed';
        case 'danger':
            return 'danger';
        case 'transparent':
            return 'transparent';
        default:
            return '';
    }
});

const sizeClass = computed(() => (props.size === 'normal' ? '' : props.size));

const onClick = (e: MouseEvent) => {
    if (props.disabled) return;
    emit('click', e);
};
</script>

<template>
    <button
        :class="[variantClass, sizeClass, { block }]"
        :disabled="disabled"
        type="button"
        @click="onClick"
    >
        <slot v-if="hasSlot"/>
        <span v-else>{{ labelFromProp }}</span>
    </button>
</template>
