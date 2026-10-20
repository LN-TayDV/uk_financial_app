<template>
    <screen-template>
        <div class="sys104">
            <!-- Z-CMD -->
            <header class="sys104-z-cmd">
                <div class="sys104-header-left">
                    <h1 class="sys104-screen-title">{{ t('SYS104_TITLE') }}</h1>
                    <p class="sys104-screen-subtitle">{{ t('SYS104_SUBTITLE') }}</p>
                </div>
                <div class="sys104-header-right">
                    <button
                        class="sys104-btn sys104-btn--outline"
                        type="button"
                        :disabled="isSaving || !hasChanges"
                        @click="restoreOriginal"
                    >
                        {{ t('SYS104_RESTORE') }}
                    </button>
                    <div v-if="showSaveOrCancel" class="sys104-actions">
                        <button
                            class="sys104-btn sys104-btn--outline"
                            type="button"
                            :disabled="isSaving"
                            @click="handleCancel"
                        >
                            {{ t('SYS104_CANCEL') }}
                        </button>
                        <button
                            class="sys104-btn sys104-btn--primary"
                            type="button"
                            :disabled="isSaving || !canSave"
                            @click="handleSave"
                        >
                            <span v-if="isSaving" class="sys104-btn-spinner"></span>
                            {{ isSaving ? t('SYS104_LOADING') : t('SYS104_SAVE') }}
                        </button>
                    </div>
                </div>
            </header>

            <!-- Z-WORK -->
            <main class="sys104-z-work">
                <div
                    v-if="isLoading"
                    class="sys104-loading"
                    role="status"
                    :aria-label="t('SYS104_LOADING')"
                >
                    <div class="sys104-skeleton-card"></div>
                </div>

                <div v-else-if="isError" class="sys104-error-state" role="alert">
                    <span class="sys104-error-icon" aria-hidden="true">⚠</span>
                    <p class="sys104-error-message">{{ getStateLabel }}</p>
                    <button class="sys104-btn sys104-btn--primary" type="button" @click="onRetry">
                        {{ t('SYS104_RETRY') }}
                    </button>
                </div>

                <div v-else class="sys104-content">
                    <transition name="sys104-toast">
                        <div v-if="isSaved" class="sys104-toast sys104-toast--success" role="status">
                            ✓ {{ t('SYS104_SAVED') }}
                            <span class="sys104-toast__sub">{{ t('SYS104_SESSION_NOTICE') }}</span>
                        </div>
                    </transition>

                    <section class="sys104-section" aria-labelledby="matrix-heading">
                        <h2 id="matrix-heading" class="sys104-section-title">
                            {{ t('SYS104_SECTION_MATRIX') }}
                        </h2>

                        <table class="sys104-perm-table">
                            <thead>
                                <tr>
                                    <th scope="col" class="sys104-col-screen">
                                        {{ t('SYS104_COL_SCREEN') }}
                                    </th>
                                    <th v-for="role in ROLES" :key="role" scope="col">
                                        <span class="sys104-role-name">{{ role }}</span>
                                        <span class="sys104-role-label">{{ roleLabel(role) }}</span>
                                        <span v-if="isLocked(role)" class="sys104-lock-tag">
                                            {{ t('SYS104_LOCKED') }}
                                        </span>
                                    </th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr v-for="row in matrix" :key="row.screen">
                                    <th scope="row" class="sys104-col-screen">{{ row.screen }}</th>
                                    <td
                                        v-for="role in ROLES"
                                        :key="role"
                                        class="sys104-cell"
                                        :class="{'sys104-cell--locked': isLocked(role)}"
                                    >
                                        <button
                                            type="button"
                                            class="sys104-perm-cell"
                                            :class="`sys104-perm-cell--${cellLevel(row, role)}`"
                                            :disabled="isSaving || isLocked(role)"
                                            :title="`${role}: ${levelLabel(cellLevel(row, role))}`"
                                            :aria-label="`${role}: ${levelLabel(cellLevel(row, role))}`"
                                            @click="cyclePermission(row, role)"
                                        >
                                            {{ levelLabel(cellLevel(row, role)) }}
                                        </button>
                                    </td>
                                </tr>
                            </tbody>
                        </table>

                        <p class="sys104-hint">{{ t('SYS104_HINT') }}</p>
                    </section>
                </div>
            </main>

            <!-- Z-ACTION -->
            <footer v-if="!isLoading && !isError" class="sys104-z-action">
                <p class="sys104-action-hint">{{ t('SYS104_SESSION_NOTICE') }}</p>
                <div v-if="showSaveOrCancel" class="sys104-actions">
                    <button
                        class="sys104-btn sys104-btn--outline"
                        type="button"
                        :disabled="isSaving"
                        @click="handleCancel"
                    >
                        {{ t('SYS104_CANCEL') }}
                    </button>
                    <button
                        class="sys104-btn sys104-btn--primary"
                        type="button"
                        :disabled="isSaving || !canSave"
                        @click="handleSave"
                    >
                        <span v-if="isSaving" class="sys104-btn-spinner"></span>
                        {{ isSaving ? t('SYS104_LOADING') : t('SYS104_SAVE') }}
                    </button>
                </div>
            </footer>
        </div>
    </screen-template>
</template>

<script lang="ts" setup>
import {onMounted} from 'vue'
import ScreenTemplate from '@/views/screens/ScreenTemplate.vue'
import {
    canSave,
    cellLevel,
    cyclePermission,
    getStateLabel,
    hasChanges,
    isError,
    isLoading,
    isSaved,
    isSaving,
    levelLabel,
    loadData,
    matrix,
    onCancel,
    onRetry,
    onSave,
    restoreOriginal,
    roleLabel,
    ROLES,
    showSaveOrCancel,
    t,
    isLocked,
} from './sys104.vm'

async function handleSave() {
    await onSave()
}

function handleCancel() {
    onCancel()
}

onMounted(() => {
    loadData()
})
</script>

<style scoped src="./sys104.style.css"></style>
