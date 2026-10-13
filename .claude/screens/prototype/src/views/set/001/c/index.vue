<template>
    <screen-template :title="t('SET001C_1')" screen-id="SET001C">
        <div class="card p-6">
            <p class="text-muted">{{ t('SET001C_2') }}</p>
            <p class="text-sm text-muted mt-2">{{ t('SET001C_3') }}</p>
        </div>
    </screen-template>
</template>
<script lang="ts" setup>
import ScreenTemplate from '@/views/screens/ScreenTemplate.vue'
import {t} from './set001c.vm'
</script>
<style scoped src="./set001c.style.css"></style>
