<script lang="ts" setup>
import {onMounted, onUnmounted} from 'vue';
import {getModel} from '@common/screen';
import {t} from './cas101.a.vm';

const vm = getModel('CAS101_A');
vm.setupView();

function onSave() {
    void vm.save();
}

function onTest() {
    void vm.testConnection();
}

function onRemove(id: string) {
    if (confirm('Xoá tài khoản ngân hàng này?')) void vm.remove(id);
}

function onRetry() {
    void vm.retry();
}

onMounted(() => {
    document.addEventListener('keydown', onKeyDown);
});
onUnmounted(() => {
    document.removeEventListener('keydown', onKeyDown);
});

function onKeyDown(e: KeyboardEvent) {
    if (e.key === 'Escape') void vm.retry();
}
</script>

<template>
    <app-page-layout :title="t('CAS101A_1')" subtitle="Cấu hình tài khoản ngân hàng và kết nối API" align="start">
        <div v-if="vm.state === 'ERROR'" class="cas-error">
            <div class="error-icon">!</div>
            <div class="error-message">{{ vm.errorMessage }}</div>
            <NtsButton variant="transparent" @click="onRetry">{{ t('CAS101A_14') }}</NtsButton>
        </div>

        <div v-if="vm.state === 'LOADING'" class="cas-loading">
            <div class="spinner"></div>
            <span>{{ t('CAS101A_12') }}</span>
        </div>

        <div v-if="vm.state === 'LOADED' || vm.state === 'SAVING'" class="cas-section">
            <div class="cas-form">
                <label>{{ t('CAS101A_2') }}</label>
                <input v-model="vm.form.bankName" type="text" placeholder="Tên ngân hàng" />
                <label>{{ t('CAS101A_3') }}</label>
                <input v-model="vm.form.accountNumber" type="text" placeholder="Số tài khoản" />
                <label>{{ t('CAS101A_4') }}</label>
                <input v-model="vm.form.accountName" type="text" placeholder="Chủ tài khoản" />
                <label>{{ t('CAS101A_5') }}</label>
                <input v-model="vm.form.apiKey" type="text" placeholder="Mã API" />
                <label>{{ t('CAS101A_6') }}</label>
                <input v-model="vm.form.accountingAccount" type="text" placeholder="TK kế toán" />
                <div class="cas-actions">
                    <NtsButton variant="primary" @click="onSave">{{ t('CAS101A_10') }}</NtsButton>
                    <NtsButton variant="transparent" @click="onTest">{{ t('CAS101A_8') }}</NtsButton>
                </div>
            </div>
            <div class="cas-section-title">{{ t('CAS101A_7') }} đã cấu hình</div>
            <NtsFixedTable height="260">
                <thead>
                    <tr>
                        <th>{{ t('CAS101A_2') }}</th><th>{{ t('CAS101A_3') }}</th><th>{{ t('CAS101A_4') }}</th>
                        <th>{{ t('CAS101A_7') }}</th><th></th>
                    </tr>
                </thead>
                <tbody>
                    <tr v-for="a in vm.accounts" :key="a.id">
                        <td>{{ a.bankName }}</td><td>{{ a.accountNumber }}</td><td>{{ a.accountName }}</td>
                        <td>{{ a.status }}</td><td><NtsButton variant="transparent" size="small" @click="onRemove(a.id)">{{ t('CAS101A_11') }}</NtsButton></td>
                    </tr>
                </tbody>
            </NtsFixedTable>
            <div v-if="vm.state === 'SAVING'" class="cas-saving">
                <div class="spinner small"></div>
                <span>Đang lưu…</span>
            </div>
            <div v-if="vm.state === 'SUCCESS'" class="cas-success">✅ {{ t('CAS101A_15') }}</div>
        </div>

        <template #actions>
            <NtsButton variant="transparent" @click="onRetry">{{ t('CAS101A_14') }}</NtsButton>
        </template>
    </app-page-layout>
</template>
