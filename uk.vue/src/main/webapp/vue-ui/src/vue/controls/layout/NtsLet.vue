<script lang="ts" setup>
/** let-ko-ext  Etruyền biến scope vào slot con (tương đương bindingContext.extend) */
defineOptions({name: 'NtsLet'});

defineProps<{
    bindings: Record<string, any>;
}>();
</script>

<template>
    <slot v-bind="bindings"/>
</template>
