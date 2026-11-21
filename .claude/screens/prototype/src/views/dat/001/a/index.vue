<template>
    <screen-template :title="t('DAT001_1')" screen-id="DAT001A">
        <div class="dat001 dat-root">
            <!-- Z-CMD: Command bar -->
            <div class="z-cmd cmd-bar">
                <div class="cmd-bar__left">
                    <div class="field">
                        <label>{{ t('DAT001_1') }}</label>
                        <select v-model="periodId" @change="loadData" class="filter-input">
                            <option v-for="p in periods" :key="p" :value="p">{{ p }}</option>
                        </select>
                    </div>
                    <div class="field">
                        <label>TT {{ accountingStandard }}</label>
                    </div>
                    <span class="cert-badge" :class="certClass">{{ certLabel }}</span>
                </div>
                <div class="cmd-tabs">
                    <button class="tab" :class="{'tab--active': activeTab === 'current'}" @click="activeTab = 'current'">{{ t('DAT001_18') }}</button>
                    <button class="tab" :class="{'tab--active': activeTab === 'history'}" @click="activeTab = 'history'">{{ t('DAT001_8') }}</button>
                </div>
                <div class="cmd-bar__right">
                    <button class="btn btn--primary" @click="refreshMatrix">{{ t('DAT001_9') }}</button>
                    <button class="btn" @click="loadHistory">{{ t('DAT001_11') }}</button>
                    <button class="btn" @click="publishDraft">{{ t('DAT001_12') }}</button>
                    <button class="btn btn--primary" :disabled="certifyDisabled" @click="certifyPeriod">{{ t('DAT001_13') }}</button>
                    <button class="btn" @click="downloadTemplate">{{ t('DAT001_14') }}</button>
                </div>
            </div>

            <!-- Z-SUB: KPI strip -->
            <div class="z-sub kpi-strip">
                <div class="kpi">
                    <div class="kpi__label">{{ t('DAT001_3') }}</div>
                    <div class="kpi__value">{{ readyCount }}/{{ totalPacks }} pack Đủ</div>
                    <div class="kpi__sub">{{ overallReadyPct }}% sẵn sàng</div>
                </div>
                <div class="kpi">
                    <div class="kpi__label">Lịch sử BCTC</div>
                    <div class="kpi__value">{{ historyCoverage }}</div>
                    <div class="kpi__sub">quý có BCTC</div>
                </div>
                <div class="kpi kpi--alert" v-if="missingPeriodCount > 0">
                    <div class="kpi__label">Lỗ kỳ</div>
                    <div class="kpi__value kpi__value--danger">{{ missingPeriodCount }}</div>
                    <div class="kpi__sub">kỳ thiếu dữ liệu</div>
                </div>
            </div>

            <!-- Z-WORK: Readiness Matrix + Todo list -->
            <div class="z-work work-split" v-if="state === 'LOADED' && activeTab === 'current'">
                <div class="matrix-pane card">
                    <div class="card__header">
                        <h3 class="card__title">Ma trận Pack × Nguồn</h3>
                    </div>
                    <div class="card__body pane-body">
                        <div class="table-wrap">
                            <table class="data-table status-matrix">
                                <thead>
                                    <tr>
                                        <th scope="col">Pack</th>
                                        <th v-for="source in sources" :key="source" scope="col">{{ source }}</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr v-for="pack in packs" :key="pack.packId" class="pack-row">
                                        <td class="matrix-pack">{{ pack.label }}</td>
                                        <td v-for="source in sources" :key="source" class="matrix-cell"
                                            :class="cellClass(pack, source)"
                                            @click="deepLink(pack, source)">
                                            {{ cellStatus(pack, source) }}
                                        </td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                        <div class="matrix-legend">
                            <div class="legend-item"><span class="legend-dot" style="background:var(--color-success);"></span> Đủ</div>
                            <div class="legend-item"><span class="legend-dot" style="background:var(--color-warning);"></span> Cảnh báo</div>
                            <div class="legend-item"><span class="legend-dot" style="background:var(--color-danger);"></span> Thiếu/Lỗi</div>
                            <div class="legend-item"><span class="legend-dot" style="background:#e5e7eb;"></span> Stale</div>
                        </div>
                    </div>
                </div>

                <div class="todo-pane card">
                    <div class="card__header">
                        <h3 class="card__title">{{ t('DAT001_5') }}</h3>
                    </div>
                    <div class="card__body pane-body">
                        <ul class="todo-list">
                            <li v-for="(item, idx) in todoList" :key="idx" class="todo-item">
                                <div class="todo-priority" :class="{'todo-priority--high': item.priority === 'HIGH'}"></div>
                                <span class="todo-text">{{ item.action }}</span>
                                <button v-if="item.deepLink" class="btn btn--sm" @click="navigateTo(item.deepLink)">→</button>
                            </li>
                            <li v-if="todoList.length === 0" class="todo-item"><span class="todo-text">Không có việc cần làm.</span></li>
                        </ul>
                    </div>
                </div>
            </div>

            <!-- History tab -->
            <div class="z-work" v-if="state === 'LOADED' && activeTab === 'history'">
                <div class="table-wrap">
                    <table class="data-table status-matrix">
                        <thead>
                            <tr>
                                <th scope="col">Kỳ</th>
                                <th scope="col">BCTC</th>
                                <th scope="col">AR/AP</th>
                                <th scope="col">NH</th>
                                <th scope="col">% pack Đủ</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr v-for="h in history" :key="h.periodId">
                                <td>{{ h.periodId }}</td>
                                <td><span :class="badgeClass(h.bctc)">{{ h.bctc ? 'Đủ' : 'Thiếu' }}</span></td>
                                <td><span :class="badgeClass(h.arAp)">{{ h.arAp ? 'Đủ' : 'Thiếu' }}</span></td>
                                <td><span :class="badgeClass(h.nh)">{{ h.nh ? 'Đủ' : 'Thiếu' }}</span></td>
                                <td class="num">{{ h.pctReady }}%</td>
                            </tr>
                            <tr v-if="history.length === 0"><td colspan="5" class="empty-state">Không có lịch sử kỳ.</td></tr>
                        </tbody>
                    </table>
                </div>
                <div v-if="missingPeriodCount > 0" class="missing-banner">
                    {{ missingPeriodCount }} kỳ thiếu trong dải — <a @click="loadHistory" style="color:var(--color-primary); cursor:pointer;">nạp lịch sử (DATA-06)</a>
                </div>
            </div>

            <!-- Loading / Empty / Error states -->
            <div v-if="state === 'LOADING' || state === 'REFRESHING' || state === 'PUBLISHING'" class="state-loading">
                <div class="skeleton-line skeleton-title"></div>
                <div class="skeleton-line skeleton-short"></div>
                <div class="skeleton-line skeleton-short"></div>
                <div class="skeleton-line"></div>
                <div class="skeleton-line"></div>
            </div>
            <div v-if="state === 'EMPTY'" class="empty-state">
                <p>{{ t('DAT001_16') }}. <a @click="loadData" style="color:var(--color-primary); cursor:pointer;">[Bắt đầu từ BCTC]</a></p>
            </div>
            <div v-if="state === 'ERROR'" class="state-error">
                <p>{{ t('DAT001_28') }}</p>
                <button class="btn btn--primary" @click="loadData">Thử lại</button>
            </div>

            <!-- Toast container -->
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
 * DAT-001 — Readiness Matrix
 * ViewModel — Logic & State
 * Traceability: DTOs per SPEC §7, ALGO per §4.7, states per §9, i18n per §13
 */
const i18n = {
    vi: {
        'DAT001_1': 'Kỳ phân tích',
        'DAT001_2': 'Ma trận pack×source',
        'DAT001_3': 'Sẵn sàng',
        'DAT001_4': '% pack Đủ',
        'DAT001_5': 'Việc cần làm',
        'DAT001_6': 'Nháp / Đã chốt',
        'DAT001_7': 'Đủ / Thiếu / Lỗi thời / Lỗi / Thiếu kỳ',
        'DAT001_8': 'Lịch sử đa kỳ',
        'DAT001_9': 'Làm mới ma trận',
        'DAT001_10': 'Nạp / mở nguồn',
        'DAT001_11': 'Nạp lịch sử',
        'DAT001_12': 'Publish nháp tổng',
        'DAT001_13': 'Chốt số kỳ',
        'DAT001_14': 'Tải bộ mẫu',
        'DAT001_15': 'Chưa cấu hình SYS',
        'DAT001_16': 'Chưa có dữ liệu kỳ này',
        'DAT001_17': 'Lỗi thời ô',
        'DAT001_18': 'Kỳ hiện tại',
        'DAT001_28': 'Đã xảy ra lỗi',
    },
    en: {
        'DAT001_1': 'Analysis Period',
        'DAT001_2': 'Readiness Matrix pack×source',
        'DAT001_3': 'Ready',
        'DAT001_4': '% Pack Ready',
        'DAT001_5': 'Todo List',
        'DAT001_6': 'Draft / Certified',
        'DAT001_7': 'Ready / Missing / Stale / Error / Missing Period',
        'DAT001_8': 'Multi-Period History',
        'DAT001_9': 'Refresh Matrix',
        'DAT001_10': 'Load / Open Source',
        'DAT001_11': 'Load History',
        'DAT001_12': 'Publish Draft',
        'DAT001_13': 'Certify Period',
        'DAT001_14': 'Download Template',
        'DAT001_15': 'SYS not configured',
        'DAT001_16': 'No data for this period',
        'DAT001_17': 'Cell Stale',
        'DAT001_18': 'Current Period',
        'DAT001_28': 'Error occurred',
    }
}

function t(key: string): string {
    const langData = i18n[currentLang.value]
    return langData?.[key as keyof typeof langData] || key
}

// ============ DTOs (per SPEC §7) ============
interface ReadinessMatrixDTO {
    periodId: string
    packs: PackReadinessDTO[]
    overallReadyPct: number
    certificationStatus: 'DRAFT' | 'CERTIFIED'
    todoList: TodoItemDTO[]
}
interface PackReadinessDTO {
    packId: string
    label: string
    sources: SourceReadinessDTO[]
    overallStatus: 'READY' | 'WARNING' | 'MISSING' | 'ERROR'
}
interface SourceReadinessDTO {
    sourceId: string
    status: 'OK' | 'STALE' | 'MISSING' | 'ERROR' | 'WARNING'
    asOf?: string
    errorCount?: number
    deepLink?: string
}
interface ReadinessHistoryDTO {
    periodId: string
    bctc: boolean
    arAp: boolean
    nh: boolean
    pctReady: number
}
interface TodoItemDTO {
    action: string
    deepLink?: string
    priority: 'HIGH' | 'MEDIUM' | 'LOW'
}
interface PublishResult {
    success: boolean
    certificationId?: string
}

// ============ State ============
import {currentLang} from '@/composables/useLanguage'

type ScreenState = 'INITIAL' | 'LOADING' | 'LOADED' | 'HISTORY' | 'REFRESHING' | 'PUBLISHING' | 'MISSING_PERIOD' | 'REDIRECT_SOFT' | 'ERROR' | 'EMPTY'

const state = ref<ScreenState>('INITIAL')
const periodId = ref('2026-Q2')
const accountingStandard = ref('TT133')
const certStatus = ref<'DRAFT' | 'CERTIFIED'>('DRAFT')
const activeTab = ref<'current' | 'history'>('current')

const periods = ref(['2024-Q1', '2024-Q2', '2024-Q3', '2024-Q4', '2025-Q1', '2025-Q2', '2025-Q3', '2025-Q4', '2026-Q1', '2026-Q2'])
const sources = ref(['BCTC', 'NH', 'AR', 'AP', 'Drivers'])

const matrix = ref<ReadinessMatrixDTO | null>(null)
const history = ref<ReadinessHistoryDTO[]>([])
const toastList = ref<Array<{id: number; message: string; isError: boolean}>>([])

let toastCounter = 0
function showToast(message: string, isError = false) {
    const id = ++toastCounter
    toastList.value.push({id, message, isError})
    setTimeout(() => { toastList.value = toastList.value.filter(t => t.id !== id) }, 4000)
}

// ============ Derived ============
const packs = computed(() => matrix.value?.packs || [])
const overallReadyPct = computed(() => matrix.value?.overallReadyPct || 0)
const readyCount = computed(() => packs.value.filter(p => p.overallStatus === 'READY').length)
const totalPacks = computed(() => packs.value.length)
const todoList = computed(() => matrix.value?.todoList || [])
const certificationStatus = computed(() => matrix.value?.certificationStatus || 'DRAFT')
const certLabel = computed(() => certificationStatus.value === 'CERTIFIED' ? t('DAT001_6').split(' / ')[1] : t('DAT001_6').split(' / ')[0])
const certClass = computed(() => certificationStatus.value === 'CERTIFIED' ? 'cert--certified' : 'cert--draft')

const historyCoverage = computed(() => {
    if (history.value.length === 0) return '0/0'
    const withBctc = history.value.filter(h => h.bctc).length
    return `${withBctc}/${history.value.length}`
})
const missingPeriodCount = computed(() => history.value.filter(h => !h.bctc || !h.arAp || !h.nh).length)

const certifyDisabled = computed(() => {
    if (certificationStatus.value === 'CERTIFIED') return true
    return packs.value.some(p => p.overallStatus === 'MISSING' || p.overallStatus === 'ERROR')
})

// ============ Cell helpers ============
function cellStatus(pack: PackReadinessDTO, sourceId: string): string {
    const cell = pack.sources.find(s => s.sourceId === sourceId)
    if (!cell) return '—'
    const map: Record<string, string> = {OK: 'Đủ', STALE: 'Stale', MISSING: 'Thiếu', ERROR: 'Lỗi'}
    return map[cell.status] || cell.status
}
function cellClass(pack: PackReadinessDTO, sourceId: string): string {
    const cell = pack.sources.find(s => s.sourceId === sourceId)
    if (!cell) return 'status-badge--missing-period'
    switch (cell.status) {
        case 'OK': return 'badge--ok'
        case 'STALE': return 'badge--stale'
        case 'MISSING': return 'badge--missing'
        case 'ERROR': return 'badge--error'
        default: return 'badge--missing-period'
    }
}
function badgeClass(ok: boolean): string {
    return ok ? 'badge--ok' : 'badge--missing'
}

// ============ Actions ============
async function loadData() {
    state.value = 'LOADING'
    try {
        await new Promise(r => setTimeout(r, 400))
        matrix.value = {
            periodId: periodId.value,
            packs: [
                {packId: 'Dupont', label: 'Dupont', overallStatus: 'READY',
                 sources: [{sourceId: 'BCTC', status: 'OK'}, {sourceId: 'NH', status: 'STALE'}, {sourceId: 'AR', status: 'OK'}, {sourceId: 'AP', status: 'OK'}, {sourceId: 'Drivers', status: 'WARNING'}]},
                {packId: 'TS_RANGE', label: 'TS RANGE', overallStatus: 'ERROR',
                 sources: [{sourceId: 'BCTC', status: 'MISSING'}, {sourceId: 'NH', status: 'ERROR'}, {sourceId: 'AR', status: 'MISSING'}, {sourceId: 'AP', status: 'MISSING'}, {sourceId: 'Drivers', status: 'MISSING'}]},
                {packId: 'CF-02', label: 'CF-02', overallStatus: 'WARNING',
                 sources: [{sourceId: 'BCTC', status: 'OK'}, {sourceId: 'NH', status: 'OK'}, {sourceId: 'AR', status: 'OK'}, {sourceId: 'AP', status: 'ERROR'}, {sourceId: 'Drivers', status: 'OK'}]},
            ],
            overallReadyPct: 75,
            certificationStatus: 'DRAFT',
            todoList: [
                {action: 'Nạp BCTC kỳ trước', deepLink: '/view/dat/006/a', priority: 'HIGH'},
                {action: '[DATA-06] nạp bulk LS', deepLink: '/view/dat/006/a', priority: 'MEDIUM'},
                {action: '[DATA-05] lịch vay', deepLink: '/view/dat/005/a', priority: 'LOW'},
            ],
        }
        state.value = 'LOADED'
    } catch {
        state.value = 'ERROR'
        showToast('Không tải được ma trận sẵn sàng', true)
    }
}

async function refreshMatrix() {
    state.value = 'REFRESHING'
    try {
        await new Promise(r => setTimeout(r, 500))
        state.value = 'LOADED'
        showToast('Đã làm mới ma trận')
    } catch {
        state.value = 'ERROR'
        showToast('Làm mới thất bại', true)
    }
}

function loadHistory() {
    activeTab.value = 'history'
    state.value = 'LOADING'
    setTimeout(() => {
        history.value = [
            {periodId: '2026-Q1', bctc: true, arAp: true, nh: true, pctReady: 100},
            {periodId: '2025-Q4', bctc: true, arAp: false, nh: true, pctReady: 67},
            {periodId: '2025-Q3', bctc: false, arAp: false, nh: false, pctReady: 0},
        ]
        state.value = 'LOADED'
    }, 400)
}

async function publishDraft() {
    state.value = 'PUBLISHING'
    try {
        await new Promise(r => setTimeout(r, 600))
        const result: PublishResult = {success: true, certificationId: 'CERT-' + Date.now()}
        if (result.success) {
            certStatus.value = 'CERTIFIED'
            state.value = 'LOADED'
            showToast('Đã publish nháp tổng')
        }
    } catch {
        state.value = 'ERROR'
        showToast('Publish thất bại', true)
    }
}

function certifyPeriod() {
    if (certifyDisabled.value) return
    // Navigate to GOV-01 per SPEC §6
    showToast('Đang chuyển đến chốt số kỳ (MAIN-GOV-01)')
}

function downloadTemplate() {
    showToast('Đã tải bộ mẫu')
}

function navigateTo(url: string) {
    showToast(`Điều hướng: ${url}`)
}

function deepLink(pack: PackReadinessDTO, sourceId: string) {
    const cell = pack.sources.find(s => s.sourceId === sourceId)
    if (cell?.deepLink) {
        navigateTo(cell.deepLink)
    } else {
        showToast(`Mở nguồn ${sourceId} cho pack ${pack.label}`)
    }
}

// Template-bound refs (read to satisfy noUnusedLocals)
void onMounted
void ScreenTemplate
void currentLang
</script>

<style scoped src="./dat001.style.css"></style>