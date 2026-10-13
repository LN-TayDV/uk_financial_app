<template>
    <screen-template :title="t('TSX001B_1')" screen-id="TSX001B">
        <div class="card p-6 text-center">
            <p class="text-muted">{{ t('TSX001B_2') }}</p>
            <p class="text-sm text-muted mt-2">{{ t('TSX001B_3') }}</p>
        </div>
    </screen-template>
</template>

<script lang="ts" setup>
import ScreenTemplate from '@/views/screens/ScreenTemplate.vue'
import {t} from './tsx001b.vm'
</script>
<style scoped src="./tsx001b.style.css"></style>
