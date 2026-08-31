<script lang="ts" setup>
/** List overview — separate page to links */
import {listsHubItems} from '@view/demo/001/a/pages/_shared/catalog-hub-data';
import CatalogHubTable from '@view/demo/001/a/pages/_shared/CatalogHubTable.vue';

defineOptions({name: 'ListsCatalogPage'});
</script>

<template>
    <div class="catalog-page-body">
        <h2>Danh sách / GridList</h2>
        <p class="hint">Component danh sách nằm ở trang catalog riêng kèm Usage/API.</p>
        <CatalogHubTable :rows="listsHubItems"/>
    </div>
</template>
