<template>
    <screen-template :title="t('ACC002C_1')" screen-id="ACC002C">
        <div class="card p-6 text-center">
            <p class="text-muted">{{ t('ACC002C_2') }}</p>
            <p class="text-sm text-muted mt-2">{{ t('ACC002C_3') }}</p>
        </div>
    </screen-template>
</template>

<script lang="ts" setup>
import ScreenTemplate from '@/views/screens/ScreenTemplate.vue'
import {t} from './acc002c.vm'
</script>
<style scoped src="./acc002c.style.css"></style>
