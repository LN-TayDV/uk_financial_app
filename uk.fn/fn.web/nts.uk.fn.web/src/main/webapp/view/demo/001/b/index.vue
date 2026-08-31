<script lang="ts" setup>
import SplitCatalogShell from '@view/demo/001/a/catalog/shared/SplitCatalogShell.vue';
import ScreenLayoutCatalogPage from '@view/demo/001/a/pages/financial-layouts/ScreenLayoutCatalogPage.vue';

const vm = getModel('DEMO001_B');
vm.setupView();
</script>

<template>
    <SplitCatalogShell>
        <ScreenLayoutCatalogPage/>
    </SplitCatalogShell>
</template>

<style lang="scss" src="./demo001.b.style.scss"></style>
