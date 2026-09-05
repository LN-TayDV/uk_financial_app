<script lang="ts" setup>
/**
 * SET-DATA-02 — MD + pack rules · RULE 1.1 buttons-only #actions · criteria strip
 */
import {reactive, watch} from 'vue';
import {createTGridOptions} from '@common/screen';

const vm = getModel('DATA102_A');

const joinList = (v: unknown): string => (Array.isArray(v) ? v.join(', ') : String(v ?? '—'));

function onMasterRowClick(id: string | number): void {
    vm.editRow(String(id));
}

const MASTER_COL_W = {
    maNoiBo: 88,
    nhan: 140,
    cotFile: 80,
    maDongTT: 100,
    pack: 140,
} as const;
const MASTER_COLS_TOTAL =
    MASTER_COL_W.maNoiBo + MASTER_COL_W.nhan + MASTER_COL_W.cotFile + MASTER_COL_W.maDongTT + MASTER_COL_W.pack;

/** T-029 v2 Phần B: bỏ tgridPaging — buildMapRows() là catalog cố định (~16 dòng mã chỉ tiêu BCTC
 * enum sẵn, không backend thật, không CRUD thêm dòng qua UI). autoFitWindow maxRows=15 cho ceiling
 * cuộn TRONG khung thay vì trang giả. Xem T029_TGRID_FLEET_AUDIT.md. */
const masterGrid = reactive(
    createTGridOptions({
        primaryKey: 'id',
        gridId: 'data102-master',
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
        /* T-033 B4: 5 cột — cố định cột định danh "Mã nội bộ", H-scroll phần còn lại. */
        fixIdentityKeys: ['maNoiBo'],
        columns: [
            {key: 'maNoiBo', headerText: 'Mã nội bộ', width: MASTER_COL_W.maNoiBo},
            {key: 'nhan', headerText: 'Nhãn', width: MASTER_COL_W.nhan},
            {key: 'cotFile', headerText: 'Cột file', width: MASTER_COL_W.cotFile},
            {key: 'maDongTT', headerText: 'Mã dòng TT', width: MASTER_COL_W.maDongTT},
            {
                key: 'batBuocPack',
                headerText: 'Bắt buộc pack',
                width: MASTER_COL_W.pack,
                formatter: joinList,
            },
        ],
        dataSource: [] as Record<string, unknown>[],
    }),
);

/** T-029 v2 Phần B: bỏ tgridPaging — packRules derive từ mapRows+PACK_OPTIONS, nhỏ, không backend
 * thật. */
const packGrid = reactive(
    createTGridOptions({
        primaryKey: 'packId',
        gridId: 'data102-pack',
        width: 520,
        rowHeight: 30,
        headerHeight: 40,
        stretch: 'fill',
        fillParent: true,
        autoFitWindow: true,
        minRows: 10,
        maxRows: 15,
        columns: [
            {key: 'label', headerText: 'Pack', width: 140},
            {
                key: 'requiredFields',
                headerText: 'Field bắt buộc',
                width: 380,
                formatter: joinList,
            },
        ],
        dataSource: [] as Record<string, unknown>[],
    }),
);

watch(
    () => vm.mapRows,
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

watch(
    () => vm.packRules,
    (rows) => {
        packGrid.dataSource = [...rows] as Record<string, unknown>[];
    },
    {immediate: true, deep: true},
);
</script>

<template>
    <app-page-layout :max-width="1400" class="data102-a-page">
        <template #actions>
            <div class="fn-actions fn-actions--halves">
                <div class="fn-actions__main">
                    <template v-if="vm.activeTab === 'map'">
                        <nts-button text="Import map" @click="() => vm.importMap()"/>
                        <nts-button
                            :disabled="vm.selectedId === null && !vm.isNew"
                            text="Lưu"
                            variant="primary"
                            @click="() => vm.saveMapping()"
                        />
                        <nts-button
                            :disabled="vm.selectedId === null && !vm.isNew"
                            text="Hủy"
                            @click="() => vm.cancelEdit()"
                        />
                    </template>
                </div>
                <div class="fn-actions__support"/>
            </div>
        </template>

        <section aria-label="Chế độ mapping" class="data102-a-criteria uk-app-criteria-strip">
            <p class="data102-a-criteria__meta" data-criteria-note>Chế độ kế toán: {{ vm.cheDoKeToan }}</p>
            <nts-checkbox v-model="vm.choPhepTinhWCTuCA_CL" text="Cho phép tính WC từ CA−CL"/>
        </section>

        <p v-if="vm.duplicateColumnWarning" class="data102-a-error">Hai mã trùng cột file.</p>

        <nts-tab-panel v-model="vm.activeTab" :data-source="vm.tabs" direction="horizontal">
            <div v-if="vm.activeTab === 'map'" class="data102-a-panel">
                <app-master-detail-layout :master-width="360" class="data102-a-master-detail">
                    <template #master>
                        <p v-if="vm.hasNoMapping" class="data102-a-empty">Chưa có mapping — import có thể lỗi cột.</p>
                        <div v-else class="uk-app-grid-host data102-a-master-host">
                            <nts-t-grid
                                :options="masterGrid"
                                @row-click="onMasterRowClick"
                            />
                        </div>
                    </template>

                    <template #detail-header>
                        <span>Chi tiết mapping</span>
                    </template>

                    <template #detail>
                        <div v-if="vm.selectedId !== null || vm.isNew" class="data102-a-detail-form">
                            <ui-notification
                                v-if="vm.errorMessage"
                                :message="vm.errorMessage"
                                storage-key="data102-error"
                            />
                            <div class="uk-app-form-row">
                                <nts-form-label required text="Mã nội bộ"/>
                                <div class="uk-app-value-cell">
                                    <nts-text-editor v-model="vm.form.maNoiBo"/>
                                </div>
                            </div>
                            <div class="uk-app-form-row">
                                <nts-form-label text="Nhãn"/>
                                <div class="uk-app-value-cell">
                                    <nts-text-editor v-model="vm.form.nhan"/>
                                </div>
                            </div>
                            <div class="uk-app-form-row">
                                <nts-form-label required text="Cột file"/>
                                <div class="uk-app-value-cell">
                                    <nts-text-editor v-model="vm.form.cotFile"/>
                                </div>
                            </div>
                            <div class="uk-app-form-row">
                                <nts-form-label text="Mã dòng thông tư"/>
                                <div class="uk-app-value-cell">
                                    <nts-text-editor v-model="vm.form.maDongTT"/>
                                </div>
                            </div>
                            <div class="uk-app-form-row">
                                <nts-form-label text="Bắt buộc pack"/>
                                <div class="uk-app-value-cell">
                                    <div class="data102-a-checkbox-list">
                                        <nts-checkbox
                                            v-for="pack in vm.packOptions"
                                            :key="pack"
                                            :model-value="vm.form.batBuocPack.includes(pack)"
                                            :text="pack"
                                            @update:model-value="() => vm.togglePack(pack)"
                                        />
                                    </div>
                                </div>
                            </div>
                        </div>
                        <p v-else class="data102-a-empty-detail">Chọn một dòng mapping bên trái để xem/sửa.</p>
                    </template>
                </app-master-detail-layout>
            </div>

            <div v-else class="data102-a-panel">
                <div class="uk-app-grid-host data102-a-pack-host">
                    <nts-t-grid :options="packGrid"/>
                </div>
            </div>
        </nts-tab-panel>
    </app-page-layout>
</template>

<style src="./data102.a.style.css"></style>
