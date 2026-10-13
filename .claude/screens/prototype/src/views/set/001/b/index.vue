<template>
    <screen-template :title="t('SET001B_1')" screen-id="SET001B">
        <div class="card p-6">
            <p class="text-muted">{{ t('SET001B_2') }}</p>
            <p class="text-sm text-muted mt-2">{{ t('SET001B_3') }}</p>
        </div>
    </screen-template>
</template>
<script lang="ts" setup>
import ScreenTemplate from '@/views/screens/ScreenTemplate.vue'
import {t} from './set001b.vm'
</script>
<style scoped src="./set001b.style.css"></style>
