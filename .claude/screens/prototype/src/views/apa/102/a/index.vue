<template>
    <screen-template :title="t('APA102_1')" screen-id="APA102A">
        <div class="card p-6 text-center">
            <p class="text-muted">{{ t('APA102_2') }}</p>
            <p class="text-sm text-muted mt-2">{{ t('APA102_3') }}</p>
        </div>
    </screen-template>
</template>

<script lang="ts" setup>
import ScreenTemplate from '@/views/screens/ScreenTemplate.vue'
import {t} from './apa102.vm'
</script>
<style scoped src="./apa102.style.css"></style>
