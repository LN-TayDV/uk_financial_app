<template>
    <screen-template :title="t('APA003_1')" screen-id="APA003A">
        <div class="card p-6 text-center">
            <p class="text-muted">{{ t('APA003_2') }}</p>
            <p class="text-sm text-muted mt-2">{{ t('APA003_3') }}</p>
        </div>
    </screen-template>
</template>

<script lang="ts" setup>
import ScreenTemplate from '@/views/screens/ScreenTemplate.vue'
import {t} from './apa003.vm'
</script>
<style scoped src="./apa003.style.css"></style>
