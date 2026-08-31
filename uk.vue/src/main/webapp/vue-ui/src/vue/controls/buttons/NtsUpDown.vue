<script lang="ts" setup>
/**
 * updown-button-ko-ext ntsUpDown
 * Cha xử lý sắp xếp selectedIds và dataSource
 */
import {computed} from 'vue';

defineOptions({name: 'NtsUpDown'});

const props = withDefaults(
    defineProps<{
        enable?: boolean;
        height?: number | string;
        tabindex?: number | string;
    }>(),
    {enable: true, tabindex: 0},
);

const emit = defineEmits<{
    moveUp: [];
    moveDown: [];
}>();

/** KO: đặt height cho cả .ntsUpDown và .upDown-container */
const sizeStyle = computed(() => {
    if (props.height === undefined || props.height === null || props.height === '') {
        return undefined;
    }
    const h = typeof props.height === 'number' ? `${props.height}px` : props.height;
    return {height: h};
});
</script>

<template>
    <div
        :style="sizeStyle"
        class="ntsComponent ntsUpDown"
        tabindex="-1"
    >
        <div :style="sizeStyle" class="upDown-container">
            <button
                :disabled="!enable"
                :tabindex="tabindex"
                class="ntsUpButton ntsButton ntsUpDownButton auto-height"
                type="button"
                @click="emit('moveUp')"
            >
                <i class="icon icon-button-arrow-top"/>
            </button>
            <button
                :disabled="!enable"
                :tabindex="tabindex"
                class="ntsDownButton ntsButton ntsUpDownButton auto-height"
                type="button"
                @click="emit('moveDown')"
            >
                <i class="icon icon-button-arrow-bottom"/>
            </button>
        </div>
    </div>
</template>
