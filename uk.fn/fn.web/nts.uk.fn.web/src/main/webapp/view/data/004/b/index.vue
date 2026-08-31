<script setup lang="ts">
const vm = getModel('DATA004_B');
</script>

<template>
    <div class="screen-body screen-body--dialog data004-b-dialog">
        <div class="uk-app-form-row">
            <nts-form-label text="Tệp công nợ AR/AP" required/>
            <nts-file-upload
                v-model:filename="vm.filename"
                accept=".csv,.json,.xlsx"
                text="Chọn tệp"
            />
        </div>
        <screen-dialog-footer>
            <nts-button text="Đóng" @click="() => vm.cancelDialog()"/>
            <nts-button text="Import" variant="primary" :disabled="!vm.filename" @click="() => vm.proceedImport()"/>
        </screen-dialog-footer>
    </div>
</template>

<style scoped>
.data004-b-dialog { padding: 12px 16px; min-width: 400px; }
</style>
