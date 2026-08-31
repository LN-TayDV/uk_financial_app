<script lang="ts" setup>
/** tgrid.ts dkn.refButton */
import TGridMButton from './TGridMButton.vue';

const props = withDefaults(
    defineProps<{
        label?: string;
        buttonText?: string;
        labelBefore?: boolean;
        disabled?: boolean;
    }>(),
    {buttonText: '...'},
);

const emit = defineEmits<{
    (e: 'click', event: MouseEvent): void;
}>();
</script>

<template>
    <span v-if="labelBefore && label" class="mgrid-refer-text mg-right-margin">{{ label }}</span>
    <TGridMButton :disabled="disabled" :text="buttonText" @click="emit('click', $event as any)"/>
    <span v-if="!labelBefore && label" class="mgrid-refer-text">{{ label }}</span>
</template>
