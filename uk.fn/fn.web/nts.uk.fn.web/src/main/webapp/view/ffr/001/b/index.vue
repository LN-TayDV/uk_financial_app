<script setup lang="ts">
const vm = getModel('FFR001_B');
vm.setupView();
</script>

<template>
    <div class="screen-body screen-body--dialog ffr001-b-dialog">
        <p v-if="vm.getParam('name')" class="dialog-param uk-app-form-row">Họ tên: {{ vm.getParam('name') }}</p>

        <div class="uk-app-form-row">
            <nts-form-label text="金額"/>
            <nts-number-editor v-model="vm.amount"/>
        </div>

        <screen-dialog-footer>
            <nts-link-button>計算</nts-link-button>
            <button type="button" class="normal large" @click="() => vm.closeDialog()">閉じる</button>
        </screen-dialog-footer>
    </div>
</template>

<style src="./ffr001.b.style.css"></style>
