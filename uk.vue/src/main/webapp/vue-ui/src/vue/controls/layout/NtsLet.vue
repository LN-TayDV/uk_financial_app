<script lang="ts" setup>
/** let-ko-ext â€Etruyá»n biáº¿n scope vÃ o slot con (tÆ°Æ¡ng Ä‘Æ°Æ¡ng bindingContext.extend) */
defineOptions({name: 'NtsLet'});

defineProps<{
    bindings: Record<string, any>;
}>();
</script>

<template>
    <slot v-bind="bindings"/>
</template>
