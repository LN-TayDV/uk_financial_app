<script lang="ts" setup>
/** v-icon svg-icon â€EtÆ°Æ¡ng Ä‘Æ°Æ¡ng v-icon.ts (inline SVG) */
import {computed} from 'vue';
import {getSvgIconMarkup} from './svg-icons';

defineOptions({name: 'NtsSvgIcon', inheritAttrs: false});

const props = withDefaults(
    defineProps<{
        name?: string;
        size?: number | string;
        width?: number | string;
        height?: number | string;
    }>(),
    {},
);

const inner = computed(() => getSvgIconMarkup(props.name));

/** legacy: size || width || 12 */
const sizeNum = computed(() => {
    const raw = props.size ?? props.width ?? props.height ?? 12;
    const n = Number(raw);
    return Number.isFinite(n) && n > 0 ? n : 12;
});

const w = computed(() => String(props.size ?? props.width ?? sizeNum.value));
const h = computed(() => String(props.size ?? props.height ?? sizeNum.value));
</script>

<template>
    <svg
        :height="h"
        :viewBox="`0 0 ${sizeNum} ${sizeNum}`"
        :width="w"
        fill="none"
        v-bind="$attrs"
        xmlns="http://www.w3.org/2000/svg"
        v-html="inner"
    />
</template>
