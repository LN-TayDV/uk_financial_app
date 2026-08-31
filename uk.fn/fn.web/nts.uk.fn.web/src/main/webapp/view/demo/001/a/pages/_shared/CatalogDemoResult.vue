<script lang="ts" setup>
/** DemoResult display — v-model / event result table */
defineOptions({name: 'CatalogDemoResult'});

export type CatalogResultRow = { label: string; value: string };

defineProps<{
    rows: CatalogResultRow[];
}>();
</script>

<template>
    <table class="catalog-table catalog-result-table">
        <tbody>
        <tr v-for="row in rows" :key="row.label">
            <th scope="row">{{ row.label }}</th>
            <td><code>{{ row.value }}</code></td>
        </tr>
        </tbody>
    </table>
</template>
