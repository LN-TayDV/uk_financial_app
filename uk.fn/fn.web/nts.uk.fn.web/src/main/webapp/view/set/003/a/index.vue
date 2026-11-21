<script lang="ts" setup>
/**
 * SET 003 — A: Cài đặt Thông báo
 * Template only — mọi logic/binding nằm ở `./set003.a.vm.ts`.
 */
import {PREFERENCE_LABELS} from './set003.a.vm';

const vm = getModel('SET003_A');
</script>

<template>
    <app-page-layout :max-width="900" align="center" class="set003-a-page">
        <app-form-layout class="set003-a-form">
            <ui-notification
                v-if="vm.activeError"
                :message="i18n(vm.activeError)"
                storage-key="set003-error"
            />

            <section v-if="vm.isLoading" class="set003-state" role="status">
                <p class="set003-state__text">{{ i18n('SET003A_13') }}</p>
            </section>

            <section v-else-if="vm.isError" class="set003-state" role="alert">
                <p class="set003-state__text">{{ i18n('SET003A_9') }}</p>
                <nts-button :text="'SET003A_21'" @click="() => vm.onRetry()" />
            </section>

            <template v-else>
                <section class="set003-section">
                    <header class="set003-section__head">
                        <h2 class="set003-section__title">{{ i18n('SET003A_26') }}</h2>
                        <span class="set003-section__hint">
                            {{ vm.enabledCount }}/{{ vm.preferenceKeys.length }}
                        </span>
                    </header>

                    <div class="set003-toggles">
                        <div v-for="key in vm.preferenceKeys" :key="key" class="set003-toggle">
                            <nts-checkbox
                                :model-value="vm.preferences[key]"
                                :text="PREFERENCE_LABELS[key]"
                                @update:model-value="(v: unknown) => vm.onToggle(key, v)"
                            />
                            <span v-if="vm.isChanged(key)" class="set003-toggle__dirty" />
                        </div>
                    </div>
                </section>
            </template>
        </app-form-layout>

        <template #actions>
            <div class="fn-actions fn-actions--halves">
                <div class="fn-actions__main">
                    <nts-button
                        :disabled="!vm.canSave"
                        :text="'SET003A_22'"
                        variant="primary"
                        @click="() => vm.onSave()"
                    />
                    <nts-button
                        :disabled="!vm.canCancel"
                        :text="'SET003A_2'"
                        @click="() => vm.onCancel()"
                    />
                </div>
                <div class="fn-actions__support" />
            </div>
        </template>
    </app-page-layout>
</template>

<style src="./set003.a.style.css"></style>