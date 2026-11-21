<template>
    <screen-template :title="t('screenName')" screen-id="CFN102A">
        <div class="cfn102">
            <p class="provenance-note">{{ t('note') }}</p>
            <div class="cmd-bar">
                <div class="cmd-bar__title">{{ t('listTitle') }}</div>
                <div class="cmd-bar__right">
                    <button class="btn btn--outline" @click="refreshData">{{ t('refresh') }}</button>
                    <button class="btn btn--primary" @click="openAddModal">+ {{ t('add') }}</button>
                </div>
            </div>

            <div class="card">
                <div class="card__header">
                    <div class="card__title">{{ t('listTitle') }}</div>
                    <div>{{ filteredItems.length }} bản ghi</div>
                </div>
                <div class="card__body">
                    <div class="search-bar">
                        <input v-model="searchQuery" :placeholder="t('search')" class="search-input" type="text" />
                    </div>

                    <table v-if="filteredItems.length > 0" class="data-table">
                        <thead>
                            <tr>
                                <th>{{ t('bank') }}</th>
                                <th class="num">{{ t('icrMin') }}</th>
                                <th class="num">{{ t('debtEbitdaMax') }}</th>
                                <th class="num">{{ t('currentRatioMin') }}</th>
                                <th class="num">{{ t('alertThreshold') }}</th>
                                <th></th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr v-for="item in filteredItems" :key="item.id">
                                <td>{{ item.bankName }}</td>
                                <td class="num">{{ item.icrMin }}</td>
                                <td class="num">{{ item.debtEbitdaMax }}</td>
                                <td class="num">{{ item.currentRatioMin }}</td>
                                <td class="num">{{ item.alertThreshold }}%</td>
                                <td class="actions">
                                    <button class="btn btn--outline btn--sm" @click="openEditModal(item)">{{ t('edit') }}</button>
                                    <button class="btn btn--danger btn--sm" @click="deleteItem(item.id)">{{ t('delete') }}</button>
                                </td>
                            </tr>
                        </tbody>
                    </table>
                    <div v-else class="empty-state"><p>{{ t('noData') }}</p></div>
                </div>
            </div>

            <!-- Covenant edit modal -->
            <div v-if="showModal" class="modal-overlay" @click.self="closeModal">
                <div class="modal">
                    <div class="modal__header">
                        <div class="modal__title">{{ modalMode === 'add' ? t('add') : t('edit') }}</div>
                        <button class="btn btn--outline btn--sm" @click="closeModal">&times;</button>
                    </div>
                    <div class="modal__body">
                        <div class="form-group">
                            <label class="form-label">{{ t('bank') }} *</label>
                            <input v-model="editingItem!.bankName" class="form-input" type="text" />
                        </div>
                        <div class="form-row">
                            <div class="form-group">
                                <label class="form-label">{{ t('icrMin') }}</label>
                                <input v-model.number="editingItem!.icrMin" class="form-input num" type="number" min="0" step="0.1" />
                            </div>
                            <div class="form-group">
                                <label class="form-label">{{ t('debtEbitdaMax') }}</label>
                                <input v-model.number="editingItem!.debtEbitdaMax" class="form-input num" type="number" min="0" step="0.1" />
                            </div>
                        </div>
                        <div class="form-row">
                            <div class="form-group">
                                <label class="form-label">{{ t('currentRatioMin') }}</label>
                                <input v-model.number="editingItem!.currentRatioMin" class="form-input num" type="number" min="0" step="0.1" />
                            </div>
                            <div class="form-group">
                                <label class="form-label">{{ t('alertThreshold') }}</label>
                                <input v-model.number="editingItem!.alertThreshold" class="form-input num" type="number" min="50" max="100" />
                            </div>
                        </div>
                    </div>
                    <div class="modal__footer">
                        <button class="btn btn--outline" @click="closeModal">{{ t('cancel') }}</button>
                        <button class="btn btn--primary" @click="saveItem">{{ t('save') }}</button>
                    </div>
                </div>
            </div>

            <div v-if="showToast" :class="'toast--' + toastType" class="toast" role="status">{{ toastMessage }}</div>
        </div>
    </screen-template>
</template>

<script lang="ts" setup>
import {onMounted} from 'vue'
import ScreenTemplate from '@/views/screens/ScreenTemplate.vue'
import {
    closeModal,
    deleteItem,
    editingItem,
    filteredItems,
    modalMode,
    openAddModal,
    openEditModal,
    refreshData,
    saveItem,
    searchQuery,
    showModal,
    showToast,
    t,
    toastMessage,
    toastType,
} from './cfn102.vm'

onMounted(() => {refreshData()})
</script>

<style scoped src="./cfn102.style.css"></style>
<style>
.cfn102 .num{font-variant-numeric:tabular-nums;text-align:right}
.cfn102 .provenance-note{font-size:12px;color:#64748b;margin:0 0 8px}
</style>
