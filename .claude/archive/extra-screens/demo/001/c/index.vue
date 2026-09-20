<script lang="ts" setup>
import SplitCatalogShell from '@view/demo/001/a/catalog/shared/SplitCatalogShell.vue';
import AppPageLayoutCatalogPage from '@view/demo/001/a/pages/financial-layouts/AppPageLayoutCatalogPage.vue';

const vm = getModel('DEMO001_C');
vm.setupView();
</script>

<template>
    <SplitCatalogShell>
        <AppPageLayoutCatalogPage/>
    </SplitCatalogShell>
</template>

<style lang="scss" src="./demo001.c.style.scss"></style>
