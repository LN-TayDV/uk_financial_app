<script setup lang="ts">
const vm = getModel('FFR001_A');
</script>

<template>
    <app-page-layout
        align="center"
        subtitle="Primitive constraint 試験"
        class="ffr001-a-page"
    >
        <template #actions>
            <div class="fn-actions fn-actions--halves">
                <div class="fn-actions__main">
                    <nts-link-button>{{ i18n('FFR001_2') }}</nts-link-button>
                    <nts-button-link :text="i18n('FFR001_3')" @click="() => vm.openDialogB()"/>
                </div>
                <div class="fn-actions__support"/>
            </div>
        </template>

        <section class="uk-app-form-section ffr001-a-form">
            <div class="ffr001-a-form__group">
                <h2 class="ffr001-a-form__group-title">基本情報</h2>
                <div class="ffr001-a-form__grid">
                    <div class="ffr001-a-form__field ffr001-a-form__field--full">
                        <nts-form-label :text="i18n('FFR001_1')"/>
                        <nts-text-editor v-model="vm.name"/>
                    </div>

                    <div class="ffr001-a-form__field">
                        <nts-form-label text="年度" constraint="Year"/>
                        <nts-number-editor
                            v-model="vm.year"
                            name="年度"
                            constraint="Year"
                        />
                    </div>

                    <div class="ffr001-a-form__field">
                        <nts-form-label text="部門コード" constraint="DepartmentCode"/>
                        <nts-text-editor
                            v-model="vm.departmentCode"
                            name="部門コード"
                            constraint="DepartmentCode"
                        />
                    </div>
                </div>
            </div>

            <div class="ffr001-a-form__group">
                <h2 class="ffr001-a-form__group-title">人員・給与</h2>
                <div class="ffr001-a-form__grid">
                    <div class="ffr001-a-form__field">
                        <nts-form-label text="定年齢" constraint="RetirementAge" required/>
                        <nts-number-editor
                            v-model="vm.retirementAge"
                            name="定年齢"
                            constraint="RetirementAge"
                            required
                        />
                    </div>

                    <div class="ffr001-a-form__field">
                        <nts-form-label text="賞与額" constraint="BonusAmount"/>
                        <nts-number-editor
                            v-model="vm.bonusAmount"
                            name="賞与額"
                            constraint="BonusAmount"
                        />
                    </div>

                    <div class="ffr001-a-form__field">
                        <nts-form-label text="勤務率" constraint="WorkRate"/>
                        <nts-number-editor
                            v-model="vm.workRate"
                            name="勤務率"
                            constraint="WorkRate"
                        />
                    </div>
                </div>
            </div>
        </section>
    </app-page-layout>
</template>

<style src="./ffr001.a.style.css"></style>
