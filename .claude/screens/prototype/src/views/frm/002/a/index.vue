<template>
    <screen-template screen-id="FRM002A" :title="t('FRM002_1')">
        <template #actions>
            <button class="btn btn--outline" @click="checkSyntax()">{{ t('FRM002_11') }}</button>
            <button class="btn btn--outline" @click="testRun()">{{ t('FRM002_20') }}</button>
            <button class="btn btn--warning" @click="saveDraft()">{{ t('FRM002_14') }}</button>
            <button class="btn btn--success" @click="saveAndActivate()">{{ t('FRM002_19') }}</button>
        </template>

        <div class="frm002">
            <!-- Basic Info -->
            <div class="card">
                <div class="card__header">
                    <h2 class="card__title">Thông tin cơ bản</h2>
                </div>
                <div class="card__body">
                    <div class="grid-2">
                        <div class="form-group">
                            <label>{{ t('FRM002_3') }}</label>
                            <input v-model="formData.name" type="text" placeholder="VD: ROE - Return on Equity" />
                        </div>
                        <div class="form-group">
                            <label>{{ t('FRM002_4') }}</label>
                            <input v-model="formData.code" type="text" placeholder="VD: ROE" />
                        </div>
                        <div class="form-group">
                            <label>{{ t('FRM002_5') }}</label>
                            <select v-model="formData.group">
                                <option value="">-- Chọn nhóm --</option>
                                <option v-for="group in groups" :key="group.id" :value="group.id">{{ group.name }}</option>
                            </select>
                        </div>
                        <div class="form-group">
                            <label>{{ t('FRM002_6') }}</label>
                            <select v-model="formData.status">
                                <option value="draft">{{ t('FRM002_7') }}</option>
                                <option value="active">{{ t('FRM002_8') }}</option>
                            </select>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Variable Library -->
            <div class="card">
                <div class="card__header">
                    <h2 class="card__title">{{ t('FRM002_9') }}</h2>
                </div>
                <div class="card__body">
                    <div class="var-grid">
                        <button
                            v-for="v in variables"
                            :key="v.code"
                            class="var-chip"
                            @click="insertVariable(v.code)"
                            :title="v.name"
                        >
                            { {{ v.code }} }
                        </button>
                    </div>
                </div>
            </div>

            <!-- Expression -->
            <div class="card">
                <div class="card__header">
                    <h2 class="card__title">{{ t('FRM002_10') }}</h2>
                </div>
                <div class="card__body">
                    <div class="form-group">
                        <textarea v-model="formData.expression" :placeholder="t('FRM002_10') + '... (VD: {NI} / {Equity} * 100)'"></textarea>
                    </div>
                    <div v-if="formData.expression" class="expression-preview">
                        {{ formData.expression }}
                    </div>
                    <div v-if="syntaxValid !== null" class="syntax-status">
                        <span class="syntax-status__icon" :class="syntaxValid ? 'syntax-status__icon--valid' : 'syntax-status__icon--invalid'"></span>
                        <span class="syntax-status__text" :class="syntaxValid ? 'syntax-status__text--valid' : 'syntax-status__text--invalid'">
                            {{ syntaxValid ? t('FRM002_37') : t('FRM002_38') }}
                        </span>
                    </div>
                </div>
            </div>

            <!-- Description -->
            <div class="card">
                <div class="card__header">
                    <h2 class="card__title">{{ t('FRM002_12') }}</h2>
                </div>
                <div class="card__body">
                    <div class="form-group">
                        <textarea v-model="formData.description" :placeholder="t('FRM002_12') + '...'" style="min-height: 80px;"></textarea>
                    </div>
                </div>
            </div>
        </div>
    </screen-template>
</template>

<script lang="ts" setup>
import { onMounted } from 'vue'
import ScreenTemplate from '@/views/screens/ScreenTemplate.vue'
import {
    t,
    groups,
    variables,
    syntaxValid,
    formData,
    loadData,
    insertVariable,
    checkSyntax,
    saveDraft,
    saveAndActivate,
    testRun
} from './frm002.vm'

onMounted(() => {
    loadData()
})
</script>

<style scoped src="./frm002.style.css"></style>
