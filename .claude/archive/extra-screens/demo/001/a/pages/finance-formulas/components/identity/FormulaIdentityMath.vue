<script lang="ts" setup>
defineOptions({name: 'FormulaIdentityMath'});

defineProps<{
    text: string;
}>();
</script>

<template>
    <span :title="text">{{ text }}</span>
</template>
