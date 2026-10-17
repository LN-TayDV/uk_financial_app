<template>
    <screen-template :title="t('PFL002C_1')" screen-id="PFL002C">
        <div class="pfl002c">

            <!-- Z-CMD: Tab context + add button -->
            <div class="cmd-bar">
                <span class="cmd-bar__title">{{ t('PFL002C_1') }} — "Danh mục chính"</span>
                <button class="btn btn--primary" @click="addPosition">
                    + {{ t('PFL002C_2') }}
                </button>
            </div>

            <!-- Loading -->
            <div v-if="screenState === 'LOADING'" class="state-loading">
                {{ t('PFL002C_28') }} {{ t('PFL002C_29') }}
            </div>

            <!-- Error -->
            <div v-else-if="screenState === 'ERROR'" class="state-error">
                <p>{{ errorMessage }}</p>
                <button class="btn btn--primary" @click="retry">{{ t('PFL002C_32') }}</button>
            </div>

            <!-- Main content -->
            <div v-else class="pfl002c__content">

                <!-- Z-AUX: filter + sort toolbar -->
                <div class="filter-bar">
                    <input
                        v-model="filterSymbol"
                        :placeholder="t('PFL002C_3')"
                        class="filter-input"
                        type="text"
                        @input="applyFilter"
                    />
                    <select v-model="filterGain" class="filter-input" @change="applyFilter">
                        <option value="ALL">{{ t('PFL002C_5') }}</option>
                        <option value="GAIN">{{ t('PFL002C_6') }}</option>
                        <option value="LOSS">{{ t('PFL002C_7') }}</option>
                    </select>
                    <span class="filter-label">{{ t('PFL002C_4') }}:</span>
                    <button class="filter-sort-btn" @click="setSort('SYMBOL')">{{ t('PFL002C_8') }}</button>
                    <button class="filter-sort-btn" @click="setSort('GAIN')">{{ t('PFL002C_15') }}</button>
                    <button class="filter-sort-btn" @click="setSort('GAIN_PCT')">{{ t('PFL002C_16') }}</button>
                    <button class="filter-sort-btn" @click="setSort('VALUE')">{{ t('PFL002C_14') }}</button>
                </div>

                <!-- Z-WORK: positions table -->
                <div class="card work-card">
                    <div v-if="sortedPositions.length === 0" class="empty-state">
                        {{ t('PFL002C_25') }}
                        <button class="btn btn--outline btn--sm" @click="addPosition">
                            {{ t('PFL002C_26') }}
                        </button>
                    </div>
                    <table v-else class="data-table">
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
                            <th>{{ t('PFL002C_30') }}</th>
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
                            <td :class="gainColorClass(p.unrealizedGain)" class="text-right">
                                {{ formatPct(p.unrealizedGainPct) }}
                            </td>
                            <td>
                                <button class="btn btn--outline btn--sm" @click.stop="editPosition(p.id)">
                                    {{ t('PFL002C_17') }}
                                </button>
                                <button class="btn btn--outline btn--sm" @click.stop="deletePosition(p.id)">
                                    {{ t('PFL002C_18') }}
                                </button>
                            </td>
                        </tr>
                        </tbody>
                    </table>
                </div>

                <!-- Z-WORK: summary bar (PositionSummaryVO) -->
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
                            <div :class="gainColorClass(summary.totalUnrealizedGain)" class="kpi__value">
                                {{ formatPct(summary.totalUnrealizedGainPct) }}
                            </div>
                        </div>
                        <div class="kpi">
                            <div class="kpi__label">{{ t('PFL002C_24') }}</div>
                            <div class="kpi__value">{{ summary.positionCount }}</div>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Toast -->
            <div v-if="toast" :class="'toast--' + toast.type" class="toast">{{ toast.message }}</div>

            <!-- Add Position Modal -->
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

            <!-- Edit Position Modal -->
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

            <!-- Delete Position Confirm Modal -->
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
import {onMounted, ref} from 'vue'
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
    errorMessage,
    filterGain,
    filterSymbol,
    formatPct,
    formatVND,
    gainColorClass,
    loadData,
    positionToDelete,
    retry,
    saveAddPosition,
    saveEditPosition,
    screenState,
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

// Add position form state
const newPosSymbol = ref('')
const newPosName = ref('')
const newPosQty = ref(0)
const newPosAvgCost = ref(0)
const newPosPrice = ref(0)
const newPosSector = ref('')

function handleAddPosition() {
    saveAddPosition(newPosSymbol.value, newPosName.value, newPosQty.value, newPosAvgCost.value, newPosPrice.value, newPosSector.value)
    newPosSymbol.value = ''
    newPosName.value = ''
    newPosQty.value = 0
    newPosAvgCost.value = 0
    newPosPrice.value = 0
    newPosSector.value = ''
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
