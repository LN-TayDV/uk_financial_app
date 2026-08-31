<script lang="ts" setup>
/** tgrid.ts dkn.linkLabel */
import {TG_LINK_DISABLED} from './theme-colors';

const props = defineProps<{
    text?: string;
    disabled?: boolean;
}>();

const emit = defineEmits<{
    (e: 'click', event: MouseEvent): void;
}>();
</script>

<template>
    <a
        :style="disabled ? { color: TG_LINK_DISABLED, cursor: 'default' } : undefined"
        class="mlink-button"
        href="javascript:void(0)"
        @click.prevent.stop="!disabled && emit('click', $event as any)"
    >
        {{ text }}
    </a>
</template>
