<script lang="ts" setup>
/**
 * tgrid.ts dkn.ramass â€Emedit input + datepicker (shared medit equivalent)
 * commit: Enter Â· chá»n ngÃ y trÃªn lá»‹ch Â· click ngoÃ i Ã´ (document endEdit)
 */
import {nextTick, onMounted, onUnmounted, toRef, watch} from 'vue';

import {useNtsDatepicker} from '../datepicker/useNtsDatepicker';

import {domRef} from './dom-ref';

declare const $: JQueryStatic;

/** CÃ¹ng táº§ng ComboBox/filter popup â€EtrÃ¡nh bá»Eche bá»Ÿi mgrid overlay */
const GRID_DATEPICKER_Z = 10000020;

const props = defineProps<{
    modelValue?: string;
    dateFormat?: string;
    enable?: boolean;
}>();

const emit = defineEmits<{
    (e: 'change', value: string | Date | null): void;
    (e: 'commit', value: string | null): void;
}>();

const inputRef = domRef();

function commitFromInput() {
    const el = inputRef.value as HTMLInputElement | null;
    emit('commit', el?.value ?? '');
}

function openPicker() {
    const el = inputRef.value as HTMLInputElement | null;
    if (!el || typeof $ === 'undefined') return;
    const $input = $(el);
    if (!$input.data('datepicker')) return;
    el.focus({preventScroll: true});
    $input.datepicker('show');
}

function onWrapperPointerDown(e: MouseEvent) {
    e.stopPropagation();
    openPicker();
}

function onWrapperClick(e: MouseEvent) {
    /* chenfengyuan globalClick â€Eclick td/padding coi lÃ  outside â†Ehide ngay */
    e.stopPropagation();
    openPicker();
}

useNtsDatepicker({
    inputRef,
    modelValue: toRef(props, 'modelValue'),
    enable: toRef(props, 'enable'),
    format: props.dateFormat ?? 'DD/MM/YYYY',
    autoHide: true,
    autoOpen: true,
    zIndex: GRID_DATEPICKER_Z,
    flipPicker: true,
    deferShowUntilClickEnd: false,
    onUpdate: (v) => emit('change', v),
    onChange: (v) => emit('change', v),
    onPickerPick: () => commitFromInput(),
});

watch(
    () => props.modelValue,
    (v) => {
        const el: any = inputRef.value;
        if (!el || document.activeElement === el) return;
        el.value = v ?? '';
    },
    {immediate: true},
);

onMounted(async () => {
    await nextTick();
    const el = inputRef.value as HTMLInputElement | null;
    if (!el) return;

    if (props.modelValue != null && props.modelValue !== '') {
        el.value = props.modelValue;
    }

    el.focus({preventScroll: true});
});

onUnmounted(() => {
    /* noop â€Elifecycle tied to parent edit session */
});
</script>

<template>
    <div
        class="medit-container nts-datepicker-wrapper tgrid-date-medit"
        @click.stop="onWrapperClick"
        @mousedown.stop="onWrapperPointerDown"
    >
        <input
            ref="inputRef"
            :disabled="!enable"
            autocomplete="off"
            class="medit halign-center medit-active ntsDatepicker"
            type="text"
            @keydown.enter.prevent="commitFromInput"
        />
    </div>
</template>
