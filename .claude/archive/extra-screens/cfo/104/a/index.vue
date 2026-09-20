<script lang="ts" setup>
const vm = getModel('CFO104_A');
</script>

<template>
    <app-page-layout align="start" class="cfo104-a-page">
        <template #actions>
            <div class="fn-actions fn-actions--halves">
                <div class="fn-actions__main">
                    <nts-button text="Lưu" variant="primary" @click="() => vm.save()"/>
                    <nts-button text="Hủy" @click="() => vm.cancel()"/>
                </div>
                <div class="fn-actions__support">
                    <nts-link-button :action="() => vm.goToMainCfo06()">Thẩm định M&amp;A</nts-link-button>
                </div>
            </div>
        </template>

        <div class="cfo104-a-form">
            <ui-notification
                v-if="vm.errorMessage"
                :message="vm.errorMessage"
                storage-key="cfo104-error"
            />

            <section class="cfo104-a-card">
                <h3 class="cfo104-a-card-title">Ngưỡng thông báo</h3>
                <div class="cfo104-a-form-stack">
                    <div class="uk-app-form-row">
                        <nts-form-label required text="Ngưỡng thị phần kết hợp (%)"/>
                        <div class="uk-app-value-cell">
                            <nts-number-editor v-model="vm.form.nguongThiPhanKetHop" :decimallength="0" :max="100"
                                               :min="0"/>
                        </div>
                    </div>
                    <div class="uk-app-form-row">
                        <nts-form-label required text="Ngưỡng tổng tài sản kết hợp (₫)"/>
                        <div class="uk-app-value-cell">
                            <nts-number-editor v-model="vm.form.nguongTongTaiSanKetHop" :decimallength="0" :min="0"/>
                        </div>
                    </div>
                    <div class="uk-app-form-row">
                        <nts-form-label required text="Ngưỡng tổng doanh thu kết hợp (₫)"/>
                        <div class="uk-app-value-cell">
                            <nts-number-editor v-model="vm.form.nguongTongDoanhThuKetHop" :decimallength="0" :min="0"/>
                        </div>
                    </div>
                </div>
                <ui-notification
                    message="Vượt bất kỳ 1 trong 3 ngưỡng trên → bắt buộc nộp hồ sơ thông báo tập trung kinh tế trước khi thực hiện (logic OR, không phải AND)."
                    storage-key="cfo104-nguong-or"
                />
            </section>

            <section class="cfo104-a-card">
                <h3 class="cfo104-a-card-title">Chi phí &amp; độ trễ tuân thủ</h3>
                <div class="cfo104-a-form-stack">
                    <div class="uk-app-form-row">
                        <nts-form-label required text="Độ trễ xin phép ước tính (ngày)"/>
                        <div class="uk-app-value-cell">
                            <nts-number-editor v-model="vm.form.doTreXinPhepUocTinh" :decimallength="0" :min="0"/>
                        </div>
                    </div>
                    <div class="uk-app-form-row">
                        <nts-form-label required text="Chi phí tuân thủ ước tính (₫)"/>
                        <div class="uk-app-value-cell">
                            <nts-number-editor v-model="vm.form.chiPhiTuanThuUocTinh" :decimallength="0" :min="0"/>
                        </div>
                    </div>
                </div>
                <ui-notification
                    message="2 giá trị này chỉ cộng vào dòng tiền kỳ 0 của Thẩm định M&A khi thương vụ đã vượt ngưỡng thông báo — không cộng mặc định cho mọi thương vụ."
                    storage-key="cfo104-chi-phi-tuan-thu"
                />
            </section>
        </div>
    </app-page-layout>
</template>

<style src="./cfo104.a.style.css"></style>
