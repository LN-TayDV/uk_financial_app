<script setup lang="ts">
const vm = getModel('SYS102_A');
</script>

<template>
    <app-page-layout align="center" :max-width="900" class="sys102-a-page">
        <template #actions>
            <div class="fn-actions fn-actions--halves">
                <div class="fn-actions__main">
                    <nts-button text="Lưu" variant="primary" @click="() => vm.saveTaxModel()"/>
                    <nts-button text="Hủy" @click="() => vm.cancelEdit()"/>
                </div>
                <div class="fn-actions__support"/>
            </div>
        </template>

        <h3 class="sys102-a-section-title">Lộ trình thuế suất TNDN theo năm</h3>
        <ui-notification
            v-if="vm.errorMessage"
            :message="vm.errorMessage"
            storage-key="sys102-error"
        />

        <div class="sys102-a-table-wrap">
            <table class="sys102-a-table">
                <thead>
                    <tr>
                        <th v-for="row in vm.taxTable" :key="row.year">
                            {{ row.year }}
                            <span v-if="row.readonly" class="sys102-a-badge">Đã chốt</span>
                        </th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td v-for="row in vm.taxTable" :key="row.year">
                            <nts-number-editor
                                v-if="!row.readonly"
                                :model-value="row.thueSuatTNDN"
                                :min="0"
                                :max="50"
                                :decimallength="1"
                                @update:model-value="(v) => vm.updateTaxRate(row.year, Number(v))"
                            />
                            <span v-else class="sys102-a-readonly-cell">{{ row.thueSuatTNDN }}%</span>
                        </td>
                    </tr>
                </tbody>
            </table>
        </div>

        <section class="sys102-a-vat-form">
            <h3 class="sys102-a-section-title">Meta VAT tham chiếu</h3>
            <div class="sys102-a-form-stack">
                <div class="uk-app-form-row">
                    <nts-form-label text="Phương pháp VAT"/>
                    <div class="uk-app-value-cell">
                        <nts-combo-box
                            v-model="vm.phuongPhapVAT"
                            :options="vm.phuongPhapVATOptions"
                            options-text="text"
                            options-value="value"
                        />
                    </div>
                </div>
                <div class="uk-app-form-row">
                    <nts-form-label text="Kỳ kê khai VAT"/>
                    <div class="uk-app-value-cell">
                        <nts-combo-box
                            v-model="vm.kyKeKhaiVAT"
                            :options="vm.kyKeKhaiVATOptions"
                            options-text="text"
                            options-value="value"
                        />
                    </div>
                </div>
            </div>
        </section>
    </app-page-layout>
</template>

<style src="./sys102.a.style.css"></style>
