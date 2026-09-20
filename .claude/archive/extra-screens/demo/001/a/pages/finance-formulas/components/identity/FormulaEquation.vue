<script lang="ts" setup>

import FormulaMath from '@view/demo/001/a/pages/finance-formulas/components/identity/FormulaMath.vue';

defineOptions({name: 'FormulaEquation'});

withDefaults(
    defineProps<{
        equation: string;
        displayMode?: boolean;
        variant?: 'inline' | 'list' | 'table' | 'head';
    }>(),
    {displayMode: false, variant: 'inline'},
);
</script>

<template>
    <FormulaMath
        :display-mode="displayMode"
        :equation="equation"
        :variant="variant"
    />
</template>
