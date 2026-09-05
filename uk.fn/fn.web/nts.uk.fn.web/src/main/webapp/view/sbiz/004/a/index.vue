<script setup lang="ts">
/** SBIZ-004 — A04: Danh mục nguyên liệu (backend SbizStore). */
const vm = getModel('SBIZ004_A');
</script>

<template>
    <app-page-layout align="start" class="sbiz004-a-page">
        <ui-notification
            v-if="vm.errorMessage"
            :message="vm.errorMessage"
            storage-key="sbiz004-error"
        />

        <!-- T-033 B4: thiếu host .uk-app-grid-host — grid tràn thẳng vào .uk-app-gallery. -->
        <div class="uk-app-grid-host">
            <nts-t-grid :options="vm.materialsGrid"/>
        </div>

        <template #actions>
            <div class="fn-actions fn-actions--halves">
                <div class="fn-actions__main">
                    <nts-button text="Thêm nguyên liệu" @click="() => vm.addMaterial()"/>
                </div>
                <div class="fn-actions__support"/>
            </div>
        </template>
    </app-page-layout>
</template>

<style src="./sbiz004.a.style.css"></style>
