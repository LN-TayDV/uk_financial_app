<script lang="ts" setup>
/** sample/customtag/uncategorizedtag — miscellaneous tags */
import {useCatalogNavigate} from '@view/demo/001/a/catalog/bootstrap/use-catalog-navigate';

defineOptions({name: 'TagUncategorizedCatalogPage'});

const navigate = useCatalogNavigate();

const miscItems = [
    {id: 'util-i18n', label: 'i18n tag', note: 'v-i18n / loadI18nResources'},
    {id: 'notification', label: 'Notification', note: 'ui-notification'},
    {id: 'prettify', label: 'Prettify display', note: 'nts-prettify'},
    {id: 'form-label', label: 'Label', note: 'nts-form-label'},
];
</script>

<template>
    <div class="catalog-page-body">
        <h2>Tag series chưa phân loại</h2>
        <p class="hint">Tag UK lẻ ánh xạ sang component Vue riêng.</p>
        <table class="catalog-table">
            <thead>
            <tr>
                <th>e.g.</th>
                <th>Vue</th>
                <th/>
            </tr>
            </thead>
            <tbody>
            <tr v-for="row in miscItems" :key="row.id">
                <td>{{ row.label }}</td>
                <td><code>{{ row.note }}</code></td>
                <td>
                    <button class="demo-btn" type="button" @click="navigate(row.id)">Open</button>
                </td>
            </tr>
            </tbody>
        </table>
    </div>
</template>
