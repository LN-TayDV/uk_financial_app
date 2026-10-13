<template>
    <screen-template>
        <div class="acc002">
            <!-- Header -->
            <header class="screen-header">
                <h1 class="screen-title">{{ t('ACC002_1') }}</h1>
            </header>

            <div class="card text-center">
                <p class="text-muted">{{ t('ACC002_2') }}</p>
                <p class="text-sm text-muted mt-2">{{ t('ACC002_3') }}</p>
            </div>
        </div>
    </screen-template>
</template>

<script lang="ts" setup>
import ScreenTemplate from '@/views/screens/ScreenTemplate.vue'
import {t} from './acc002.vm'
</script>
<style scoped src="./acc002.style.css"></style>
