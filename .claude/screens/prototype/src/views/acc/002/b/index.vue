<template>
    <screen-template>
        <div class="acc002b">
            <!-- Header -->
            <header class="screen-header">
                <h1 class="screen-title">{{ t('ACC002B_1') }}</h1>
            </header>

            <div class="card text-center">
                <p class="text-muted">{{ t('ACC002B_2') }}</p>
                <p class="text-sm text-muted mt-2">{{ t('ACC002B_3') }}</p>
            </div>
        </div>
    </screen-template>
</template>

<script lang="ts" setup>
import ScreenTemplate from '@/views/screens/ScreenTemplate.vue'
import {t} from './acc002b.vm'
</script>
<style scoped src="./acc002b.style.css"></style>
