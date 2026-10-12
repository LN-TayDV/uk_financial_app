<template>
    <screen-template screen-id="SYS104" :title="t('SYS104_1')">
        <div class="sys104">
            <div class="card">
                <div class="card__header">
                    <h2 class="card__title">{{ t('SYS104_2') }}</h2>
                    <button class="btn btn--outline" type="button" @click="resetDefaults">
                        {{ t('SYS104_3') }}
                    </button>
                </div>
                <table class="perm-table">
                    <thead>
                        <tr>
                            <th>{{ t('SYS104_4') }}</th>
                            <th v-for="role in roles" :key="role">{{ role }}</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr v-for="row in matrix" :key="row.screen">
                            <td>{{ row.screen }}</td>
                            <td v-for="role in roles" :key="role">
                                <div class="perm-cell">
                                    <button
                                        class="perm-icon"
                                        :class="permClass(row.perms[role])"
                                        type="button"
                                        :aria-label="row.screen + ' / ' + role + ': ' + row.perms[role]"
                                        @click="togglePerm(row, role)"
                                    >{{ permIcon(row.perms[role]) }}</button>
                                </div>
                            </td>
                        </tr>
                    </tbody>
                </table>
                <div class="legend">
                    <strong>{{ t('SYS104_5') }}</strong>
                    {{ t('SYS104_6') }} | {{ t('SYS104_7') }} | {{ t('SYS104_8') }}
                </div>
            </div>

            <div class="action-bar">
                <button class="btn btn--outline" type="button" @click="cancel">{{ t('SYS104_9') }}</button>
                <button class="btn btn--primary" type="button" @click="save">{{ t('SYS104_10') }}</button>
            </div>
        </div>
    </screen-template>
</template>

<script lang="ts" setup>
import ScreenTemplate from '@/views/screens/ScreenTemplate.vue'
import {
    t,
    roles,
    matrix,
    permIcon,
    permClass,
    togglePerm,
    resetDefaults,
    save,
    cancel
} from './sys104.vm'
</script>

<style scoped src="./sys104.style.css"></style>
