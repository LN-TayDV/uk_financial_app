<script lang="ts" setup>
/**
 * SET-CFO-02 — MD covenant · Phase 2 P1: nts-t-grid (CF101 / DATA101 SoT)
 */
import {reactive, watch} from 'vue';
import {createTGridOptions} from '@common/screen';

const vm = getModel('CFO102_A');

function onMasterRowClick(id: string | number): void {
    vm.editCovenant(String(id));
}

const MASTER_COL_W = {
    tenNganHangVay: 140,
    icrToiThieu: 90,
    noTrenEBITDAToiDa: 110,
    dscrToiThieu: 100,
    nguongCanhBao: 100,
    tyLeTonThatVoNo: 80,
} as const;
const MASTER_COLS_TOTAL =
    MASTER_COL_W.tenNganHangVay +
    MASTER_COL_W.icrToiThieu +
    MASTER_COL_W.noTrenEBITDAToiDa +
    MASTER_COL_W.dscrToiThieu +
    MASTER_COL_W.nguongCanhBao +
    MASTER_COL_W.tyLeTonThatVoNo;

/** T-029 v2 Phần B: bỏ tgridPaging — MOCK_COVENANTS chỉ 3 dòng cố định, không backend thật.
 * Xem T029_TGRID_FLEET_AUDIT.md. */
const masterGrid = reactive(
    createTGridOptions({
        primaryKey: 'id',
        gridId: 'cfo102-master',
        width: MASTER_COLS_TOTAL,
        rowHeight: 30,
        headerHeight: 40,
        stretch: 'fill',
        fillParent: true,
        autoFitWindow: true,
        minRows: 10,
        maxRows: 15,
        selectionMode: 'row',
        selectedRowId: null as string | null,
        onRowClick: (rowId) => onMasterRowClick(rowId),
        /* T-033 B4: 6 cột — cố định cột định danh "Ngân hàng cho vay", H-scroll phần còn lại. */
        fixIdentityKeys: ['tenNganHangVay'],
        columns: [
            {key: 'tenNganHangVay', headerText: 'Ngân hàng cho vay', width: MASTER_COL_W.tenNganHangVay},
            {key: 'icrToiThieu', headerText: 'ICR tối thiểu', width: MASTER_COL_W.icrToiThieu},
            {key: 'noTrenEBITDAToiDa', headerText: 'Nợ/EBITDA tối đa', width: MASTER_COL_W.noTrenEBITDAToiDa},
            {key: 'dscrToiThieu', headerText: 'DSCR tối thiểu', width: MASTER_COL_W.dscrToiThieu},
            {key: 'nguongCanhBao', headerText: 'Ngưỡng CB (%)', width: MASTER_COL_W.nguongCanhBao},
            {key: 'tyLeTonThatVoNo', headerText: 'LGD (%)', width: MASTER_COL_W.tyLeTonThatVoNo},
        ],
        dataSource: [] as Record<string, unknown>[],
    }),
);

watch(
    () => vm.covenants,
    (rows) => {
        masterGrid.dataSource = [...rows] as Record<string, unknown>[];
    },
    {immediate: true, deep: true},
);

watch(
    () => vm.selectedId,
    (id) => {
        masterGrid.selectedRowId = id;
    },
    {immediate: true},
);
</script>

<template>
    <app-page-layout :max-width="1400" align="start" class="cfo102-a-page">
        <template #actions>
            <div class="fn-actions fn-actions--halves">
                <div class="fn-actions__main">
                    <nts-button text="Thêm covenant" @click="() => vm.addNew()"/>
                    <nts-button
                        :disabled="vm.selectedId === null && !vm.isNew"
                        text="Lưu"
                        variant="primary"
                        @click="() => vm.saveCovenant()"
                    />
                    <nts-button
                        :disabled="vm.selectedId === null && !vm.isNew"
                        text="Hủy"
                        @click="() => vm.cancelEdit()"
                    />
                    <nts-button
                        :disabled="!vm.selectedId"
                        text="Xóa"
                        variant="danger"
                        @click="() => vm.selectedId && vm.deleteCovenant(vm.selectedId)"
                    />
                </div>
                <div class="fn-actions__support"/>
            </div>
        </template>

        <app-master-detail-layout :master-width="360" class="cfo102-a-layout">
            <template #master-header>
                <h3 class="cfo102-a-section-title">Danh mục covenant theo ngân hàng</h3>
            </template>

            <template #master>
                <div v-if="vm.covenants.length > 0" class="uk-app-grid-host cfo102-a-master-host">
                    <nts-t-grid
                        :options="masterGrid"
                        @row-click="onMasterRowClick"
                    />
                </div>
                <p v-else class="cfo102-a-empty">Chưa cấu hình cam kết tín dụng.</p>
            </template>

            <template #detail-header>
                <h3 v-if="vm.isNew">Thêm covenant mới</h3>
                <h3 v-else-if="vm.selectedId">Sửa covenant — {{ vm.form.tenNganHangVay }}</h3>
                <h3 v-else>Ngưỡng pháp lý tham chiếu</h3>
            </template>

            <template #detail>
                <section class="cfo102-a-card">
                    <h3 class="cfo102-a-card-title">Ngưỡng pháp lý tham chiếu</h3>
                    <div class="cfo102-a-field-readonly">
                        <span class="cfo102-a-field-label">Tỷ lệ nợ trên vốn chủ (D/E) tối đa — xét cấp tín dụng vượt hạn mức</span>
                        <span class="cfo102-a-readonly-value">≤ {{ vm.nguongPhapLyDE.toFixed(1) }} lần</span>
                    </div>
                    <ui-notification
                        message="Quy định Nhà nước (QĐ13/2018) — không phải cam kết hợp đồng, tách biệt khỏi bảng covenant."
                        storage-key="cfo102-nguong-phap-ly"
                    />
                </section>

                <div v-if="vm.selectedId !== null || vm.isNew" class="cfo102-a-detail-form">
                    <ui-notification
                        v-if="vm.errorMessage"
                        :message="vm.errorMessage"
                        storage-key="cfo102-error"
                    />

                    <div class="uk-app-form-row">
                        <nts-form-label required text="Ngân hàng cho vay"/>
                        <div class="uk-app-value-cell">
                            <nts-combo-box
                                v-model="vm.form.tenNganHangVay"
                                :options="vm.nganHangOptions"
                                options-text="text"
                                options-value="value"
                            />
                        </div>
                    </div>
                    <div class="uk-app-form-row">
                        <nts-form-label required text="ICR tối thiểu"/>
                        <div class="uk-app-value-cell">
                            <nts-number-editor v-model="vm.form.icrToiThieu" :decimallength="2" :max="20" :min="0"/>
                        </div>
                    </div>
                    <div class="uk-app-form-row">
                        <nts-form-label required text="Nợ/EBITDA tối đa"/>
                        <div class="uk-app-value-cell">
                            <nts-number-editor v-model="vm.form.noTrenEBITDAToiDa" :decimallength="2" :max="20"
                                               :min="0"/>
                        </div>
                    </div>
                    <div class="uk-app-form-row">
                        <nts-form-label required text="DSCR tối thiểu"/>
                        <div class="uk-app-value-cell">
                            <nts-number-editor v-model="vm.form.dscrToiThieu" :decimallength="2" :max="20" :min="0"/>
                        </div>
                    </div>
                    <div class="uk-app-form-row">
                        <nts-form-label text="Ngưỡng cảnh báo (%)"/>
                        <div class="uk-app-value-cell">
                            <nts-number-editor v-model="vm.form.nguongCanhBao" :decimallength="0" :max="100" :min="0"/>
                        </div>
                    </div>
                    <div class="uk-app-form-row">
                        <nts-form-label text="Tỷ lệ tổn thất khi vỡ nợ — LGD (%)"/>
                        <div class="uk-app-value-cell">
                            <nts-number-editor v-model="vm.form.tyLeTonThatVoNo" :decimallength="0" :max="100"
                                               :min="0"/>
                        </div>
                    </div>
                </div>
                <section v-else class="cfo102-a-detail-empty">← Chọn 1 dòng trong danh sách để sửa, hoặc bấm "Thêm
                    covenant".
                </section>
            </template>
        </app-master-detail-layout>
    </app-page-layout>
</template>

<style src="./cfo102.a.style.css"></style>
