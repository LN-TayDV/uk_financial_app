<script lang="ts" setup>
/**
 * DAT 201 — A: Chi tiết kiểm tra dữ liệu
 * Template only — mọi logic/binding nằm ở `./dat201.a.vm.ts`.
 */
const vm = getModel('DAT201_A');
</script>

<template>
    <app-page-layout :max-width="1280" align="center" class="dat201-a-page">
        <app-form-layout class="dat201-a-form">
            <ui-notification
                v-if="vm.errorMessage"
                :message="i18n(vm.errorMessage ?? '')"
                storage-key="dat201-error"
            />

            <!-- Z-CMD: Quay lại / Sửa lỗi / Bỏ qua -->
            <section class="dat201-cmd">
                <div class="dat201-cmd__head">
                    <h1 class="dat201-cmd__title">{{ i18n('DAT201A_1') }}</h1>
                    <span v-if="vm.validation" class="dat201-cmd__code">
                        {{ vm.validation.code }}
                    </span>
                    <span class="cert-badge" :class="vm.certClass">
                        {{ vm.validation ? i18n(vm.validationStatusLabel(vm.validation.status)) : '' }}
                    </span>
                </div>
                <div class="fn-actions fn-actions--halves">
                    <div class="fn-actions__main">
                        <nts-button
                            :text="'DAT201A_3'"
                            :variant="'primary'"
                            :disabled="!vm.canFix"
                            @click="() => vm.onFix()"
                        />
                        <nts-button
                            :text="'DAT201A_4'"
                            :disabled="!vm.canSkip"
                            @click="() => vm.onSkip()"
                        />
                    </div>
                    <div class="fn-actions__support">
                        <nts-button :text="'DAT201A_2'" @click="() => vm.onBack()" />
                    </div>
                </div>
                <span v-if="vm.statusLabel" class="dat201-sub">{{ i18n(vm.statusLabel) }}</span>
            </section>

            <section v-if="vm.isLoading" class="dat201-state" role="status">
                <p class="dat201-state__text">{{ i18n('DAT201A_12') }}</p>
            </section>

            <section v-else-if="vm.isError" class="dat201-state" role="alert">
                <p class="dat201-state__text">{{ i18n('DAT201A_18') }}</p>
                <nts-button :text="'DAT201A_17'" @click="() => vm.onRetry()" />
            </section>

            <section v-else-if="vm.isEmpty" class="dat201-state" role="status">
                <p class="dat201-state__text">{{ i18n('DAT201A_16') }}</p>
            </section>

            <template v-else-if="vm.validation">
                <!-- Z-WORK: tab strip -->
                <div class="dat201-tabs" role="tablist">
                    <button
                        v-for="tab in vm.tabOptions"
                        :key="tab.id"
                        type="button"
                        role="tab"
                        class="dat201-tab"
                        :class="{'dat201-tab--active': vm.activeTab === tab.id}"
                        :aria-selected="vm.activeTab === tab.id"
                        @click="() => vm.setTab(tab.id)"
                    >
                        {{ i18n(tab.label) }}
                    </button>
                </div>

                <!-- TAB: TÓM TẮT -->
                <section v-if="vm.activeTab === 'SUMMARY'" class="dat201-panel">
                    <h2 class="dat201-panel__title">{{ i18n('DAT201A_32') }}</h2>

                    <div v-for="row in vm.summaryRows" :key="row.label" class="uk-app-form-row">
                        <nts-form-label :text="row.label" />
                        <div class="uk-app-value-cell">
                            <span :class="row.label === 'DAT201A_8' ? 'dat201-mono' : ''">
                                {{ row.value }}
                            </span>
                        </div>
                    </div>

                    <div class="uk-app-form-row">
                        <nts-form-label :text="'DAT201A_37'" />
                        <div class="uk-app-value-cell">
                            <span>{{ vm.formatDateTime(vm.validation.thoiDiemChay) }}</span>
                        </div>
                    </div>
                </section>

                <!-- TAB: DANH SÁCH LỖI -->
                <section v-else-if="vm.activeTab === 'ERRORS'" class="dat201-panel">
                    <h2 class="dat201-panel__title">{{ i18n('DAT201A_33') }}</h2>

                    <div v-if="vm.errors.length === 0" class="dat201-state" role="status">
                        <p class="dat201-state__text">{{ i18n('DAT201A_35') }}</p>
                    </div>

                    <div v-else class="dat201-table-wrap">
                        <table class="app-fin-table dat201-grid">
                            <thead>
                                <tr>
                                    <th scope="col">{{ i18n('DAT201A_19') }}</th>
                                    <th scope="col">{{ i18n('DAT201A_20') }}</th>
                                    <th scope="col">{{ i18n('DAT201A_21') }}</th>
                                    <th scope="col">{{ i18n('DAT201A_22') }}</th>
                                    <th scope="col">{{ i18n('DAT201A_25') }}</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr v-for="row in vm.errors" :key="row.maLoi">
                                    <td class="dat201-mono">{{ row.maLoi }}</td>
                                    <td class="dat201-mono">{{ row.maTruong }}</td>
                                    <td>{{ row.moTa }}</td>
                                    <td>
                                        <span class="dat201-badge" :class="vm.severityClass(row.mucDo)">
                                            {{ i18n(vm.severityLabel(row.mucDo)) }}
                                        </span>
                                    </td>
                                    <td>
                                        <span class="dat201-badge" :class="vm.handledClass(row)">
                                            {{ i18n(vm.handledLabel(row)) }}
                                        </span>
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </section>

                <!-- TAB: SỬA LỖI -->
                <section v-else-if="vm.activeTab === 'FIX'" class="dat201-panel">
                    <h2 class="dat201-panel__title">{{ i18n('DAT201A_34') }}</h2>

                    <div v-if="vm.errors.length === 0" class="dat201-state" role="status">
                        <p class="dat201-state__text">{{ i18n('DAT201A_35') }}</p>
                    </div>

                    <div v-else class="dat201-table-wrap">
                        <table class="app-fin-table dat201-grid">
                            <thead>
                                <tr>
                                    <th scope="col">{{ i18n('DAT201A_19') }}</th>
                                    <th scope="col">{{ i18n('DAT201A_20') }}</th>
                                    <th scope="col">{{ i18n('DAT201A_23') }}</th>
                                    <th scope="col">{{ i18n('DAT201A_24') }}</th>
                                    <th scope="col">{{ i18n('DAT201A_25') }}</th>
                                    <th scope="col">{{ i18n('DAT201A_3') }}</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr v-for="row in vm.errors" :key="row.maLoi">
                                    <td class="dat201-mono">{{ row.maLoi }}</td>
                                    <td class="dat201-mono">{{ row.maTruong }}</td>
                                    <td class="dat201-mono">{{ row.giaTriHienTai }}</td>
                                    <td class="dat201-mono">{{ row.giaTriDeXuat }}</td>
                                    <td>
                                        <span class="dat201-badge" :class="vm.handledClass(row)">
                                            {{ i18n(vm.handledLabel(row)) }}
                                        </span>
                                    </td>
                                    <td>
                                        <nts-button
                                            :text="'DAT201A_31'"
                                            size="small"
                                            :disabled="row.daXuLy || row.giaTriDeXuat === ''"
                                            @click="() => vm.onUseSuggestion(row.maLoi)"
                                        />
                                        <nts-button
                                            :text="'DAT201A_30'"
                                            size="small"
                                            :disabled="row.daXuLy || row.giaTriDeXuat === ''"
                                            @click="() => vm.onApplyFix(row.maLoi)"
                                        />
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </section>
            </template>
        </app-form-layout>
    </app-page-layout>
</template>