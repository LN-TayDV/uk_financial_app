<script lang="ts" setup>
/**
 * SET-CF-03 — MD A2: list TCTD Name only; detail form-row;
 * loại hình = nts-multi-checkbox (enum multi đóng — SoT)
 */
import {reactive, ref, watch} from 'vue';
import {createTGridOptions, PAGE_HEIGHT, tgridPaging, useFitFormLabelWidth} from '@common/screen';

const vm = getModel('CF103_A');
const viewTabs = vm.viewModeOptions.map(({value, text}) => ({id: value, title: text}));
const detailRef = ref<HTMLElement | null>(null);
const biendoRef = ref<HTMLElement | null>(null);
useFitFormLabelWidth(detailRef);
useFitFormLabelWidth(biendoRef);

const DESK_PAGE = 10;
const DESK_10_ROW_H = 30 * DESK_PAGE + 40 + PAGE_HEIGHT;
/** Master A2 — «Mã» 110px; code+name cố định (350px), form codeLabel đầy đủ */
const MASTER_COL_W = {code: 110, ten: 240} as const;
const MASTER_COLS_TOTAL = MASTER_COL_W.code + MASTER_COL_W.ten;

function onMasterRowClick(id: string | number): void {
    vm.selectCounterparty(String(id));
}

const masterGrid = reactive(
    createTGridOptions({
        primaryKey: 'id',
        gridId: 'cf103-master',
        width: MASTER_COLS_TOTAL,
        height: DESK_10_ROW_H,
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
        columns: [
            {key: 'code', headerText: 'Mã', width: MASTER_COL_W.code},
            {key: 'tenTCTD', headerText: 'TCTD', width: MASTER_COL_W.ten},
        ],
        dataSource: [] as Record<string, unknown>[],
    }),
);

watch(
    () => vm.counterparties,
    (rows) => {
        masterGrid.dataSource = [...rows];
        vm.ensureListSelection();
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
    <app-page-layout :max-width="1400" align="start" class="cf103-a-page">
        <nts-tab-panel v-model="vm.activeTab" :data-source="viewTabs" direction="horizontal">
            <app-master-detail-layout
                v-if="vm.activeTab === 'tctd'"
                :master-width="360"
                class="cf103-a-md"
            >
                <template #master>
                    <div class="cf103-a-md__pane-a">
                        <div v-if="vm.counterparties.length" class="uk-app-grid-host cf103-a-master-host">
                            <nts-t-grid
                                :options="masterGrid"
                                @row-click="onMasterRowClick"
                            />
                        </div>
                        <p v-else class="cf103-a-pane-empty">Chưa có dữ liệu. Bấm Thêm để tạo TCTD.</p>
                    </div>
                </template>
                <template #detail>
                    <div class="cf103-a-md__pane-b">
                        <div
                            v-if="vm.isNew || vm.selectedId"
                            ref="detailRef"
                            class="cf103-a-detail"
                        >
                            <ui-notification
                                v-if="vm.errorMessage"
                                :message="vm.errorMessage"
                                storage-key="cf103-error"
                            />
                            <div class="cf103-a-detail__form">
                                <div class="uk-app-form-row">
                                    <nts-form-label :text="vm.codeLabel" required/>
                                    <div class="uk-app-value-cell">
                                        <nts-text-editor v-model="vm.form.code" :constraint="{maxLength: 10}" :disabled="vm.codeReadonly"
                                                         :width="110"/>
                                    </div>
                                </div>
                                <div class="uk-app-form-row">
                                    <nts-form-label required text="Tên TCTD"/>
                                    <div class="uk-app-value-cell">
                                        <nts-text-editor v-model="vm.form.tenTCTD" :width="340"/>
                                    </div>
                                </div>
                                <div class="uk-app-form-row cf103-a-form-row--loai">
                                    <nts-form-label required text="Loại hình được phép"/>
                                    <!--
                                      Enum multi đóng ít–vừa: nts-multi-checkbox (SoT).
                                      Domain: Forward | Swap | Option (VM.loaiHinhOptions).
                                    -->
                                    <div class="uk-app-value-cell">
                                        <nts-multi-checkbox
                                            v-model="vm.form.loaiHinhDuocPhep"
                                            :options="vm.loaiHinhOptions"
                                            option-text="text"
                                            option-value="value"
                                        />
                                    </div>
                                </div>
                                <div class="uk-app-form-row">
                                    <nts-form-label text="Ghi chú"/>
                                    <div class="uk-app-value-cell">
                                        <nts-multiline-editor v-model="vm.form.ghiChu" :rows="3"/>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <p v-else class="cf103-a-pane-empty">
                            {{
                                vm.counterparties.length ? '← Chọn một dòng bên trái.' : 'Chưa có dữ liệu. Bấm Thêm để tạo TCTD.'
                            }}
                        </p>
                    </div>
                </template>
            </app-master-detail-layout>

            <div v-else ref="biendoRef" class="cf103-a-biendo">
                <div class="uk-app-form-row">
                    <nts-form-label text="Nguồn tỷ giá trung tâm"/>
                    <div class="uk-app-value-cell">
                        <nts-text-editor :enable="false" :model-value="vm.nguonTyGiaTrungTam" :width="260"/>
                    </div>
                </div>
                <div class="uk-app-form-row">
                    <nts-form-label text="Biên độ giao dịch (%)"/>
                    <div class="uk-app-value-cell">
                        <nts-number-editor v-model="vm.bienDoGiaoDich" :decimallength="1" :max="10" :min="0"/>
                    </div>
                </div>
            </div>
        </nts-tab-panel>

        <template #actions>
            <div class="fn-actions fn-actions--halves">
                <div class="fn-actions__main">
                    <template v-if="vm.activeTab === 'tctd'">
                        <nts-button text="Thêm" @click="() => vm.addCounterparty()"/>
                        <nts-button
                            :disabled="!vm.formOpen"
                            text="Lưu"
                            variant="primary"
                            @click="() => vm.saveCounterparty()"
                        />
                        <nts-button
                            :disabled="!vm.canDelete"
                            text="Xóa"
                            variant="danger"
                            @click="() => vm.selectedId && vm.deleteCounterparty(vm.selectedId)"
                        />
                        <nts-button
                            :disabled="!vm.formOpen"
                            text="Hủy"
                            @click="() => vm.cancelEdit()"
                        />
                    </template>
                    <template v-else>
                        <nts-button text="Lưu" variant="primary" @click="() => vm.saveBienDo()"/>
                        <nts-button text="Hủy" @click="() => vm.cancelBienDo()"/>
                    </template>
                </div>
                <div class="fn-actions__support">
                    <nts-link-button :action="() => vm.goToFxHedge()" direction="back">Phòng ngừa rủi ro tỷ giá
                    </nts-link-button>
                </div>
            </div>
        </template>
    </app-page-layout>
</template>

<style src="./cf103.a.style.css"></style>
