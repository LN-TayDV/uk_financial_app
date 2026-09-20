<script lang="ts" setup>
/**
 * Catalogpagetemplate — Vue pattern (Demo / Result / Options / Vue Usage + API)
 * Tạo trang mới: copy template này thủ công; không thêm script rải trong view/.
 */
import {computed, ref} from 'vue';
import CatalogPageLayout from '@view/demo/001/a/pages/_shared/CatalogPageLayout.vue';
import CatalogDemoResult from '@view/demo/001/a/pages/_shared/CatalogDemoResult.vue';

defineOptions({name: '__COMPONENT_NAME__'});

const demoValue = ref('');

const vueUsage = `<!-- TODO: nts-* template -->`;

const resultRows = computed(() => [
    {label: 'value', value: String(demoValue.value)},
]);
</script>

<template>
    <CatalogPageLayout :vue-usage="vueUsage">
        <template #demo>
            <!-- TODO: Live demo -->
        </template>

        <template #result>
            <CatalogDemoResult :rows="resultRows"/>
        </template>

        <template #options>
            <!-- TODO: nts-checkbox etc. to Toggle props -->
        </template>

        <template #note>
            <b>Important:</b><br/>
            <!-- TODO: Notes for Vue migration -->
        </template>
    </CatalogPageLayout>
</template>
