<script lang="ts" setup>
/** Misc overview — separate page to links */
import {miscHubItems} from '@view/demo/001/a/pages/_shared/catalog-hub-data';
import CatalogHubTable from '@view/demo/001/a/pages/_shared/CatalogHubTable.vue';

defineOptions({name: 'MiscCatalogPage'});
</script>

<template>
    <div class="catalog-page-body">
        <h2>Control khác</h2>
        <p class="hint">Control khác nằm ở trang riêng. Xem thêm tiện ích file-upload.</p>
        <CatalogHubTable :rows="miscHubItems"/>
    </div>
</template>
