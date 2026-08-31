<script setup lang="ts">
/**
 * SET-CFO-03 — MD TCTD + roadmap matrix · Phase 2 P1: master → nts-t-grid (CF101 / DATA101 SoT)
 * Roadmap HTML table kept (ADR: editable form matrix).
 */
import {reactive, watch} from 'vue';
import {createTGridOptions, PAGE_HEIGHT, tgridPaging} from '@common/screen';

const vm = getModel('CFO103_A');

/** Desk đúng 10 row + V-scroll */
const DESK_PAGE = 10;
const DESK_10_ROW_H = 30 * DESK_PAGE + 40 + PAGE_HEIGHT;

function formatMoney(v: unknown): string {
    const n = typeof v === 'number' ? v : Number(v);
    if (!Number.isFinite(n)) return '—';
    return n.toLocaleString('vi-VN') + ' ₫';
}

function onMasterRowClick(id: string | number): void {
    vm.editTctd(String(id));
}

const MASTER_COL_W = {
    tenTCTD: 120,
    vonTuCoNH: 130,
    hanMucToiDa: 140,
    ghiChu: 120,
} as const;
const MASTER_COLS_TOTAL =
    MASTER_COL_W.tenTCTD +
    MASTER_COL_W.vonTuCoNH +
    MASTER_COL_W.hanMucToiDa +
    MASTER_COL_W.ghiChu;

const masterGrid = reactive(
    createTGridOptions({
        primaryKey: 'id',
        gridId: 'cfo103-master',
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
            {key: 'tenTCTD', headerText: 'TCTD', width: MASTER_COL_W.tenTCTD},
            {
                key: 'vonTuCoNH',
                headerText: 'Vốn tự có (₫)',
                width: MASTER_COL_W.vonTuCoNH,
                formatter: (v) => formatMoney(v),
            },
            {
                key: 'hanMucToiDa',
                headerText: 'Hạn mức tối đa (₫)',
                width: MASTER_COL_W.hanMucToiDa,
                formatter: (v) => formatMoney(v),
            },
            {key: 'ghiChu', headerText: 'Ghi chú', width: MASTER_COL_W.ghiChu},
        ],
        dataSource: [] as Record<string, unknown>[],
    }),
);

watch(
    () => vm.tctdRows,
    (rows) => {
        masterGrid.dataSource = [...(rows ?? [])] as Record<string, unknown>[];
    },
    {immediate: true, deep: true},
);

watch(
    () => vm.selectedTctdId,
    (id) => {
        masterGrid.selectedRowId = id;
    },
    {immediate: true},
);
</script>

<template>
    <app-page-layout class="cfo103-a-page">
        <template #actions>
            <div class="fn-actions fn-actions--halves">
                <div class="fn-actions__main">
                    <nts-button-link text="Lưu lộ trình" @click="() => vm.save()"/>
                                <nts-button text="Hủy lộ trình" @click="() => vm.cancel()"/>
                                <nts-button text="Thêm TCTD" @click="() => vm.startAddTctd()"/>
                                <nts-button-link
                                    text="Lưu TCTD"
                                    :disabled="vm.selectedTctdId === null && !vm.isNewTctd"
                                    @click="() => vm.saveTctdForm()"
                                />
                                <nts-button
                                    text="Hủy TCTD"
                                    :disabled="vm.selectedTctdId === null && !vm.isNewTctd"
                                    @click="() => vm.cancelEditTctd()"
                                />
                                <nts-button
                                    text="Xóa TCTD"
                                    variant="danger"
                                    :disabled="!vm.selectedTctdId"
                                    @click="() => vm.selectedTctdId && vm.deleteTctd(vm.selectedTctdId)"
                                />
</div>
                <div class="fn-actions__support">
                    <nts-button-link text="→ Huy động vốn & hạn mức" @click="() => vm.goToMainCfo05()"/>
                </div>
            </div>
        </template>

        <p v-if="vm.errorMessage" class="cfo103-a-error">{{ vm.errorMessage }}</p>

        <section class="cfo103-a-card">
            <h3 class="cfo103-a-card-title">Lộ trình % hạn mức 2024→2029</h3>
            <div class="cfo103-a-table-wrap">
                <table class="cfo103-a-table">
                    <thead>
                        <tr>
                            <th>Năm</th>
                            <th>% hạn mức 1 khách hàng</th>
                            <th>% hạn mức nhóm liên quan</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr v-for="row in vm.roadmap" :key="row.year" :class="{'cfo103-a-row-current': row.year === vm.currentYear}">
                            <td>
                                {{ row.year }}
                                <span v-if="row.year === vm.currentYear" class="cfo103-a-source-badge">hiện tại</span>
                            </td>
                            <td>
                                <nts-number-editor
                                    v-if="!row.readonly"
                                    :model-value="row.tyLeHanMuc1KH"
                                    :min="0"
                                    :max="100"
                                    :decimallength="0"
                                    @update:model-value="(v) => vm.updateRoadmap('tyLeHanMuc1KH', Number(v))"
                                />
                                <span v-else class="cfo103-a-readonly-cell">{{ row.tyLeHanMuc1KH }}%</span>
                            </td>
                            <td>
                                <nts-number-editor
                                    v-if="!row.readonly"
                                    :model-value="row.tyLeHanMucNhomLienQuan"
                                    :min="0"
                                    :max="100"
                                    :decimallength="0"
                                    @update:model-value="(v) => vm.updateRoadmap('tyLeHanMucNhomLienQuan', Number(v))"
                                />
                                <span v-else class="cfo103-a-readonly-cell">{{ row.tyLeHanMucNhomLienQuan }}%</span>
                            </td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </section>

        <app-master-detail-layout :master-width="380" class="cfo103-a-layout">
            <template #master-header>
                <h3 class="cfo103-a-card-title">Danh sách TCTD</h3>
            </template>

            <template #master>
                <div v-if="vm.tctdRows.length > 0" class="uk-app-grid-host cfo103-a-master-host">
                    <nts-t-grid
                        :options="masterGrid"
                        @row-click="onMasterRowClick"
                    />
                </div>
                <p v-else class="cfo103-a-empty">Chưa cấu hình TCTD nào — thêm ít nhất 1 để màn hình Dư nợ &amp; hạn mức tính hạn mức.</p>
            </template>

            <template #detail-header>
                <h3 v-if="vm.isNewTctd">Thêm TCTD mới</h3>
                <h3 v-else-if="vm.selectedTctdId">Sửa TCTD — {{ vm.tctdForm.tenTCTD }}</h3>
                <h3 v-else>Chi tiết TCTD</h3>
            </template>

            <template #detail>
                <div v-if="vm.selectedTctdId !== null || vm.isNewTctd" class="cfo103-a-detail-form">
                    <div class="uk-app-form-row">
                        <nts-form-label text="Ngân hàng" required/>
                        <div class="uk-app-value-cell">
                            <nts-text-editor v-model="vm.tctdForm.tenTCTD"/>
                        </div>
                    </div>
                    <div class="uk-app-form-row">
                        <nts-form-label text="Vốn tự có (₫)" required/>
                        <div class="uk-app-value-cell">
                            <nts-number-editor v-model="vm.tctdForm.vonTuCoNH" :min="0" :decimallength="0"/>
                        </div>
                    </div>
                    <div class="uk-app-form-row">
                        <nts-form-label text="Ghi chú"/>
                        <div class="uk-app-value-cell">
                            <nts-text-editor v-model="vm.tctdForm.ghiChu"/>
                        </div>
                    </div>
                    <p class="cfo103-a-preview">
                        Hạn mức tối đa (tính): <strong>{{ vm.hanMucToiDaForm.toLocaleString('vi-VN') }} ₫</strong>
                        ({{ vm.tyLeHanMuc1KH }}% × Vốn tự có)
                    </p>
                </div>
                <section v-else class="cfo103-a-detail-empty">← Chọn 1 TCTD trong danh sách để sửa, hoặc bấm "Thêm TCTD".</section>
            </template>
        </app-master-detail-layout>
    </app-page-layout>
</template>

<style src="./cfo103.a.style.css"></style>
