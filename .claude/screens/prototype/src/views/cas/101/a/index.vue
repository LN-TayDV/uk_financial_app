<template>
    <screen-template screen-id="CAS101A" :title="i18n.vi.screenName">
        <div class="cas101">
            <!-- Command Bar -->
            <div class="cmd-bar">
                <div class="cmd-bar__title">{{ i18n.vi.screenName }}</div>
                <div class="cmd-bar__right">
                    <button class="btn btn--outline" @click="refreshData">
                        <span>&#8635;</span> {{ i18n.vi.refresh }}
                    </button>
                    <button class="btn btn--outline" @click="exportExcel">{{ i18n.vi.export }}</button>
                    <button class="btn btn--primary" @click="openAddModal">
                        <span>+</span> {{ i18n.vi.add }}
                    </button>
                </div>
            </div>

            <!-- Data Table -->
            <div class="card">
                <div class="card__header">
                    <div class="card__title">Danh sách nguồn tiền</div>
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
                                <th>{{ i18n.vi.fields_TenNganHang }}</th>
                                <th>{{ i18n.vi.fields_SoTaiKhoan }}</th>
                                <th>{{ i18n.vi.fields_TenChuTK }}</th>
                                <th>{{ i18n.vi.fields_MaAPI }}</th>
                                <th>{{ i18n.vi.fields_TaiKhoanKeToan }}</th>
                                <th>{{ i18n.vi.fields_TrangThaiKetNoi }}</th>
                                <th>{{ i18n.vi.fields_LanDongBoCuoi }}</th>
                                <th></th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr v-for="item in filteredItems" :key="item.id">
                                <td>{{ item.tenNganHang }}</td>
                                <td>{{ item.soTaiKhoan }}</td>
                                <td>{{ item.tenChuTK }}</td>
                                <td>{{ item.maAPI }}</td>
                                <td>{{ item.taiKhoanKeToan }}</td>
                                <td>
                                    <span class="status-badge" :class="'status-badge--' + item.trangThaiKetNoi">
                                        {{ item.trangThaiKetNoi === 'connected' ? i18n.vi.connected : i18n.vi.disconnected }}
                                    </span>
                                </td>
                                <td>{{ item.lanDongBoCuoi }}</td>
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
                            <label class="form-label">{{ i18n.vi.fields_TenNganHang }} *</label>
                            <input type="text" class="form-input" v-model="editingItem.tenNganHang" />
                        </div>
                        <div class="form-group">
                            <label class="form-label">{{ i18n.vi.fields_SoTaiKhoan }} *</label>
                            <input type="text" class="form-input" v-model="editingItem.soTaiKhoan" />
                        </div>
                        <div class="form-group">
                            <label class="form-label">{{ i18n.vi.fields_TenChuTK }}</label>
                            <input type="text" class="form-input" v-model="editingItem.tenChuTK" />
                        </div>
                        <div class="form-group">
                            <label class="form-label">{{ i18n.vi.fields_MaAPI }}</label>
                            <input type="text" class="form-input" v-model="editingItem.maAPI" />
                        </div>
                        <div class="form-group">
                            <label class="form-label">{{ i18n.vi.fields_TaiKhoanKeToan }}</label>
                            <input type="text" class="form-input" v-model="editingItem.taiKhoanKeToan" />
                        </div>
                        <div class="form-group">
                            <label class="form-label">{{ i18n.vi.fields_TrangThaiKetNoi }}</label>
                            <select class="form-select" v-model="editingItem.trangThaiKetNoi">
                                <option value="connected">{{ i18n.vi.connected }}</option>
                                <option value="disconnected">{{ i18n.vi.disconnected }}</option>
                            </select>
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
    t,
    screenState,
    showToast,
    toastMessage,
    toastType,
    showModal,
    modalMode,
    searchQuery,
    cashSources,
    editingItem,
    filteredItems,
    showToastMsg,
    searchItems,
    openAddModal,
    openEditModal,
    closeModal,
    saveItem,
    deleteItem,
    refreshData,
    exportExcel,
    loadData
} from './cas101.vm'
onMounted(() => { loadData() })
</script>

<style scoped src="./cas101.style.css"></style>
