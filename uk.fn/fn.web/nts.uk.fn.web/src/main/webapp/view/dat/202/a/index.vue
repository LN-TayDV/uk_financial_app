<script lang="ts" setup>
/**
 * DAT 202 — A: Trạng thái làm mới dữ liệu
 * Template only — mọi logic/binding nằm ở `./dat202.a.vm.ts`.
 */
const vm = getModel('DAT202_A');
</script>

<template>
    <app-page-layout :max-width="1280" align="center" class="dat202-a-page">
        <app-form-layout class="dat202-a-form">
            <ui-notification
                v-if="vm.errorMessage"
                :message="i18n(vm.errorMessage ?? '')"
                storage-key="dat202-error"
            />

            <!-- Z-CMD: Quay lại / Làm mới lại / Xem log -->
            <section class="dat202-cmd">
                <div class="dat202-cmd__head">
                    <h1 class="dat202-cmd__title">{{ i18n('DAT202A_1') }}</h1>
                    <span v-if="vm.job" class="dat202-cmd__code">{{ vm.job.code }}</span>
                    <span v-if="vm.job" class="dat202-badge" :class="vm.statusClassOf(vm.job.status)">
                        {{ i18n(vm.statusLabelOf(vm.job.status)) }}
                    </span>
                </div>
                <div class="fn-actions fn-actions--halves">
                    <div class="fn-actions__main">
                        <nts-button
                            :text="'DAT202A_3'"
                            :variant="'primary'"
                            :disabled="!vm.canRefreshAgain"
                            @click="() => vm.onRefreshAgain()"
                        />
                        <nts-button
                            :text="'DAT202A_4'"
                            :disabled="!vm.canViewLog"
                            @click="() => vm.onViewLog()"
                        />
                    </div>
                    <div class="fn-actions__support">
                        <nts-button :text="'DAT202A_2'" @click="() => vm.onBack()" />
                    </div>
                </div>
                <span v-if="vm.statusLabel" class="dat202-sub">{{ i18n(vm.statusLabel) }}</span>
            </section>

            <section v-if="vm.isLoading" class="dat202-state" role="status">
                <p class="dat202-state__text">{{ i18n('DAT202A_12') }}</p>
            </section>

            <section v-else-if="vm.isError" class="dat202-state" role="alert">
                <p class="dat202-state__text">{{ i18n('DAT202A_17') }}</p>
                <nts-button :text="'DAT202A_16'" @click="() => vm.onRetry()" />
            </section>

            <section v-else-if="vm.isEmpty" class="dat202-state" role="status">
                <p class="dat202-state__text">{{ i18n('DAT202A_15') }}</p>
            </section>

            <template v-else-if="vm.job">
                <!-- Z-WORK: tab strip -->
                <div class="dat202-tabs" role="tablist">
                    <button
                        v-for="tab in vm.tabOptions"
                        :key="tab.id"
                        type="button"
                        role="tab"
                        class="dat202-tab"
                        :class="{'dat202-tab--active': vm.activeTab === tab.id}"
                        :aria-selected="vm.activeTab === tab.id"
                        @click="() => vm.setTab(tab.id)"
                    >
                        {{ i18n(tab.label) }}
                    </button>
                </div>

                <!-- TAB: TỔNG QUAN -->
                <section v-if="vm.activeTab === 'OVERVIEW'" class="dat202-panel">
                    <h2 class="dat202-panel__title">{{ i18n('DAT202A_24') }}</h2>

                    <div class="uk-app-form-row">
                        <nts-form-label :text="'DAT202A_8'" />
                        <div class="uk-app-value-cell">
                            <span class="dat202-mono">{{ vm.job.code }}</span>
                        </div>
                    </div>

                    <div class="uk-app-form-row">
                        <nts-form-label :text="'DAT202A_9'" />
                        <div class="uk-app-value-cell">
                            <span class="dat202-badge" :class="vm.statusClassOf(vm.job.status)">
                                {{ i18n(vm.statusLabelOf(vm.job.status)) }}
                            </span>
                        </div>
                    </div>

                    <div class="uk-app-form-row">
                        <nts-form-label :text="'DAT202A_18'" />
                        <div class="uk-app-value-cell">
                            <span>{{ vm.job.maNguon }}</span>
                        </div>
                    </div>

                    <div class="uk-app-form-row">
                        <nts-form-label :text="'DAT202A_10'" />
                        <div class="uk-app-value-cell">
                            <span>{{ vm.formatDateTime(vm.job.startedAt) }}</span>
                        </div>
                    </div>

                    <div class="uk-app-form-row">
                        <nts-form-label :text="'DAT202A_11'" />
                        <div class="uk-app-value-cell">
                            <span>
                                {{
                                    vm.job.finishedAt === undefined
                                        ? i18n('DAT202A_33')
                                        : vm.formatDateTime(vm.job.finishedAt)
                                }}
                            </span>
                        </div>
                    </div>

                    <div class="uk-app-form-row">
                        <nts-form-label :text="'DAT202A_31'" />
                        <div class="uk-app-value-cell">
                            <span>{{ vm.durationLabel }}</span>
                        </div>
                    </div>

                    <div class="uk-app-form-row">
                        <nts-form-label :text="'DAT202A_32'" />
                        <div class="uk-app-value-cell">
                            <span class="dat202-mono">
                                {{ vm.job.logUrl === undefined ? i18n('DAT202A_33') : vm.job.logUrl }}
                            </span>
                        </div>
                    </div>

                    <p v-if="vm.job.thongBaoLoi" class="dat202-notice" role="alert">
                        {{ i18n('DAT202A_34') }}: {{ vm.job.thongBaoLoi }}
                    </p>
                </section>

                <!-- TAB: TIẾN ĐỘ -->
                <section v-else-if="vm.activeTab === 'PROGRESS'" class="dat202-panel">
                    <h2 class="dat202-panel__title">{{ i18n('DAT202A_22') }}</h2>

                    <div class="dat202-kpis">
                        <div class="dat202-kpi">
                            <span class="dat202-kpi__label">{{ i18n('DAT202A_22') }}</span>
                            <span class="dat202-kpi__value">{{ vm.progressLabel }}</span>
                        </div>
                        <div class="dat202-kpi">
                            <span class="dat202-kpi__label">{{ i18n('DAT202A_19') }}</span>
                            <span class="dat202-kpi__value">{{ vm.formatNumber(vm.job.soDong) }}</span>
                        </div>
                        <div class="dat202-kpi">
                            <span class="dat202-kpi__label">{{ i18n('DAT202A_20') }}</span>
                            <span class="dat202-kpi__value">{{ vm.formatNumber(vm.job.soDongDaXuLy) }}</span>
                        </div>
                        <div class="dat202-kpi" :class="{'dat202-kpi--alert': vm.job.soDongLoi > 0}">
                            <span class="dat202-kpi__label">{{ i18n('DAT202A_21') }}</span>
                            <span
                                class="dat202-kpi__value"
                                :class="{'dat202-kpi__value--danger': vm.job.soDongLoi > 0}"
                            >
                                {{ vm.formatNumber(vm.job.soDongLoi) }}
                            </span>
                        </div>
                    </div>

                    <div class="dat202-bar" role="progressbar" :aria-valuenow="vm.progressPct">
                        <div class="dat202-bar__fill" :style="{width: `${vm.progressPct}%`}"></div>
                    </div>
                </section>

                <!-- TAB: LOGS -->
                <section v-else-if="vm.activeTab === 'LOGS'" class="dat202-panel">
                    <h2 class="dat202-panel__title">{{ i18n('DAT202A_23') }}</h2>

                    <p v-if="vm.logs.length === 0" class="dat202-state__text" role="status">
                        {{ i18n('DAT202A_30') }}
                    </p>

                    <ol v-else class="dat202-logs">
                        <li v-for="(line, idx) in vm.logs" :key="idx" class="dat202-logs__item">
                            {{ line }}
                        </li>
                    </ol>
                </section>
            </template>
        </app-form-layout>
    </app-page-layout>
</template>