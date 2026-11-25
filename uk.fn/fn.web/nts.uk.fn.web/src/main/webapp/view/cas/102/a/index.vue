<script lang="ts" setup>
/**
 * CAS 102 — A: Kịch bản Dự báo Dòng tiền
 * Template only — mọi logic/binding nằm ở `./cas102.a.vm.ts`.
 */
import {onMounted, onUnmounted} from 'vue';

import {t} from './cas102.a.vm';

const vm = getModel('CAS102_A');

let searchTimer: ReturnType<typeof setTimeout> | null = null;

function handleSaveEdit() {
    vm.saveEdit();
}

function handleSaveNew() {
    vm.saveNew();
}

function handleSaveAll() {
    vm.saveAll();
}

function handleSetDefault(scenarioId: string) {
    vm.setDefault(scenarioId);
}

function handleDelete(scenarioId: string) {
    if (confirm(t('CAS102_10'))) {
        vm.deleteScenario(scenarioId);
    }
}

// ESC to close dialogs
function onKeyDown(e: KeyboardEvent) {
    if (e.key === 'Escape') {
        if (vm.isDirty) {
            vm.cancelEdit();
        }
    }
}

onMounted(() => {
    document.addEventListener('keydown', onKeyDown);
});

onUnmounted(() => {
    document.removeEventListener('keydown', onKeyDown);
});
</script>

<template>
    <app-page-layout :max-width="1400" align="center" class="cas102-a-page">
        <div class="cas102-container">
            <!-- Header -->
            <header class="screen-header">
                <div class="screen-header__left">
                    <h1 class="screen-title">{{ t('CAS102_13') }}</h1>
                    <p class="screen-subtitle">Định nghĩa kịch bản Cơ sở / Thận trọng / Lạc quan cho CF-02</p>
                </div>
            </header>

            <!-- Z-CMD: Command Bar -->
            <div aria-label="commands" class="cas102-function-area" role="toolbar">
                <div class="cas102-function-area__group">
                    <nts-button
                        :text="t('CAS102_7')"
                        variant="primary"
                        type="button"
                        @click="vm.addNewScenario"
                    />
                    <nts-button
                        :text="t('CAS102_8')"
                        variant="primary"
                        type="button"
                        :disabled="vm.screenState !== 'LOADED' && vm.screenState !== 'EDITING' && vm.screenState !== 'SAVED'"
                        :loading="vm.screenState === 'SAVING'"
                        @click="handleSaveAll"
                    />
                    <nts-button
                        :text="t('CAS102_9')"
                        type="button"
                        :disabled="vm.screenState !== 'LOADED'"
                        @click="vm.setDefault(vm.defaultScenarioId || '')"
                    />
                    <nts-button
                        :text="t('CAS102_10')"
                        type="button"
                        @click="vm.cancelEdit"
                    />
                </div>
            </div>

            <!-- Z-WORK: Grid kịch bản -->
            <div class="cas102-panel">
                <div class="cas102-panel__header">
                    <h2 id="panel-title" class="cas102-panel__title">{{ t('CAS102_11') }}</h2>
                </div>
                <div class="cas102-panel__body">
                    <!-- LOADING -->
                    <div
                        v-if="vm.screenState === 'LOADING'"
                        aria-live="polite"
                        class="cas102-state"
                        role="status"
                    >
                        <div v-for="i in 3" :key="i" class="cas102-skeleton-row">
                            <div class="cas102-skeleton-bar" style="flex:0 0 180px"></div>
                            <div class="cas102-skeleton-bar" style="flex:0 0 120px"></div>
                            <div class="cas102-skeleton-bar" style="flex:0 0 120px"></div>
                            <div class="cas102-skeleton-bar" style="flex:0 0 120px"></div>
                            <div class="cas102-skeleton-bar" style="flex:0 0 150px"></div>
                            <div class="cas102-skeleton-bar" style="flex:0 0 80px"></div>
                            <div class="cas102-skeleton-bar" style="flex:0 0 100px"></div>
                        </div>
                    </div>

                    <!-- ERROR -->
                    <div
                        v-else-if="vm.screenState === 'ERROR'"
                        class="cas102-state cas102-state--error"
                        role="alert"
                    >
                        <div class="cas102-state__title">Không tải được danh sách kịch bản</div>
                        <div class="cas102-state__actions">
                            <nts-button
                                :text="t('CAS102_10')"
                                variant="primary"
                                type="button"
                                @click="vm.load"
                            />
                        </div>
                    </div>

                    <!-- EMPTY -->
                    <div
                        v-else-if="vm.screenState === 'EMPTY'"
                        class="cas102-state"
                        role="status"
                    >
                        <div class="cas102-state__title">{{ t('CAS102_14') }}</div>
                        <div class="cas102-state__hint">Bấm "Thêm kịch bản" để tạo kịch bản đầu tiên.</div>
                        <div class="cas102-state__actions">
                            <nts-button
                                :text="t('CAS102_7')"
                                variant="primary"
                                type="button"
                                @click="vm.addNewScenario"
                            />
                        </div>
                    </div>

                    <!-- TABLE / EDITING -->
                    <div
                        v-else
                        class="cas102-table-wrap"
                    >
                        <table
                            :aria-rowcount="vm.scenarios.length"
                            aria-labelledby="panel-title"
                            class="cas102-data-table"
                            role="grid"
                        >
                            <colgroup>
                                <col class="cas102-col-name"/>
                                <col class="cas102-col-pct"/>
                                <col class="cas102-col-days"/>
                                <col class="cas102-col-pct"/>
                                <col class="cas102-col-money"/>
                                <col class="cas102-col-default"/>
                                <col class="cas102-col-actions"/>
                            </colgroup>
                            <thead>
                            <tr role="row">
                                <th class="cas102-col-name" scope="col">{{ t('CAS102_1') }}</th>
                                <th class="cas102-col-pct" scope="col">{{ t('CAS102_2') }} <span class="cas102-unit">({{ t('CAS102_20') }})</span></th>
                                <th class="cas102-col-days" scope="col">{{ t('CAS102_3') }} <span class="cas102-unit">({{ t('CAS102_19') }})</span></th>
                                <th class="cas102-col-pct" scope="col">{{ t('CAS102_4') }} <span class="cas102-unit">({{ t('CAS102_20') }})</span></th>
                                <th class="cas102-col-money" scope="col">{{ t('CAS102_5') }} <span class="cas102-unit">({{ t('CAS102_21') }})</span></th>
                                <th class="cas102-col-default" scope="col">{{ t('CAS102_6') }}</th>
                                <th class="cas102-col-actions" scope="col"></th>
                            </tr>
                            </thead>
                            <tbody tabindex="0">
                            <tr
                                v-for="scenario in vm.scenarios"
                                :key="scenario.scenarioId"
                                :aria-selected="scenario.scenarioId === vm.editingId"
                                :class="{'is-editing': scenario.scenarioId === vm.editingId, 'is-default': scenario.macDinh}"
                                :data-id="scenario.scenarioId"
                            >
                                <td class="cas102-cell-name">
                                    <template v-if="vm.editingId === scenario.scenarioId || vm.editingId === 'new'">
                                        <input
                                            v-model="vm.editForm.tenKichBan"
                                            class="cas102-input cas102-input--inline"
                                            maxlength="100"
                                            placeholder="Tên kịch bản"
                                            @keydown.enter="handleSaveEdit"
                                        />
                                        <span v-if="vm.editErrors.tenKichBan" class="cas102-field-error">{{ vm.editErrors.tenKichBan }}</span>
                                    </template>
                                    <template v-else>
                                        <span :class="{'is-default-label': scenario.macDinh}">{{ scenario.tenKichBan }}</span>
                                        <span v-if="scenario.macDinh" class="cas102-default-badge">{{ t('CAS102_6') }}</span>
                                    </template>
                                </td>
                                <td class="cas102-cell-pct">
                                    <template v-if="vm.editingId === scenario.scenarioId || vm.editingId === 'new'">
                                        <input
                                            v-model.number="vm.editForm.heSoGiamDoanhThu"
                                            type="number"
                                            min="0"
                                            max="100"
                                            class="cas102-input cas102-input--inline cas102-input--small"
                                            @keydown.enter="handleSaveEdit"
                                        />
                                        <span v-if="vm.editErrors.heSoGiamDoanhThu" class="cas102-field-error">{{ vm.editErrors.heSoGiamDoanhThu }}</span>
                                    </template>
                                    <template v-else>{{ scenario.heSoGiamDoanhThu }}%</template>
                                </td>
                                <td class="cas102-cell-days">
                                    <template v-if="vm.editingId === scenario.scenarioId || vm.editingId === 'new'">
                                        <input
                                            v-model.number="vm.editForm.soNgayTreThu"
                                            type="number"
                                            min="0"
                                            max="90"
                                            class="cas102-input cas102-input--inline cas102-input--small"
                                            @keydown.enter="handleSaveEdit"
                                        />
                                        <span v-if="vm.editErrors.soNgayTreThu" class="cas102-field-error">{{ vm.editErrors.soNgayTreThu }}</span>
                                    </template>
                                    <template v-else>{{ scenario.soNgayTreThu }} {{ t('CAS102_19') }}</template>
                                </td>
                                <td class="cas102-cell-pct">
                                    <template v-if="vm.editingId === scenario.scenarioId || vm.editingId === 'new'">
                                        <input
                                            v-model.number="vm.editForm.bienDongLaiSuat"
                                            type="number"
                                            min="-10"
                                            max="10"
                                            class="cas102-input cas102-input--inline cas102-input--small"
                                            @keydown.enter="handleSaveEdit"
                                        />
                                        <span v-if="vm.editErrors.bienDongLaiSuat" class="cas102-field-error">{{ vm.editErrors.bienDongLaiSuat }}</span>
                                    </template>
                                    <template v-else>{{ scenario.bienDongLaiSuat >= 0 ? '+' : '' }}{{ scenario.bienDongLaiSuat }}%</template>
                                </td>
                                <td class="cas102-cell-money">
                                    <template v-if="vm.editingId === scenario.scenarioId || vm.editingId === 'new'">
                                        <input
                                            v-model.number="vm.editForm.nguongTienMatAnToan"
                                            type="number"
                                            min="1"
                                            step="1000000"
                                            class="cas102-input cas102-input--inline"
                                            @keydown.enter="handleSaveEdit"
                                        />
                                        <span v-if="vm.editErrors.nguongTienMatAnToan" class="cas102-field-error">{{ vm.editErrors.nguongTienMatAnToan }}</span>
                                    </template>
                                    <template v-else>{{ scenario.nguongTienMatAnToan.toLocaleString('vi-VN') }} VND</template>
                                </td>
                                <td class="cas102-cell-default">
                                    <template v-if="vm.editingId === scenario.scenarioId || vm.editingId === 'new'">
                                        <label class="cas102-checkbox-label">
                                            <input
                                                type="checkbox"
                                                v-model="vm.editForm.macDinh"
                                                class="cas102-checkbox"
                                            />
                                            <span>{{ t('CAS102_6') }}</span>
                                        </label>
                                    </template>
                                    <template v-else>
                                        <input
                                            type="checkbox"
                                            :checked="scenario.macDinh"
                                            disabled
                                            class="cas102-checkbox"
                                        />
                                    </template>
                                </td>
                                <td class="cas102-cell-actions">
                                    <template v-if="vm.editingId === scenario.scenarioId || vm.editingId === 'new'">
                                        <div class="cas102-inline-actions">
                                            <nts-button
                                                :text="vm.editingId === 'new' ? t('CAS102_7') : t('CAS102_8')"
                                                variant="primary"
                                                size="small"
                                                type="button"
                                                @click="vm.editingId === 'new' ? handleSaveNew() : handleSaveEdit()"
                                            />
                                            <nts-button
                                                :text="t('CAS102_10')"
                                                size="small"
                                                type="button"
                                                @click="vm.cancelEdit"
                                            />
                                        </div>
                                        <span v-if="vm.editErrors.form" class="cas102-row-error">{{ vm.editErrors.form }}</span>
                                    </template>
                                    <template v-else>
                                        <div class="cas102-row-actions">
                                            <nts-button
                                                :text="t('CAS102_12')"
                                                size="small"
                                                type="button"
                                                @click="vm.startEdit(scenario)"
                                            />
                                            <nts-button
                                                :text="t('CAS102_9')"
                                                size="small"
                                                type="button"
                                                :disabled="scenario.macDinh"
                                                @click="handleSetDefault(scenario.scenarioId)"
                                            />
                                            <nts-button
                                                :text="t('CAS102_5')"
                                                size="small"
                                                variant="danger"
                                                type="button"
                                                @click="handleDelete(scenario.scenarioId)"
                                            />
                                        </div>
                                    </template>
                                </td>
                            </tr>
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>

            <!-- TOAST REGION -->
            <div aria-live="polite" class="cas102-toast-region" role="status">
                <div
                    v-for="toast in vm.toastList"
                    :key="toast.id"
                    :class="{'cas102-toast--error': toast.isError}"
                    class="cas102-toast"
                >
                    {{ toast.message }}
                </div>
            </div>
        </div>
    </app-page-layout>
</template>

<style scoped src="./cas102.a.style.css"></style>