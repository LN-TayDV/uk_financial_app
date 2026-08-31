<script lang="ts" setup>
/** tgrid.ts dkn.button / deleteButton */
defineProps<{
    text?: string;
    disabled?: boolean;
}>();

const emit = defineEmits<{
    (e: 'click', event: MouseEvent): void;
}>();
</script>

<template>
    <button
        :disabled="disabled"
        class="mbutton"
        tabindex="-1"
        type="button"
        @click.stop="emit('click', $event as any)"
    >
        {{ text }}
    </button>
</template>
