<template>
    <screen-template screen-id="SYS104" :title="t('SYS104_1')">
        <div class="sys104">
            <div class="sys104-card">
                <div class="sys104-card__header">
                    <h2 class="sys104-card__title">{{ t('SYS104_2') }}</h2>
                    <button class="sys104-btn sys104-btn--outline" type="button" @click="restoreOriginal">
                        {{ t('SYS104_3') }}
                    </button>
                </div>
                <table class="sys104-perm-table">
                    <thead>
                        <tr>
                            <th>Màn hình</th>
                            <th>KTT</th>
                            <th>CFO</th>
                            <th>GD</th>
                            <th>QTV</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr v-for="row in permRows" :key="row.screen">
                            <td>{{ row.screen }}</td>
                            <td v-for="role in ROLES" :key="role">
                                <div class="sys104-perm-cell">
                                    <div
                                        class="sys104-perm-icon"
                                        :class="`sys104-perm-icon--${row.perms[role]}`"
                                        @click="cyclePermission(row, role)"
                                        :title="`${role}: ${row.perms[role]}`"
                                    >
                                        {{ getPermIcon(row.perms[role]) }}
                                    </div>
                                </div>
                            </td>
                        </tr>
                    </tbody>
                </table>
                <div class="sys104-perm-table-footer">
                    <strong>{{ t('SYS104_4') }}</strong>
                </div>
            </div>

            <div class="sys104-action-bar">
                <button class="sys104-btn sys104-btn--outline" type="button" @click="handleCancel">
                    {{ t('SYS104_6') }}
                </button>
                <button class="sys104-btn sys104-btn--primary" type="button" @click="handleSave">
                    {{ t('SYS104_5') }}
                </button>
            </div>
        </div>
    </screen-template>
</template>

<script lang="ts" setup>
import { useRouter } from 'vue-router'
import ScreenTemplate from '@/views/screens/ScreenTemplate.vue'
import {
    t,
    permRows,
    ROLES,
    hasChanges,
    cyclePermission,
    getPermIcon,
    onSave,
    restoreOriginal,
} from './sys104.vm'

const router = useRouter()

function handleSave() {
    if (onSave()) {
        router.back()
    }
}

function handleCancel() {
    if (hasChanges.value) {
        if (confirm('Bạn có thay đổi chưa lưu. Hủy bỏ?')) {
            restoreOriginal()
            router.back()
        }
    } else {
        router.back()
    }
}
</script>

<style scoped src="./sys104.style.css"></style>
