<script lang="ts" setup>
/**
 * v-layout floating â€Egáº¯n .floating-btn + absolute lÃªn element (trong #functions-area)
 * KO: data-bind="floating: true, left: 100, bottom: -15"
 */
import {computed} from 'vue';

defineOptions({name: 'UiFloating', inheritAttrs: false});

const props = withDefaults(
    defineProps<{
        modelValue?: boolean;
        top?: number | string;
        left?: number | string;
        right?: number | string;
        bottom?: number | string;
    }>(),
    {modelValue: true},
);

const px = (v: number | string | undefined) => {
    if (v == null) return '';
    return `${v}px`.replace(/(px){2,}/, 'px').replace(/ptpx/, 'pt').replace(/%px/, '%');
};

const enabled = computed(() => props.modelValue);

const style = computed(() => ({
    top: enabled.value ? px(props.top) : '',
    left: enabled.value ? px(props.left) : '',
    right: enabled.value ? px(props.right) : '',
    bottom: enabled.value ? px(props.bottom) : '',
}));
</script>

<template>
    <div :class="{ 'floating-btn': enabled }" :style="style" v-bind="$attrs">
        <slot/>
    </div>
</template>
