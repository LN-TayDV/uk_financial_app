<script lang="ts" setup>

import FormulaMath from '@view/func/001/a/finance-formulas/components/identity/FormulaMath.vue';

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
