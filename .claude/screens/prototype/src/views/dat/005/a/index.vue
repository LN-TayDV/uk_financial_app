<template>
    <screen-template :title="t('DAT005_1')" screen-id="DAT005A">
        <div class="card p-6 text-center">
            <p class="text-muted">{{ t('DAT005_2') }}</p>
            <p class="text-sm text-muted mt-2">{{ t('DAT005_3') }}</p>
        </div>
    </screen-template>
</template>

<script lang="ts" setup>
import ScreenTemplate from '@/views/screens/ScreenTemplate.vue'
import {t} from './dat005.vm'
</script>
<style scoped src="./dat005.style.css"></style>
