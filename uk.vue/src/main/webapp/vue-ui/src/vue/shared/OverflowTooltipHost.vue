<script lang="ts" setup>
import {Teleport} from 'vue';
import {CELL_OVERFLOW_TOOLTIP_CLASS} from './cell-overflow-tooltip';

defineOptions({name: 'OverflowTooltipHost'});

const props = defineProps<{
    visible: boolean;
    text: string;
    left: number;
    top: number;
    maxWidth: number;
    minWidth?: number;
}>();
</script>

<template>
    <Teleport to="body">
        <div
            v-if="visible && text"
            :class="CELL_OVERFLOW_TOOLTIP_CLASS"
            :style="{
                position: 'fixed',
                left: `${left}px`,
                top: `${top}px`,
                maxWidth: maxWidth > 0 ? `${maxWidth}px` : undefined,
                minWidth: minWidth && minWidth > 0 ? `${minWidth}px` : undefined,
                zIndex: 120100,
            }"
            role="tooltip"
        >
            {{ text }}
        </div>
    </Teleport>
</template>
