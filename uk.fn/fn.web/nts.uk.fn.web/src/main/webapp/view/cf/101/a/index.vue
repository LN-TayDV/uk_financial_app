<script lang="ts" setup>
/**
 * SET-CF-01 — Pattern B TABLE+DETAIL (AT twin: kmk/003/a)
 * P1 canonical gold · nts-t-grid SoT · fn-actions--halves
 */
import {reactive, ref, watch} from 'vue';
import {createTGridOptions, useFitFormLabelWidth} from '@common/screen';

const vm = getModel('CF101_A');
const detailRef = ref<HTMLElement | null>(null);
useFitFormLabelWidth(detailRef);

function onMasterRowClick(id: string | number): void {
    vm.selectAccount(String(id));
}

/**
 * A2 — code (110, đủ chữ «Mã») + name cố định; cột còn lại H-scroll khi tổng > pane.
 * Form vẫn `vm.codeLabel` đầy đủ.
 */
const MASTER_COL_W = {code: 110, name: 176, status: 100} as const;
const MASTER_COLS_TOTAL = MASTER_COL_W.code + MASTER_COL_W.name + MASTER_COL_W.status;

/** T-029 v2 Phần B: bỏ tgridPaging — MOCK_ACCOUNTS chỉ 2 dòng cố định, không có backend thật, không
 * cách nào vượt DESK_PAGE cũ qua UI hiện có → thanh phân trang "1/1" vô nghĩa. Thay bằng
 * autoFitWindow (cùng công thức Phần A). Xem T029_TGRID_FLEET_AUDIT.md. */
const masterGrid = reactive(
    createTGridOptions({
        primaryKey: 'id',
        gridId: 'cf101-master',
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
        columns: [
            {key: 'code', headerText: 'Mã', width: MASTER_COL_W.code},
            {key: 'tenNganHang', headerText: 'Ngân hàng', width: MASTER_COL_W.name},
            {key: 'trangThaiKetNoi', headerText: 'Trạng thái', width: MASTER_COL_W.status},
        ],
        dataSource: [] as Record<string, unknown>[],
    }),
);

watch(
    () => vm.accounts,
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
    <app-page-layout :max-width="1400" align="start" class="cf101-a-page">
        <app-master-detail-layout :master-width="360" class="cf101-a-md">
            <template #master>
                <div class="cf101-a-md__pane-a">
                    <div v-if="vm.accounts.length" class="uk-app-grid-host cf101-a-master-host">
                        <nts-t-grid
                            :options="masterGrid"
                            @row-click="onMasterRowClick"
                        />
                    </div>
                    <p v-else class="cf101-a-pane-empty">Chưa có dữ liệu.</p>
                </div>
            </template>
            <template #detail>
                <div class="cf101-a-md__pane-b">
                    <div
                        v-if="vm.isNew || vm.selectedId"
                        ref="detailRef"
                        class="cf101-a-detail"
                    >
                        <ui-notification
                            v-if="vm.errorMessage"
                            :message="vm.errorMessage"
                            storage-key="cf101-error"
                        />
                        <div class="cf101-a-detail__form">
                            <div class="uk-app-form-row">
                                <nts-form-label :text="vm.codeLabel" required/>
                                <div class="uk-app-value-cell">
                                    <nts-text-editor v-model="vm.form.code" :constraint="{maxLength: 10}" :disabled="vm.codeReadonly"
                                                     :width="110"/>
                                </div>
                            </div>
                            <div class="uk-app-form-row">
                                <nts-form-label required text="Ngân hàng"/>
                                <div class="uk-app-value-cell">
                                    <nts-combo-box
                                        v-model="vm.form.tenNganHang"
                                        :options="[
                                        {value: 'Vietcombank', text: 'Vietcombank'},
                                        {value: 'Techcombank', text: 'Techcombank'},
                                        {value: 'BIDV', text: 'BIDV'},
                                        {value: 'MB Bank', text: 'MB Bank'},
                                        {value: 'ACB', text: 'ACB'},
                                    ]"
                                        :width="300"
                                        options-text="text"
                                        options-value="value"
                                    />
                                </div>
                            </div>
                            <div class="uk-app-form-row">
                                <nts-form-label required text="Số tài khoản"/>
                                <div class="uk-app-value-cell">
                                    <nts-text-editor v-model="vm.form.soTaiKhoan" :constraint="{maxLength: 20}"
                                                     :width="300"/>
                                </div>
                            </div>
                            <div class="uk-app-form-row">
                                <nts-form-label text="Tên chủ tài khoản"/>
                                <div class="uk-app-value-cell">
                                    <nts-text-editor v-model="vm.form.tenChuTK" :width="340"/>
                                </div>
                            </div>
                            <div class="uk-app-form-row">
                                <nts-form-label text="Mã kết nối API"/>
                                <div class="uk-app-value-cell"><input
                                    v-model="vm.form.maAPI"
                                    class="cf101-a-native-password"
                                    placeholder="Nhập mã kết nối API"
                                    type="password"
                                /></div>
                            </div>
                            <div class="uk-app-form-row">
                                <nts-form-label text="TK kế toán ánh xạ"/>
                                <div class="uk-app-value-cell">
                                    <nts-combo-box
                                        v-model="vm.form.taiKhoanKeToan"
                                        :options="[
                                        {value: '1111', text: '1111 — Tiền mặt'},
                                        {value: '1121', text: '1121 — Tiền gửi NH VND'},
                                        {value: '1122', text: '1122 — Tiền gửi NH ngoại tệ'},
                                    ]"
                                        :width="300"
                                        options-text="text"
                                        options-value="value"
                                    />
                                </div>
                            </div>
                            <div class="uk-app-form-row">
                                <nts-form-label text="Trạng thái kết nối"/>
                                <div class="uk-app-value-cell">
                                    <nts-text-editor :enable="false" :model-value="vm.form.trangThaiKetNoi"
                                                     :width="160"/>
                                </div>
                            </div>
                            <div class="uk-app-form-row">
                                <nts-form-label text="Đồng bộ cuối"/>
                                <div class="uk-app-value-cell">
                                    <nts-text-editor :enable="false" :model-value="vm.form.lanDongBoCuoi" :width="220"/>
                                </div>
                            </div>
                        </div>
                    </div>
                    <p v-else class="cf101-a-pane-empty">
                        {{
                            vm.accounts.length ? '← Chọn một dòng bên trái.' : 'Chưa có dữ liệu. Bấm Thêm để tạo liên kết.'
                        }}
                    </p>
                </div>
            </template>
        </app-master-detail-layout>

        <template #actions>
            <div class="fn-actions fn-actions--halves">
                <div class="fn-actions__main">
                    <nts-button text="Thêm" @click="() => vm.addNew()"/>
                    <nts-button
                        :disabled="!vm.formOpen"
                        text="Lưu"
                        variant="primary"
                        @click="() => vm.saveAccount()"
                    />
                    <nts-button
                        :disabled="!vm.canDelete"
                        text="Xóa"
                        variant="danger"
                        @click="() => vm.selectedId && vm.deleteAccount(vm.selectedId)"
                    />
                    <nts-button
                        :disabled="!vm.formOpen || vm.testingConnection"
                        text="Kiểm tra kết nối"
                        @click="() => vm.testConnection()"
                    />
                    <nts-button
                        :disabled="!vm.formOpen"
                        text="Hủy"
                        @click="() => vm.cancelEdit()"
                    />
                </div>
                <div class="fn-actions__support">
                    <nts-link-button :action="() => vm.goToCashPosition()" direction="back">Vị thế tiền mặt
                    </nts-link-button>
                </div>
            </div>
        </template>
    </app-page-layout>
</template>

<style src="./cf101.a.style.css"></style>
