<script lang="ts" setup>
/**
 * SET-CF-02 — horizontal master-detail (fn-fleet-gold-and-settings MD)
 * Wave F · nts-t-grid SoT (R-comp-03)
 */
import {reactive, ref, watch} from 'vue';
import {createTGridOptions, PAGE_HEIGHT, tgridPaging, useFitFormLabelWidth} from '@common/screen';

const vm = getModel('CF102_A');

/** Desk đúng 10 row + V-scroll */
const DESK_PAGE = 10;
const DESK_10_ROW_H = 30 * DESK_PAGE + 40 + PAGE_HEIGHT;

/** Label col = max measured nts-form-label (+ required) — no wrap */
const detailRef = ref<HTMLElement | null>(null);
useFitFormLabelWidth(detailRef);

function onMasterRowClick(id: string | number): void {
    vm.selectScenario(String(id));
}

/** Master MD hẹp — không COLUMN_FIX (cấm đôi thanh ngang); stretch fill ôm pane */
const MASTER_COL_W = {code: 110, name: 188, macDinh: 88} as const;
const MASTER_COLS_TOTAL = MASTER_COL_W.code + MASTER_COL_W.name + MASTER_COL_W.macDinh;

const masterGrid = reactive(
    createTGridOptions({
        primaryKey: 'id',
        gridId: 'cf102-master',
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
            {key: 'tenKichBan', headerText: 'Tên kịch bản', width: MASTER_COL_W.name},
            {key: 'macDinh', headerText: 'Mặc định', width: MASTER_COL_W.macDinh, formatter: (v) => (v ? 'Có' : '')},
        ],
        dataSource: [] as Record<string, unknown>[],
    }),
);

watch(
    () => vm.scenarios,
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
    <app-page-layout :max-width="1400" align="start" class="cf102-a-page">
        <app-master-detail-layout :master-width="360" class="cf102-a-md">
            <template #master>
                <div class="cf102-a-md__pane-a">
                    <div v-if="vm.scenarios.length" class="uk-app-grid-host cf102-a-master-host">
                        <nts-t-grid
                            :options="masterGrid"
                            @row-click="onMasterRowClick"
                        />
                    </div>
                    <p v-else class="cf102-a-pane-empty">Chưa có dữ liệu.</p>
                </div>
            </template>
            <template #detail>
                <div class="cf102-a-md__pane-b">
                    <div
                        v-if="vm.isNew || vm.selectedId"
                        ref="detailRef"
                        class="cf102-a-detail"
                    >
                        <ui-notification
                            v-if="vm.errorMessage"
                            :message="vm.errorMessage"
                            storage-key="cf102-error"
                        />
                        <div class="cf102-a-detail__form">
                            <div class="uk-app-form-row">
                                <nts-form-label :text="vm.codeLabel" required/>
                                <div class="uk-app-value-cell">
                                    <nts-text-editor
                                        v-model="vm.form.code"
                                        :constraint="{maxLength: 10}"
                                        :disabled="vm.codeReadonly"
                                        :width="110"
                                    />
                                </div>
                            </div>
                            <div class="uk-app-form-row">
                                <nts-form-label required text="Tên kịch bản"/>
                                <div class="uk-app-value-cell">
                                    <nts-text-editor v-model="vm.form.tenKichBan" :width="340"/>
                                </div>
                            </div>
                            <div class="uk-app-form-row">
                                <nts-form-label text="Giảm doanh thu (%)"/>
                                <div class="uk-app-value-cell">
                                    <nts-number-editor v-model="vm.form.heSoGiamDoanhThu" :max="100" :min="-100"/>
                                </div>
                            </div>
                            <div class="uk-app-form-row">
                                <nts-form-label text="Trễ thu thêm (ngày)"/>
                                <div class="uk-app-value-cell">
                                    <nts-number-editor v-model="vm.form.soNgayTreThu" :max="90" :min="0"/>
                                </div>
                            </div>
                            <div class="uk-app-form-row">
                                <nts-form-label text="Biến động lãi vay (%)"/>
                                <div class="uk-app-value-cell">
                                    <nts-number-editor v-model="vm.form.bienDongLaiSuat" :decimallength="1" :max="20"
                                                       :min="-20"/>
                                </div>
                            </div>
                            <div class="uk-app-form-row">
                                <nts-form-label required text="Ngưỡng tiền mặt an toàn"/>
                                <div class="uk-app-value-cell">
                                    <nts-number-editor v-model="vm.form.nguongTienMatAnToan" :grouplength="3" :min="0"
                                                       symbol-char="VND"/>
                                </div>
                            </div>
                            <div class="uk-app-form-row">
                                <nts-form-label text="Ngưỡng gợi ý Miller-Orr"/>
                                <div class="uk-app-value-cell">
                                    <nts-number-editor
                                        :enable="false"
                                        :grouplength="3"
                                        :model-value="vm.form.nguongGoiYMillerOrr"
                                        symbol-char="VND"
                                    />
                                    <nts-help-button position="right center">
                                        Ngưỡng tham chiếu theo mô hình Miller-Orr, dùng để so sánh với ngưỡng tiền mặt
                                        an toàn.
                                    </nts-help-button>
                                </div>
                            </div>
                            <div class="uk-app-form-row">
                                <nts-form-label text="Ngưỡng gợi ý Baumol"/>
                                <div class="uk-app-value-cell">
                                    <nts-number-editor
                                        :enable="false"
                                        :grouplength="3"
                                        :model-value="vm.form.nguongGoiYBaumol"
                                        symbol-char="VND"
                                    />
                                    <nts-help-button position="right center">
                                        Ngưỡng tham chiếu theo mô hình Baumol, dùng để so sánh với ngưỡng tiền mặt an
                                        toàn.
                                    </nts-help-button>
                                </div>
                            </div>
                            <div class="uk-app-form-row">
                                <nts-form-label text="Mặc định"/>
                                <div class="uk-app-value-cell">
                                    <nts-checkbox v-model="vm.form.macDinh" text="Đặt làm kịch bản mặc định"/>
                                </div>
                            </div>
                        </div>
                    </div>
                    <p v-else class="cf102-a-pane-empty">
                        {{
                            vm.scenarios.length ? '← Chọn một dòng bên trái.' : 'Chưa có dữ liệu. Bấm Thêm để tạo kịch bản.'
                        }}
                    </p>
                </div>
            </template>
        </app-master-detail-layout>

        <template #actions>
            <div class="fn-actions fn-actions--halves">
                <div class="fn-actions__main">
                    <nts-button text="Thêm" @click="() => vm.addScenario()"/>
                    <nts-button
                        :disabled="!vm.formOpen"
                        text="Lưu"
                        variant="primary"
                        @click="() => vm.saveScenario()"
                    />
                    <nts-button
                        :disabled="!vm.canDelete"
                        text="Xóa"
                        variant="danger"
                        @click="() => vm.selectedId && vm.deleteScenario(vm.selectedId)"
                    />
                    <nts-button
                        :disabled="!vm.formOpen"
                        text="Hủy"
                        @click="() => vm.cancelEdit()"
                    />
                </div>
                <div class="fn-actions__support">
                    <nts-link-button :action="() => vm.goToForecast()" direction="back">Dự báo dòng tiền
                    </nts-link-button>
                </div>
            </div>
        </template>
    </app-page-layout>
</template>

<style src="./cf102.a.style.css"></style>
