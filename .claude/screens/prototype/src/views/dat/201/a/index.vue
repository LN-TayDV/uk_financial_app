<template>
    <screen-template :title="t('DAT201_1')" screen-id="DAT201A">
        <div class="dat201 dat-root">
            <!-- Z-CMD: Command bar -->
            <div class="z-cmd cmd-bar">
                <div class="cmd-bar__left">
                    <div class="field">
                        <label>Loại tham chiếu</label>
                        <select v-model="refType" @change="loadReference" class="filter-input">
                            <option value="chart">{{ t('DAT201_2') }}</option>
                            <option value="account">{{ t('DAT201_3') }}</option>
                            <option value="center">{{ t('DAT201_4') }}</option>
                            <option value="partner">{{ t('DAT201_5') }}</option>
                        </select>
                    </div>
                    <div class="field">
                        <label>Mã tham chiếu</label>
                        <input v-model="refCode" type="text" class="filter-input" placeholder="VD: TK001" />
                    </div>
                    <span class="cert-badge" :class="certClass">{{ refStatus }}</span>
                </div>
                <div class="cmd-bar__right">
                    <button class="btn btn--primary" @click="addReference">{{ t('DAT201_10') }}</button>
                    <button class="btn" @click="editReference">{{ t('DAT201_11') }}</button>
                    <button class="btn" @click="exportReference">{{ t('DAT201_12') }}</button>
                </div>
            </div>

            <!-- Z-SUB: KPI strip -->
            <div class="z-sub kpi-strip" v-if="state === 'LOADED'">
                <div class="kpi">
                    <div class="kpi__label">{{ t('DAT201_6') }}</div>
                    <div class="kpi__value">{{ references.length }}</div>
                    <div class="kpi__sub">bản ghi tham chiếu</div>
                </div>
                <div class="kpi">
                    <div class="kpi__label">{{ t('DAT201_7') }}</div>
                    <div class="kpi__value">{{ activeRefCount }}</div>
                    <div class="kpi__sub">bản ghi đang dùng</div>
                </div>
                <div class="kpi kpi--alert" v-if="inactiveRefCount > 0">
                    <div class="kpi__label">{{ t('DAT201_8') }}</div>
                    <div class="kpi__value kpi__value--danger">{{ inactiveRefCount }}</div>
                    <div class="kpi__sub">bản ghi không dùng</div>
                </div>
            </div>

            <!-- Z-WORK: Main grid -->
            <div class="z-work" v-if="state === 'LOADED'">
                <div class="work-card card">
                    <div class="card__header">
                        <h3 class="card__title">{{ t('DAT201_9') }}</h3>
                    </div>
                    <div class="card__body pane-body">
                        <div class="table-wrap">
                            <table class="data-table status-matrix">
                                <thead>
                                    <tr>
                                        <th scope="col">Mã tham chiếu</th>
                                        <th scope="col">Tên tham chiếu</th>
                                        <th scope="col">Loại</th>
                                        <th scope="col">Giá trị</th>
                                        <th scope="col">Trạng thái</th>
                                        <th scope="col">Cập nhật lần cuối</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr v-for="r in filteredReferences" :key="r.maThamChieu" class="item-row" :class="{'row--error': r.trangThai === 'INACTIVE'}">
                                        <td class="cell-mono">{{ r.maThamChieu }}</td>
                                        <td><strong>{{ r.tenThamChieu }}</strong></td>
                                        <td>{{ r.loai }}</td>
                                        <td>{{ r.giaTri }}</td>
                                        <td><span class="badge" :class="r.trangThai === 'ACTIVE' ? 'badge--ok' : 'badge--error'">{{ r.trangThai === 'ACTIVE' ? 'Hoạt động' : 'Không hoạt động' }}</span></td>
                                        <td class="cell-mono">{{ r.capNhatLanCuoi }}</td>
                                    </tr>
                                    <tr v-if="filteredReferences.length === 0"><td colspan="6" class="empty-state">{{ t('DAT201_13') }}</td></tr>
                                </tbody>
                            </table>
                        </div>
                        <div v-if="inactiveRefCount > 0" class="publish-disabled-notice">
                            {{ inactiveRefCount }} bản ghi không hoạt động → cần xem xét trước khi sử dụng
                        </div>
                    </div>
                </div>
            </div>

            <!-- States -->
            <div v-if="state === 'LOADING' || state === 'ADDING' || state === 'EDITING'" class="state-loading">
                <div class="skeleton-line skeleton-title"></div>
                <div class="skeleton-line skeleton-short"></div>
                <div class="skeleton-line"></div>
            </div>
            <div v-if="state === 'ERROR'" class="state-error">
                <p>{{ t('DAT201_14') }}</p>
                <button class="btn btn--primary" @click="loadReference">Thử lại</button>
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
 * DAT-201 — FKB Reference
 * Child of DAT-001. FKB reference data.
 */
const i18n = {
    vi: {
        'DAT201_1': 'Tham chiếu FKB',
        'DAT201_2': 'Bảng chart',
        'DAT201_3': 'Tài khoản',
        'DAT201_4': 'Phòng ban',
        'DAT201_5': 'Đối tác',
        'DAT201_6': 'Tổng tham chiếu',
        'DAT201_7': 'Đang hoạt động',
        'DAT201_8': 'Không hoạt động',
        'DAT201_9': 'Danh sách tham chiếu FKB',
        'DAT201_10': 'Thêm tham chiếu',
        'DAT201_11': 'Sửa tham chiếu',
        'DAT201_12': 'Xuất tham chiếu',
        'DAT201_13': 'Không có tham chiếu nào.',
        'DAT201_14': 'Đã xảy ra lỗi',
    },
    en: {
        'DAT201_1': 'FKB Reference',
        'DAT201_2': 'Chart of Accounts',
        'DAT201_3': 'Account',
        'DAT201_4': 'Cost Center',
        'DAT201_5': 'Partner',
        'DAT201_6': 'Total References',
        'DAT201_7': 'Active References',
        'DAT201_8': 'Inactive References',
        'DAT201_9': 'FKB Reference List',
        'DAT201_10': 'Add Reference',
        'DAT201_11': 'Edit Reference',
        'DAT201_12': 'Export Reference',
        'DAT201_13': 'No references.',
        'DAT201_14': 'Error occurred',
    }
}

function t(key: string): string {
    const langData = i18n[currentLang.value]
    return langData?.[key as keyof typeof langData] || key
}

interface ReferenceDTO {
    maThamChieu: string
    tenThamChieu: string
    loai: string
    giaTri: string
    trangThai: 'ACTIVE' | 'INACTIVE'
    capNhatLanCuoi: string
}

import {currentLang} from '@/composables/useLanguage'

type ScreenState = 'INITIAL' | 'LOADING' | 'LOADED' | 'ADDING' | 'EDITING' | 'ERROR'

const state = ref<ScreenState>('INITIAL')
const refType = ref<'chart' | 'account' | 'center' | 'partner'>('chart')
const refCode = ref('')

const references = ref<ReferenceDTO[]>([])
const refStatus = ref('Đã cấu hình tham chiếu')
const toastList = ref<Array<{id: number; message: string; isError: boolean}>>([])

let toastCounter = 0
function showToast(message: string, isError = false) {
    const id = ++toastCounter
    toastList.value.push({id, message, isError})
    setTimeout(() => { toastList.value = toastList.value.filter(t => t.id !== id) }, 4000)
}

const activeRefCount = computed(() => references.value.filter(r => r.trangThai === 'ACTIVE').length)
const inactiveRefCount = computed(() => references.value.filter(r => r.trangThai === 'INACTIVE').length)
const filteredReferences = computed(() => {
    let result = references.value
    if (refCode.value) result = result.filter(r => r.maThamChieu.includes(refCode.value) || r.tenThamChieu.includes(refCode.value))
    return result
})
const certClass = computed(() => inactiveRefCount.value === 0 ? 'cert--certified' : 'cert--draft')

async function loadReference() {
    state.value = 'LOADING'
    try {
        await new Promise(r => setTimeout(r, 400))
        references.value = [
            {maThamChieu: 'TK111', tenThamChieu: 'Tiền và tương đương tiền', loai: 'account', giaTri: '111', trangThai: 'ACTIVE', capNhatLanCuoi: '30/05/2026'},
            {maThamChieu: 'TK112', tenThamChieu: 'Đầu tư ngắn hạn', loai: 'account', giaTri: '112', trangThai: 'ACTIVE', capNhatLanCuoi: '30/05/2026'},
            {maThamChieu: 'TK131', tenThamChieu: 'Sản phẩm ngắn hạn', loai: 'account', giaTri: '131', trangThai: 'INACTIVE', capNhatLanCuoi: '28/05/2026'},
        ]
        refStatus.value = 'Đã cấu hình tham chiếu'
        state.value = 'LOADED'
    } catch {
        state.value = 'ERROR'
        showToast('Không tải được tham chiếu', true)
    }
}

function addReference() {
    state.value = 'ADDING'
    showToast('Mở form thêm tham chiếu')
}

function editReference() {
    state.value = 'EDITING'
    showToast('Sửa tham chiếu...')
}

function exportReference() {
    showToast('Đã xuất tham chiếu FKB')
}

void onMounted
void ScreenTemplate
void currentLang
</script>

<style scoped src="./dat201.style.css"></style>