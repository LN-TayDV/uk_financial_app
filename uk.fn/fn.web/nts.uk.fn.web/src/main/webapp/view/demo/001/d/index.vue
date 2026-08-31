<script lang="ts" setup>
import SplitCatalogShell from '@view/demo/001/a/catalog/shared/SplitCatalogShell.vue';
import AppWorkspaceLayoutCatalogPage from '@view/demo/001/a/pages/financial-layouts/AppWorkspaceLayoutCatalogPage.vue';

const vm = getModel('DEMO001_D');
vm.setupView();
</script>

<template>
    <SplitCatalogShell>
        <AppWorkspaceLayoutCatalogPage/>
    </SplitCatalogShell>
</template>

<style lang="scss" src="./demo001.d.style.scss"></style>
