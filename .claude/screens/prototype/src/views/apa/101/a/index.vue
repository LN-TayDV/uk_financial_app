<template>
    <screen-template :title="t('APA101_1')" screen-id="APA101A">
        <div class="card p-6 text-center">
            <p class="text-muted">{{ t('APA101_2') }}</p>
            <p class="text-sm text-muted mt-2">{{ t('APA101_3') }}</p>
        </div>
    </screen-template>
</template>

<script lang="ts" setup>
import ScreenTemplate from '@/views/screens/ScreenTemplate.vue'
import {t} from './apa101.vm'
</script>
<style scoped src="./apa101.style.css"></style>
