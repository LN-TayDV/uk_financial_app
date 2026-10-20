<template>
    <screen-template>
        <div class="sys103">
            <!-- Z-CMD: Title + cross-link (CAS-101) + actions -->
            <header class="sys103-z-cmd">
                <div class="sys103-header-left">
                    <h1 class="sys103-screen-title">{{ t('SYS103_TITLE') }}</h1>
                    <p class="sys103-screen-subtitle">{{ t('SYS103_SUBTITLE') }}</p>
                </div>
                <div class="sys103-header-right">
                    <button
                        class="sys103-nav-link"
                        type="button"
                        @click="navigateToCas101"
                    >
                        {{ t('SYS103_LINK_CAS101') }}
                    </button>
                    <div v-if="showSaveOrCancel" class="sys103-actions">
                        <button
                            class="sys103-btn sys103-btn--outline"
                            type="button"
                            :disabled="isSaving"
                            @click="handleCancel"
                        >
                            {{ t('SYS103_CANCEL') }}
                        </button>
                        <button
                            class="sys103-btn sys103-btn--primary"
                            type="button"
                            :disabled="isSaving || !canSave"
                            @click="handleSave"
                        >
                            <span v-if="isSaving" class="sys103-btn-spinner"></span>
                            {{ isSaving ? t('SYS103_LOADING') : t('SYS103_SAVE') }}
                        </button>
                    </div>
                </div>
            </header>

            <!-- Z-WORK -->
            <main class="sys103-z-work">
                <!-- Loading -->
                <div
                    v-if="isLoading"
                    class="sys103-loading"
                    role="status"
                    :aria-label="t('SYS103_LOADING')"
                >
                    <div class="sys103-skeleton-card"></div>
                </div>

                <!-- Error -->
                <div v-else-if="isError" class="sys103-error-state" role="alert">
                    <span class="sys103-error-icon" aria-hidden="true">⚠</span>
                    <p class="sys103-error-message">{{ getStateLabel }}</p>
                    <button class="sys103-btn sys103-btn--primary" type="button" @click="onRetry">
                        {{ t('SYS103_RETRY') }}
                    </button>
                </div>

                <!-- Empty -->
                <div v-else-if="isEmptyAccounts" class="sys103-empty-state" role="status">
                    <span class="sys103-empty-icon" aria-hidden="true">🏦</span>
                    <p class="sys103-empty-title">{{ t('SYS103_EMPTY_ACCOUNTS') }}</p>
                    <p class="sys103-empty-message">{{ t('SYS103_EMPTY_ACCOUNTS_HINT') }}</p>
                    <button
                        class="sys103-btn sys103-btn--primary"
                        type="button"
                        @click="navigateToCas101"
                    >
                        {{ t('SYS103_EMPTY_ACCOUNTS_LINK') }}
                    </button>
                </div>

                <!-- Loaded / Dirty / Saved -->
                <div v-else class="sys103-content">
                    <transition name="sys103-toast">
                        <div v-if="isSaved" class="sys103-toast sys103-toast--success" role="status">
                            ✓ {{ t('SYS103_SAVED') }}
                        </div>
                    </transition>

                    <section class="sys103-section" aria-labelledby="accounts-heading">
                        <h2 id="accounts-heading" class="sys103-section-title">
                            {{ t('SYS103_SECTION_ACCOUNTS') }}
                        </h2>

                        <fieldset class="sys103-fieldset" :disabled="isSaving">
                            <legend class="sys103-legend">{{ t('SYS103_SELECT_ACCOUNT') }}</legend>

                            <div class="sys103-table" role="radiogroup" :aria-label="t('SYS103_SECTION_ACCOUNTS')">
                                <div class="sys103-table-head" aria-hidden="true">
                                    <span class="sys103-col-select"></span>
                                    <span class="sys103-col-bank">{{ t('SYS103_COL_BANK') }}</span>
                                    <span class="sys103-col-account">{{ t('SYS103_COL_ACCOUNT') }}</span>
                                    <span class="sys103-col-gl">{{ t('SYS103_COL_GL') }}</span>
                                    <span class="sys103-col-currency">{{ t('SYS103_COL_CURRENCY') }}</span>
                                </div>

                                <label
                                    v-for="acc in cashFlowAccounts"
                                    :key="acc.accountId"
                                    class="sys103-table-row"
                                    :class="{'sys103-table-row--selected': acc.accountId === defaultAccountId}"
                                >
                                    <span class="sys103-col-select">
                                        <input
                                            type="radio"
                                            name="defaultAccount"
                                            :value="acc.accountId"
                                            :checked="acc.accountId === defaultAccountId"
                                            @change="onAccountChange(acc.accountId)"
                                        />
                                    </span>
                                    <span class="sys103-col-bank">{{ acc.bank }}</span>
                                    <span class="sys103-col-account">{{ acc.accountId }}</span>
                                    <span class="sys103-col-gl">{{ acc.glCode }}</span>
                                    <span class="sys103-col-currency">{{ acc.currency }}</span>
                                </label>
                            </div>
                        </fieldset>

                        <p v-if="errors.defaultAccountId" class="sys103-form-error" role="alert">
                            {{ errors.defaultAccountId }}
                        </p>
                    </section>
                </div>
            </main>

            <!-- Z-ACTION -->
            <footer v-if="!isLoading && !isError && !isEmptyAccounts" class="sys103-z-action">
                <p class="sys103-action-hint">{{ t('SYS103_HINT') }}</p>
                <div v-if="showSaveOrCancel" class="sys103-actions">
                    <button
                        class="sys103-btn sys103-btn--outline"
                        type="button"
                        :disabled="isSaving"
                        @click="handleCancel"
                    >
                        {{ t('SYS103_CANCEL') }}
                    </button>
                    <button
                        class="sys103-btn sys103-btn--primary"
                        type="button"
                        :disabled="isSaving || !canSave"
                        @click="handleSave"
                    >
                        <span v-if="isSaving" class="sys103-btn-spinner"></span>
                        {{ isSaving ? t('SYS103_LOADING') : t('SYS103_SAVE') }}
                    </button>
                </div>
            </footer>
        </div>
    </screen-template>
</template>

<script lang="ts" setup>
import {onMounted} from 'vue'
import {useRouter} from 'vue-router'
import ScreenTemplate from '@/views/screens/ScreenTemplate.vue'
import {
    canSave,
    cashFlowAccounts,
    defaultAccountId,
    errors,
    getStateLabel,
    isEmptyAccounts,
    isError,
    isLoading,
    isSaved,
    isSaving,
    loadData,
    onAccountChange,
    onCancel,
    onRetry,
    onSave,
    showSaveOrCancel,
    t,
} from './sys103.vm'

const router = useRouter()

/** Cross-link tới CAS-101 (master list tài khoản ngân hàng) — KHÔNG phải parent. */
function navigateToCas101() {
    router.push('/view/cas/101/a')
}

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

<style scoped src="./sys103.style.css"></style>
