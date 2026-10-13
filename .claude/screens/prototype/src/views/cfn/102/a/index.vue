<template>
    <screen-template :title="i18n.vi.screenName" screen-id="CFN102A">
        <div class="cfn102">
            <!-- Command Bar -->
            <div class="cmd-bar">
                <div class="cmd-bar__title">{{ i18n.vi.screenName }}</div>
                <div class="cmd-bar__right">
                    <button class="btn btn--outline" @click="refreshData">
                        <span>&#8635;</span> {{ i18n.vi.refresh }}
                    </button>
                    <button class="btn btn--primary" @click="openAddModal">
                        <span>+</span> {{ i18n.vi.add }}
                    </button>
                </div>
            </div>

            <!-- Data Table -->
            <div class="card">
                <div class="card__header">
                    <div class="card__title">Danh sách cấu hình báo cáo</div>
                    <div>{{ filteredItems.length }} bản ghi</div>
                </div>
                <div class="card__body">
                    <!-- Search -->
                    <div class="search-bar">
                        <input
                            v-model="searchQuery"
                            :placeholder="i18n.vi.search"
                            class="search-input"
                            type="text"
                            @input="searchItems(searchQuery)"
                        />
                    </div>

                    <!-- Table -->
                    <table v-if="filteredItems.length > 0" class="data-table">
                        <thead>
                        <tr>
                            <th>Tên báo cáo</th>
                            <th>Template</th>
                            <th>Format</th>
                            <th>Lịch trình</th>
                            <th>Người nhận</th>
                            <th>Trạng thái</th>
                            <th></th>
                        </tr>
                        </thead>
                        <tbody>
                        <tr v-for="item in filteredItems" :key="item.id">
                            <td>{{ item.reportName }}</td>
                            <td><code>{{ item.template }}</code></td>
                            <td>
                                    <span :class="'badge--' + item.format.toLowerCase()" class="badge">
                                        {{ item.format }}
                                    </span>
                            </td>
                            <td>{{ item.schedule }}</td>
                            <td>{{ item.recipients }}</td>
                            <td>
                                    <span :class="item.active ? 'badge--active' : 'badge--inactive'" class="badge">
                                        {{ item.active ? 'Active' : 'Inactive' }}
                                    </span>
                            </td>
                            <td class="actions">
                                <button class="btn btn--outline btn--sm" @click="openEditModal(item)">{{
                                        i18n.vi.edit
                                    }}
                                </button>
                                <button class="btn btn--danger btn--sm" @click="deleteItem(item.id)">{{
                                        i18n.vi.delete
                                    }}
                                </button>
                            </td>
                        </tr>
                        </tbody>
                    </table>

                    <!-- Empty State -->
                    <div v-else class="empty-state">
                        <p>{{ i18n.vi.noData }}</p>
                    </div>
                </div>
            </div>

            <!-- Modal -->
            <div v-if="showModal" class="modal-overlay" @click.self="closeModal">
                <div class="modal">
                    <div class="modal__header">
                        <div class="modal__title">{{ modalMode === 'add' ? i18n.vi.add : i18n.vi.edit }}</div>
                        <button class="btn btn--outline btn--sm" @click="closeModal">&times;</button>
                    </div>
                    <div v-if="editingItem" class="modal__body">
                        <div class="form-group">
                            <label class="form-label">Tên báo cáo *</label>
                            <input v-model="editingItem.reportName" class="form-input" type="text"/>
                        </div>
                        <div class="form-group">
                            <label class="form-label">Template *</label>
                            <input v-model="editingItem.template" class="form-input" type="text"/>
                        </div>
                        <div class="form-group">
                            <label class="form-label">Format</label>
                            <select v-model="editingItem.format" class="form-select">
                                <option value="PDF">PDF</option>
                                <option value="EXCEL">EXCEL</option>
                                <option value="BOTH">BOTH</option>
                            </select>
                        </div>
                        <div class="form-group">
                            <label class="form-label">Lịch trình</label>
                            <input v-model="editingItem.schedule" class="form-input" type="text"/>
                        </div>
                        <div class="form-group">
                            <label class="form-label">Người nhận</label>
                            <input v-model="editingItem.recipients" class="form-input" type="email"/>
                        </div>
                        <div class="checkbox-group">
                            <label class="checkbox-label">
                                <input v-model="editingItem.active" type="checkbox"/>
                                Active
                            </label>
                        </div>
                    </div>
                    <div class="modal__footer">
                        <button class="btn btn--outline" @click="closeModal">{{ i18n.vi.cancel }}</button>
                        <button class="btn btn--primary" @click="saveItem">{{ i18n.vi.save }}</button>
                    </div>
                </div>
            </div>

            <!-- Toast -->
            <div v-if="showToast" :class="'toast--' + toastType" class="toast">{{ toastMessage }}</div>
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
    i18n,
    loadData,
    modalMode,
    openAddModal,
    openEditModal,
    refreshData,
    saveItem,
    searchItems,
    searchQuery,
    showModal,
    showToast,
    toastMessage,
    toastType
} from './cfn102.vm'

onMounted(() => {
    loadData()
})
</script>

<style scoped src="./cfn102.style.css"></style>
