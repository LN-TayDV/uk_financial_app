<template>
    <screen-template :title="t('FRM102_1')" screen-id="FRM102A">
        <template #actions>
            <button class="btn btn--outline" @click="onBack">{{ t('FRM102_37') }}</button>
            <button class="btn btn--outline" @click="onRefresh">{{ t('FRM102_16') }}</button>
            <button class="btn btn--primary" :disabled="runningTests" @click="onRunAll">
                {{ runningTests ? t('FRM102_26') : t('FRM102_25') }}
            </button>
        </template>

        <div class="frm102">
            <div v-if="errorMessage" class="banner banner--error">
                <span class="banner__value">{{ errorMessage }}</span>
            </div>
            <div v-if="toastMessage" class="banner banner--success">
                <span class="banner__value">{{ toastMessage }}</span>
            </div>

            <!-- Formula context banner -->
            <div v-if="selectedFormula" class="banner banner--info">
                <span class="banner__label">{{ t('FRM102_3') }}</span>
                <span class="banner__value">
                    {{ selectedFormula.maCongThuc }} · {{ selectedFormula.tenCongThuc }}
                </span>
                <span class="banner__meta">{{ t('FRM102_32') }}: {{ summary.total }}</span>
                <span class="banner__meta">{{ t('FRM102_33') }}: {{ summary.pass }}</span>
                <span class="banner__meta">{{ t('FRM102_34') }}: {{ summary.fail }}</span>
            </div>

            <div class="frm102__body">
                <!-- Z-WORK: test case list -->
                <div class="frm102__cases">
                    <div v-if="screenState === 'LOADING'" class="state-loading">{{ t('FRM102_7') }}</div>
                    <div v-else-if="testCases.length === 0" class="state-empty">{{ t('FRM102_45') }}</div>
                    <table v-else class="grid-table">
                        <thead>
                        <tr>
                            <th>{{ t('FRM102_39') }}</th>
                            <th>{{ t('FRM102_4') }}</th>
                            <th>{{ t('FRM102_6') }}</th>
                            <th>{{ t('FRM102_30') }}</th>
                            <th>{{ t('FRM102_5') }}</th>
                            <th class="col-actions">{{ t('FRM102_23') }}</th>
                        </tr>
                        </thead>
                        <tbody>
                        <tr v-for="tc in testCases" :key="tc.id"
                            :class="{ 'row--selected': selectedTestCaseId === tc.id }"
                            @click="selectTestCase(tc.id)">
                            <td class="cell-mono">{{ tc.formulaCode }}</td>
                            <td class="cell-number">{{ tc.expected }}</td>
                            <td class="cell-number">{{ tc.actual === null ? '—' : tc.actual }}</td>
                            <td class="cell-number">{{ tc.tolerance }}</td>
                            <td>
                                <span class="badge" :class="'badge--' + tc.status">
                                    {{ formatStatusLabel(tc.status) }}
                                </span>
                            </td>
                            <td class="cell-actions">
                                <button class="btn btn--primary btn--sm" @click.stop="onRun(tc)">{{ t('FRM102_24') }}</button>
                                <button class="btn btn--danger btn--sm" @click.stop="deleteTestCase(tc.id)">
                                    {{ t('FRM102_12') }}
                                </button>
                            </td>
                        </tr>
                        </tbody>
                    </table>
                </div>

                <!-- Detail panel: inputs, lineage, errors -->
                <div v-if="selectedTestCase" class="frm102__detail">
                    <div class="card">
                        <div class="card__header">
                            <h2 class="card__title">{{ selectedTestCase.formulaCode }}</h2>
                        </div>
                        <div class="card__body">
                            <div class="detail-section">
                                <div class="detail-section__label">{{ t('FRM102_31') }}</div>
                                <div v-for="code in Object.keys(selectedTestCase.inputValues)" :key="code" class="input-row">
                                    <span class="input-row__code">{{ code }}</span>
                                    <input v-model.number="selectedTestCase.inputValues[code]" type="number"/>
                                </div>
                            </div>

                            <div class="detail-section">
                                <div class="detail-section__label">{{ t('FRM102_43') }}</div>
                                <ul class="detail-list">
                                    <li v-for="l in selectedTestCase.lineage" :key="l.code">
                                        {{ l.code }} = {{ l.value }} ({{ l.source }})
                                    </li>
                                    <li v-if="selectedTestCase.lineage.length === 0">—</li>
                                </ul>
                            </div>

                            <div v-if="selectedTestCase.errors.length" class="detail-section">
                                <div class="detail-section__label">{{ t('FRM102_36') }}</div>
                                <ul class="detail-errors">
                                    <li v-for="(e, i) in selectedTestCase.errors" :key="i">{{ e }}</li>
                                </ul>
                            </div>

                            <div class="form-actions">
                                <button class="btn btn--primary" @click="onRun(selectedTestCase)">{{ t('FRM102_24') }}</button>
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
    deleteTestCase,
    errorMessage,
    formatStatusLabel,
    loadData,
    runAllTests,
    runTest,
    runningTests,
    selectTestCase,
    selectedFormula,
    selectedTestCase,
    selectedTestCaseId,
    screenState,
    summary,
    t,
    testCases,
    toastMessage,
} from './frm102.vm'

const route = useRoute()
const {navigateTo} = useNavigation()

onMounted(async () => {
    const formulaId = (route.query.formulaId as string) ?? null
    const testCaseId = (route.query.testCaseId as string) ?? null
    await loadData(formulaId, testCaseId)
})

function onRefresh() {
    loadData(selectedFormula.value?.id ?? null, selectedTestCaseId.value)
}

function onBack() {
    navigateTo('/view/frm/002/a')
}

function onRun(tc: Parameters<typeof runTest>[0]) {
    runTest(tc)
}

function onRunAll() {
    runAllTests()
}
</script>

<style scoped src="./frm102.style.css"></style>
