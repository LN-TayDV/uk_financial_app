<script lang="ts" setup>
/** tgrid.ts dkn.flexImage / image */
const props = defineProps<{
    source?: string;
    clickable?: boolean;
    disabled?: boolean;
}>();

const emit = defineEmits<{
    (e: 'click', event: MouseEvent): void;
}>();
</script>

<template>
    <span
        v-if="source"
        :class="source"
        :style="clickable && !disabled ? { cursor: 'pointer' } : undefined"
        @click.stop="clickable && !disabled && emit('click', $event as any)"
    />
</template>
