<template>
    <screen-template :title="t('screenName')" screen-id="SET001C">
        <div class="set001c">

            <!-- Z-CMD: Title + Restore Defaults -->
            <div class="cmd-bar">
                <span class="cmd-bar__title">{{ t('screenName') }} (Notifications)</span>
                <button
                    :disabled="screenState === 'TOGGLING'"
                    class="btn btn--outline"
                    @click="restoreDefaults"
                >{{ t('messages.restoreDefaults') }}
                </button>
            </div>

            <!-- Loading -->
            <div v-if="screenState === 'LOADING'" class="state-loading">
                {{ t('messages.loading') }}
            </div>

            <!-- Error -->
            <div v-else-if="screenState === 'ERROR'" class="state-error">
                <p>{{ errorMessage }}</p>
                <button class="btn btn--primary" @click="retry">{{ t('messages.error') }}</button>
            </div>

            <!-- Main content -->
            <div v-else-if="prefs" class="set001c__content">

                <!-- Toast on toggle/restore -->
                <div v-if="lastToggledKey" class="toast toast--success">
                    ✓ {{ t('messages.success') }}
                </div>

                <!-- Email section -->
                <div class="card form-section">
                    <h3 class="section-header">▸ {{ t('sections.email') }}</h3>
                    <div
                        v-for="key in emailKeys"
                        :key="key"
                        class="toggle-row"
                    >
                        <div class="toggle-info">
                            <div class="toggle-label">{{ notificationLabel(key) }}</div>
                            <div class="toggle-desc">{{ notificationDesc(key) }}</div>
                        </div>
                        <label class="toggle-switch">
                            <input
                                :checked="(prefs as any)[key]"
                                :disabled="isToggleDisabled(key) || screenState === 'TOGGLING'"
                                type="checkbox"
                                @change="toggle(key, ($event.target as HTMLInputElement).checked)"
                            />
                            <span class="toggle-slider"></span>
                        </label>
                    </div>
                </div>

                <!-- Push section -->
                <div class="card form-section">
                    <h3 class="section-header">▸ {{ t('sections.push') }}</h3>
                    <div
                        v-for="key in pushKeys"
                        :key="key"
                        class="toggle-row"
                    >
                        <div class="toggle-info">
                            <div class="toggle-label">{{ notificationLabel(key) }}</div>
                            <div class="toggle-desc">{{ notificationDesc(key) }}</div>
                        </div>
                        <label class="toggle-switch">
                            <input
                                :checked="(prefs as any)[key]"
                                :disabled="screenState === 'TOGGLING'"
                                type="checkbox"
                                @change="toggle(key, ($event.target as HTMLInputElement).checked)"
                            />
                            <span class="toggle-slider"></span>
                        </label>
                    </div>
                </div>

                <!-- SMS section -->
                <div class="card form-section">
                    <h3 class="section-header">▸ {{ t('sections.sms') }}</h3>
                    <div
                        v-for="key in smsKeys"
                        :key="key"
                        class="toggle-row"
                    >
                        <div class="toggle-info">
                            <div class="toggle-label">
                                {{ notificationLabel(key) }}
                                <span v-if="isToggleDisabled(key)" class="lock-icon"
                                      title="OTP cannot be disabled">🔒</span>
                            </div>
                            <div class="toggle-desc">{{ notificationDesc(key) }}</div>
                        </div>
                        <label class="toggle-switch">
                            <input
                                :checked="(prefs as any)[key]"
                                :disabled="isToggleDisabled(key) || screenState === 'TOGGLING'"
                                type="checkbox"
                                @change="toggle(key, ($event.target as HTMLInputElement).checked)"
                            />
                            <span class="toggle-slider"></span>
                        </label>
                    </div>
                </div>
            </div>
        </div>
    </screen-template>
</template>

<script lang="ts" setup>
import {onMounted} from 'vue'
import ScreenTemplate from '@/views/screens/ScreenTemplate.vue'
import {
    emailKeys,
    errorMessage,
    isToggleDisabled,
    lastToggledKey,
    loadData,
    notificationDesc,
    notificationLabel,
    prefs,
    pushKeys,
    restoreDefaults,
    retry,
    screenState,
    smsKeys,
    t,
    toggle
} from './set001c.vm'

onMounted(() => {
    loadData()
})
</script>

<style scoped src="./set001c.style.css"></style>
