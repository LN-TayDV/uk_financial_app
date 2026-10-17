<template>
    <screen-template :title="t('PFL002C_1')" screen-id="PFL002C">
        <div class="pfl002c">
            <!-- Toast -->
            <div v-if="toast" :class="'toast--' + toast.type" class="toast">{{ toast.message }}</div>

            <!-- Action Toolbar -->
            <div class="pfl002c__toolbar">
                <div class="pfl002c__toolbar-left">
                    <strong>{{ t('PFL002C_1') }}</strong>
                    <span aria-hidden="true">|</span>
                    <span>{{ t('PFL002C_24') }}: {{ sortedPositions.length }}</span>
                </div>
                <div class="pfl002c__toolbar-right">
                    <button
                        class="pfl002c__btn pfl002c__btn--primary"
                        type="button"
                        @click="addPosition"
                    >
                        + {{ t('PFL002C_2') }}
                    </button>
                    <button
                        class="pfl002c__btn"
                        type="button"
                        @click="onExport"
                    >
                        {{ t('PFL002C_55') }}
                    </button>
                    <button
                        class="pfl002c__btn"
                        type="button"
                        @click="onBulkAction"
                    >
                        {{ t('PFL002C_56') }}
                    </button>
                </div>
            </div>

            <!-- Filter Toolbar -->
            <div class="pfl002c__filters" role="search">
                <div class="pfl002c__filter pfl002c__search">
                    <input
                        v-model="filterSymbol"
                        :placeholder="t('PFL002C_3')"
                        class="filter-input"
                        type="text"
                        @input="applyFilter"
                    />
                </div>
                <div class="pfl002c__filter">
                    <label for="pfl002c-gain">{{ t('PFL002C_4') }}</label>
                    <select id="pfl002c-gain" v-model="filterGain" class="filter-input" @change="applyFilter">
                        <option value="ALL">{{ t('PFL002C_5') }}</option>
                        <option value="GAIN">{{ t('PFL002C_6') }}</option>
                        <option value="LOSS">{{ t('PFL002C_7') }}</option>
                    </select>
                </div>
                <div class="pfl002c__filter">
                    <span class="filter-label">{{ t('PFL002C_4') }}:</span>
                    <button class="filter-sort-btn" @click="setSort('SYMBOL')">{{ t('PFL002C_8') }}</button>
                    <button class="filter-sort-btn" @click="setSort('GAIN')">{{ t('PFL002C_15') }}</button>
                    <button class="filter-sort-btn" @click="setSort('GAIN_PCT')">{{ t('PFL002C_16') }}</button>
                    <button class="filter-sort-btn" @click="setSort('VALUE')">{{ t('PFL002C_14') }}</button>
                </div>
            </div>

            <!-- Main split: table + detail panel -->
            <div class="pfl002c__main">
                <!-- Data Table -->
                <div class="pfl002c__table-wrap" role="region" aria-label="Danh sách vị thế">
                    <div v-if="sortedPositions.length === 0" class="empty-state">
                        {{ t('PFL002C_25') }}
                        <button class="btn btn--outline btn--sm" @click="addPosition">
                            {{ t('PFL002C_26') }}
                        </button>
                    </div>
                    <table v-else class="pfl002c__table data-table">
                        <thead>
                            <tr>
                                <th>{{ t('PFL002C_8') }}</th>
                                <th>{{ t('PFL002C_9') }}</th>
                                <th class="text-right">{{ t('PFL002C_10') }}</th>
                                <th class="text-right">{{ t('PFL002C_11') }}</th>
                                <th class="text-right">{{ t('PFL002C_12') }}</th>
                                <th class="text-right">{{ t('PFL002C_13') }}</th>
                                <th class="text-right">{{ t('PFL002C_14') }}</th>
                                <th class="text-right">{{ t('PFL002C_15') }}</th>
                                <th class="text-right">{{ t('PFL002C_16') }}</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr
                                v-for="p in sortedPositions"
                                :key="p.id"
                                :class="{ 'row--selected': selectedPositionId === p.id }"
                                @click="selectPosition(p.id)"
                            >
                                <td class="link-cell">{{ p.securitySymbol }}</td>
                                <td>{{ p.securityName }}</td>
                                <td class="text-right">{{ p.quantity.toLocaleString() }}</td>
                                <td class="text-right">{{ formatVND(p.averageCost) }}</td>
                                <td class="text-right">{{ formatVND(p.costBasis) }}</td>
                                <td class="text-right">
                                    {{ formatVND(p.currentPrice) }}
                                    <span :title="t('PFL002C_29')" class="price-loading">⟳</span>
                                </td>
                                <td class="text-right">{{ formatVND(p.marketValue) }}</td>
                                <td :class="gainColorClass(p.unrealizedGain)" class="text-right">
                                    {{ p.unrealizedGain > 0 ? '+' : '' }}{{ formatVND(p.unrealizedGain) }}
                                </td>
                                <td :class="gainColorClass(p.unrealizedGainPct)" class="text-right">
                                    {{ formatPct(p.unrealizedGainPct) }}
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>

                <!-- Detail Panel -->
                <aside v-if="selectedPosition" class="pfl002c__detail" aria-label="Chi tiết vị thế">
                    <div class="pfl002c__detail-header">
                        <h3 class="pfl002c__detail-title">{{ selectedPosition.securityName }}</h3>
                        <button
                            class="pfl002c__btn"
                            type="button"
                            @click="selectedPositionId = null"
                        >
                            {{ t('PFL002C_54') }}
                        </button>
                    </div>

                    <div class="pfl002c__detail-grid">
                        <div class="pfl002c__detail-label">{{ t('PFL002C_8') }}</div>
                        <div class="pfl002c__detail-value">{{ selectedPosition.securitySymbol }}</div>

                        <div class="pfl002c__detail-label">{{ t('PFL002C_9') }}</div>
                        <div class="pfl002c__detail-value">{{ selectedPosition.securityName }}</div>

                        <div class="pfl002c__detail-label">{{ t('PFL002C_10') }}</div>
                        <div class="pfl002c__detail-value">{{ selectedPosition.quantity.toLocaleString() }}</div>

                        <div class="pfl002c__detail-label">{{ t('PFL002C_11') }}</div>
                        <div class="pfl002c__detail-value">{{ formatVND(selectedPosition.averageCost) }}</div>

                        <div class="pfl002c__detail-label">{{ t('PFL002C_12') }}</div>
                        <div class="pfl002c__detail-value">{{ formatVND(selectedPosition.costBasis) }}</div>

                        <div class="pfl002c__detail-label">{{ t('PFL002C_13') }}</div>
                        <div class="pfl002c__detail-value">{{ formatVND(selectedPosition.currentPrice) }}</div>

                        <div class="pfl002c__detail-label">{{ t('PFL002C_14') }}</div>
                        <div class="pfl002c__detail-value">{{ formatVND(selectedPosition.marketValue) }}</div>

                        <div class="pfl002c__detail-label">{{ t('PFL002C_15') }}</div>
                        <div class="pfl002c__detail-value">
                            {{ selectedPosition.unrealizedGain > 0 ? '+' : '' }}{{ formatVND(selectedPosition.unrealizedGain) }}
                        </div>

                        <div class="pfl002c__detail-label">{{ t('PFL002C_16') }}</div>
                        <div class="pfl002c__detail-value">{{ formatPct(selectedPosition.unrealizedGainPct) }}</div>
                    </div>

                    <div style="margin-top: 12px; display: flex; gap: 8px;">
                        <button
                            class="pfl002c__btn pfl002c__btn--primary"
                            type="button"
                            @click="editPosition(selectedPosition.id)"
                        >
                            {{ t('PFL002C_17') }}
                        </button>
                        <button
                            class="pfl002c__btn"
                            type="button"
                            @click="deletePosition(selectedPosition.id)"
                        >
                            {{ t('PFL002C_18') }}
                        </button>
                    </div>
                </aside>
            </div>

            <!-- Summary bar (giữ nguyên) -->
            <div v-if="summary" class="card summary-bar">
                <h4 class="summary-bar__title">{{ t('PFL002C_19') }}</h4>
                <div class="summary-bar__kpis">
                    <div class="kpi">
                        <div class="kpi__label">{{ t('PFL002C_20') }}</div>
                        <div class="kpi__value">{{ formatVND(summary.totalMarketValue) }}</div>
                    </div>
                    <div class="kpi">
                        <div class="kpi__label">{{ t('PFL002C_21') }}</div>
                        <div class="kpi__value">{{ formatVND(summary.totalCostBasis) }}</div>
                    </div>
                    <div class="kpi">
                        <div class="kpi__label">{{ t('PFL002C_22') }}</div>
                        <div :class="gainColorClass(summary.totalUnrealizedGain)" class="kpi__value">
                            {{
                                summary.totalUnrealizedGain > 0 ? '+' : ''
                            }}{{ formatVND(summary.totalUnrealizedGain) }}
                        </div>
                    </div>
                    <div class="kpi">
                        <div class="kpi__label">{{ t('PFL002C_23') }}</div>
                        <div class="kpi__value">{{ formatPct(summary.totalUnrealizedGainPct) }}</div>
                    </div>
                    <div class="kpi">
                        <div class="kpi__label">{{ t('PFL002C_24') }}</div>
                        <div class="kpi__value">{{ summary.positionCount }}</div>
                    </div>
                </div>
            </div>

            <!-- Add Position Modal (giữ nguyên) -->
            <div v-if="addPositionModalOpen" class="modal-overlay" @click.self="closeAddPositionModal">
                <div class="modal">
                    <div class="modal__header">
                        <h2 class="modal__title">{{ t('PFL002C_2') }}</h2>
                        <button class="modal__close" @click="closeAddPositionModal">&times;</button>
                    </div>
                    <div class="modal__body">
                        <div class="form-group">
                            <label class="form-label required">Mã chứng khoán</label>
                            <input v-model="newPosSymbol" class="form-input" placeholder="VCB" type="text"/>
                        </div>
                        <div class="form-group">
                            <label class="form-label required">Tên</label>
                            <input v-model="newPosName" class="form-input" type="text"/>
                        </div>
                        <div class="form-group">
                            <label class="form-label required">Số lượng</label>
                            <input v-model.number="newPosQty" class="form-input" min="1" type="number"/>
                        </div>
                        <div class="form-group">
                            <label class="form-label required">Giá mua TB</label>
                            <input v-model.number="newPosAvgCost" class="form-input" min="0" type="number"/>
                        </div>
                        <div class="form-group">
                            <label class="form-label required">Giá hiện tại</label>
                            <input v-model.number="newPosPrice" class="form-input" min="0" type="number"/>
                        </div>
                        <div class="form-group">
                            <label class="form-label">Ngành</label>
                            <input v-model="newPosSector" class="form-input" type="text"/>
                        </div>
                    </div>
                    <div class="modal__footer">
                        <button class="btn btn--outline" @click="closeAddPositionModal">Hủy</button>
                        <button class="btn btn--primary" @click="handleAddPosition">Lưu</button>
                    </div>
                </div>
            </div>

            <!-- Edit Position Modal (giữ nguyên) -->
            <div v-if="editPositionModalOpen" class="modal-overlay" @click.self="closeEditPosition">
                <div class="modal">
                    <div class="modal__header">
                        <h2 class="modal__title">{{ t('PFL002C_33') }}</h2>
                        <button class="modal__close" @click="closeEditPosition">&times;</button>
                    </div>
                    <div class="modal__body">
                        <div class="form-group">
                            <label class="form-label required">Mã</label>
                            <input v-model="editForm.securitySymbol" class="form-input" type="text"/>
                        </div>
                        <div class="form-group">
                            <label class="form-label required">Tên</label>
                            <input v-model="editForm.securityName" class="form-input" type="text"/>
                        </div>
                        <div class="form-group">
                            <label class="form-label required">Số lượng</label>
                            <input v-model.number="editForm.quantity" class="form-input" min="1" type="number"/>
                        </div>
                        <div class="form-group">
                            <label class="form-label required">Giá mua TB</label>
                            <input v-model.number="editForm.averageCost" class="form-input" min="0" type="number"/>
                        </div>
                        <div class="form-group">
                            <label class="form-label required">Giá hiện tại</label>
                            <input v-model.number="editForm.currentPrice" class="form-input" min="0" type="number"/>
                        </div>
                        <div class="form-group">
                            <label class="form-label">Ngành</label>
                            <input v-model="editForm.sector" class="form-input" type="text"/>
                        </div>
                    </div>
                    <div class="modal__footer">
                        <button class="btn btn--outline" @click="closeEditPosition">Hủy</button>
                        <button class="btn btn--primary" @click="saveEditPosition">Lưu</button>
                    </div>
                </div>
            </div>

            <!-- Delete Position Confirm Modal (giữ nguyên) -->
            <div v-if="deleteConfirmOpen && positionToDelete" class="modal-overlay modal--danger"
                 @click.self="closeDeleteConfirm">
                <div class="modal">
                    <div class="modal__header">
                        <h2 class="modal__title">Xóa vị thế</h2>
                        <button class="modal__close" @click="closeDeleteConfirm">&times;</button>
                    </div>
                    <div class="modal__body">
                        <p>Bạn có chắc muốn xóa vị thế <strong>{{ positionToDelete.securitySymbol }}</strong>?</p>
                    </div>
                    <div class="modal__footer">
                        <button class="btn btn--outline" @click="closeDeleteConfirm">Hủy</button>
                        <button class="btn btn--danger" @click="confirmDeletePosition">Xóa</button>
                    </div>
                </div>
            </div>
        </div>
    </screen-template>
</template>

<script lang="ts" setup>
import {computed, onMounted, ref} from 'vue'
import ScreenTemplate from '@/views/screens/ScreenTemplate.vue'
import {
    addPosition,
    addPositionModalOpen,
    applyFilter,
    closeAddPositionModal,
    closeDeleteConfirm,
    closeEditPosition,
    confirmDeletePosition,
    deleteConfirmOpen,
    deletePosition,
    editForm,
    editPosition,
    editPositionModalOpen,
    filterGain,
    filterSymbol,
    formatPct,
    formatVND,
    gainColorClass,
    loadData,
    positions,
    positionToDelete,
    saveAddPosition,
    saveEditPosition,
    selectedPositionId,
    selectPosition,
    setSort,
    showToast,
    sortedPositions,
    summary,
    t,
    toast
} from './pfl002c.vm'

onMounted(() => {
    loadData('pf-001')
})

// Detail panel selection (layout standard: click row → detail panel)
const selectedPosition = computed(() => positions.value.find(p => p.id === selectedPositionId.value))

// Add position form state
const newPosSymbol = ref('')
const newPosName = ref('')
const newPosQty = ref(0)
const newPosAvgCost = ref(0)
const newPosPrice = ref(0)
const newPosSector = ref('')

function handleAddPosition() {
    saveAddPosition(newPosSymbol.value, newPosName.value, newPosQty.value, newPosAvgCost.value, newPosPrice.value, newPosSector.value)
    // reset form
    newPosSymbol.value = ''
    newPosName.value = ''
    newPosQty.value = 0
    newPosAvgCost.value = 0
    newPosPrice.value = 0
    newPosSector.value = ''
}

function onExport(): void {
    showToast('Chức năng xuất CSV sẽ được triển khai.', 'success')
}

function onBulkAction(): void {
    showToast('Chức năng thao tác hàng loạt sẽ được triển khai.', 'success')
}

// Template-bound refs (read to satisfy noUnusedLocals; invoked in template)
void closeAddPositionModal
void closeDeleteConfirm
void closeEditPosition
void confirmDeletePosition
void deletePosition
void saveEditPosition
void showToast
void toast
</script>

<style scoped src="./pfl002c.style.css"></style>
