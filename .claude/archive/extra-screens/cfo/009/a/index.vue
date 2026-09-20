<script lang="ts" setup>
import {ref} from 'vue';
import {formatMoneyCompact} from 'nts.uk.vue.web';
import {formulaProvenanceNote} from '../../../_shared/provenance-note';

const vm = getModel('CFO009_A');
const explainOpen = ref(false);
</script>

<template>
    <app-page-layout align="start" class="cfo009-a-page">
        <nts-help-button class="cfo009-a-provenance-help" position="right center">
            {{ formulaProvenanceNote('Gordon Growth (#53)') }}
            <span v-if="vm.beGordonNote"> — {{ vm.beGordonNote }}</span>
        </nts-help-button>
        <template #actions>
            <div class="fn-actions fn-actions--halves">
                <div class="fn-actions__main">
                    <nts-button text="Xuất Excel" @click="() => vm.exportExcel()"/>
                    <nts-button text="Giải thích" @click="() => (explainOpen = true)"/>
                </div>
                <div class="fn-actions__support">
                    <nts-button-link v-if="vm.activeTab === 'co-tuc'" text="↔ Xem giả định tăng trưởng"
                                     @click="() => vm.goToGrowthPlan()"/>
                </div>
            </div>
        </template>

        <app-shell-dialog v-model="explainOpen" :width="560" title="Giải thích cổ tức / phát hành">
            <p>
                Cổ tức đề xuất = phần lợi nhuận sau thuế còn lại sau khi đã giữ đủ vốn cho các dự án đã duyệt.
                Giá tham chiếu Gordon chỉ dùng làm 1 điểm neo khi so sánh giá mua lại/phát hành, không thay thế định giá
                đầy đủ.
            </p>
            <template #actions>
                <nts-button text="Đóng" variant="primary" @click="explainOpen = false"/>
            </template>
        </app-shell-dialog>

        <p v-if="vm.errorMessage" class="cfo009-a-error">{{ vm.errorMessage }}</p>

        <nts-tab-panel v-model="vm.activeTab" :data-source="vm.tabs" direction="vertical">
            <div v-if="vm.activeTab === 'co-tuc'" class="cfo009-a-panel">
                <app-metric-strip-layout :columns="3">
                    <template #metrics>
                        <app-metric-card :value="formatMoneyCompact(vm.lnst)" label="LNST kỳ này" tone="neutral"/>
                        <app-metric-card :value="formatMoneyCompact(vm.loiNhuanGiuLai)" label="Lợi nhuận giữ lại"
                                         tone="neutral"/>
                        <app-metric-card :value="formatMoneyCompact(vm.coTucPhanDu)" label="Cổ tức đề xuất (residual)"
                                         tone="up"/>
                    </template>
                </app-metric-strip-layout>

                <p v-if="vm.khacChinhSach" class="cfo009-a-banner cfo009-a-banner--warn">
                    Khác chính sách hiện hành (chi trả {{ vm.d }}% ⇒ {{ vm.coTucTheoChinhSach.toLocaleString('vi-VN') }}
                    ₫) —
                    không tự động ghi đè chính sách đang chọn.
                </p>

                <section class="cfo009-a-card">
                    <h3 class="cfo009-a-card-title">Phân tích cổ tức phần dư</h3>
                    <div class="cfo009-a-field-grid">
                        <div class="cfo009-a-field">
                            <nts-form-label text="Tỷ lệ chi trả cổ tức (d)"/>
                            <span class="cfo009-a-readonly-value">{{ vm.d }}% <span class="cfo009-a-source-badge">= Hoạch định tăng trưởng</span></span>
                        </div>
                        <div class="cfo009-a-field">
                            <nts-form-label text="Nhu cầu VCSH cho dự án đã duyệt"/>
                            <nts-number-editor v-model="vm.nhuCauVCSHDuAn" :min="0"/>
                        </div>
                    </div>
                </section>

                <section class="cfo009-a-card">
                    <h3 class="cfo009-a-card-title">So sánh: Mua lại cổ phần vs Cổ tức tiền mặt</h3>
                    <!-- ADR: inline editors in cells — keep HTML -->
                    <div class="cfo009-a-table-wrap">
                        <table class="cfo009-a-table">
                            <thead>
                            <tr>
                                <th></th>
                                <th>Phương án A — Cổ tức tiền mặt</th>
                                <th>Phương án B — Mua lại cổ phần</th>
                            </tr>
                            </thead>
                            <tbody>
                            <tr>
                                <td>Số tiền chi</td>
                                <td>{{ vm.coTucPhanDu.toLocaleString('vi-VN') }} ₫</td>
                                <td>{{ vm.tongChiMuaLai.toLocaleString('vi-VN') }} ₫</td>
                            </tr>
                            <tr>
                                <td>Số lượng CP</td>
                                <td>—</td>
                                <td>
                                    <nts-number-editor v-model="vm.soLuongCPMuaLai" :min="0"
                                                       @change="() => vm.validateSoLuongMuaLai()"/>
                                </td>
                            </tr>
                            <tr>
                                <td>Giá mua lại</td>
                                <td>—</td>
                                <td>
                                    <nts-number-editor v-model="vm.giaMuaLai" :min="0" symbol-char="₫/CP"/>
                                </td>
                            </tr>
                            <tr>
                                <td>% vốn điều lệ</td>
                                <td>—</td>
                                <td :class="vm.vuotTranMuaLai ? 'cfo009-a-danger' : ''">
                                    {{ vm.tyLeMuaLaiNhap.toFixed(2) }}% (tối đa {{ vm.tyLeMuaLaiToiDa }}%)
                                </td>
                            </tr>
                            </tbody>
                        </table>
                    </div>
                    <div class="cfo009-a-actions">
                        <nts-button
                            text="Đề xuất phương án B — xác nhận điều kiện VB-16"
                            @click="() => vm.openVB16Modal()"
                        />
                        <span v-if="vm.dieuKienDaXacNhan" class="cfo009-a-ok-badge">Đủ điều kiện mua lại</span>
                    </div>
                </section>

            </div>

            <div v-if="vm.activeTab === 'phat-hanh'" class="cfo009-a-panel">
                <section class="cfo009-a-card">
                    <h3 class="cfo009-a-card-title">Checklist điều kiện phát hành trái phiếu riêng lẻ (VB-12)</h3>
                    <ul class="cfo009-a-checklist">
                        <li v-for="c in vm.dieuKienTraiPhieu" :key="c.label">
                            <nts-checkbox v-model="c.checked" :text="c.label"/>
                        </li>
                    </ul>
                </section>

                <section class="cfo009-a-card">
                    <h3 class="cfo009-a-card-title">Checklist điều kiện IPO / chào bán ra công chúng (VB-13)</h3>
                    <ul class="cfo009-a-checklist">
                        <li v-for="c in vm.dieuKienIPO" :key="c.label">
                            <nts-checkbox v-model="c.checked" :text="c.label"/>
                        </li>
                    </ul>
                </section>

                <section class="cfo009-a-card">
                    <h3 class="cfo009-a-card-title">
                        Tham chiếu giá Gordon <span class="cfo009-a-source-badge">k = Re — tham số vốn</span>
                    </h3>
                    <div class="cfo009-a-field-grid">
                        <div class="cfo009-a-field">
                            <nts-form-label text="Cổ tức kỳ tới (D1)"/>
                            <nts-number-editor v-model="vm.d1" :min="0"/>
                        </div>
                        <div class="cfo009-a-field">
                            <nts-form-label text="Chi phí vốn cổ phần (k = Re)"/>
                            <span class="cfo009-a-readonly-value">{{ vm.k }}%</span>
                        </div>
                        <div class="cfo009-a-field">
                            <nts-form-label text="Tăng trưởng dài hạn (g)"/>
                            <nts-number-editor v-model="vm.g" :decimallength="1" :max="100" :min="0"/>
                        </div>
                    </div>
                    <app-metric-card
                        :tone="vm.gordonHopLe ? 'up' : 'warn'"
                        :value="vm.gordonHopLe ? vm.giaThamChieu.toFixed(0) + ' ₫/CP' : 'N/A'"
                        label="Giá tham chiếu (P0)"
                    />
                    <ui-notification
                        v-if="!vm.gordonHopLe"
                        message="Giả định tăng trưởng không hợp lệ so với chi phí vốn — không tính được giá tham chiếu."
                        storage-key="cfo009-gordon-invalid"
                    />
                    <p class="uk-app-form-row">
                        <nts-form-label text="Giá tham chiếu Gordon"/>
                        <nts-help-button position="right center">
                            Chỉ dùng làm 1 điểm tham chiếu giá mua lại/phát hành — không mở rộng thành công cụ định giá
                            đầy đủ.
                        </nts-help-button>
                    </p>
                </section>

            </div>
        </nts-tab-panel>

        <nts-dialog v-model="vm.modalOpen" :width="480" title="Xác nhận điều kiện mua lại cổ phần (VB-16)">
            <div class="cfo009-a-modal-body">
                <ul class="cfo009-a-checklist">
                    <li v-for="c in vm.dieuKienVB16" :key="c.label">
                        <nts-checkbox v-model="c.checked" :text="c.label"/>
                    </li>
                </ul>
                <div class="cfo009-a-modal-actions">
                    <nts-button-link
                        :disabled="!vm.duDieuKienVB16"
                        text="Xác nhận đủ điều kiện"
                        @click="() => vm.xacNhanDuDieuKien()"
                    />
                    <nts-button text="Hủy" @click="() => vm.closeVB16Modal()"/>
                </div>
            </div>
        </nts-dialog>
    </app-page-layout>
</template>

<style src="./cfo009.a.style.css"></style>
