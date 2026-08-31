<script lang="ts" setup>
/** sample/extra/textarea — dev tool → multiline-editor replacement note */
import {ref} from 'vue';

defineOptions({name: 'ExtraTextareaCatalogPage'});

const text = ref('Extra link to a UK company-internal tool sample.\nProduction screens use nts-multiline-editor.');
</script>

<template>
    <div class="catalog-page-body">
        <h2>Vùng text cho Hung</h2>
        <p class="hint">
            UK Extra dùng cho hỗ trợ phát triển — dùng <code>nts-multiline-editor</code> cho nhập trên màn.
        </p>
        <nts-multiline-editor v-model="text" :rows="5"/>
        <code>{{ text }}</code>
    </div>
</template>
