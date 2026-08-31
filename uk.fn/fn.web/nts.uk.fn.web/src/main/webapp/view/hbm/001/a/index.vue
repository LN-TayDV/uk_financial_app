<script setup lang="ts">
const vm = getModel('HBM001_A');
</script>

<template>
    <app-page-layout subtitle="勤怠デモ画面">
        <div class="screen-body">
            <p v-if="vm.isReady">画面準備完了</p>
            <!-- 画面コンポーネント -->
        </div>
    </app-page-layout>
</template>

<style src="./hbm001.a.style.css"></style>
