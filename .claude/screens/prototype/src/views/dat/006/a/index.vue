<template>
    <screen-template :title="t('DAT006_1')" screen-id="DAT006A">
        <div class="card p-6 text-center">
            <p class="text-muted">{{ t('DAT006_2') }}</p>
            <p class="text-sm text-muted mt-2">{{ t('DAT006_3') }}</p>
        </div>
    </screen-template>
</template>

<script lang="ts" setup>
import ScreenTemplate from '@/views/screens/ScreenTemplate.vue'
import {t} from './dat006.vm'
</script>
<style scoped src="./dat006.style.css"></style>
