<template>
    <screen-template :title="t('TSX003_TITLE')" screen-id="TSX003A">
        <div class="tsx003">
            <div class="container">
                <header class="cmd-bar">
                    <h1 class="cmd-bar__title">{{ t('TSX003_TITLE') }}</h1>
                </header>

                <div class="card">
                    <div class="card__body">
                        <p>TSX003 Screen Content</p>
                    </div>
                </div>
            </div>

            <div v-if="showToast" :class="'toast--' + toastType" class="toast" role="status">{{ toastMessage }}</div>
        </div>
    </screen-template>
</template>

<script lang="ts" setup>
import {onMounted} from 'vue'
import ScreenTemplate from '@/views/screens/ScreenTemplate.vue'
import {loadData, showToast, t, toastMessage, toastType} from './tsx003.vm'

onMounted(() => {
    loadData()
})
</script>
<style scoped src="./tsx003.style.css"></style>
