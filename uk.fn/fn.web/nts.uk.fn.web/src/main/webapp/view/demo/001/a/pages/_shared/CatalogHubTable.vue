<script lang="ts" setup>
/** Hub pageshared — Link table to individual catalog pages */
import type {CatalogHubRow} from './catalog-hub-data';
import {useCatalogNavigate} from '@view/demo/001/a/catalog/bootstrap/use-catalog-navigate';

defineOptions({name: 'CatalogHubTable'});

defineProps<{
    rows: CatalogHubRow[];
}>();

const navigate = useCatalogNavigate();
</script>

<template>
    <table class="catalog-table demo-hub-table">
        <thead>
        <tr>
            <th>Field</th>
            <th>Vue component</th>
            <th/>
        </tr>
        </thead>
        <tbody>
        <tr v-for="row in rows" :key="row.id">
            <td>{{ row.label }}</td>
            <td><code>{{ row.note }}</code></td>
            <td>
                <button class="demo-btn" type="button" @click="navigate(row.id)">Open</button>
            </td>
        </tr>
        </tbody>
    </table>
</template>
