<script setup lang="ts">
/** CATALOG-CBM-06 — Nhân sự; period matrix ADR-FE-07 */
import {navigateToScreenId} from '@common/screen';
import {fmtCatalogCell} from '../../cbm-catalog';
import CbmDeskCharts from '../../cbm-desk-charts.vue';
import CbmFleetNav from '../../cbm-fleet-nav.vue';
const vm = getModel('CBM006_A');
</script>

<template>
    <app-page-layout align="start" class="cbm-desk-page cbm006-a-page">
        <section class="cbm-desk-criteria uk-app-criteria-strip" aria-label="Điều hướng">
            <CbmFleetNav current="cbm/006/a"/>
            <p class="cbm-desk-note">
                {{ vm.meta?.title }}
                <span v-if="vm.meta?.note"> · {{ vm.meta.note }}</span>
            </p>
            <p class="cbm-desk-note">
                AGGREGATED UI — headcount / payroll / dept charts from STAFF_CHARTDAT.
                Full STAFF_CWS engine feeds P&L (live on cbm/001); not 16k Excel rows.
            </p>
        </section>

        <CbmDeskCharts :charts="vm.chartOptions"/>

        <section
            v-for="block in vm.blocks"
            :key="block.sheet"
            class="cbm-desk-block"
            :aria-label="block.sheet"
        >
            <p class="cbm-desk-block__title">
                {{ block.sheet }} · {{ block.rowCount ?? block.rows?.length ?? 0 }} dòng
            </p>
            <!-- ADR-FE-07: period/pivot matrix (dynamic columns) — keep HTML table -->
            <div class="cbm-desk-scroll">
                <table class="cbm-desk-table">
                    <thead>
                        <tr>
                            <th>Chỉ tiêu</th>
                            <th v-for="(p, i) in block.periodLabels" :key="i">{{ p }}</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr v-for="row in block.rows" :key="row.row">
                            <td>{{ row.label }}</td>
                            <td
                                v-for="(v, i) in row.values"
                                :key="i"
                                class="cbm-desk-num"
                                :class="{'is-neg': fmtCatalogCell(v).neg}"
                            >
                                {{ fmtCatalogCell(v).text }}
                            </td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </section>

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
