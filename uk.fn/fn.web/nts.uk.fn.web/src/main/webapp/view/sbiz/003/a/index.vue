<script setup lang="ts">
/** SBIZ-003 — A02: Đơn vị đo & Danh mục (backend SbizStore). */
import {navigateToScreenId} from '@common/screen';

const vm = getModel('SBIZ003_A');
</script>

<template>
    <app-page-layout align="start" class="sbiz003-a-page">
        <ui-notification
            v-if="vm.errorMessage"
            :message="vm.errorMessage"
            storage-key="sbiz003-error"
        />

        <section class="sbiz003-a-section" aria-label="Đơn vị đo">
            <h3 class="sbiz003-a-section__title">Danh mục đơn vị đo</h3>
            <!-- T-033 B4: thiếu host .uk-app-grid-host — grid tràn thẳng vào .uk-app-gallery. -->
            <div class="uk-app-grid-host">
                <nts-t-grid :options="vm.unitsGrid"/>
            </div>
            <div class="fn-actions fn-actions--halves">
                <div class="fn-actions__main">
                    <nts-button text="Thêm đơn vị" @click="() => vm.addUnit()"/>
                </div>
                <div class="fn-actions__support"/>
            </div>
        </section>

        <section class="sbiz003-a-section" aria-label="Danh mục sản phẩm/nguyên liệu">
            <h3 class="sbiz003-a-section__title">Danh mục phân loại (sản phẩm/nguyên liệu)</h3>
            <div class="uk-app-grid-host">
                <nts-t-grid :options="vm.categoriesGrid"/>
            </div>
            <div class="fn-actions fn-actions--halves">
                <div class="fn-actions__main">
                    <nts-button text="Thêm danh mục" @click="() => vm.addCategory()"/>
                </div>
                <div class="fn-actions__support"/>
            </div>
        </section>

        <template #actions>
            <div class="fn-actions fn-actions--halves">
                <div class="fn-actions__main"/>
                <div class="fn-actions__support">
                    <nts-link-button :action="() => navigateToScreenId('SBIZ004_A')">
                        Tiếp: Nguyên liệu
                    </nts-link-button>
                </div>
            </div>
        </template>
    </app-page-layout>
</template>

<style src="./sbiz003.a.style.css"></style>
