<template>
    <screen-template :title="t('FRM002_1')" screen-id="FRM002A">
        <template #actions>
            <button class="btn btn--outline" @click="onBack">{{ t('FRM002_43') }}</button>
            <button class="btn btn--outline" :disabled="loading" @click="onCheckSyntax">{{ t('FRM002_11') }}</button>
            <button class="btn btn--outline" :disabled="loading" @click="onTestRun">{{ t('FRM002_20') }}</button>
            <button class="btn btn--warning" :disabled="loading" @click="onSaveDraft">{{ t('FRM002_14') }}</button>
            <button class="btn btn--success" :disabled="loading" @click="onSaveAndActivate">{{ t('FRM002_19') }}</button>
        </template>

        <div class="frm002">
            <!-- Source / provenance banner -->
            <div v-if="sourceFormula" class="banner banner--info">
                <span class="banner__label">{{ t('FRM002_54') }}</span>
                <span class="banner__value">{{ sourceFormula.maCongThuc }} · {{ sourceFormula.tenCongThuc }}</span>
                <span class="badge" :class="'badge--' + sourceFormula.provenance.toLowerCase()">
                    {{ formatProvenanceLabel(sourceFormula.provenance) }}
                </span>
                <span class="banner__meta">{{ t('FRM002_48') }}: {{ draft?.phienBan ?? '—' }}</span>
            </div>

            <div v-if="errorMessage" class="banner banner--error">
                <span class="banner__value">{{ errorMessage }}</span>
            </div>

            <div v-if="toastMessage" class="banner banner--success">
                <span class="banner__value">{{ toastMessage }}</span>
            </div>

            <div class="frm002__body">
                <!-- Z-SUB: Variable library (FRM-101 catalog) -->
                <aside class="frm002__vars">
                    <div class="card">
                        <div class="card__header">
                            <h2 class="card__title">{{ t('FRM002_9') }}</h2>
                        </div>
                        <div class="card__body">
                            <ul class="var-list">
                                <li v-for="v in variableLibrary" :key="v.maBienSo">
                                    <button class="var-chip" :title="v.tenBienSo" @click="insertVariable(v.maBienSo)">
                                        {{ v.maBienSo }}
                                    </button>
                                    <span class="var-list__name">{{ v.tenBienSo }}</span>
                                    <span v-if="v.maChiTieuBCTC" class="var-list__bctc">
                                        {{ t('FRM002_44') }} {{ v.maChiTieuBCTC }}
                                    </span>
                                </li>
                            </ul>
                        </div>
                    </div>
                </aside>

                <!-- Z-WORK: Editor -->
                <div class="frm002__work">
                    <div class="card">
                        <div class="card__header">
                            <h2 class="card__title">{{ t('FRM002_2') }}</h2>
                        </div>
                        <div class="card__body">
                            <div class="grid-2">
                                <div class="form-group">
                                    <label>{{ t('FRM002_3') }}</label>
                                    <input v-model="formData.name" type="text"/>
                                </div>
                                <div class="form-group">
                                    <label>{{ t('FRM002_4') }}</label>
                                    <input v-model="formData.code" type="text"/>
                                </div>
                                <div class="form-group">
                                    <label>{{ t('FRM002_5') }}</label>
                                    <select v-model="formData.group">
                                        <option value="">--</option>
                                        <option v-for="g in groupOptions" :key="g.id" :value="g.id">
                                            {{ t(g.labelKey) }}
                                        </option>
                                    </select>
                                </div>
                                <div class="form-group">
                                    <label>{{ t('FRM002_6') }}</label>
                                    <span class="form-static">{{ formatStatusLabel(draft?.trangThai ?? 'DRAFT') }}</span>
                                </div>
                            </div>

                            <div class="form-group">
                                <label>{{ t('FRM002_10') }}</label>
                                <textarea v-model="formData.expression" rows="3"></textarea>
                            </div>

                            <div v-if="validation" class="syntax-status" :class="validation.isValid ? 'is-valid' : 'is-invalid'">
                                <ul v-if="validation.errors.length" class="syntax-status__list">
                                    <li v-for="(e, i) in validation.errors" :key="i">{{ e.message }} ({{ e.code }})</li>
                                </ul>
                                <p v-else>{{ t('FRM002_45') }}</p>
                                <ul v-if="validation.warnings.length" class="syntax-status__warnings">
                                    <li v-for="(w, i) in validation.warnings" :key="i">
                                        {{ t('FRM002_46') }}: {{ w.message }}
                                    </li>
                                </ul>
                            </div>

                            <div class="form-group">
                                <label>{{ t('FRM002_12') }}</label>
                                <textarea v-model="formData.description" rows="3"></textarea>
                            </div>

                            <div class="form-actions">
                                <button class="btn btn--outline" @click="onCancel">{{ t('FRM002_13') }}</button>
                                <button v-if="draft" class="btn btn--danger" @click="onDelete">{{ t('FRM002_25') }}</button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </screen-template>
</template>

<script lang="ts" setup>
import {onMounted} from 'vue'
import {useRoute} from 'vue-router'
import ScreenTemplate from '@/views/screens/ScreenTemplate.vue'
import {useNavigation} from '@/composables/useNavigation'
import {
    cancelEdit,
    checkSyntax,
    deleteCurrentFormula,
    draft,
    errorMessage,
    formData,
    formatProvenanceLabel,
    formatStatusLabel,
    insertVariable,
    loadData,
    loading,
    saveAndActivate,
    saveDraft,
    sourceFormula,
    t,
    toastMessage,
    validation,
    variableLibrary,
} from './frm002.vm'

const route = useRoute()
const {navigateTo} = useNavigation()

const groupOptions = [
    {id: 'RATIO', labelKey: 'FRM002_18'},
    {id: 'GROWTH', labelKey: 'FRM002_15'},
    {id: 'LEVERAGE', labelKey: 'FRM002_17'},
    {id: 'CASH_FLOW', labelKey: 'FRM002_16'},
]

onMounted(async () => {
    const formulaId = (route.query.formulaId as string) ?? null
    const mode = (route.query.mode as string) ?? null
    await loadData(formulaId, mode)
})

function onBack() {
    navigateTo('/view/frm/001/a')
}

function onCheckSyntax() {
    checkSyntax()
}

function onSaveDraft() {
    saveDraft()
}

function onSaveAndActivate() {
    saveAndActivate()
}

function onCancel() {
    cancelEdit()
}

function onDelete() {
    deleteCurrentFormula()
}

function onTestRun() {
    const formulaId = draft.value?.id ?? sourceFormula.value?.id
    if (!formulaId) return
    navigateTo(`/view/frm/102/a?formulaId=${encodeURIComponent(formulaId)}`)
}
</script>

<style scoped src="./frm002.style.css"></style>
