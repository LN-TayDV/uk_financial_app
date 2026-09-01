<script lang="ts" setup>
const vm = getModel('DATA004_B');
</script>

<template>
    <div class="screen-body screen-body--dialog data004-b-dialog">
        <div class="uk-app-form-row">
            <nts-form-label required text="Tệp công nợ AR/AP"/>
            <nts-file-upload
                v-model:filename="vm.filename"
                accept=".csv,.json,.xlsx"
                text="Chọn tệp"
            />
        </div>
        <screen-dialog-footer>
            <nts-button text="Đóng" @click="() => vm.cancelDialog()"/>
            <nts-button :disabled="!vm.filename" text="Import" variant="primary" @click="() => vm.proceedImport()"/>
        </screen-dialog-footer>
    </div>
</template>

<style scoped>
.data004-b-dialog {
    padding: 12px 16px;
    min-width: 400px;
}
</style>
