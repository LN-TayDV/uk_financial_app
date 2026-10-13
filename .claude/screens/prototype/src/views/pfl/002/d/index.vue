<template>
    <screen-template :title="t('PFL002D_1')" screen-id="PFL002D">
        <div class="card p-6 text-center">
            <p class="text-muted">{{ t('PFL002D_2') }}</p>
            <p class="text-sm text-muted mt-2">{{ t('PFL002D_3') }}</p>
        </div>
    </screen-template>
</template>

<script lang="ts" setup>
import ScreenTemplate from '@/views/screens/ScreenTemplate.vue'
import {t} from './pfl002d.vm'
</script>
<style scoped src="./pfl002d.style.css"></style>
