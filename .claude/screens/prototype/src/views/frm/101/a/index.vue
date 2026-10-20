<template>
    <screen-template :title="t('FRM101_1')" screen-id="FRM101A">
        <template #actions>
            <button class="btn btn--outline" @click="loadData">{{ t('FRM101_18') }}</button>
            <button class="btn btn--primary" @click="startAdd">{{ t('FRM101_16') }}</button>
        </template>

        <div class="frm101">
            <!-- Z-SUB: filter bar -->
            <div class="z-sub filter-bar">
                <input v-model="searchQuery" :placeholder="t('FRM101_19')" class="search-input" type="text"/>
                <select v-model="filterLoai" class="filter-select">
                    <option value="ALL">{{ t('FRM101_30') }}: {{ t('FRM101_2') }}</option>
                    <option value="SYSTEM">{{ t('FRM101_26') }}</option>
                    <option value="CALCULATED">{{ t('FRM101_27') }}</option>
                    <option value="USER">{{ t('FRM101_28') }}</option>
                </select>
                <select v-model="filterNguon" class="filter-select">
                    <option value="ALL">{{ t('FRM101_6') }}: {{ t('FRM101_2') }}</option>
                    <option v-for="n in NGUON_OPTIONS" :key="n" :value="n">{{ n }}</option>
                </select>
            </div>

            <div v-if="toastMessage" class="banner banner--success">
                <span class="banner__value">{{ toastMessage }}</span>
            </div>
            <div v-if="errorMessage" class="banner banner--error">
                <span class="banner__value">{{ errorMessage }}</span>
            </div>
            <div v-if="formError" class="banner banner--error">
                <span class="banner__value">{{ formError }}</span>
            </div>

            <!-- Z-WORK: variable table -->
            <div v-if="screenState === 'LOADING'" class="state-loading">{{ t('FRM101_9') }}</div>
            <div v-else-if="filteredVariables.length === 0" class="state-empty">{{ t('FRM101_44') }}</div>
            <div v-else class="grid-table-wrapper">
                <table class="grid-table">
                    <thead>
                    <tr>
                        <th>{{ t('FRM101_3') }}</th>
                        <th>{{ t('FRM101_4') }}</th>
                        <th>{{ t('FRM101_30') }}</th>
                        <th>{{ t('FRM101_6') }}</th>
                        <th>{{ t('FRM101_29') }}</th>
                        <th>{{ t('FRM101_7') }}</th>
                        <th>{{ t('FRM101_31') }}</th>
                        <th>{{ t('FRM101_25') }}</th>
                    </tr>
                    </thead>
                    <tbody>
                    <tr v-for="v in filteredVariables" :key="v.maBienSo">
                        <td class="cell-mono">{{ v.maBienSo }}</td>
                        <td>{{ v.tenBienSo }}</td>
                        <td><span class="badge" :class="'badge--' + v.loaiBienSo.toLowerCase()">{{ formatLoaiLabel(v.loaiBienSo) }}</span></td>
                        <td>{{ v.nguonDuLieu }}</td>
                        <td>{{ v.donVi }}</td>
                        <td>{{ v.maChiTieuBCTC || '—' }}</td>
                        <td class="cell-mono">{{ v.congThucNguon || '—' }}</td>
                        <td class="cell-actions">
                            <button class="btn btn--outline btn--sm" @click="startEdit(v)">{{ t('FRM101_15') }}</button>
                            <button class="btn btn--danger btn--sm" @click="requestDelete(v)">{{ t('FRM101_14') }}</button>
                        </td>
                    </tr>
                    </tbody>
                </table>
            </div>

            <!-- Add / Edit form -->
            <div v-if="screenState === 'ADDING' || screenState === 'EDITING'" class="card">
                <div class="card__header">
                    <h2 class="card__title">
                        {{ screenState === 'ADDING' ? t('FRM101_32') : t('FRM101_33') }}
                    </h2>
                </div>
                <div class="card__body">
                    <div class="grid-2">
                        <div class="form-group">
                            <label>{{ t('FRM101_3') }}</label>
                            <input v-model="form.maBienSo" :disabled="screenState === 'EDITING'" type="text"/>
                        </div>
                        <div class="form-group">
                            <label>{{ t('FRM101_4') }}</label>
                            <input v-model="form.tenBienSo" :disabled="!isFieldEditable('tenBienSo')" type="text"/>
                        </div>
                        <div class="form-group">
                            <label>{{ t('FRM101_30') }}</label>
                            <select v-model="form.loaiBienSo" :disabled="!isFieldEditable('loaiBienSo')">
                                <option v-for="l in LOAI_OPTIONS" :key="l" :value="l">{{ formatLoaiLabel(l) }}</option>
                            </select>
                        </div>
                        <div class="form-group">
                            <label>{{ t('FRM101_6') }}</label>
                            <select v-model="form.nguonDuLieu" :disabled="!isFieldEditable('nguonDuLieu')">
                                <option v-for="n in NGUON_OPTIONS" :key="n" :value="n">{{ n }}</option>
                            </select>
                        </div>
                        <div class="form-group">
                            <label>{{ t('FRM101_29') }}</label>
                            <select v-model="form.donVi" :disabled="!isFieldEditable('donVi')">
                                <option v-for="d in DONVI_OPTIONS" :key="d" :value="d">{{ d }}</option>
                            </select>
                        </div>
                        <div class="form-group">
                            <label>{{ t('FRM101_7') }}</label>
                            <input v-model="form.maChiTieuBCTC" :disabled="!isFieldEditable('maChiTieuBCTC')" type="text"/>
                        </div>
                        <div class="form-group">
                            <label>{{ t('FRM101_31') }}</label>
                            <input v-model="form.congThucNguon" :disabled="!isFieldEditable('congThucNguon')" type="text"/>
                        </div>
                        <div class="form-group">
                            <label>{{ t('FRM101_8') }}</label>
                            <input v-model="form.moTa" :disabled="!isFieldEditable('moTa')" type="text"/>
                        </div>
                    </div>
                    <p class="hint">{{ t('FRM101_41') }}</p>
                    <div class="form-actions">
                        <button class="btn btn--outline" @click="cancelEdit">{{ t('FRM101_13') }}</button>
                        <button class="btn btn--primary" @click="onSave">{{ t('FRM101_12') }}</button>
                    </div>
                </div>
            </div>

            <!-- Delete confirmation -->
            <div v-if="screenState === 'DELETE_CONFIRMING' && deletingVariable" class="card card--confirm">
                <div class="card__header">
                    <h2 class="card__title">{{ t('FRM101_35') }}</h2>
                </div>
                <div class="card__body">
                    <p>{{ t('FRM101_37') }} <strong>{{ deletingVariable.maBienSo }}</strong> {{ t('FRM101_36') }}</p>
                    <div class="form-actions">
                        <button class="btn btn--outline" @click="cancelDelete">{{ t('FRM101_13') }}</button>
                        <button class="btn btn--danger" @click="confirmDelete">{{ t('FRM101_21') }}</button>
                    </div>
                </div>
            </div>
        </div>
    </screen-template>
</template>

<script lang="ts" setup>
import {onMounted, reactive} from 'vue'
import ScreenTemplate from '@/views/screens/ScreenTemplate.vue'
import {
    cancelDelete,
    cancelEdit,
    confirmDelete,
    deletingVariable,
    DONVI_OPTIONS,
    errorMessage,
    filterLoai,
    filterNguon,
    filteredVariables,
    formError,
    formatLoaiLabel,
    isFieldEditable,
    loadData,
    LOAI_OPTIONS,
    NGUON_OPTIONS,
    requestDelete,
    saveVariable,
    screenState,
    searchQuery,
    startAdd,
    startEdit,
    t,
    toastMessage,
} from './frm101.vm'

const form = reactive({
    maBienSo: '',
    tenBienSo: '',
    loaiBienSo: 'SYSTEM' as 'SYSTEM' | 'CALCULATED' | 'USER',
    nguonDuLieu: 'BCTC' as 'BCTC',
    donVi: 'VND' as 'VND',
    congThucNguon: '',
    maChiTieuBCTC: '',
    moTa: '',
})

onMounted(() => {
    loadData()
})

function onSave() {
    saveVariable({
        maBienSo: form.maBienSo,
        tenBienSo: form.tenBienSo,
        loaiBienSo: form.loaiBienSo,
        nguonDuLieu: form.nguonDuLieu,
        donVi: form.donVi,
        congThucNguon: form.congThucNguon || undefined,
        maChiTieuBCTC: form.maChiTieuBCTC || undefined,
        moTa: form.moTa || undefined,
    })
}
</script>

<style scoped src="./frm101.style.css"></style>
