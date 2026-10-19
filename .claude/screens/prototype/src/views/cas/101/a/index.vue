<template>
    <screen-template :title="t('CAS101_17')" screen-id="CAS101A">
        <div class="cas101">
            <!-- Toast -->
            <div v-if="showToast" :class="'toast--' + toastType" class="toast">{{ toastMessage }}</div>

            <!-- ===== Z-CMD: Command bar ===== -->
            <header class="z-cmd">
                <div class="cmd-group-left">
                    <h1 class="cmd-title">{{ t('CAS101_17') }}</h1>
                </div>
                <div class="cmd-group-right">
                    <button
                        v-if="screenState === 'EDITING'"
                        class="cmd-btn cmd-btn--outline"
                        :disabled="isLoading"
                        @click="onCancel"
                    >
                        {{ t('CAS101_14') }}
                    </button>
                    <button
                        v-if="screenState === 'EDITING' || screenState === 'SAVING'"
                        class="cmd-btn cmd-btn--primary"
                        :disabled="!canSave || isLoading"
                        @click="onSave"
                    >
                        <span v-if="screenState === 'SAVING'" class="spinner"></span>
                        {{ screenState === 'SAVING' ? 'Đang lưu...' : t('CAS101_12') }}
                    </button>
                    <button
                        v-if="screenState === 'LOADED'"
                        class="cmd-btn cmd-btn--primary"
                        :disabled="isLoading"
                        @click="onAdd"
                    >
                        <span>+</span> {{ t('CAS101_16') }}
                    </button>
                </div>
            </header>

            <!-- ===== States: INITIAL / LOADING ===== -->
            <div v-if="screenState === 'INITIAL' || screenState === 'LOADING'" class="state-loading">
                <div class="loading-skeleton">
                    <div class="skeleton skeleton--table"></div>
                </div>
            </div>

            <!-- ===== State: ERROR ===== -->
            <div v-if="screenState === 'ERROR'" class="state-error">
                <span class="empty-icon">⚠</span>
                <div class="empty-text">{{ errorMessage || t('CAS101_9') }}</div>
                <button class="cmd-btn cmd-btn--outline" @click="retry">{{ t('CAS101_28') }}</button>
            </div>

            <!-- ===== State: EMPTY ===== -->
            <div v-if="screenState === 'EMPTY'" class="state-empty">
                <span class="empty-icon">🏦</span>
                <div class="empty-text">{{ t('CAS101_19') }}</div>
                <button class="cmd-btn cmd-btn--primary" @click="onAdd">
                    <span>+</span> {{ t('CAS101_16') }}
                </button>
            </div>

            <!-- ===== Z-WORK: Content (LOADED / EDITING / TESTING / SAVING / SAVED / DELETE_CONFIRMING) ===== -->
            <section
                v-if="
                    screenState === 'LOADED' ||
                    screenState === 'EDITING' ||
                    screenState === 'TESTING' ||
                    screenState === 'SAVING' ||
                    screenState === 'SAVED' ||
                    screenState === 'DELETE_CONFIRMING'
                "
                class="z-work"
            >
                <!-- Master: Bank Accounts Table -->
                <div class="section-card">
                    <div class="section-header">
                        <h2 class="section-title">{{ t('CAS101_17') }}</h2>
                        <span class="account-count">{{ accounts.length }} tài khoản</span>
                    </div>

                    <!-- Table (LOADED/EDITING/etc.) -->
                    <table v-if="accounts.length > 0" class="account-table">
                        <thead>
                        <tr>
                            <th class="col-account">{{ t('CAS101_2') }}</th>
                            <th class="col-holder">{{ t('CAS101_3') }}</th>
                            <th class="col-bank">{{ t('CAS101_1') }}</th>
                            <th class="col-mapping">{{ t('CAS101_5') }}</th>
                            <th class="col-status">{{ t('CAS101_6') }}</th>
                            <th class="col-sync">{{ t('CAS101_7') }}</th>
                            <th class="col-actions"></th>
                        </tr>
                        </thead>
                        <tbody>
                        <tr
                            v-for="acc in accounts"
                            :key="acc.id"
                            class="account-row"
                            :class="{ 'row--selected': selectedAccount?.id === acc.id }"
                        >
                            <td class="cell-account">{{ maskAccountNumber(acc.soTaiKhoan) }}</td>
                            <td class="cell-holder">{{ acc.tenChuTK }}</td>
                            <td class="cell-bank">{{ acc.tenNganHang }}</td>
                            <td class="cell-mapping">{{ acc.taiKhoanKeToan }}</td>
                            <td class="cell-status">
                                <span
                                    :class="['status-badge', 'status--' + statusColor(acc.trangThaiKetNoi)]"
                                >
                                    {{ statusLabel(acc.trangThaiKetNoi) }}
                                </span>
                            </td>
                            <td class="cell-sync">
                                {{ fmtDate(acc.lanDongBoCuoi) }}
                                <span
                                    v-if="isStale(acc.lanDongBoCuoi)"
                                    class="stale-badge"
                                >
                                    Stale
                                </span>
                            </td>
                            <td class="cell-actions">
                                <button
                                    class="btn-action btn-action--edit"
                                    @click="onEdit(acc)"
                                    :disabled="isLoading"
                                >
                                    {{ t('CAS101_15') }}
                                </button>
                                <button
                                    class="btn-action btn-action--delete"
                                    @click="onDelete(acc)"
                                    :disabled="isLoading"
                                >
                                    {{ t('CAS101_13') }}
                                </button>
                            </td>
                        </tr>
                        </tbody>
                    </table>

                    <!-- Empty table when LOADED but no accounts -->
                    <div v-else-if="screenState === 'LOADED'" class="table-empty">
                        {{ t('CAS101_19') }}
                    </div>
                </div>

                <!-- Detail: Add/Edit Form -->
                <div v-if="screenState === 'EDITING' || screenState === 'TESTING' || screenState === 'SAVING'" class="form-card">
                    <h3 class="form-title">
                        {{ formMode === 'add' ? t('CAS101_16') : t('CAS101_15') }}
                    </h3>

                    <div class="form-grid">
                        <div class="form-field full">
                            <label class="form-label">{{ t('CAS101_1') }} <span class="required">*</span></label>
                            <select
                                v-model="form.tenNganHang"
                                class="form-select"
                                :disabled="isLoading"
                            >
                                <option value="VCB">VCB — Vietcombank</option>
                                <option value="TCB">TCB — Techcombank</option>
                                <option value="BIDV">BIDV</option>
                                <option value="ACB">ACB</option>
                                <option value="VietinBank">VietinBank</option>
                                <option value="VPBank">VPBank</option>
                            </select>
                        </div>

                        <div class="form-field">
                            <label class="form-label">{{ t('CAS101_2') }} <span class="required">*</span></label>
                            <input
                                v-model="form.soTaiKhoan"
                                class="form-input"
                                type="text"
                                maxlength="20"
                                :disabled="isLoading"
                                :placeholder="'10-20 chữ số'"
                            />
                            <div v-if="form.soTaiKhoan.trim().length > 0 && form.soTaiKhoan.trim().length < 10" class="field-error">
                                Phải từ 10-20 chữ số
                            </div>
                            <div v-else-if="form.soTaiKhoan.trim().length > 0 && !/^\d+$/.test(form.soTaiKhoan.trim())" class="field-error">
                                Chỉ được chứa chữ số
                            </div>
                        </div>

                        <div class="form-field">
                            <label class="form-label">{{ t('CAS101_3') }} <span class="required">*</span></label>
                            <input
                                v-model="form.tenChuTK"
                                class="form-input"
                                type="text"
                                :disabled="isLoading"
                            />
                            <div v-if="form.tenChuTK.trim().length === 0" class="field-error">{{ t('CAS101_20') }}</div>
                        </div>

                        <div class="form-field">
                            <label class="form-label">{{ t('CAS101_4') }} <span class="required">*</span></label>
                            <input
                                v-model="form.maAPI"
                                class="form-input"
                                type="password"
                                :disabled="isLoading"
                                :placeholder="'Mã kết nối Open Banking'"
                            />
                            <div v-if="form.maAPI.trim().length === 0" class="field-error">{{ t('CAS101_20') }}</div>
                        </div>

                        <div class="form-field">
                            <label class="form-label">{{ t('CAS101_5') }} <span class="required">*</span></label>
                            <select
                                v-model="form.taiKhoanKeToan"
                                class="form-select"
                                :disabled="isLoading"
                            >
                                <option v-for="opt in taiKhoanKeToanOptions" :key="opt.code" :value="opt.code">
                                    {{ opt.label }}
                                </option>
                            </select>
                        </div>

                        <div class="form-field full">
                            <label class="form-label">{{ t('CAS101_6') }}</label>
                            <div class="connection-test">
                                <button
                                    class="btn-test"
                                    :class="['btn-test--' + (testResult?.success ? 'success' : testResult ? 'error' : 'default')]"
                                    @click="onTestConnection"
                                    :disabled="!canTestConnection || isLoading"
                                >
                                    <span v-if="screenState === 'TESTING'" class="spinner"></span>
                                    {{ screenState === 'TESTING' ? 'Đang kiểm tra...' : t('CAS101_11') }}
                                </button>
                                <div v-if="testResult" class="test-result">
                                    <span
                                        :class="['test-result--' + (testResult.success ? 'success' : 'error')]"
                                    >
                                        {{ testResult.success ? t('CAS101_8') : t('CAS101_9') }}
                                    </span>
                                    <span v-if="testResult.errorMessage" class="test-error">
                                        {{ testResult.errorMessage }}
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Delete confirmation dialog -->
                <div v-if="screenState === 'DELETE_CONFIRMING'" class="modal-overlay" @click.self="cancelDelete">
                    <div class="modal">
                        <div class="modal__header">
                            <div class="modal__title">{{ t('CAS101_13') }}</div>
                            <button class="btn-close" @click="cancelDelete">&times;</button>
                        </div>
                        <div class="modal__body">
                            <p>
                                Bạn chắc chắn muốn xóa liên kết tài khoản
                                <strong>{{ selectedAccount?.tenNganHang }}</strong>
                                (<strong>{{ maskAccountNumber(selectedAccount?.soTaiKhoan ?? '') }}</strong>)?
                            </p>
                            <p class="modal__warning">
                                Xóa sẽ làm mất kết nối dữ liệu dòng tiền từ tài khoản này trên CF-01.
                            </p>
                        </div>
                        <div class="modal__footer">
                            <button class="btn btn--outline" @click="cancelDelete">{{ t('CAS101_14') }}</button>
                            <button class="btn btn--danger" @click="confirmDelete" :disabled="isLoading">
                                {{ t('CAS101_13') }}
                            </button>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    </screen-template>
</template>

<script lang="ts" setup>
import { onMounted } from 'vue'
import ScreenTemplate from '@/views/screens/ScreenTemplate.vue'
import './cas101.a.style.css'
import {
    accounts,
    canSave,
    canTestConnection,
    cancelDelete,
    confirmDelete,
    errorMessage,
    form,
    formMode,
    isLoading,
    isStale,
    loadData,
    maskAccountNumber,
    onAdd,
    onCancel,
    onDelete,
    onEdit,
    onSave,
    onTestConnection,
    retry,
    screenState,
    selectedAccount,
    showToast,
    statusColor,
    statusLabel,
    taiKhoanKeToanOptions,
    t,
    toastMessage,
    toastType,
    testResult,
    fmtDate,
} from './cas101.a.vm'

onMounted(() => {
    loadData()
})
</script>

<style scoped src="./cas101.a.style.css"></style>