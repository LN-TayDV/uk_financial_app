<script lang="ts" setup>
/** Layout overview — separate page to links */
import {layoutCtrlHubItems} from '@view/demo/001/a/pages/_shared/catalog-hub-data';
import CatalogHubTable from '@view/demo/001/a/pages/_shared/CatalogHubTable.vue';

defineOptions({name: 'LayoutCtrlCatalogPage'});
</script>

<template>
    <div class="catalog-page-body">
        <h2>Control bố cục</h2>
        <p class="hint">Tabs · Wizard · Accordion, v.v. — xem trang catalog riêng + Usage/API.</p>
        <CatalogHubTable :rows="layoutCtrlHubItems"/>
    </div>
</template>
