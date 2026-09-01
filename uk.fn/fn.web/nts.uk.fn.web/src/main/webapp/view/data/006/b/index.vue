<script lang="ts" setup>
const vm = getModel('DATA006_B');
</script>

<template>
    <div class="screen-body screen-body--dialog data006-b-dialog">
        <div class="uk-app-form-row">
            <nts-form-label required text="Tệp đa kỳ"/>
            <nts-file-upload
                v-model:filename="vm.filename"
                accept=".xlsx,.xls,.json"
                text="Chọn tệp"
            />
        </div>
        <screen-dialog-footer>
            <nts-button text="Đóng" @click="() => vm.cancelDialog()"/>
            <nts-button :disabled="!vm.filename" text="Nạp tệp" variant="primary" @click="() => vm.proceedImport()"/>
        </screen-dialog-footer>
    </div>
</template>

<style scoped>
.data006-b-dialog {
    padding: 12px 16px;
    min-width: 400px;
}
</style>
