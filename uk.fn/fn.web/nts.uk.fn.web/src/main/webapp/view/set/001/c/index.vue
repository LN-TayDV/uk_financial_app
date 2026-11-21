<script lang="ts" setup>
/**
 * SET 001 — C: Tùy chọn Thông báo
 * Template only — mọi logic/binding nằm ở `./set001.c.vm.ts`.
 */
const vm = getModel('SET001_C');
</script>

<template>
    <app-page-layout :max-width="900" align="center" class="set001c-a-page">
        <app-form-layout class="set001c-a-form">
            <ui-notification
                v-if="vm.errorMessage"
                :message="i18n(vm.errorMessage)"
                storage-key="set001c-error"
            />

            <section v-if="vm.isLoading" class="set001c-state" role="status">
                <p class="set001c-state__text">{{ i18n('SET001C_8') }}</p>
            </section>

            <section v-else-if="vm.isError" class="set001c-state" role="alert">
                <p class="set001c-state__text">{{ i18n('SET001C_9') }}</p>
                <nts-button :text="'SET001C_6'" @click="() => vm.onRetry()" />
            </section>

            <template v-else-if="vm.prefs">
                <section class="set001c-group">
                    <h2 class="set001c-group__title">{{ i18n('SET001C_1') }}</h2>

                    <div
                        v-for="row in vm.emailRows"
                        :key="row.key"
                        class="uk-app-form-row set001c-row"
                    >
                        <nts-form-label :text="row.label" />
                        <div class="uk-app-value-cell">
                            <nts-checkbox
                                :disabled="row.disabled"
                                :model-value="vm.isEnabled(row.key)"
                                :text="row.label"
                                @update:model-value="(v: unknown) => vm.onToggle(row.key, v)"
                            />
                            <p class="set001c-row__desc">{{ row.description }}</p>
                        </div>
                    </div>
                </section>

                <section class="set001c-group">
                    <h2 class="set001c-group__title">{{ i18n('SET001C_2') }}</h2>

                    <div
                        v-for="row in vm.pushRows"
                        :key="row.key"
                        class="uk-app-form-row set001c-row"
                    >
                        <nts-form-label :text="row.label" />
                        <div class="uk-app-value-cell">
                            <nts-checkbox
                                :disabled="row.disabled"
                                :model-value="vm.isEnabled(row.key)"
                                :text="row.label"
                                @update:model-value="(v: unknown) => vm.onToggle(row.key, v)"
                            />
                            <p class="set001c-row__desc">{{ row.description }}</p>
                        </div>
                    </div>
                </section>

                <section class="set001c-group">
                    <h2 class="set001c-group__title">{{ i18n('SET001C_3') }}</h2>

                    <div
                        v-for="row in vm.smsRows"
                        :key="row.key"
                        class="uk-app-form-row set001c-row"
                    >
                        <nts-form-label :text="row.label" />
                        <div class="uk-app-value-cell">
                            <nts-checkbox
                                :disabled="row.disabled"
                                :model-value="vm.isEnabled(row.key)"
                                :text="row.label"
                                @update:model-value="(v: unknown) => vm.onToggle(row.key, v)"
                            />
                            <p class="set001c-row__desc">{{ row.description }}</p>
                        </div>
                    </div>
                </section>
            </template>
        </app-form-layout>

        <template #actions>
            <div class="fn-actions fn-actions--halves">
                <div class="fn-actions__main">
                    <nts-button
                        :disabled="vm.isToggling"
                        :text="'SET001C_7'"
                        @click="() => vm.onRestoreDefaults()"
                    />
                </div>
                <div class="fn-actions__support" />
            </div>
        </template>
    </app-page-layout>
</template>

<style src="./set001.c.style.css"></style>