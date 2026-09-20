<script lang="ts" setup>
import SplitCatalogShell from '@view/demo/001/a/catalog/shared/SplitCatalogShell.vue';
import LayoutPatternsCatalogPage from '@view/demo/001/a/pages/financial-layouts/LayoutPatternsCatalogPage.vue';

const vm = getModel('DEMO001_N');
vm.setupView();
</script>

<template>
    <SplitCatalogShell>
        <LayoutPatternsCatalogPage section="layout-compare"/>
    </SplitCatalogShell>
</template>

<style lang="scss" src="./demo001.n.style.scss"></style>
