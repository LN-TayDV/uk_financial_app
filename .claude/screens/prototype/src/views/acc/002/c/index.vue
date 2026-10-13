<template>
    <screen-template>
        <div class="acc002c">
            <!-- Header -->
            <header class="screen-header">
                <h1 class="screen-title">{{ t('ACC002C_1') }}</h1>
            </header>

            <div class="card text-center">
                <p class="text-muted">{{ t('ACC002C_2') }}</p>
                <p class="text-sm text-muted mt-2">{{ t('ACC002C_3') }}</p>
            </div>
        </div>
    </screen-template>
</template>

<script lang="ts" setup>
import ScreenTemplate from '@/views/screens/ScreenTemplate.vue'
import {t} from './acc002c.vm'
</script>
<style scoped src="./acc002c.style.css"></style>
