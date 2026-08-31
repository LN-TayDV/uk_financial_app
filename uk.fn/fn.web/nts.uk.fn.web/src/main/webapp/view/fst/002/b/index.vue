<script setup lang="ts">
const vm = getModel('FST002_B');
</script>

<template>
    <app-page-layout align="start" class="fst002-b-page">
        <template #actions>
            <div class="fn-actions fn-actions--halves">
                <div class="fn-actions__main">
                    <nts-button-link text="Lưu" @click="() => vm.save()"/>
                </div>
                <div class="fn-actions__support"/>
            </div>
        </template>

        <app-form-layout class="fst002-b-form">
            <section class="fst002-b-group">
                <h3 class="fst002-b-group__title">Thuế suất theo ưu đãi ngành</h3>
                <div class="uk-app-form-row">
                    <nts-combo-box
                        v-model="vm.preferentialTaxRate"
                        :options="[
                            {value: '10', text: '10%'},
                            {value: '17', text: '17%'},
                            {value: '20', text: '20%'},
                        ]"
                        options-text="text"
                        options-value="value"
                    />
                </div>
            </section>

            <section class="fst002-b-group">
                <h3 class="fst002-b-group__title">Lãi suất chiết khấu (r)</h3>
                <div class="uk-app-form-row">
                    <nts-number-editor v-model="vm.discountRate"/>
                </div>
            </section>

            <section class="fst002-b-group">
                <h3 class="fst002-b-group__title">Tăng trưởng kỳ vọng</h3>
                <div class="uk-app-form-row">
                    <nts-number-editor v-model="vm.expectedGrowthRate"/>
                </div>
            </section>
        </app-form-layout>
    </app-page-layout>
</template>

<style src="./fst002.b.style.css"></style>
