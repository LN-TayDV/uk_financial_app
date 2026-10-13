<template>
    <screen-template :title="t('PFL002B_1')" screen-id="PFL002B">
        <div class="card p-6 text-center">
            <p class="text-muted">{{ t('PFL002B_2') }}</p>
            <p class="text-sm text-muted mt-2">{{ t('PFL002B_3') }}</p>
        </div>
    </screen-template>
</template>

<script lang="ts" setup>
import ScreenTemplate from '@/views/screens/ScreenTemplate.vue'
import {t} from './pfl002b.vm'
</script>
<style scoped src="./pfl002b.style.css"></style>
