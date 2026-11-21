<template>
    <screen-template :title="t('DAT102_1')" screen-id="DAT102A">
        <div class="dat102 dat-root">
            <!-- Z-CMD: Command bar -->
            <div class="z-cmd cmd-bar">
                <div class="cmd-bar__left">
                    <div class="field">
                        <label>Nguồn</label>
                        <select v-model="sourceId" @change="loadMappings" class="filter-input">
                            <option v-for="s in sources" :key="s.id" :value="s.id">{{ s.ten }}</option>
                        </select>
                    </div>
                    <div class="field">
                        <label>Đối tượng</label>
                        <select v-model="entityType" @change="loadMappings" class="filter-input">
                            <option value="bctc">{{ t('DAT102_2') }}</option>
                            <option value="nh">{{ t('DAT102_3') }}</option>
                            <option value="arap">{{ t('DAT102_4') }}</option>
                            <option value="driver">{{ t('DAT102_5') }}</option>
                        </select>
                    </div>
                    <span class="cert-badge" :class="certClass">{{ mappingStatus }}</span>
                </div>
                <div class="cmd-bar__right">
                    <button class="btn btn--primary" @click="addMapping">{{ t('DAT102_11') }}</button>
                    <button class="btn" @click="validateMapping">{{ t('DAT102_12') }}</button>
                    <button class="btn" @click="exportMapping">{{ t('DAT102_13') }}</button>
                </div>
            </div>

            <!-- Z-SUB: KPI strip -->
            <div class="z-sub kpi-strip" v-if="state === 'LOADED'">
                <div class="kpi">
                    <div class="kpi__label">{{ t('DAT102_6') }}</div>
                    <div class="kpi__value">{{ mappings.length }}</div>
                    <div class="kpi__sub">bản ánh xạ</div>
                </div>
                <div class="kpi">
                    <div class="kpi__label">{{ t('DAT102_7') }}</div>
                    <div class="kpi__value">{{ mappedCount }}</div>
                    <div class="kpi__sub">đã ánh xạ</div>
                </div>
                <div class="kpi kpi--alert" v-if="unmappedCount > 0">
                    <div class="kpi__label">{{ t('DAT102_8') }}</div>
                    <div class="kpi__value kpi__value--danger">{{ unmappedCount }}</div>
                    <div class="kpi__sub">chưa ánh xạ</div>
                </div>
            </div>

            <!-- Z-WORK: Main grid -->
            <div class="z-work" v-if="state === 'LOADED'">
                <div class="work-card card">
                    <div class="card__header">
                        <h3 class="card__title">{{ t('DAT102_9') }}</h3>
                    </div>
                    <div class="card__body pane-body">
                        <div class="table-wrap">
                            <table class="data-table status-matrix">
                                <thead>
                                    <tr>
                                        <th scope="col">Trường nguồn</th>
                                        <th scope="col">Trường đích</th>
                                        <th scope="col">Loại dữ liệu</th>
                                        <th scope="col">Bắt buộc</th>
                                        <th scope="col">Trạng thái</th>
                                        <th scope="col">Hành động</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr v-for="m in filteredMappings" :key="m.id" class="item-row" :class="{'row--error': m.trangThai === 'UNMAPPED'}">
                                        <td class="cell-mono">{{ m.truongNguon }}</td>
                                        <td class="cell-mono">{{ m.truongDich }}</td>
                                        <td>{{ m.loaiDuLieu }}</td>
                                        <td><span class="badge badge--sm">{{ m.batBuoc ? 'Có' : 'Không' }}</span></td>
                                        <td><span class="badge" :class="m.trangThai === 'MAPPED' ? 'badge--ok' : 'badge--error'">{{ m.trangThai === 'MAPPED' ? 'Đã ánh xạ' : 'Chưa ánh xạ' }}</span></td>
                                        <td>
                                            <button class="btn btn--sm" @click="editMapping(m.id)">Sửa</button>
                                        </td>
                                    </tr>
                                    <tr v-if="filteredMappings.length === 0"><td colspan="6" class="empty-state">{{ t('DAT102_14') }}</td></tr>
                                </tbody>
                            </table>
                        </div>
                        <div v-if="unmappedCount > 0" class="publish-disabled-notice">
                            {{ unmappedCount }} trường chưa ánh xạ → cần ánh xạ trước khi nạp dữ liệu
                        </div>
                    </div>
                </div>
            </div>

            <!-- States -->
            <div v-if="state === 'LOADING' || state === 'VALIDATING' || state === 'EDITING'" class="state-loading">
                <div class="skeleton-line skeleton-title"></div>
                <div class="skeleton-line skeleton-short"></div>
                <div class="skeleton-line"></div>
            </div>
            <div v-if="state === 'ERROR'" class="state-error">
                <p>{{ t('DAT102_15') }}</p>
                <button class="btn btn--primary" @click="loadMappings">Thử lại</button>
            </div>

            <!-- Toast -->
            <div class="toasts" aria-live="polite">
                <div v-for="toast in toastList" :key="toast.id" class="toast" :class="'toast--' + (toast.isError ? 'error' : 'success')">
                    {{ toast.message }}
                </div>
            </div>
        </div>
    </screen-template>
</template>

<script lang="ts" setup>
import {onMounted, ref, computed} from 'vue'
import ScreenTemplate from '@/views/screens/ScreenTemplate.vue'

/**
 * DAT-102 — Mapping
 * Main entry. Ánh xạ trường dữ liệu nguồn → đích.
 */
const i18n = {
    vi: {
        'DAT102_1': 'Ánh xạ trường dữ liệu',
        'DAT102_2': 'BCTC',
        'DAT102_3': 'Ngân hàng',
        'DAT102_4': 'Công nợ (AR/AP)',
        'DAT102_5': 'Driver',
        'DAT102_6': 'Tổng ánh xạ',
        'DAT102_7': 'Đã ánh xạ',
        'DAT102_8': 'Chưa ánh xạ',
        'DAT102_9': 'Danh sách ánh xạ',
        'DAT102_10': 'Trường nguồn',
        'DAT102_11': 'Thêm ánh xạ',
        'DAT102_12': 'Validate ánh xạ',
        'DAT102_13': 'Xuất ánh xạ',
        'DAT102_14': 'Không có ánh xạ nào.',
        'DAT102_15': 'Đã xảy ra lỗi',
    },
    en: {
        'DAT102_1': 'Field Mapping',
        'DAT102_2': 'BCTC',
        'DAT102_3': 'Bank',
        'DAT102_4': 'AR/AP',
        'DAT102_5': 'Drivers',
        'DAT102_6': 'Total Mappings',
        'DAT102_7': 'Mapped',
        'DAT102_8': 'Unmapped',
        'DAT102_9': 'Mapping List',
        'DAT102_10': 'Source Field',
        'DAT102_11': 'Add Mapping',
        'DAT102_12': 'Validate Mapping',
        'DAT102_13': 'Export Mapping',
        'DAT102_14': 'No mappings.',
        'DAT102_15': 'Error occurred',
    }
}

function t(key: string): string {
    const langData = i18n[currentLang.value]
    return langData?.[key as keyof typeof langData] || key
}

interface SourceDTO {
    id: string
    ten: string
}
interface MappingDTO {
    id: string
    truongNguon: string
    truongDich: string
    loaiDuLieu: string
    batBuoc: boolean
    trangThai: 'MAPPED' | 'UNMAPPED'
}

import {currentLang} from '@/composables/useLanguage'

type ScreenState = 'INITIAL' | 'LOADING' | 'LOADED' | 'VALIDATING' | 'EDITING' | 'ERROR'

const state = ref<ScreenState>('INITIAL')
const sourceId = ref('src1')
const entityType = ref<'bctc' | 'nh' | 'arap' | 'driver'>('bctc')

const sources = ref<SourceDTO[]>([
    {id: 'src1', ten: 'ERP Việt Nam'},
    {id: 'src2', ten: 'Ngân hàng VCB'},
    {id: 'src3', ten: 'AR/AP Hub'},
])
const mappings = ref<MappingDTO[]>([])
const mappingStatus = ref('Chưa có ánh xạ')
const toastList = ref<Array<{id: number; message: string; isError: boolean}>>([])

let toastCounter = 0
function showToast(message: string, isError = false) {
    const id = ++toastCounter
    toastList.value.push({id, message, isError})
    setTimeout(() => { toastList.value = toastList.value.filter(t => t.id !== id) }, 4000)
}

const mappedCount = computed(() => mappings.value.filter(m => m.trangThai === 'MAPPED').length)
const unmappedCount = computed(() => mappings.value.filter(m => m.trangThai === 'UNMAPPED').length)
const filteredMappings = computed(() => mappings.value)
const certClass = computed(() => unmappedCount.value === 0 ? 'cert--certified' : 'cert--draft')

async function loadMappings() {
    state.value = 'LOADING'
    try {
        await new Promise(r => setTimeout(r, 400))
        mappings.value = [
            {id: 'm1', truongNguon: 'doanh_thu', truongDich: 'DT', loaiDuLieu: 'number', batBuoc: true, trangThai: 'MAPPED'},
            {id: 'm2', truongNguon: 'loi_nhuan', truongDich: 'LNST', loaiDuLieu: 'number', batBuoc: true, trangThai: 'MAPPED'},
            {id: 'm3', truongNguon: 'tai_san', truongDich: 'TS', loaiDuLieu: 'number', batBuoc: true, trangThai: 'UNMAPPED'},
            {id: 'm4', truongNguon: 'no_phai_tra', truongDich: 'NQ', loaiDuLieu: 'number', batBuoc: false, trangThai: 'MAPPED'},
        ]
        mappingStatus.value = 'Có ánh xạ'
        state.value = 'LOADED'
    } catch {
        state.value = 'ERROR'
        showToast('Không tải được ánh xạ', true)
    }
}

function addMapping() {
    state.value = 'EDITING'
    showToast('Mở form thêm ánh xạ')
}

function validateMapping() {
    state.value = 'VALIDATING'
    setTimeout(() => {
        state.value = 'LOADED'
        showToast('Đã validate ánh xạ')
    }, 400)
}

function exportMapping() {
    showToast('Đã xuất ánh xạ')
}

function editMapping(id: string) {
    state.value = 'EDITING'
    showToast(`Sửa ánh xạ ${id}...`)
}

void onMounted
void ScreenTemplate
void currentLang
</script>

<style scoped src="./dat102.style.css"></style>