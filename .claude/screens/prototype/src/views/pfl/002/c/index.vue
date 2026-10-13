<template>
    <screen-template :title="t('PFL002C_1')" screen-id="PFL002C">
        <div class="card p-6 text-center">
            <p class="text-muted">{{ t('PFL002C_2') }}</p>
            <p class="text-sm text-muted mt-2">{{ t('PFL002C_3') }}</p>
        </div>
    </screen-template>
</template>

<script lang="ts" setup>
import ScreenTemplate from '@/views/screens/ScreenTemplate.vue'
import {t} from './pfl002c.vm'
</script>
<style scoped src="./pfl002c.style.css"></style>
