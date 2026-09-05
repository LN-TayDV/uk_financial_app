<script setup lang="ts">
/** SBIZ-005 — A05: Nhà cung cấp & Kênh bán hàng (backend SbizStore). */
const vm = getModel('SBIZ005_A');
</script>

<template>
    <app-page-layout align="start" class="sbiz005-a-page">
        <ui-notification
            v-if="vm.errorMessage"
            :message="vm.errorMessage"
            storage-key="sbiz005-error"
        />

        <section class="sbiz005-a-section" aria-label="Nhà cung cấp">
            <h3 class="sbiz005-a-section__title">Danh mục nhà cung cấp</h3>
            <!-- T-033 B4: thiếu host .uk-app-grid-host — grid tràn thẳng vào .uk-app-gallery. -->
            <div class="uk-app-grid-host">
                <nts-t-grid :options="vm.suppliersGrid"/>
            </div>
            <div class="fn-actions fn-actions--halves">
                <div class="fn-actions__main">
                    <nts-button text="Thêm nhà cung cấp" @click="() => vm.addSupplier()"/>
                </div>
                <div class="fn-actions__support"/>
            </div>
        </section>

        <section class="sbiz005-a-section" aria-label="Kênh bán hàng">
            <h3 class="sbiz005-a-section__title">Danh mục kênh bán hàng</h3>
            <div class="uk-app-grid-host">
                <nts-t-grid :options="vm.channelsGrid"/>
            </div>
            <div class="fn-actions fn-actions--halves">
                <div class="fn-actions__main">
                    <nts-button text="Thêm kênh" @click="() => vm.addChannel()"/>
                </div>
                <div class="fn-actions__support"/>
            </div>
        </section>
    </app-page-layout>
</template>

<style src="./sbiz005.a.style.css"></style>
