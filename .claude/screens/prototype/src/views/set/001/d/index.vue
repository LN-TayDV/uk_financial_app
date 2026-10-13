<template>
    <screen-template :title="t('SET001D_1')" screen-id="SET001D">
        <div class="card p-6">
            <p class="text-muted">{{ t('SET001D_2') }}</p>
            <p class="text-sm text-muted mt-2">{{ t('SET001D_3') }}</p>
        </div>
    </screen-template>
</template>
<script lang="ts" setup>
import ScreenTemplate from '@/views/screens/ScreenTemplate.vue'
import {t} from './set001d.vm'
</script>
<style scoped src="./set001d.style.css"></style>
