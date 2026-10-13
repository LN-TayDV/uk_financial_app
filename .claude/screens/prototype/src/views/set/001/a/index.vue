<template>
    <screen-template :title="t('SET001_TITLE')" screen-id="SET001A">
        <div class="set001">
            <div class="container">
                <header class="cmd-bar">
                    <h1 class="cmd-bar__title">{{ t('SET001_TITLE') }}</h1>
                    <div class="cmd-bar__right">
                        <button class="btn btn--primary" @click="onSave">{{ t('SET001_SAVE') }}</button>
                    </div>
                </header>

                <div class="tabs">
                    <button :class="{ 'tab--active': activeTab === 'profile' }" class="tab"
                            @click="activeTab = 'profile'">{{ t('SET001_PROFILE') }}
                    </button>
                    <button :class="{ 'tab--active': activeTab === 'preferences' }" class="tab"
                            @click="activeTab = 'preferences'">{{ t('SET001_PREFERENCES') }}
                    </button>
                    <button :class="{ 'tab--active': activeTab === 'notifications' }" class="tab"
                            @click="activeTab = 'notifications'">{{ t('SET001_NOTIFICATIONS') }}
                    </button>
                    <button :class="{ 'tab--active': activeTab === 'security' }" class="tab"
                            @click="activeTab = 'security'">{{ t('SET001_SECURITY') }}
                    </button>
                </div>

                <div class="card">
                    <div class="card__header"><h2 class="card__title">{{
                            activeTab === 'profile' ? t('SET001_PROFILE') : activeTab === 'preferences' ? t('SET001_PREFERENCES') : activeTab === 'notifications' ? t('SET001_NOTIFICATIONS') : t('SET001_SECURITY')
                        }}</h2></div>
                    <div class="card__body">
                        <div class="profile-grid">
                            <div class="form-group">
                                <label class="form-label">{{ t('SET001_NAME') }}</label>
                                <input v-model="userProfile.name" class="form-input" type="text"/>
                            </div>
                            <div class="form-group">
                                <label class="form-label">{{ t('SET001_EMAIL') }}</label>
                                <input v-model="userProfile.email" class="form-input" type="email"/>
                            </div>
                            <div class="form-group">
                                <label class="form-label">{{ t('SET001_PHONE') }}</label>
                                <input v-model="userProfile.phone" class="form-input" type="tel"/>
                            </div>
                            <div class="form-group">
                                <label class="form-label">{{ t('SET001_DEPARTMENT') }}</label>
                                <input v-model="userProfile.department" class="form-input" type="text"/>
                            </div>
                            <div class="form-group">
                                <label class="form-label">{{ t('SET001_ROLE') }}</label>
                                <input v-model="userProfile.role" class="form-input" type="text"/>
                            </div>
                            <div class="form-group">
                                <label class="form-label">{{ t('SET001_LANGUAGE') }}</label>
                                <select v-model="userProfile.language" class="form-select">
                                                                    <option value="vi">{{ t('SET001_LANG_VI') }}</option>
                                    <option value="en">{{ t('SET001_LANG_EN') }}</option>
                                </select>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div v-if="showToast" :class="'toast--' + toastType" class="toast" role="status">{{ toastMessage }}</div>
        </div>
    </screen-template>
</template>

<script lang="ts" setup>
import {onMounted} from 'vue'
import ScreenTemplate from '@/views/screens/ScreenTemplate.vue'
import {activeTab, loadData, onSave, showToast, t, toastMessage, toastType, userProfile} from './set001.vm'

onMounted(() => {
    loadData()
})
</script>
<style scoped src="./set001.style.css"></style>
