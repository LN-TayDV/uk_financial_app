<script lang="ts" setup>
/**
 * SET-DATA-01 — MD catalog · Phase 2 P1: nts-t-grid (CF101 SoT)
 */
import {reactive, watch} from 'vue';
import {createTGridOptions} from '@common/screen';

const vm = getModel('DATA101_A');

function onMasterRowClick(id: string | number): void {
    vm.editChannel(String(id));
}

const joinList = (v: unknown): string => (Array.isArray(v) ? v.join(', ') : String(v ?? '—'));

const MASTER_COL_W = {
    kenhNap: 88,
    lichNhac: 120,
    ownerKTT: 140,
    systems: 140,
    trangThai: 100,
} as const;
const MASTER_COLS_TOTAL =
    MASTER_COL_W.kenhNap +
    MASTER_COL_W.lichNhac +
    MASTER_COL_W.ownerKTT +
    MASTER_COL_W.systems +
    MASTER_COL_W.trangThai;

/** T-029 v2 Phần B: bỏ tgridPaging — MOCK_CHANNELS chỉ 2 dòng cố định, không backend thật.
 * Xem T029_TGRID_FLEET_AUDIT.md. */
const masterGrid = reactive(
    createTGridOptions({
        primaryKey: 'id',
        gridId: 'data101-master',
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
        /* T-033 B4: 5 cột — cố định cột định danh "Kênh nạp", H-scroll phần còn lại. */
        fixIdentityKeys: ['kenhNap'],
        columns: [
            {key: 'kenhNap', headerText: 'Kênh nạp', width: MASTER_COL_W.kenhNap},
            {
                key: 'lichNhac',
                headerText: 'Lịch nhắc nạp',
                width: MASTER_COL_W.lichNhac,
                formatter: (v) => (v ? String(v) : '—'),
            },
            {key: 'ownerKTT', headerText: 'Người nhận cảnh báo', width: MASTER_COL_W.ownerKTT},
            {
                key: 'allowedSourceSystems',
                headerText: 'Hệ thống nguồn',
                width: MASTER_COL_W.systems,
                formatter: joinList,
            },
            {key: 'trangThai', headerText: 'Trạng thái', width: MASTER_COL_W.trangThai},
        ],
        dataSource: [] as Record<string, unknown>[],
    }),
);

watch(
    () => vm.channels,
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
    <app-page-layout :max-width="1400" class="data101-a-page">
        <template #actions>
            <div class="fn-actions fn-actions--halves">
                <div class="fn-actions__main">
                    <nts-button text="Thêm kênh mới" @click="() => vm.addNew()"/>
                    <nts-button
                        :disabled="vm.testingConnection || vm.form.kenhNap !== 'API' || (vm.selectedId === null && !vm.isNew)"
                        text="Kiểm tra kết nối API"
                        @click="() => vm.testConnection()"
                    />
                    <nts-button-link
                        :disabled="vm.selectedId === null && !vm.isNew"
                        text="Lưu"
                        @click="() => vm.saveChannel()"
                    />
                    <nts-button
                        :disabled="vm.selectedId === null && !vm.isNew"
                        text="Hủy"
                        @click="() => vm.cancelEdit()"
                    />
                    <nts-button
                        :disabled="!vm.selectedId"
                        text="Xóa kênh"
                        variant="danger"
                        @click="() => vm.selectedId && vm.deleteChannel(vm.selectedId)"
                    />
                </div>
                <div class="fn-actions__support"/>
            </div>
        </template>

        <app-master-detail-layout :master-width="360" class="data101-a-master-detail">
            <template #master-header>
                <h3 class="data101-a-section-title">Nguồn đã kết nối</h3>
            </template>
            <template #master>
                <div v-if="vm.channels.length > 0" class="uk-app-grid-host data101-a-master-host">
                    <nts-t-grid
                        :options="masterGrid"
                        @row-click="onMasterRowClick"
                    />
                </div>
                <p v-else class="data101-a-empty">Chưa thiết lập kênh nạp — dùng mặc định File.</p>
            </template>

            <template #detail-header>
                <span>Chi tiết kênh nạp</span>
            </template>

            <template #detail>
                <div v-if="vm.selectedId !== null || vm.isNew" class="data101-a-detail-form">
                    <ui-notification
                        v-if="vm.errorMessage"
                        :message="vm.errorMessage"
                        storage-key="data101-error"
                    />

                    <div class="uk-app-form-row">
                        <nts-form-label required text="Kênh nạp"/>
                        <div class="uk-app-value-cell">
                            <nts-combo-box
                                v-model="vm.form.kenhNap"
                                :options="[
                                    {value: 'File', text: 'File'},
                                    {value: 'API', text: 'API'},
                                    {value: 'Email', text: 'Email inbox'},
                                ]"
                                options-text="text"
                                options-value="value"
                            />
                        </div>
                    </div>
                    <div class="uk-app-form-row">
                        <nts-form-label text="Lịch nhắc nạp"/>
                        <div class="uk-app-value-cell">
                            <nts-text-editor v-model="vm.form.lichNhac" placeholder="Gợi ý hàng quý, vd: 0 0 1 */3 *"/>
                        </div>
                    </div>
                    <div class="uk-app-form-row">
                        <nts-form-label required text="Người nhận cảnh báo"/>
                        <div class="uk-app-value-cell">
                            <nts-text-editor v-model="vm.form.ownerKTT"/>
                        </div>
                    </div>
                    <div class="uk-app-form-row">
                        <nts-form-label required text="Hệ thống nguồn cho phép"/>
                        <div class="uk-app-value-cell">
                            <div class="data101-a-checkbox-list">
                                <nts-checkbox
                                    v-for="system in vm.sourceSystemOptions"
                                    :key="system"
                                    :model-value="vm.form.allowedSourceSystems.includes(system)"
                                    :text="system"
                                    @update:model-value="() => vm.toggleSourceSystem(system)"
                                />
                            </div>
                        </div>
                    </div>
                    <div class="uk-app-form-row">
                        <nts-form-label text="Trạng thái kết nối"/>
                        <div class="uk-app-value-cell">
                            <span
                                :class="`data101-a-badge data101-a-badge--${vm.form.trangThai === 'Hoạt động' ? 'ok' : 'error'}`">
                                {{ vm.form.trangThai }}
                            </span>
                        </div>
                    </div>
                </div>
                <p v-else class="data101-a-empty-detail">Chọn một kênh nạp bên trái để xem/sửa, hoặc bấm "Thêm kênh
                    mới".</p>
            </template>
        </app-master-detail-layout>
    </app-page-layout>
</template>

<style src="./data101.a.style.css"></style>
