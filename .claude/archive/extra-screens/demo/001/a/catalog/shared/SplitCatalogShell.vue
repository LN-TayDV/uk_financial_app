<script lang="ts" setup>
/** 分割画面 — catalog ページを ComponentCatalogShell でラップ */
import ComponentCatalogShell from './ComponentCatalogShell.vue';

defineOptions({name: 'SplitCatalogShell'});
</script>

<template>
    <ComponentCatalogShell>
        <slot/>
    </ComponentCatalogShell>
</template>
