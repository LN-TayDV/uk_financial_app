<script setup lang="ts">
const vm = getModel('FST002_C');
</script>

<template>
    <app-page-layout align="start" class="fst002-c-page">
        <template #actions>
            <div class="fn-actions fn-actions--halves">
                <div class="fn-actions__main">
                    <nts-button-link text="Lưu" @click="() => vm.save()"/>
                </div>
                <div class="fn-actions__support"/>
            </div>
        </template>

        <app-form-layout class="fst002-c-form">
            <section class="fst002-c-group">
                <h3 class="fst002-c-group__title">Phân phối từng biến đầu vào</h3>
                <div class="uk-app-form-row">
                    <nts-combo-box
                        v-model="vm.inputDistribution"
                        :options="[
                            {value: 'normal', text: 'Chuẩn (Normal)'},
                            {value: 'uniform', text: 'Đều (Uniform)'},
                            {value: 'triangular', text: 'Tam giác (Triangular)'},
                        ]"
                        options-text="text"
                        options-value="value"
                    />
                </div>
            </section>

            <section class="fst002-c-group">
                <h3 class="fst002-c-group__title">Số vòng lặp</h3>
                <div class="uk-app-form-row">
                    <nts-number-editor v-model="vm.iterations"/>
                </div>
            </section>

            <section class="fst002-c-group">
                <h3 class="fst002-c-group__title">Seed</h3>
                <div class="uk-app-form-row">
                    <nts-number-editor v-model="vm.seed"/>
                </div>
            </section>

            <section class="fst002-c-group">
                <h3 class="fst002-c-group__title">Tính lại trần lãi vay mỗi vòng</h3>
                <nts-checkbox v-model="vm.recalculateInterestCapEachRun" text="Bật tính lại trần lãi vay 30% EBITDA mỗi vòng lặp"/>
            </section>
        </app-form-layout>
    </app-page-layout>
</template>

<style src="./fst002.c.style.css"></style>
