<template>
    <screen-template :title="t('TSX001C_1')" screen-id="TSX001C">
        <div class="card p-6 text-center">
            <p class="text-muted">{{ t('TSX001C_2') }}</p>
            <p class="text-sm text-muted mt-2">{{ t('TSX001C_3') }}</p>
        </div>
    </screen-template>
</template>

<script lang="ts" setup>
import ScreenTemplate from '@/views/screens/ScreenTemplate.vue'
import {t} from './tsx001c.vm'
</script>
<style scoped src="./tsx001c.style.css"></style>
