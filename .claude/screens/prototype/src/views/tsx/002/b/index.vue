<template>
    <screen-template :title="t('TSX002B_1')" screen-id="TSX002B">
        <div class="card p-6 text-center">
            <p class="text-muted">{{ t('TSX002B_2') }}</p>
            <p class="text-sm text-muted mt-2">{{ t('TSX002B_3') }}</p>
        </div>
    </screen-template>
</template>

<script lang="ts" setup>
import ScreenTemplate from '@/views/screens/ScreenTemplate.vue'
import {t} from './tsx002b.vm'
</script>
<style scoped src="./tsx002b.style.css"></style>
