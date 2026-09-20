<script lang="ts" setup>
/**
 * colorpicker-ko.ext / ntsColorPicker â€Espectrum.js
 */
import {ref, toRef} from 'vue';
import {useNtsColorPicker} from './colorpicker/useNtsColorPicker';

defineOptions({name: 'NtsColorPicker'});

const props = withDefaults(
    defineProps<{
        modelValue?: string | null;
        enable?: boolean;
        required?: boolean;
        width?: number;
        name?: string;
    }>(),
    {enable: true, required: false},
);

const emit = defineEmits<{
    'update:modelValue': [value: string | null];
    change: [value: string | null];
}>();

const containerRef = ref<any>(null);
const inputRef = ref<any>(null);

useNtsColorPicker({
    inputRef,
    containerRef,
    modelValue: toRef(props, 'modelValue'),
    enable: toRef(props, 'enable'),
    required: toRef(props, 'required'),
    width: toRef(props, 'width'),
    name: toRef(props, 'name'),
    onUpdate: (v) => emit('update:modelValue', v as any),
    onChange: (v) => emit('change', v as any),
});
</script>

<template>
    <div
        ref="containerRef"
        class="ntsControl ntsColorPicker_Container"
        style="min-height: 32px"
        tabindex="0"
    >
        <input ref="inputRef" class="ntsColorPicker" type="text"/>
    </div>
</template>
