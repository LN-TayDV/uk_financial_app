<script lang="ts" setup>
/**
 * SYS 104 — A: Phân quyền màn hình
 * Template only — mọi logic/binding nằm ở `./sys104.a.vm.ts`.
 */
const vm = getModel('SYS104_A');
</script>

<template>
    <app-page-layout :max-width="960" align="center" class="sys104-a-page">
        <app-form-layout class="sys104-a-form">
            <ui-notification
                v-if="vm.activeError"
                :message="i18n(vm.activeError)"
                storage-key="sys104-error"
            />

            <section class="sys104-section">
                <h2 class="sys104-section__title">{{ i18n('SYS104A_8') }}</h2>
                <p class="sys104-section__hint">{{ i18n('SYS104A_16') }}</p>

                <div class="uk-app-grid-host">
                    <table class="sys104-matrix app-fin-table">
                    <thead>
                        <tr>
                            <th scope="col">{{ i18n('SYS104A_9') }}</th>
                            <th v-for="role in vm.roles" :key="role" scope="col">
                                {{ i18n(vm.roleKey(role)) }}
                            </th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr v-for="row in vm.matrix" :key="row.screen">
                            <th scope="row" class="sys104-matrix__screen">{{ row.screen }}</th>
                            <td v-for="role in vm.roles" :key="role" class="sys104-matrix__cell">
                                <nts-button
                                    v-if="vm.isLocked(role)"
                                    :text="'SYS104A_17'"
                                    disabled
                                    size="small"
                                />
                                <nts-button
                                    v-else
                                    :text="vm.levelKey(vm.cellLevel(row, role))"
                                    size="small"
                                    @click="() => vm.cyclePermission(row, role)"
                                />
                            </td>
                        </tr>
                    </tbody>
                </table>
                </div>
            </section>

            <p class="sys104-session-note">{{ i18n('SYS104A_12') }}</p>
        </app-form-layout>

        <template #actions>
            <div class="fn-actions fn-actions--halves">
                <div class="fn-actions__main">
                    <nts-button
                        :disabled="!vm.canSave"
                        :text="'SYS104A_5'"
                        variant="primary"
                        @click="() => vm.onSave()"
                    />
                    <nts-button
                        :disabled="!vm.hasChanges"
                        :text="'SYS104A_6'"
                        @click="() => vm.onCancel()"
                    />
                </div>
                <div class="fn-actions__support">
                    <nts-button
                        :disabled="!vm.hasChanges"
                        :text="'SYS104A_7'"
                        @click="() => vm.restoreOriginal()"
                    />
                </div>
            </div>
        </template>
    </app-page-layout>
</template>

<style src="./sys104.a.style.css"></style>