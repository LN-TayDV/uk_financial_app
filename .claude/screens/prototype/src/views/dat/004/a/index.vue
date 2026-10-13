<template>
    <screen-template :title="t('DAT004_1')" screen-id="DAT004A">
        <div class="card p-6 text-center">
            <p class="text-muted">{{ t('DAT004_2') }}</p>
            <p class="text-sm text-muted mt-2">{{ t('DAT004_3') }}</p>
        </div>
    </screen-template>
</template>

<script lang="ts" setup>
import ScreenTemplate from '@/views/screens/ScreenTemplate.vue'
import {t} from './dat004.vm'
</script>
<style scoped src="./dat004.style.css"></style>
