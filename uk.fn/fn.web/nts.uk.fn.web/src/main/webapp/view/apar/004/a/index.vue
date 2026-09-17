<script setup lang="ts">
/** APAR-004 — Hoá đơn (Invoice Capture, backend InvoiceStore via T-020). */
const vm = getModel('APAR004_A');
</script>

<template>
    <app-page-layout align="start" class="apar004-a-page">
        <template #actions>
            <div class="fn-actions fn-actions--halves">
                <div class="fn-actions__main">
                    <nts-button
                        :disabled="vm.loading"
                        text="+ Hoá đơn mới"
                        variant="primary"
                        @click="() => vm.openCreateDialog()"
                    />
                </div>
                <div class="fn-actions__support"/>
            </div>
        </template>

        <ui-notification
            v-if="vm.errorMessage"
            :message="vm.errorMessage"
            storage-key="apar004-error"
        />

        <p v-if="vm.loading" class="apar004-a-loading">Đang tải danh sách hoá đơn…</p>

        <template v-else-if="vm.invoices.length">
            <nts-t-grid :options="vm.invoicesGrid"/>
        </template>

        <section v-else class="apar004-a-empty">
            <p>Chưa có hoá đơn nào.</p>
            <p>Tạo hoá đơn đầu tiên để bắt đầu theo dõi công nợ phải thu.</p>
            <nts-button text="+ Hoá đơn mới" variant="primary" @click="() => vm.openCreateDialog()"/>
        </section>
    </app-page-layout>
</template>

<style src="./apar004.a.style.css"></style>
