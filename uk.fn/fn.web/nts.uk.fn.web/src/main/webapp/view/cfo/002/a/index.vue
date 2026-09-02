<script lang="ts" setup>
/** MAIN-CFO-02  — KPI + table‖chart; explain = modal; lop2 = decision card */
/** Wave E · UK Classic MAIN · 16 — table‖chart always (pairing law) */
/** Wave D · D-MAIN · R-fin-L-02 — tab Z|Covenant; pair within Z-Score domain */
import {fmtNum, vmModel} from '@common/screen';
import {formulaProvenanceNote} from '../../../_shared/provenance-note';

const vm = getModel('CFO002_A');
/** Boolean Ref proxy — v-model dialog (không bind Ref object truthy) */
const explainOpen = vmModel(vm, 'explainOpen');

function vungOf(z: number): string {
    if (z >= 2.9) return 'An toàn';
    if (z >= 1.1) return 'Cảnh báo';
    return 'Nguy hiểm';
}

function vungClass(vung: string): string {
    if (vung === 'An toàn') return 'cfo002-a-badge--safe';
    if (vung === 'Cảnh báo') return 'cfo002-a-badge--warn';
    return 'cfo002-a-badge--danger';
}
</script>

<template>
    <app-page-layout align="start" class="cfo002-a-page">
        <nts-help-button class="cfo002-a-provenance-help" position="right center">
            {{ formulaProvenanceNote('Merton PD (#261)') }}
            <span v-if="vm.beMertonNote"> — {{ vm.beMertonNote }}</span>
        </nts-help-button>
        <app-shell-dialog v-model="explainOpen" :width="560" title="Giải thích chỉ số Z-Score">
            <div class="cfo002-a-explain">
                <section class="cfo002-a-explain__block">
                    <h3 class="cfo002-a-explain__h">Đây là gì</h3>
                    <p>
                        Z-Score tổng hợp vài tỷ số tài chính thành một điểm để xếp vùng rủi ro vỡ nợ
                        (An toàn / Cảnh báo / Nguy hiểm). Mặc định dùng bộ trọng số điều chỉnh cho DN VN chưa niêm yết.
                    </p>
                </section>
                <section class="cfo002-a-explain__block">
                    <h3 class="cfo002-a-explain__h">Cách đọc</h3>
                    <ul class="cfo002-a-explain__list">
                        <li>Bảng: X1–X5 và Z theo quý; chọn cột kỳ để đổi đồng hồ gauge.</li>
                        <li>Vùng: An toàn ≥ 2,9 · Cảnh báo 1,1–2,9 · Nguy hiểm &lt; 1,1.</li>
                        <li>Covenant headroom: % còn tới ngưỡng NH — dưới 10% cảnh báo đỏ.</li>
                        <li>Lớp 2 (nợ quá hạn) độc lập hoàn toàn với vùng Z.</li>
                    </ul>
                </section>
                <section class="cfo002-a-explain__block">
                    <h3 class="cfo002-a-explain__h">Công thức</h3>
                    <p><strong>Z″ (chưa niêm yết):</strong> Z″ = 6,56·X1 + 3,26·X2 + 6,72·X3 + 1,05·X4.</p>
                    <p>X1 = WC/TA · X2 = RE/TA · X3 = EBIT/TA · X4 = BVE/TL. X5 (DT/TA) chỉ tham khảo.</p>
                    <p>
                        <strong>Altman gốc (niêm yết):</strong> dùng giá trị thị trường vốn chủ — chỉ khi đã xác nhận
                        cổ phiếu giao dịch.
                    </p>
                </section>
                <section class="cfo002-a-explain__block">
                    <h3 class="cfo002-a-explain__h">Việc nên làm</h3>
                    <ul class="cfo002-a-explain__list">
                        <li>
                            <nts-link-button :action="() => vm.goToCovenantSettings()">
                                Ngưỡng covenant
                            </nts-link-button>
                            — khi headroom &lt; 10%.
                        </li>
                        <li>Theo dõi nợ quá hạn nếu lớp cảnh báo 2 đang bật.</li>
                    </ul>
                </section>
            </div>
            <template #actions>
                <nts-button text="Đóng" variant="primary" @click="explainOpen = false"/>
            </template>
        </app-shell-dialog>

        <section aria-label="Mô phỏng nợ quá hạn" class="cfo002-a-criteria uk-app-criteria-strip">
            <div class="cfo002-a-inline-edit">
                <nts-form-label text="Số ngày quá hạn (mô phỏng)"/>
                <nts-number-editor v-model="vm.ngayQuaHan" :decimallength="0" :max="365" :min="0" symbol-char="ngày"/>
            </div>
        </section>

        <nts-tab-panel v-model="vm.activeTab" :data-source="vm.tabs" direction="vertical">
            <div v-if="vm.activeTab === 'zscore'" class="cfo002-a-tab">
                <div class="cfo002-a-kpi-band">
                    <app-metric-strip-layout :columns="3" aria-label="Chỉ số Z-Score" class="cfo002-a-keyinfo">
                        <template #metrics>
                            <app-metric-card
                                :tone="vm.zHienTai.z >= 2.9 ? 'up' : 'down'"
                                :value="fmtNum(vm.zHienTai.z, 2)"
                                class="cfo002-a-summary-card"
                                label="Z hiện tại (2026-Q2)"
                            />
                            <app-metric-card
                                :tone="vm.zDeltaQoQ === null ? 'neutral' : vm.zDeltaQoQ >= 0 ? 'up' : 'down'"
                                :value="vm.zDeltaQoQ === null ? '—' : (vm.zDeltaQoQ >= 0 ? '+' : '') + fmtNum(vm.zDeltaQoQ, 2)"
                                class="cfo002-a-summary-card"
                                label="ΔQoQ"
                            />
                            <app-metric-card
                                :tone="vm.vungRuiRo === 'An toàn' ? 'up' : vm.vungRuiRo === 'Cảnh báo' ? 'neutral' : 'down'"
                                :value="vm.vungRuiRo"
                                class="cfo002-a-summary-card"
                                label="Vùng rủi ro"
                            />
                        </template>
                    </app-metric-strip-layout>
                    <aside
                        v-if="vm.coNoQuaHan"
                        aria-label="Cảnh báo nợ quá hạn"
                        class="cfo002-a-decision is-warn"
                        role="status"
                    >
                        <p class="cfo002-a-decision__title">Có khoản vay quá hạn vượt ngưỡng</p>
                        <p class="cfo002-a-decision__detail">
                            {{ vm.ngayQuaHan }} ngày &gt; {{ vm.nguongKichHoatLop2 }} ngày
                            · độc lập với vùng Z ({{ vm.vungRuiRo }})
                        </p>
                    </aside>
                </div>
                <p class="cfo002-a-kpi-cap">
                    ΔYoY {{ vm.zDeltaYoY === null ? '—' : (vm.zDeltaYoY >= 0 ? '+' : '') + fmtNum(vm.zDeltaYoY, 2) }}
                    · CAGR 12Q {{ vm.zCagr12Q === null ? '—' : fmtNum(vm.zCagr12Q, 1) + '%/năm' }}
                </p>

                <div aria-label="Z-Score bảng và đồng hồ" class="cfo002-a-zscore-main">
                    <!-- ADR-FE-07: header kỳ = button chọn gauge — giữ <table> tạm (R-comp-02) -->
                    <div class="cfo002-a-table-wrap">
                        <table class="cfo002-a-table">
                            <thead>
                            <tr>
                                <th>Chỉ tiêu</th>
                                <th v-for="r in vm.zRows" :key="r.period">
                                    <button :class="{'is-active': r.period === vm.selectedPeriod}"
                                            class="cfo002-a-period-btn"
                                            @click="() => vm.selectPeriod(r.period)">
                                        {{ r.period }}
                                    </button>
                                </th>
                            </tr>
                            </thead>
                            <tbody>
                            <tr>
                                <td title="Vốn lưu động / Tổng tài sản">X1 — WC/TA</td>
                                <td v-for="r in vm.zRows" :key="r.period">{{ fmtNum(r.x1, 3) }}</td>
                            </tr>
                            <tr>
                                <td title="LN giữ lại / Tổng tài sản">X2 — RE/TA</td>
                                <td v-for="r in vm.zRows" :key="r.period">{{ fmtNum(r.x2, 3) }}</td>
                            </tr>
                            <tr>
                                <td title="EBIT / Tổng tài sản">X3 — EBIT/TA</td>
                                <td v-for="r in vm.zRows" :key="r.period">{{ fmtNum(r.x3, 3) }}</td>
                            </tr>
                            <tr>
                                <td title="Giá trị sổ sách VCSH / Tổng nợ phải trả — Z″ (DN chưa niêm yết)">X4 —
                                    BVE/TL
                                </td>
                                <td v-for="r in vm.zRows" :key="r.period">{{ fmtNum(r.x4, 3) }}</td>
                            </tr>
                            <tr>
                                <td title="Doanh thu / Tổng tài sản — chỉ tham khảo, không dùng trong Z″">X5 — DT/TA
                                </td>
                                <td v-for="r in vm.zRows" :key="r.period">{{ fmtNum(r.x5, 3) }}</td>
                            </tr>
                            <tr class="cfo002-a-row--highlight">
                                <td>Z-Score (Z″)</td>
                                <td v-for="r in vm.zRows" :key="r.period">{{ fmtNum(r.z, 2) }}</td>
                            </tr>
                            <tr>
                                <td>Δ(kỳ trước)</td>
                                <td v-for="r in vm.zRows" :key="r.period"
                                    :class="{'cfo002-a-danger': (r.delta ?? 0) < 0}">
                                    {{ r.delta === null ? '—' : fmtNum((r.delta >= 0 ? '+' : '') + r.delta, 2) }}
                                </td>
                            </tr>
                            <tr>
                                <td>YoY (4 quý trước)</td>
                                <td v-for="r in vm.zRows" :key="r.period"
                                    :class="{'cfo002-a-danger': (r.yoy ?? 0) < 0}">
                                    {{ r.yoy === null ? '—' : fmtNum((r.yoy >= 0 ? '+' : '') + r.yoy, 2) }}
                                </td>
                            </tr>
                            <tr>
                                <td>Vùng rủi ro</td>
                                <td v-for="r in vm.zRows" :key="r.period">
                                    <span :class="vungClass(vungOf(r.z))" class="cfo002-a-badge">{{
                                            vungOf(r.z)
                                        }}</span>
                                </td>
                            </tr>
                            </tbody>
                        </table>
                    </div>
                    <section aria-label="Bộ trọng số và Merton" class="cfo002-a-weights">
                        <div class="uk-app-field">
                            <nts-form-label text="Bộ trọng số"/>
                            <nts-radio-box-group
                                v-model="vm.boTrongSo"
                                :options="[
                                {value: 'z2', text: 'Điều chỉnh DN VN chưa niêm yết'},
                                {value: 'z1', text: 'Altman gốc — chỉ khi niêm yết'},
                            ]"
                                options-text="text"
                                options-value="value"
                            />
                        </div>
                        <nts-checkbox v-model="vm.coCoPhieuNiemYet" text="DN có cổ phiếu niêm yết/giao dịch"/>
                        <p v-if="vm.boTrongSo === 'z1' && !vm.coCoPhieuNiemYet" class="cfo002-a-kpi-cap cfo002-a-error">
                            Chưa xác nhận niêm yết — không có giá cổ phiếu để tính Z gốc. Dùng bộ điều chỉnh.
                        </p>
                        <div class="cfo002-a-merton">
                            <h4>Merton/KMV proxy</h4>
                            <p>Khoảng cách vỡ nợ (DD): <strong>{{ fmtNum(vm.mertonDD, 2) }} </strong></p>
                            <p>Xác suất vỡ nợ ngụ ý (PD/năm): <strong>{{ fmtNum(vm.mertonPD, 2) }}%</strong></p>
                        </div>
                        <p :class="vungClass(vm.vungRuiRo)" class="cfo002-a-zone">
                            Kỳ {{ vm.selectedRow.period }} — {{ vm.vungRuiRo }}
                        </p>
                        <p class="cfo002-a-pane-label">Đồng hồ Z — {{ vm.selectedRow.period }}</p>
                        <div class="cfo002-a-gauge-host uk-app-chart-host">
                            <nts-chart :option="vm.gaugeOption" height="100%" width="100%"/>
                        </div>
                    </section>
                </div>
            </div>

            <div v-else class="cfo002-a-tab">
                <app-metric-strip-layout :columns="3" aria-label="Covenant KPI" class="cfo002-a-keyinfo">
                    <template #metrics>
                        <app-metric-card
                            :tone="vm.icrHienTai >= vm.icrToiThieu ? 'up' : 'down'"
                            :value="fmtNum(vm.icrHienTai, 2) + ' lần'"
                            class="cfo002-a-summary-card"
                            label="ICR (khả năng trả lãi)"
                        />
                        <app-metric-card
                            :tone="vm.noEbitdaHienTai <= vm.noEbitdaToiDa ? 'up' : 'down'"
                            :value="fmtNum(vm.noEbitdaHienTai, 2) + ' lần'"
                            class="cfo002-a-summary-card"
                            label="Nợ / EBITDA"
                        />
                        <app-metric-card
                            :tone="vm.dscrHienTai >= vm.dscrToiThieu ? 'up' : 'down'"
                            :value="fmtNum(vm.dscrHienTai, 2) + ' lần'"
                            class="cfo002-a-summary-card"
                            label="DSCR"
                        />
                    </template>
                </app-metric-strip-layout>
                <p class="cfo002-a-kpi-cap">LGD (Vietcombank): {{ vm.lgd }}%.</p>
                <section aria-label="Covenant headroom" class="cfo002-a-desk">
                    <!-- ADR-FE-07: ô Hiện tại = nts-number-editor inline — giữ <table> tạm (R-comp-02) -->
                    <table class="cfo002-a-table">
                        <thead>
                        <tr>
                            <th>Chỉ tiêu</th>
                            <th>Ngưỡng</th>
                            <th>Hiện tại</th>
                            <th>Còn tới ngưỡng (%)</th>
                        </tr>
                        </thead>
                        <tbody>
                        <tr>
                            <td>ICR tối thiểu</td>
                            <td>≥ {{ fmtNum(vm.icrToiThieu, 2) }}</td>
                            <td>
                                <nts-number-editor v-model="vm.icrHienTai" :decimallength="2" :max="20" :min="0"/>
                            </td>
                            <td :class="{'cfo002-a-danger': vm.icrHeadroom < 10}">{{ fmtNum(vm.icrHeadroom, 1) }}</td>
                        </tr>
                        <tr>
                            <td>Nợ / EBITDA tối đa</td>
                            <td>≤ {{ fmtNum(vm.noEbitdaToiDa, 2) }}</td>
                            <td>
                                <nts-number-editor v-model="vm.noEbitdaHienTai" :decimallength="2" :max="20" :min="0"/>
                            </td>
                            <td :class="{'cfo002-a-danger': vm.noEbitdaHeadroom < 10}">{{
                                    fmtNum(vm.noEbitdaHeadroom, 1)
                                }}
                            </td>
                        </tr>
                        <tr>
                            <td>DSCR tối thiểu</td>
                            <td>≥ {{ fmtNum(vm.dscrToiThieu, 2) }}</td>
                            <td>
                                <nts-number-editor v-model="vm.dscrHienTai" :decimallength="2" :max="20" :min="0"/>
                            </td>
                            <td :class="{'cfo002-a-danger': vm.dscrHeadroom < 10}">{{ fmtNum(vm.dscrHeadroom, 1) }}</td>
                        </tr>
                        </tbody>
                    </table>
                </section>
            </div>
        </nts-tab-panel>

        <template #actions>
            <div class="fn-actions fn-actions--halves">
                <div class="fn-actions__main">
                    <nts-button text="Giải thích" @click="() => vm.toggleExplain()"/>
                    <nts-button text="Xuất Excel" @click="() => vm.exportExcel()"/>
                </div>
                <div class="fn-actions__support">
                    <nts-link-button :action="() => vm.goToCovenantSettings()">Ngưỡng covenant</nts-link-button>
                </div>
            </div>
        </template>
    </app-page-layout>
</template>

<style src="./cfo002.a.style.css"></style>
