<script setup lang="ts">
const vm = getModel('FFR003_A');
</script>

<template>
    <app-page-layout subtitle="業務画面">
        <div class="screen-body">
            <p v-if="vm.isReady">画面準備完了</p>
            <!-- 画面コンポーネント -->
        </div>
    </app-page-layout>
</template>

<style src="./ffr003.a.style.css"></style>
