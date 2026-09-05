<script lang="ts" setup>
/**
 * SET-APAR-01 — MD catalog · Phase 2 P1: nts-t-grid (CF101 SoT)
 */
import {reactive, watch} from 'vue';
import {createTGridOptions, PAGE_HEIGHT, tgridPaging} from '@common/screen';

const vm = getModel('APAR101_A');

/** T-029 v2 Phần B: apar/101/a là màn DUY NHẤT trong 9 màn Phần B GIỮ paging — phần KH đã là
 * Customer entity thật (backend, T-025), số lượng khách hàng có thể tăng thật qua CRUD, không phải
 * catalog cố định như 8 màn còn lại. Chỉ đổi DESK_PAGE 16→15 để khớp chuẩn maxRows Phần A (không
 * còn là "trùng ngẫu nhiên với data hiện tại" mà là giá trị chuẩn dùng chung). Xem
 * T029_TGRID_FLEET_AUDIT.md. */
const DESK_PAGE = 15;
const DESK_15_ROW_H = 30 * DESK_PAGE + 40 + PAGE_HEIGHT;

function onMasterRowClick(id: string | number): void {
    vm.editPartner(String(id));
}

const MASTER_COL_W = {
    doiTac: 160,
    loai: 64,
    hanMuc: 120,
    soNgay: 88,
    ck: 80,
    canhBao: 88,
} as const;
const MASTER_COLS_TOTAL =
    MASTER_COL_W.doiTac +
    MASTER_COL_W.loai +
    MASTER_COL_W.hanMuc +
    MASTER_COL_W.soNgay +
    MASTER_COL_W.ck +
    MASTER_COL_W.canhBao;

const masterGrid = reactive(
    createTGridOptions({
        primaryKey: 'id',
        gridId: 'apar101-master',
        width: MASTER_COLS_TOTAL,
        height: DESK_15_ROW_H,
        rowHeight: 30,
        headerHeight: 40,
        stretch: 'fill',
        fillParent: true,
        minRows: DESK_PAGE,
        maxRows: DESK_PAGE,
        selectionMode: 'row',
        selectedRowId: null as string | null,
        onRowClick: (rowId) => onMasterRowClick(rowId),
        features: [tgridPaging(DESK_PAGE)],
        /* T-033 B4: 6 cột — cố định cột định danh "Đối tác", H-scroll phần còn lại. */
        fixIdentityKeys: ['doiTac'],
        columns: [
            {key: 'doiTac', headerText: 'Đối tác', width: MASTER_COL_W.doiTac},
            {key: 'loaiDoiTac', headerText: 'Loại', width: MASTER_COL_W.loai},
            {key: 'hanMucTinDungFmt', headerText: 'Hạn mức (₫)', width: MASTER_COL_W.hanMuc},
            {key: 'soNgayChoNo', headerText: 'Số ngày nợ', width: MASTER_COL_W.soNgay},
            {key: 'chietKhauThanhToanSom', headerText: '% CK sớm', width: MASTER_COL_W.ck},
            {key: 'canhBaoDatPhanTram', headerText: '% cảnh báo', width: MASTER_COL_W.canhBao},
        ],
        dataSource: [] as Record<string, unknown>[],
    }),
);

watch(
    () => vm.partnersForGrid,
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

/** T-029: autoFitWindow:true + minRows/maxRows hằng số 10/15 (trước đây watcher gán
 * maxRows=Math.max(n,4)=5 cố định với n=5 dòng AGING_STANDARD — vô hiệu hoá floor 10, xem
 * T029_TGRID_FLEET_AUDIT.md). */
const agingGrid = reactive(
    createTGridOptions({
        primaryKey: 'bucketId',
        gridId: 'apar101-aging',
        width: 460,
        stretch: 'content',
        fillParent: true,
        autoFitWindow: true,
        minRows: 10,
        maxRows: 15,
        columns: [
            {key: 'bucketId', headerText: 'Bucket', width: 120},
            {key: 'nhanVN', headerText: 'Nhãn VN', width: 200},
            {key: 'daysPastDue', headerText: 'Số ngày quá hạn', width: 140},
        ],
        dataSource: [] as Record<string, unknown>[],
    }),
);

watch(
    () => vm.agingStandard,
    (rows) => {
        /* T-029: KHÔNG còn gán minRows/maxRows/height theo n — hằng số 10/15 (autoFitWindow) đã đủ. */
        agingGrid.dataSource = [...(rows ?? [])] as unknown as Record<string, unknown>[];
    },
    {immediate: true, deep: true},
);
</script>

<template>
    <app-page-layout :max-width="1400" align="start" class="apar101-a-page">
        <template #actions>
            <div v-if="vm.activeTab === 'hanMuc'" class="fn-actions fn-actions--halves">
                <div class="fn-actions__main">
                    <nts-button text="Thêm đối tác" @click="() => vm.addNew()"/>
                    <nts-button text="Nhập danh mục (MVP)" @click="() => vm.importMaster()"/>
                    <nts-button
                        :disabled="vm.selectedId === null && !vm.isNew"
                        text="Lưu"
                        variant="primary"
                        @click="() => vm.savePartner()"
                    />
                    <nts-button
                        :disabled="vm.selectedId === null && !vm.isNew"
                        text="Hủy"
                        @click="() => vm.cancelEdit()"
                    />
                </div>
                <div class="fn-actions__support"/>
            </div>
        </template>

        <nts-tab-panel v-model="vm.activeTab" :data-source="[...vm.tabs]" direction="horizontal">
            <section v-if="vm.activeTab === 'hanMuc'" class="apar101-a-panel">
                <p v-if="vm.loading" class="apar101-a-loading">Đang tải danh sách khách hàng…</p>
                <app-master-detail-layout v-else :master-width="360" class="apar101-a-master-detail">

                    <template #master>
                        <div class="uk-app-grid-host apar101-a-master-host">
                            <nts-t-grid
                                :options="masterGrid"
                                @row-click="onMasterRowClick"
                            />
                        </div>
                    </template>

                    <template #detail-header>
                        <span v-if="vm.isNew">Thêm đối tác mới</span>
                        <span v-else-if="vm.selectedId !== null">{{ vm.form.doiTac }}</span>
                        <span v-else class="apar101-a-detail-title--empty">Chọn 1 đối tác để xem/sửa chi tiết</span>
                    </template>

                    <template #detail>
                        <div v-if="vm.selectedId !== null || vm.isNew" class="apar101-a-detail-form">
                            <ui-notification
                                v-if="vm.errorMessage"
                                :message="vm.errorMessage"
                                storage-key="apar101-error"
                            />

                            <div class="uk-app-form-row">
                                <nts-form-label required text="Đối tác"/>
                                <div class="uk-app-value-cell">
                                    <input
                                        v-model="vm.form.doiTac"
                                        class="apar101-a-native-input"
                                        list="apar101-a-partner-options"
                                        placeholder="Chọn hoặc gõ tên đối tác"
                                    />
                                    <datalist id="apar101-a-partner-options">
                                        <option v-for="name in vm.partnerOptionsForForm" :key="name" :value="name"/>
                                    </datalist>
                                </div>
                            </div>
                            <div class="uk-app-form-row">
                                <nts-form-label required text="Loại đối tác"/>
                                <div class="uk-app-value-cell">
                                    <nts-combo-box
                                        v-model="vm.form.loaiDoiTac"
                                        :options="[{value: 'KH', text: 'Khách hàng (KH)'}, {value: 'NCC', text: 'Nhà cung cấp (NCC)'}]"
                                        options-text="text"
                                        options-value="value"
                                    />
                                </div>
                            </div>
                            <div class="uk-app-form-row">
                                <nts-form-label required text="Hạn mức tín dụng"/>
                                <div class="uk-app-value-cell">
                                    <nts-number-editor v-model="vm.form.hanMucTinDung" :min="0"/>
                                </div>
                            </div>
                            <div class="uk-app-form-row">
                                <nts-form-label text="Số ngày nợ"/>
                                <div class="uk-app-value-cell">
                                    <nts-number-editor v-model="vm.form.soNgayChoNo" :min="0"/>
                                </div>
                            </div>
                            <div class="uk-app-form-row">
                                <nts-form-label text="% CK sớm"/>
                                <div class="uk-app-value-cell">
                                    <nts-number-editor v-model="vm.form.chietKhauThanhToanSom" :max="100" :min="0"/>
                                </div>
                            </div>
                            <div class="uk-app-form-row">
                                <nts-form-label text="% cảnh báo"/>
                                <div class="uk-app-value-cell">
                                    <nts-number-editor v-model="vm.form.canhBaoDatPhanTram" :max="100" :min="1"/>
                                </div>
                            </div>
                        </div>

                        <p v-else class="apar101-a-detail-placeholder">
                            Chọn 1 đối tác ở danh sách bên trái để xem hoặc sửa hạn mức, hoặc bấm "Thêm đối tác".
                        </p>
                    </template>
                </app-master-detail-layout>
            </section>

            <section v-else class="apar101-a-panel">
                <h3 class="apar101-a-section-title">Chuẩn phân tuổi nợ (SSOT — chỉ đọc, không sửa ngưỡng trên MVP)</h3>
                <div class="uk-app-grid-host">
                    <nts-t-grid :options="agingGrid"/>
                </div>
            </section>
        </nts-tab-panel>
    </app-page-layout>
</template>

<style src="./apar101.a.style.css"></style>
