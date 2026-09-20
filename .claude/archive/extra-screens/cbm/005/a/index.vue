<script lang="ts" setup>
/** CATALOG-CBM-05 — Định giá; period matrix ADR-FE-07 */
import {navigateToScreenId} from '@common/screen';
import CbmDeskTabs from '../../cbm-desk-tabs.vue';
import CbmFleetNav from '../../cbm-fleet-nav.vue';

const vm = getModel('CBM005_A');
</script>

<template>
    <app-page-layout align="start" class="cbm-desk-page cbm005-a-page">
        <section aria-label="Điều hướng" class="cbm-desk-criteria">
            <CbmFleetNav current="cbm/005/a"/>
            <p class="cbm-desk-note">
                {{ vm.meta?.title }}
                <span v-if="vm.meta?.note"> · {{ vm.meta.note }}</span>
            </p>
            <p class="cbm-desk-note">Định giá. Live: cbm/001.</p>
            <p class="cbm-desk-note">{{ vm.ratioProvenanceNote }}</p>
        </section>

        <CbmDeskTabs :blocks="vm.blocks"/>

        <template #actions>
            <div class="fn-actions fn-actions--halves">
                <div class="fn-actions__main">
                    <nts-button
                        text="P&L / CF live"
                        variant="primary"
                        @click="() => navigateToScreenId('CBM001_A')"
                    />
                </div>
                <div class="fn-actions__support">
                    <nts-link-button :action="() => navigateToScreenId('CBM101_A')">
                        SET giả định
                    </nts-link-button>
                    <nts-link-button :action="() => navigateToScreenId('CBM000_A')">
                        Mục lục
                    </nts-link-button>
                </div>
            </div>
        </template>
    </app-page-layout>
</template>

<style src="../../cbm-desk.style.css"></style>
