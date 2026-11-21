<script lang="ts" setup>
/**
 * DAT 101 — A: Kết nối nguồn dữ liệu
 * Template only — mọi logic/binding nằm ở `./dat101.a.vm.ts`.
 */
const vm = getModel('DAT101_A');
</script>

<template>
    <app-page-layout :max-width="1000" align="center" class="dat101-a-page">
        <app-form-layout class="dat101-a-form">
            <ui-notification
                v-if="vm.isError"
                :message="'Không tải được kết nối'"
                storage-key="dat101-error"
            />

            <section class="dat101-section">
                <header class="dat101-section__head">
                    <h2 class="dat101-section__title">{{ 'Danh sách kết nối' }}</h2>
                    <span class="cert-badge" :class="vm.certClass">{{ i18n(vm.connSummary) }}</span>
                </header>

                <div class="uk-app-form-row">
                    <nts-form-label :text="'Loại kết nối'"/>
                    <div class="uk-app-value-cell">
                        <nts-combo-box
                            :model-value="vm.connType"
                            :options="vm.connTypeOptions"
                            options-text="text"
                            options-value="value"
                            @update:model-value="(v: string | number | boolean | null) => vm.onConnTypeChange(v)"
                        />
                    </div>
                </div>

                <div class="uk-app-form-row">
                    <nts-form-label :text="'Trạng thái'"/>
                    <div class="uk-app-value-cell">
                        <nts-combo-box
                            :model-value="vm.connStatus"
                            :options="vm.connStatusOptions"
                            options-text="text"
                            options-value="value"
                            @update:model-value="(v: string | number | boolean | null) => vm.onConnStatusChange(v)"
                        />
                    </div>
                </div>

                <div class="uk-app-grid-host">
                    <table class="dat101-connections app-fin-table">
                        <thead>
                            <tr>
                                <th scope="col">{{ 'Tên kết nối' }}</th>
                                <th scope="col">{{ 'Loại' }}</th>
                                <th scope="col">{{ 'Host' }}</th>
                                <th scope="col" class="app-fin-table__num">{{ 'Cổng' }}</th>
                                <th scope="col">{{ 'Trạng thái' }}</th>
                                <th scope="col">{{ 'Lần kiểm tra' }}</th>
                                <th scope="col">{{ 'Hành động' }}</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr
                                v-for="c in vm.filteredConnections"
                                :key="c.id"
                                :class="{'dat101-row--error': c.status === 'ERROR'}"
                            >
                                <td>
                                    <strong>{{ c.ten }}</strong>
                                </td>
                                <td>{{ i18n(vm.kindLabel(c.loai)) }}</td>
                                <td>{{ c.host }}</td>
                                <td class="app-fin-table__num">{{ c.port }}</td>
                                <td>
                                    <span class="dat101-badge" :class="vm.statusBadgeClass(c.status)">
                                        {{ i18n(vm.statusLabel(c.status)) }}
                                    </span>
                                </td>
                                <td>{{ c.lanKiemTra }}</td>
                                <td>
                                    <nts-button
                                        :text="'Kiểm tra'"
                                        @click="() => vm.testConnection(c.id)"
                                    />
                                </td>
                            </tr>
                            <tr v-if="vm.filteredConnections.length === 0">
                                <td colspan="7" class="dat101-empty">{{ 'Không có kết nối nào.' }}</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </section>
        </app-form-layout>

        <template #actions>
            <div class="fn-actions fn-actions--halves">
                <div class="fn-actions__main">
                    <nts-button
                        :text="'Thêm kết nối'"
                        variant="primary"
                        @click="() => vm.addConnection()"
                    />
                    <nts-button
                        :text="'Kiểm tra tất cả'"
                        @click="() => vm.testAll()"
                    />
                </div>
                <div class="fn-actions__support">
                    <nts-button
                        :text="'Làm mới kết nối'"
                        @click="() => vm.refreshConnections()"
                    />
                </div>
            </div>
        </template>
    </app-page-layout>
</template>

<style src="./dat101.a.style.css"></style>