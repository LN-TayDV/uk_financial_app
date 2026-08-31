<script setup lang="ts">
const vm = getModel('DATA002_B');
</script>

<template>
    <div class="screen-body screen-body--dialog data002-b-dialog">
        <div class="uk-app-form-row">
            <nts-form-label text="Tệp BCTC" required/>
            <nts-file-upload
                v-model:filename="vm.filename"
                :accept="vm.accept"
                text="Chọn tệp JSON/Excel"
                @upload-finished="() => vm.onUploadFinished()"
            />
        </div>
        <p class="uk-app-form-row">
            <nts-form-label text="Định dạng tệp"/>
            <nts-help-button position="right center">
                Chấp nhận .json / .xlsx / .xls — kiểm tra theo schema nhập liệu.
            </nts-help-button>
        </p>

        <screen-dialog-footer>
            <nts-button text="Đóng" @click="() => vm.cancelDialog()"/>
            <nts-button text="Import" variant="primary" :disabled="!vm.filename" @click="() => vm.proceedImport()"/>
        </screen-dialog-footer>
    </div>
</template>

<style src="./data002.b.style.css"></style>
