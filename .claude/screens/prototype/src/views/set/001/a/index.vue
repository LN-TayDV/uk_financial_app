<template>
    <screen-template :title="t('SET001A_TITLE')" screen-id="SET001A">
        <div class="set001">
            <div class="container">
                <header class="cmd-bar">
                    <h1 class="cmd-bar__title">{{ t('SET001A_TITLE') }}</h1>
                    <div class="cmd-bar__right">
                        <button
                            class="btn btn--outline"
                            :disabled="!isDirty || screenState === 'SAVING'"
                            @click="onCancel">{{ t('SET001A_CANCEL') }}
                        </button>
                        <button
                            class="btn btn--primary"
                            :disabled="!isDirty || screenState === 'SAVING'"
                            @click="onSave">{{ t('SET001A_SAVE') }}
                        </button>
                    </div>
                </header>

                <div class="tabs">
                    <button
                        v-for="tab in tabs"
                        :key="tab.id"
                        :class="{ 'tab--active': activeTab === tab.id }"
                        class="tab"
                        @click="setTab(tab.id)">{{ t(tab.labelKey) }}
                    </button>
                </div>

                <div class="card">
                    <div class="card__header">
                        <h2 class="card__title">{{ activeTabTitle }}</h2>
                    </div>
                    <div class="card__body">
                        <!-- TAB: HỒ SƠ -->
                        <div v-if="activeTab === 'profile'" class="form-grid">
                            <div class="form-group">
                                <label class="form-label">{{ t('SET001A_NAME') }}</label>
                                <input
                                    v-model="userProfile.name"
                                    class="form-input"
                                    type="text"
                                    @input="onFieldChange"
                                />
                            </div>
                            <div class="form-group">
                                <label class="form-label">{{ t('SET001A_EMAIL') }}</label>
                                <input
                                    v-model="userProfile.email"
                                    class="form-input"
                                    type="email"
                                    @input="onFieldChange"
                                />
                            </div>
                            <div class="form-group">
                                <label class="form-label">{{ t('SET001A_PHONE') }}</label>
                                <input
                                    v-model="userProfile.phone"
                                    class="form-input"
                                    type="tel"
                                    @input="onFieldChange"
                                />
                            </div>
                            <div class="form-group">
                                <label class="form-label">{{ t('SET001A_DEPARTMENT') }}</label>
                                <input
                                    v-model="userProfile.department"
                                    class="form-input"
                                    type="text"
                                    @input="onFieldChange"
                                />
                            </div>
                            <div class="form-group">
                                <label class="form-label">{{ t('SET001A_ROLE') }}</label>
                                <input
                                    v-model="userProfile.role"
                                    class="form-input"
                                    type="text"
                                    @input="onFieldChange"
                                />
                            </div>
                            <div class="form-group">
                                <label class="form-label">{{ t('SET001A_LANGUAGE') }}</label>
                                <select
                                    v-model="userProfile.language"
                                    class="form-select"
                                    @change="onFieldChange"
                                >
                                    <option value="vi">{{ t('SET001A_LANG_VI') }}</option>
                                    <option value="en">{{ t('SET001A_LANG_EN') }}</option>
                                </select>
                            </div>
                        </div>

                        <!-- TAB: TÙY CHỌN -->
                        <div v-else-if="activeTab === 'preferences'" class="form-grid">
                            <div class="form-group">
                                <label class="form-label">{{ t('SET001A_THEME') }}</label>
                                <select v-model="preferences.theme" class="form-select" @change="onFieldChange">
                                    <option value="light">Sáng</option>
                                    <option value="dark">Tối</option>
                                </select>
                            </div>
                            <div class="form-group">
                                <label class="form-label">{{ t('SET001A_TIMEZONE') }}</label>
                                <select v-model="preferences.timezone" class="form-select" @change="onFieldChange">
                                    <option value="Asia/Ho_Chi_Minh">Asia/Ho_Chi_Minh</option>
                                    <option value="UTC">UTC</option>
                                </select>
                            </div>
                            <div class="form-group">
                                <label class="form-label">{{ t('SET001A_DATE_FORMAT') }}</label>
                                <select v-model="preferences.dateFormat" class="form-select" @change="onFieldChange">
                                    <option value="DD/MM/YYYY">DD/MM/YYYY</option>
                                    <option value="MM/DD/YYYY">MM/DD/YYYY</option>
                                </select>
                            </div>
                        </div>

                        <!-- TAB: THÔNG BÁO -->
                        <div v-else-if="activeTab === 'notifications'" class="toggle-list">
                            <div class="toggle-row">
                                <div>
                                    <div class="toggle-label">{{ t('SET001A_EMAIL_ALERTS') }}</div>
                                    <div class="toggle-desc">Nhận thông báo qua email</div>
                                </div>
                                <label class="toggle">
                                    <input
                                        type="checkbox"
                                        v-model="notifications.emailAlerts"
                                        @change="onFieldChange"
                                    />
                                    <span class="toggle-slider"></span>
                                </label>
                            </div>
                            <div class="toggle-row">
                                <div>
                                    <div class="toggle-label">{{ t('SET001A_PUSH_ALERTS') }}</div>
                                    <div class="toggle-desc">Nhận thông báo trên trình duyệt</div>
                                </div>
                                <label class="toggle">
                                    <input
                                        type="checkbox"
                                        v-model="notifications.pushAlerts"
                                        @change="onFieldChange"
                                    />
                                    <span class="toggle-slider"></span>
                                </label>
                            </div>
                            <div class="toggle-row">
                                <div>
                                    <div class="toggle-label">{{ t('SET001A_SMS') }}</div>
                                    <div class="toggle-desc">Nhận thông báo qua SMS</div>
                                </div>
                                <label class="toggle">
                                    <input
                                        type="checkbox"
                                        v-model="notifications.smsEnabled"
                                        @change="onFieldChange"
                                    />
                                    <span class="toggle-slider"></span>
                                </label>
                            </div>
                        </div>

                        <!-- TAB: BẢO MẬT -->
                        <div v-else-if="activeTab === 'security'" class="form-grid">
                            <div class="form-group">
                                <label class="form-label">{{ t('SET001A_TWO_FACTOR') }}</label>
                                <select
                                    v-model="security.twoFactorEnabled"
                                    class="form-select"
                                    @change="onFieldChange"
                                >
                                    <option value="false">Tắt</option>
                                    <option value="true">Bật</option>
                                </select>
                            </div>
                            <div class="form-group">
                                <label class="form-label">{{ t('SET001A_SESSION_TIMEOUT') }}</label>
                                <input
                                    v-model.number="security.sessionTimeout"
                                    class="form-input"
                                    type="number"
                                    @input="onFieldChange"
                                />
                                <span class="field-hint">giây</span>
                            </div>
                            <div class="form-group">
                                <label class="form-label">{{ t('SET001A_PASSWORD_EXPIRY') }}</label>
                                <input
                                    v-model.number="security.passwordExpiry"
                                    class="form-input"
                                    type="number"
                                    @input="onFieldChange"
                                />
                                <span class="field-hint">ngày</span>
                            </div>
                        </div>

                        <div v-if="screenState === 'LOADING'" class="loading-msg">
                            {{ t('SET001A_LOADING') }}
                        </div>
                    </div>
                </div>
            </div>

            <div v-if="showToast" :class="'toast--' + toastType" class="toast" role="status">{{ toastMessage }}</div>
        </div>
    </screen-template>
</template>

<script lang="ts" setup>
import {onMounted, computed} from 'vue'
import ScreenTemplate from '@/views/screens/ScreenTemplate.vue'
import {
    activeTab,
    isDirty,
    loadData,
    onCancel,
    onSave,
    onFieldChange,
    screenState,
    setTab,
    showToast,
    t,
    toastMessage,
    toastType,
    userProfile,
    preferences,
    notifications,
    security,
    type TabId,
    type I18nKey,
} from './set001.vm'

const tabs: {id: TabId; labelKey: I18nKey}[] = [
    {id: 'profile', labelKey: 'SET001A_PROFILE'},
    {id: 'preferences', labelKey: 'SET001A_PREFERENCES'},
    {id: 'notifications', labelKey: 'SET001A_NOTIFICATIONS'},
    {id: 'security', labelKey: 'SET001A_SECURITY'},
]

const activeTabTitle = computed(() => {
    const tab = tabs.find(tab => tab.id === activeTab.value)
    return tab ? t(tab.labelKey) : ''
})

onMounted(() => {
    loadData()
})
</script>
<style scoped src="./set001.style.css"></style>