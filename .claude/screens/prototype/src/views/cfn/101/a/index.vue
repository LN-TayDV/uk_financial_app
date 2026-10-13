<template>
    <screen-template screen-id="CFN101A" :title="i18n.vi.screenName">
        <div class="cfn101">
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
                    <div class="card__title">Danh sách cấu hình</div>
                    <div>{{ filteredItems.length }} bản ghi</div>
                </div>
                <div class="card__body">
                    <!-- Search -->
                    <div class="search-bar">
                        <input
                            type="text"
                            class="search-input"
                            :placeholder="i18n.vi.search"
                            v-model="searchQuery"
                            @input="searchItems(searchQuery)"
                        />
                    </div>

                    <!-- Table -->
                    <table class="data-table" v-if="filteredItems.length > 0">
                        <thead>
                            <tr>
                                <th>Key</th>
                                <th>Value</th>
                                <th>Mô tả</th>
                                <th>Trạng thái</th>
                                <th></th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr v-for="item in filteredItems" :key="item.id">
                                <td><code>{{ item.key }}</code></td>
                                <td>{{ item.value }}</td>
                                <td>{{ item.description }}</td>
                                <td>
                                    <span class="badge" :class="item.active ? 'badge--active' : 'badge--inactive'">
                                        {{ item.active ? 'Active' : 'Inactive' }}
                                    </span>
                                </td>
                                <td class="actions">
                                    <button class="btn btn--outline btn--sm" @click="openEditModal(item)">{{ i18n.vi.edit }}</button>
                                    <button class="btn btn--danger btn--sm" @click="deleteItem(item.id)">{{ i18n.vi.delete }}</button>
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
                    <div class="modal__body" v-if="editingItem">
                        <div class="form-group">
                            <label class="form-label">Key *</label>
                            <input type="text" class="form-input" v-model="editingItem.key" />
                        </div>
                        <div class="form-group">
                            <label class="form-label">Value *</label>
                            <input type="text" class="form-input" v-model="editingItem.value" />
                        </div>
                        <div class="form-group">
                            <label class="form-label">Mô tả</label>
                            <input type="text" class="form-input" v-model="editingItem.description" />
                        </div>
                        <div class="checkbox-group">
                            <label class="checkbox-label">
                                <input type="checkbox" v-model="editingItem.active" />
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
            <div v-if="showToast" class="toast" :class="'toast--' + toastType">{{ toastMessage }}</div>
        </div>
    </screen-template>
</template>

<script lang="ts" setup>
import { onMounted } from 'vue'
import ScreenTemplate from '@/views/screens/ScreenTemplate.vue'
import {
    i18n,
    showToast,
    toastMessage,
    toastType,
    showModal,
    modalMode,
    searchQuery,
    editingItem,
    filteredItems,
    searchItems,
    openAddModal,
    openEditModal,
    closeModal,
    saveItem,
    deleteItem,
    refreshData,
    loadData
} from './cfn101.vm'
onMounted(() => { loadData() })
</script>

<style scoped src="./cfn101.style.css"></style>
