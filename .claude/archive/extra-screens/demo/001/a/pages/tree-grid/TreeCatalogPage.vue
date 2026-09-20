<script lang="ts" setup>
/** Tree overview — links to separate pages */
import {treeHubItems} from '@view/demo/001/a/pages/_shared/catalog-hub-data';
import CatalogHubTable from '@view/demo/001/a/pages/_shared/CatalogHubTable.vue';

defineOptions({name: 'TreeCatalogPage'});
</script>

<template>
    <div class="catalog-page-body">
        <h2>Tree</h2>
        <p class="hint">Xem trang riêng cho Tree, TreeGrid và tích hợp SearchBox.</p>
        <CatalogHubTable :rows="treeHubItems"/>
    </div>
</template>
