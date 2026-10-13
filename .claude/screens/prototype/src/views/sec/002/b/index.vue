<template>
    <screen-template :title="t('SEC002B_1')" screen-id="SEC002B">
        <div class="card p-6 text-center">
            <p class="text-muted">{{ t('SEC002B_2') }}</p>
            <p class="text-sm text-muted mt-2">{{ t('SEC002B_3') }}</p>
        </div>
    </screen-template>
</template>

<script lang="ts" setup>
import ScreenTemplate from '@/views/screens/ScreenTemplate.vue'
import {t} from './sec002b.vm'
</script>
<style scoped src="./sec002b.style.css"></style>
