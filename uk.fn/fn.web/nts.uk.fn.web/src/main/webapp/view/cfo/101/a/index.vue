<script setup lang="ts">
import {formulaProvenanceNote} from '../../../_shared/provenance-note';
const vm = getModel('CFO101_A');
</script>

<template>
    <app-page-layout align="start" class="cfo101-a-page">
        <p class="cfo101-a-provenance-note">
            {{ formulaProvenanceNote('Hamada unlever/relever (#89 #90)') }}
            <span v-if="vm.beHamadaNote"> — {{ vm.beHamadaNote }}</span>
        </p>
        <template #actions>
            <div class="fn-actions fn-actions--halves">
                <div class="fn-actions__main">
                    <nts-button text="Lưu" variant="primary" @click="() => vm.save()"/>
                    <nts-button text="Hủy" @click="() => vm.cancel()"/>
                    <nts-button text="Áp dụng Beta relever" @click="() => vm.applyBetaRelever()"/>
                </div>
                <div class="fn-actions__support"/>
            </div>
        </template>

        <div class="cfo101-a-form">
            <ui-notification
                v-if="vm.errorMessage"
                :message="vm.errorMessage"
                storage-key="cfo101-error"
            />
            <p v-if="vm.isDirty" class="cfo101-a-preview-badge">Xem trước — chưa Lưu</p>
            <p v-if="vm.isDirty && vm.isCertified" class="cfo101-a-banner">
                Đã chốt số — đổi WACC sẽ mở lại kiểm soát tham số trên GOV.
            </p>

            <section class="cfo101-a-card">
                <h3 class="cfo101-a-card-title">Tham số CAPM &amp; cơ cấu vốn theo kỳ</h3>
                <!-- ADR: dynamic period cols + inline editors — keep HTML -->
                <div class="cfo101-a-table-wrap">
                    <table class="cfo101-a-table">
                        <thead>
                            <tr>
                                <th>Tham số</th>
                                <th v-for="h in vm.historyCapm" :key="h.period">{{ h.period }}</th>
                                <th class="cfo101-a-col-current">2026-Q2 (hiện tại)</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td>Lãi suất phi rủi ro — Rf (%)</td>
                                <td v-for="h in vm.historyCapm" :key="h.period">{{ h.rf }}</td>
                                <td class="cfo101-a-col-current">
                                    <nts-number-editor v-model="vm.form.rf" :min="0" :max="100" :decimallength="1"/>
                                </td>
                            </tr>
                            <tr>
                                <td>Phần bù rủi ro thị trường — Rm−Rf (%)</td>
                                <td v-for="h in vm.historyCapm" :key="h.period">{{ h.rmRf }}</td>
                                <td class="cfo101-a-col-current">
                                    <nts-number-editor v-model="vm.form.rmRf" :min="0" :max="100" :decimallength="1"/>
                                </td>
                            </tr>
                            <tr>
                                <td>Beta (β) <span v-if="vm.betaWarning" class="cfo101-a-warn-badge">cảnh báo &gt;3</span></td>
                                <td v-for="h in vm.historyCapm" :key="h.period">{{ h.beta }}</td>
                                <td class="cfo101-a-col-current">
                                    <nts-number-editor v-model="vm.form.beta" :min="0" :max="5" :decimallength="2"/>
                                </td>
                            </tr>
                            <tr>
                                <td>Nợ/(Nợ+VCSH) — D/V (%)</td>
                                <td v-for="h in vm.historyCapm" :key="h.period">{{ h.dv }}</td>
                                <td class="cfo101-a-col-current">
                                    <nts-number-editor v-model="vm.form.dv" :min="0" :max="100" :decimallength="0"/>
                                </td>
                            </tr>
                            <tr>
                                <td>Chi phí vay trước thuế — Rd (%)</td>
                                <td v-for="h in vm.historyCapm" :key="h.period">{{ h.rdPreTax }}</td>
                                <td class="cfo101-a-col-current">
                                    <nts-number-editor v-model="vm.form.rdPreTax" :min="0" :max="100" :decimallength="1"/>
                                </td>
                            </tr>
                            <tr>
                                <td>Thuế TNDN (%)</td>
                                <td v-for="h in vm.historyCapm" :key="h.period">{{ vm.thueSuatTNDN }}</td>
                                <td class="cfo101-a-col-current cfo101-a-readonly-cell">{{ vm.thueSuatTNDN }}</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </section>

            <section class="cfo101-a-card cfo101-a-card--warn">
                <h3 class="cfo101-a-card-title">
                    Trần chi phí lãi vay (NĐ 132/2020) <span class="cfo101-a-warn-badge">DN có giao dịch liên kết</span>
                </h3>
                <div class="cfo101-a-field-grid">
                    <div class="cfo101-a-field-readonly">
                        <span class="cfo101-a-field-label">EBITDA kỳ</span>
                        <span class="cfo101-a-readonly-value">{{ vm.ebitdaKy.toLocaleString('vi-VN') }} ₫</span>
                    </div>
                    <div class="cfo101-a-field-readonly">
                        <span class="cfo101-a-field-label">Chi phí lãi vay thực tế</span>
                        <span class="cfo101-a-readonly-value">{{ vm.laiVayThucTe.toLocaleString('vi-VN') }} ₫</span>
                    </div>
                    <div class="cfo101-a-field-readonly">
                        <span class="cfo101-a-field-label">Trần khấu trừ 30% EBITDA</span>
                        <span class="cfo101-a-readonly-value">{{ vm.tranLaiVay30.toLocaleString('vi-VN') }} ₫</span>
                    </div>
                    <div class="cfo101-a-field-readonly">
                        <span class="cfo101-a-field-label">Phần vượt trần — không có lá chắn thuế</span>
                        <span class="cfo101-a-readonly-value cfo101-a-danger">{{ vm.phanLaiVayVuotTran.toLocaleString('vi-VN') }} ₫</span>
                    </div>
                </div>
            </section>

            <section class="cfo101-a-card">
                <h3 class="cfo101-a-card-title">Kết quả (tự động) theo kỳ</h3>
                <div class="cfo101-a-metric-row">
                    <app-metric-card label="Re — Chi phí vốn CSH" :value="vm.re.toFixed(3) + '%'" tone="neutral"/>
                    <app-metric-card label="Rd sau thuế" :value="vm.rdAfterTax.toFixed(2) + '%'" tone="neutral"/>
                    <app-metric-card label="WACC" :value="vm.wacc.toFixed(2) + '%'" tone="up"/>
                </div>
                <!-- ADR: WACC result period matrix — keep HTML -->
                <div class="cfo101-a-table-wrap">
                    <table class="cfo101-a-table">
                        <thead>
                            <tr>
                                <th>Kết quả</th>
                                <th v-for="h in vm.historyResult" :key="h.period">{{ h.period }}</th>
                                <th class="cfo101-a-col-current">2026-Q2 (hiện tại)</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td>Re (%)</td>
                                <td v-for="h in vm.historyResult" :key="h.period">{{ h.re }}</td>
                                <td class="cfo101-a-col-current">{{ vm.re.toFixed(3) }}</td>
                            </tr>
                            <tr>
                                <td>Rd sau thuế (%)</td>
                                <td v-for="h in vm.historyResult" :key="h.period">{{ h.rdAfterTax }}</td>
                                <td class="cfo101-a-col-current">{{ vm.rdAfterTax.toFixed(2) }}</td>
                            </tr>
                            <tr>
                                <td>WACC (%)</td>
                                <td v-for="h in vm.historyResult" :key="h.period">{{ h.wacc }}</td>
                                <td class="cfo101-a-col-current cfo101-a-highlight">{{ vm.wacc.toFixed(2) }}</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
                <p class="uk-app-form-row">
                    <nts-form-label text="Công thức WACC"/>
                    <nts-help-button position="right center">
                        Re = Rf + β×(Rm−Rf); WACC = E/V×Re + D/V×Rd sau thuế (Rd sau thuế tách phần lãi vay vượt trần NĐ 132/2020).
                    </nts-help-button>
                </p>
            </section>

            <section class="cfo101-a-card">
                <h3 class="cfo101-a-card-title">Ước tính Beta (Hamada relever)</h3>
                <div class="cfo101-a-form-stack">
                    <div class="uk-app-form-row">
                        <nts-form-label text="Beta ngành (peer, chưa unlever)"/>
                        <div class="uk-app-value-cell">
                            <nts-number-editor v-model="vm.betaNganh" :min="0" :max="5" :decimallength="2"/>
                        </div>
                    </div>
                    <div class="uk-app-form-row">
                        <nts-form-label text="D/E bình quân ngành (peer)"/>
                        <div class="uk-app-value-cell">
                            <nts-number-editor v-model="vm.deNganh" :min="0" :max="10" :decimallength="2"/>
                        </div>
                    </div>
                    <div class="uk-app-form-row">
                        <nts-form-label text="Beta unlevered ngành"/>
                        <div class="uk-app-value-cell">
                            <span class="cfo101-a-readonly-value">{{ vm.betaUnleveredNganh.toFixed(3) }}</span>
                        </div>
                    </div>
                    <div class="uk-app-form-row">
                        <nts-form-label text="D/E của chính DN"/>
                        <div class="uk-app-value-cell">
                            <span class="cfo101-a-readonly-value">{{ vm.deDoanhNghiep.toFixed(3) }}</span>
                        </div>
                    </div>
                    <div class="uk-app-form-row">
                        <nts-form-label text="Beta relever theo D/E DN"/>
                        <div class="uk-app-value-cell">
                            <span class="cfo101-a-readonly-value">{{ vm.betaRelever.toFixed(3) }}</span>
                        </div>
                    </div>
                </div>
                <p class="uk-app-form-row">
                    <nts-form-label text="Beta relever"/>
                    <nts-help-button position="right center">
                        Đọc chéo Beta từ DOL/DFL của chính DN thay vì dùng Beta ngành thô — đây chỉ là tham khảo, không tự động ghi đè Beta đang cấu hình.
                    </nts-help-button>
                </p>
            </section>
        </div>
    </app-page-layout>
</template>

<style src="./cfo101.a.style.css"></style>
