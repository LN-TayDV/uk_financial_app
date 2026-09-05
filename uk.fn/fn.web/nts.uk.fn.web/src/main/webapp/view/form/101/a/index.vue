<script lang="ts" setup>
/**
 * SET-FORM-01 — MD catalog · Phase 2 P1: nts-t-grid (CF101 SoT)
 */
import {reactive, watch} from 'vue';
import {createTGridOptions} from '@common/screen';

const vm = getModel('FORM101_A');

function onMasterRowClick(id: string | number): void {
    vm.editVariable(String(id));
}

const MASTER_COL_W = {
    maBien: 100,
    tenBien: 120,
    kieu: 72,
    nguon: 88,
    duongDan: 140,
    moTa: 140,
} as const;
const MASTER_COLS_TOTAL =
    MASTER_COL_W.maBien +
    MASTER_COL_W.tenBien +
    MASTER_COL_W.kieu +
    MASTER_COL_W.nguon +
    MASTER_COL_W.duongDan +
    MASTER_COL_W.moTa;

/** T-029 v2 Phần B: bỏ tgridPaging — buildDefaultVariables() chỉ ~13-14 dòng cố định (đúng khớp
 * DESK_PAGE cũ = trang "1/1" vô nghĩa), không backend thật. Xem T029_TGRID_FLEET_AUDIT.md. */
const masterGrid = reactive(
    createTGridOptions({
        primaryKey: 'maBien',
        gridId: 'form101-master',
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
        /* T-033 B4: 6 cột — cố định cột định danh "Mã biến", H-scroll phần còn lại. */
        fixIdentityKeys: ['maBien'],
        columns: [
            {key: 'maBien', headerText: 'Mã biến', width: MASTER_COL_W.maBien},
            {key: 'tenBien', headerText: 'Tên hiển thị', width: MASTER_COL_W.tenBien},
            {key: 'kieuDuLieu', headerText: 'Kiểu', width: MASTER_COL_W.kieu},
            {key: 'nguonDuLieu', headerText: 'Nguồn', width: MASTER_COL_W.nguon},
            {key: 'duongDanBCTC', headerText: 'Chỉ tiêu BCTC / SYS', width: MASTER_COL_W.duongDan},
            {key: 'moTa', headerText: 'Mô tả', width: MASTER_COL_W.moTa},
        ],
        dataSource: [] as Record<string, unknown>[],
    }),
);

watch(
    () => vm.variables,
    (rows) => {
        masterGrid.dataSource = [...rows] as Record<string, unknown>[];
    },
    {immediate: true, deep: true},
);

watch(
    () => vm.selectedMaBien,
    (id) => {
        masterGrid.selectedRowId = id;
    },
    {immediate: true},
);
</script>

<template>
    <app-page-layout :max-width="1400" align="center" class="form101-a-page">
        <template #actions>
            <div class="fn-actions fn-actions--halves">
                <div class="fn-actions__main">
                    <nts-button text="Thêm biến" @click="() => vm.addNew()"/>
                    <nts-button-link
                        :disabled="vm.selectedMaBien === null && !vm.isNew"
                        text="Lưu"
                        @click="() => vm.saveVariable()"
                    />
                    <nts-button
                        :disabled="vm.selectedMaBien === null && !vm.isNew"
                        text="Hủy"
                        @click="() => vm.cancelEdit()"
                    />
                    <nts-button
                        :disabled="!vm.selectedMaBien"
                        text="Xóa biến"
                        variant="danger"
                        @click="() => vm.selectedMaBien && vm.deleteVariable(vm.selectedMaBien)"
                    />
                </div>
                <div class="fn-actions__support"/>
            </div>
        </template>

        <app-master-detail-layout :master-width="360" class="form101-a-layout">
            <template #master>
                <p class="uk-app-form-row">
                    <nts-form-label text="Biến số công thức"/>
                    <nts-help-button position="right center">
                        Biến số dùng trong biểu thức công thức ({{ '{DoanhThu}' }}, {{ '{LNST}' }}…) — mỗi biến map tới
                        một
                        chỉ tiêu BCTC (module dữ liệu) hoặc thông số hệ thống để engine tự lấy số khi Tính thử.
                    </nts-help-button>
                </p>
                <div v-if="vm.variables.length > 0" class="uk-app-grid-host form101-a-master-host">
                    <nts-t-grid
                        :options="masterGrid"
                        @row-click="onMasterRowClick"
                    />
                </div>
                <p v-else class="form101-a-empty">Chưa có biến số nào — bấm "Thêm biến" để tạo mới.</p>
            </template>

            <template v-if="vm.selectedMaBien !== null || vm.isNew" #detail-header>
                {{ vm.isNew ? 'Thêm biến mới' : `Sửa biến ${vm.selectedMaBien}` }}
            </template>

            <template #detail>
                <div v-if="vm.selectedMaBien !== null || vm.isNew" class="form101-a-detail-form">
                    <ui-notification
                        v-if="vm.errorMessage"
                        :message="vm.errorMessage"
                        storage-key="form101-error"
                    />

                    <div class="uk-app-form-row">
                        <nts-form-label required text="Mã biến"/>
                        <div class="uk-app-value-cell">
                            <nts-text-editor v-model="vm.form.maBien" :constraint="{maxLength: 40}"
                                             placeholder="{TenBien}"/>
                        </div>
                    </div>
                    <div class="uk-app-form-row">
                        <nts-form-label required text="Tên hiển thị"/>
                        <div class="uk-app-value-cell">
                            <nts-text-editor v-model="vm.form.tenBien" :constraint="{maxLength: 80}"/>
                        </div>
                    </div>
                    <div class="uk-app-form-row">
                        <nts-form-label required text="Kiểu dữ liệu"/>
                        <div class="uk-app-value-cell">
                            <nts-combo-box
                                v-model="vm.form.kieuDuLieu"
                                :options="[
                                    {value: 'Tiền', text: 'Tiền (VND)'},
                                    {value: '%', text: '%'},
                                    {value: 'Số', text: 'Số'},
                                    {value: 'Ngày', text: 'Ngày'},
                                ]"
                                options-text="text"
                                options-value="value"
                            />
                        </div>
                    </div>
                    <div class="uk-app-form-row">
                        <nts-form-label required text="Nguồn dữ liệu"/>
                        <div class="uk-app-value-cell">
                            <nts-combo-box
                                v-model="vm.form.nguonDuLieu"
                                :options="[
                                    {value: 'BCTC', text: 'BCTC (DATA)'},
                                    {value: 'Nhập tay', text: 'Nhập tay'},
                                    {value: 'API', text: 'API (SYS)'},
                                ]"
                                options-text="text"
                                options-value="value"
                            />
                        </div>
                    </div>
                    <div class="uk-app-form-row">
                        <nts-form-label :required="vm.form.nguonDuLieu === 'BCTC'" text="Chỉ tiêu BCTC / SYS"/>
                        <div class="uk-app-value-cell">
                            <nts-text-editor v-model="vm.form.duongDanBCTC" :constraint="{maxLength: 60}"
                                             placeholder="vd BCTC · DT"/>
                        </div>
                    </div>
                    <div class="uk-app-form-row">
                        <nts-form-label text="Mô tả"/>
                        <div class="uk-app-value-cell">
                            <nts-text-editor v-model="vm.form.moTa" :constraint="{maxLength: 160}"/>
                        </div>
                    </div>
                    <div v-if="vm.form.dungBoiCongThuc.length > 0" class="uk-app-form-row">
                        <nts-form-label text="Đang dùng bởi công thức"/>
                        <div class="uk-app-value-cell">
                            <span class="form101-a-usage">#{{ vm.form.dungBoiCongThuc.join(', #') }}</span>
                        </div>
                    </div>
                </div>
                <section v-else class="form101-a-detail-empty">
                    ← Chọn một biến số trong danh sách hoặc bấm "Thêm biến" để tạo mới
                </section>
            </template>
        </app-master-detail-layout>
    </app-page-layout>
</template>

<style src="./form101.a.style.css"></style>
