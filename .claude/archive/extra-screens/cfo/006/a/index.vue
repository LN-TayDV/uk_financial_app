<script lang="ts" setup>
/** Wave F · nts-t-grid SoT — savedDeals catalog; ADR keep synergy + ngưỡng tap trung (inline editors) */
import {reactive, watch} from 'vue';
import {createTGridOptions, fmtMoney} from '@common/screen';
import {formatMoneyCompact} from 'nts.uk.vue.web';
import {formulaProvenanceNote} from '../../../_shared/provenance-note';

const vm = getModel('CFO006_A');

const ROW_H = 30;
const HEADER_H = 40;
const HBAR = 18;

function deskH(n: number): number {
    return ROW_H * Math.max(n, 1) + HEADER_H + HBAR;
}

/** T-029: autoFitWindow:true + minRows/maxRows hằng số 10/15 (trước đây 10/5 conflict tĩnh từ lúc
 * tạo, không có watcher nào sửa lại — floor vô hiệu vĩnh viễn). */
const dealsGrid = reactive(
    createTGridOptions({
        primaryKey: 'congTyMucTieu',
        gridId: 'cfo006-deals',
        width: 640,
        stretch: 'content',
        fillParent: true,
        autoFitWindow: true,
        minRows: 10,
        maxRows: 15,
        columns: [
            {key: 'congTyMucTieu', headerText: 'Công ty mục tiêu', width: 220},
            {
                key: 'giaDeXuat',
                headerText: 'Giá đề xuất (₫)',
                width: 140,
                formatter: (v) => fmtMoney(Math.round(Number(v))),
            },
            {
                key: 'premium',
                headerText: 'Premium (₫)',
                width: 140,
                formatter: (v) => fmtMoney(Math.round(Number(v))),
            },
            {
                key: 'npvThuongVu',
                headerText: 'NPV thương vụ (₫)',
                width: 140,
                formatter: (v) => fmtMoney(Math.round(Number(v))),
            },
        ],
        dataSource: [] as Record<string, unknown>[],
    }),
);

watch(
    () => vm.savedDeals,
    (rows) => {
        const list = [...(rows ?? [])];
        dealsGrid.dataSource = list as Record<string, unknown>[];
    },
    {immediate: true, deep: true},
);
</script>

<template>
    <app-page-layout align="start" class="cfo006-a-page">
        <nts-help-button class="cfo006-a-provenance-help" position="right center">
            {{ formulaProvenanceNote('WACC (#88)') }}
            <span v-if="vm.beWaccNote"> — {{ vm.beWaccNote }}</span>
        </nts-help-button>
        <app-form-layout class="cfo006-a-form">
            <p v-if="vm.errorMessage" class="cfo006-a-error">{{ vm.errorMessage }}</p>
            <p v-if="vm.vuotNguongTapTrung" class="cfo006-a-banner cfo006-a-banner--warn">
                Thương vụ vượt ngưỡng thông báo tập trung kinh tế — cần nộp hồ sơ trước khi thực hiện.
            </p>
            <p v-if="vm.showCoInsuranceBanner" class="cfo006-a-banner">
                Hiệu ứng đồng bảo hiểm: đòn bẩy hợp nhất dự kiến ({{ vm.donBayHopNhatDuKien }}%) thấp hơn cả 2 bên riêng
                lẻ
                (DN {{ vm.donBayCongTyMe }}% · Mục tiêu {{ vm.donBayMucTieu }}%) — giá trị có thể "chuyển" từ cổ đông
                sang trái chủ.
            </p>
            <p v-if="vm.premiumWarning" class="cfo006-a-banner cfo006-a-banner--warn">
                Premium vượt 20% — rà soát lại giả định synergy.
            </p>

            <section class="cfo006-a-card">
                <h3 class="cfo006-a-card-title">Thông tin thương vụ</h3>
                <section aria-label="Cấu trúc thanh toán" class="cfo006-a-criteria uk-app-criteria-strip">
                    <div class="cfo006-a-criteria__field">
                        <nts-form-label required text="Cấu trúc thanh toán"/>
                        <nts-combo-box
                            v-model="vm.cauTrucThanhToan"
                            :options="[{value: 'Tiền mặt', text: 'Tiền mặt'}, {value: 'Cổ phiếu', text: 'Cổ phiếu'}, {value: 'Hỗn hợp', text: 'Hỗn hợp'}]"
                            options-text="text"
                            options-value="value"
                        />
                    </div>
                </section>
                <div class="cfo006-a-field-grid">
                    <div class="cfo006-a-field">
                        <nts-form-label required text="Công ty mục tiêu"/>
                        <nts-text-editor v-model="vm.congTyMucTieu"/>
                    </div>
                    <div class="cfo006-a-field">
                        <nts-form-label required text="Giá đề xuất (₫)"/>
                        <nts-number-editor v-model="vm.giaDeXuat" :min="0"/>
                    </div>
                    <div class="cfo006-a-field">
                        <nts-form-label text="Lãi suất chiết khấu (%)"/>
                        <nts-number-editor v-model="vm.laiSuatChietKhau" :decimallength="2" :max="100" :min="0"/>
                        <span class="cfo006-a-source-badge">Mặc định WACC</span>
                    </div>
                </div>
            </section>

            <section class="cfo006-a-card">
                <h3 class="cfo006-a-card-title">Synergy NPV — 4 cấu phần</h3>
                <!-- ADR: single-row form-like synergy inputs — keep HTML -->
                <div class="cfo006-a-table-wrap">
                    <table class="cfo006-a-table">
                        <thead>
                        <tr>
                            <th>Doanh thu</th>
                            <th>Chi phí</th>
                            <th>Thuế</th>
                            <th>Tài chính</th>
                            <th class="cfo006-a-col-current">Tổng</th>
                        </tr>
                        </thead>
                        <tbody>
                        <tr>
                            <td>
                                <nts-number-editor v-model="vm.synergyDoanhThu" :min="0"/>
                            </td>
                            <td>
                                <nts-number-editor v-model="vm.synergyChiPhi" :min="0"/>
                            </td>
                            <td>
                                <nts-number-editor v-model="vm.synergyThue" :min="0"/>
                            </td>
                            <td>
                                <nts-number-editor v-model="vm.synergyTaiChinh" :min="0"/>
                            </td>
                            <td class="cfo006-a-col-current cfo006-a-highlight">
                                {{ vm.synergyTong.toLocaleString('vi-VN') }} ₫
                            </td>
                        </tr>
                        </tbody>
                    </table>
                </div>
            </section>

            <section class="cfo006-a-card">
                <h3 class="cfo006-a-card-title">Kết quả thẩm định</h3>
                <div class="cfo006-a-metric-row">
                    <app-metric-card :value="formatMoneyCompact(vm.npvThuongVu)" label="NPV thương vụ (gồm synergy)"
                                     tone="up"/>
                    <app-metric-card :value="formatMoneyCompact(vm.giaTriStandalone)"
                                     label="Giá trị standalone mục tiêu" tone="neutral"/>
                    <app-metric-card
                        :tone="vm.premiumWarning ? 'warn' : 'neutral'"
                        :value="vm.premium.toLocaleString('vi-VN') + ' ₫ (' + vm.premiumPct.toFixed(1) + '%)'"
                        label="Premium trả thêm"
                    />
                </div>
                <p class="uk-app-form-row">
                    <nts-form-label text="NPV thương vụ"/>
                    <nts-help-button position="right center">
                        NPV thương vụ = Tổng Synergy − Premium (giá trị standalone chỉ là mốc nền tính Premium, không
                        cộng vào NPV).
                    </nts-help-button>
                </p>
            </section>

            <section :class="{'cfo006-a-card--warn': vm.vuotNguongTapTrung}" class="cfo006-a-card">
                <h3 class="cfo006-a-card-title">
                    Ngưỡng tập trung kinh tế (VB-15)
                </h3>
                <!-- ADR: inline editors in cells — keep HTML -->
                <div class="cfo006-a-table-wrap">
                    <table class="cfo006-a-table">
                        <thead>
                        <tr>
                            <th>Tiêu chí</th>
                            <th>Giá trị thương vụ</th>
                            <th>Ngưỡng</th>
                            <th>Trạng thái</th>
                        </tr>
                        </thead>
                        <tbody>
                        <tr>
                            <td>Thị phần kết hợp</td>
                            <td>
                                <nts-number-editor v-model="vm.thiPhanKetHop" :decimallength="1" :max="100" :min="0"
                                                   symbol-char="%"/>
                            </td>
                            <td>{{ vm.nguongThiPhan }} %</td>
                            <td>
                                    <span :class="vm.vuotThiPhan ? 'cfo006-a-warn-badge' : 'cfo006-a-ok-badge'">
                                        {{ vm.vuotThiPhan ? 'Vượt ngưỡng' : 'Trong ngưỡng' }}
                                    </span>
                            </td>
                        </tr>
                        <tr>
                            <td>Tổng tài sản kết hợp</td>
                            <td>
                                <nts-number-editor v-model="vm.tongTaiSanKetHop" :min="0" symbol-char="₫"/>
                            </td>
                            <td>{{ vm.nguongTongTaiSan.toLocaleString('vi-VN') }} ₫</td>
                            <td>
                                    <span :class="vm.vuotTongTaiSan ? 'cfo006-a-warn-badge' : 'cfo006-a-ok-badge'">
                                        {{ vm.vuotTongTaiSan ? 'Vượt ngưỡng' : 'Trong ngưỡng' }}
                                    </span>
                            </td>
                        </tr>
                        <tr>
                            <td>Tổng doanh thu kết hợp</td>
                            <td>
                                <nts-number-editor v-model="vm.tongDoanhThuKetHop" :min="0" symbol-char="₫"/>
                            </td>
                            <td>{{ vm.nguongTongDoanhThu.toLocaleString('vi-VN') }} ₫</td>
                            <td>
                                    <span :class="vm.vuotTongDoanhThu ? 'cfo006-a-warn-badge' : 'cfo006-a-ok-badge'">
                                        {{ vm.vuotTongDoanhThu ? 'Vượt ngưỡng' : 'Trong ngưỡng' }}
                                    </span>
                            </td>
                        </tr>
                        </tbody>
                    </table>
                </div>
                <ui-notification
                    v-if="vm.vuotNguongTapTrung"
                    :message="`Nếu vượt ngưỡng: chi phí tuân thủ ước tính ${vm.chiPhiTuanThu.toLocaleString('vi-VN')} ₫ + độ trễ xin phép ${vm.doTreXinPhep} ngày cộng vào dòng tiền ra kỳ 0 trước khi tính NPV.`"
                    storage-key="cfo006-vuot-nguong"
                />
                <p v-else class="uk-app-form-row">
                    <nts-form-label text="Chi phí tuân thủ khi vượt"/>
                    <nts-help-button position="right center">
                        Nếu vượt ngưỡng: chi phí tuân thủ ước tính {{ vm.chiPhiTuanThu.toLocaleString('vi-VN') }} ₫ +
                        độ trễ xin phép {{ vm.doTreXinPhep }} ngày cộng vào dòng tiền ra kỳ 0 trước khi tính NPV.
                    </nts-help-button>
                </p>
            </section>

            <section class="cfo006-a-card">
                <h3 class="cfo006-a-card-title">Accretion/Dilution EPS</h3>
                <div class="cfo006-a-metric-row">
                    <app-metric-card :value="vm.epsTruoc.toFixed(0) + ' ₫/CP'" label="EPS trước" tone="neutral"/>
                    <app-metric-card :value="vm.epsSau.toFixed(0) + ' ₫/CP'" label="EPS sau" tone="neutral"/>
                    <app-metric-card
                        :tone="vm.laAccretive ? 'up' : 'down'"
                        :value="(vm.laAccretive ? '+' : '') + vm.accretionDilutionPct.toFixed(2) + '%'"
                        label="Accretion/(Dilution)"
                    />
                </div>
                <ui-notification
                    :message="(vm.laAccretive ? 'Tích lũy (Accretive)' : 'Pha loãng (Dilutive)') + ' — 1 tín hiệu bổ sung cạnh NPV/Premium, không tự động kết luận nên đầu tư. Số CP phát hành mới (nếu có trả bằng CP): ' + vm.soLuongCPPhatHanhMoi.toLocaleString('vi-VN') + ' CP.'"
                    storage-key="cfo006-accretion"
                />
            </section>

            <section class="cfo006-a-card">
                <h3 class="cfo006-a-card-title">Danh sách thương vụ đã lưu</h3>
                <div v-if="vm.savedDeals.length > 0" class="uk-app-grid-host">
                    <nts-t-grid :options="dealsGrid"/>
                </div>
                <p v-else class="cfo006-a-empty">Chưa có thương vụ nào được lưu.</p>
            </section>

            <template #actions>
                <div class="fn-actions fn-actions--halves">
                    <div class="fn-actions__main">
                        <nts-button text="Lưu thương vụ" @click="() => vm.luuThuongVu()"/>
                        <nts-button text="Xuất Excel" @click="() => vm.exportExcel()"/>
                        <nts-button text="→ Tham số WACC" @click="() => vm.goToWacc()"/>
                        <nts-button text="→ Cơ cấu vốn / APV" @click="() => vm.goToCapitalStructure()"/>
                        <nts-button text="→ So sánh ngành" @click="() => vm.goToBenchmark()"/>
                    </div>
                    <div class="fn-actions__support">
                        <nts-button-link text="Tính toán" @click="() => vm.tinhToan()"/>
                    </div>
                </div>
            </template>
        </app-form-layout>
    </app-page-layout>
</template>

<style src="./cfo006.a.style.css"></style>
