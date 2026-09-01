<script lang="ts" setup>
const vm = getModel('DATA003_B');
</script>

<template>
    <div class="screen-body screen-body--dialog data003-b-dialog">
        <div class="uk-app-form-row">
            <nts-form-label required text="Tệp sao kê / số dư"/>
            <nts-file-upload
                v-model:filename="vm.filename"
                accept=".csv,.json"
                text="Chọn tệp CSV/JSON"
            />
        </div>
        <screen-dialog-footer>
            <nts-button text="Đóng" @click="() => vm.cancelDialog()"/>
            <nts-button :disabled="!vm.filename" text="Import" variant="primary" @click="() => vm.proceedImport()"/>
        </screen-dialog-footer>
    </div>
</template>

<style scoped>
.data003-b-dialog {
    padding: 12px 16px;
    min-width: 400px;
}
</style>
