<script setup lang="ts">
/** SET-CBM-01 — full assumptions; filter = combo; actions #actions */
import {computed} from 'vue';
import CbmFleetNav from '../../cbm-fleet-nav.vue';
import CbmKpiStrip from '../../cbm-kpi-strip.vue';
import {fmtMoney, fmtPct} from '../../cbm-format';
const vm = getModel('CBM101_A');

const kpiItems = computed(() => [
    {label: 'Cash YR1', cell: fmtMoney(vm.preview.cash)},
    {label: 'NI M12', cell: fmtMoney(vm.preview.niM12)},
    {label: 'Payroll M12', cell: fmtMoney(vm.preview.payrollM12)},
    {label: 'CAP RATE', cell: fmtPct(vm.preview.capRate)},
    {label: 'NPV', cell: fmtMoney(vm.preview.npv)},
]);

const filterOptions = [
    {text: 'Tất cả', value: 'all'},
    {text: 'Chỉ live', value: 'live'},
    {text: 'Chỉ frozen', value: 'frozen'},
] as const;

function decimals(unit?: string): number {
    if (unit === 'fraction') return 4;
    if (unit === 'count' || unit === 'shares') return 0;
    return 2;
}

function statusLabel(s: string): string {
    if (s === 'live') return 'live';
    if (s === 'frozen') return 'frozen';
    return s;
}
</script>

<template>
    <app-page-layout align="start" class="cbm-desk-page cbm101-a-page">
        <section class="cbm101-a-criteria uk-app-criteria-strip" aria-label="SET CBM">
            <CbmFleetNav current="cbm/101/a"/>
            <p class="cbm-desk-note" data-criteria-note>{{ vm.sourceNote }}</p>
            <p class="cbm-desk-note" data-criteria-note>
                Assumptions {{ vm.schema }} · total {{ vm.counts.total }} · live {{ vm.counts.live }} · frozen
                {{ vm.counts.frozen }} · excluded {{ vm.counts.excluded }}
            </p>
            <CbmKpiStrip :items="kpiItems"/>
            <div class="cbm101-a-criteria__fields">
                <div class="uk-app-field">
                    <nts-form-label text="Trạng thái"/>
                    <nts-combo-box
                        :model-value="vm.filter"
                        :options="[...filterOptions]"
                        options-text="text"
                        options-value="value"
                        @update:model-value="(v) => vm.setFilter(String(v) as 'all' | 'live' | 'frozen')"
                    />
                </div>
            </div>
            <p v-if="vm.persistNote" class="cbm-desk-note" data-criteria-note>{{ vm.persistNote }}</p>
        </section>

        <section
            v-for="g in vm.groups"
            :key="g.id"
            class="cbm101-a-group"
            :aria-label="g.title"
        >
            <p class="cbm-desk-block__title">
                {{ g.title }}
                · {{ g.inputs.length }}
                <span v-if="g.liveCount" class="cbm-desk-note"> ({{ g.liveCount }} live)</span>
            </p>
            <!-- ADR-FE-07: inline nts-number-editor in <td> — keep HTML table (edit UX) -->
            <div class="cbm101-a-table-wrap">
                <table class="cbm-desk-table cbm101-a-table">
                    <thead>
                        <tr>
                            <th>Trạng thái</th>
                            <th>ID</th>
                            <th>Chỉ tiêu</th>
                            <th>Ô</th>
                            <th>Giá trị</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr
                            v-for="inp in g.inputs"
                            :key="inp.id"
                            :class="{'is-live': inp.status === 'live', 'is-frozen': inp.status === 'frozen'}"
                        >
                            <td>
                                <span class="cbm101-a-badge" :data-status="inp.status">{{
                                    statusLabel(inp.status)
                                }}</span>
                            </td>
                            <td class="cbm101-a-id">{{ inp.registryId || inp.id }}</td>
                            <td>{{ inp.name }}</td>
                            <td class="cbm101-a-id">{{ inp.sheet }}!{{ inp.a1 }}</td>
                            <td class="cbm101-a-editor">
                                <nts-number-editor
                                    v-model="vm.values[inp.id]"
                                    :decimallength="decimals(inp.unit)"
                                    :enable="inp.status === 'live'"
                                    @update:model-value="() => vm.onEdit(inp.id)"
                                />
                                <span
                                    v-if="inp.note && inp.note.includes('RECLASS E')"
                                    class="cbm-desk-note"
                                > · calculated</span>
                            </td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </section>

        <template #actions>
            <div class="fn-actions fn-actions--halves">
                <div class="fn-actions__main">
                    <nts-button text="Áp dụng live" variant="primary" @click="() => vm.apply()"/>
                    <nts-button text="Lưu local" @click="() => vm.persist()"/>
                    <nts-button text="Đặt lại Excel" @click="() => vm.reset()"/>
</div>
                <div class="fn-actions__support">
                    <nts-link-button :action="() => vm.openLive()">P&L / CF live</nts-link-button>
                    <nts-link-button :action="() => vm.openHub()">Mục lục</nts-link-button>
                    <nts-link-button :action="() => vm.openStaffTrip()">Nhân sự</nts-link-button>
                </div>
            </div>
        </template>
    </app-page-layout>
</template>

<style src="../../cbm-desk.style.css"></style>
<style scoped>
.cbm101-a-criteria {
    display: flex;
    flex-direction: column;
    gap: 12px;
    min-width: 0;
}
.cbm101-a-criteria__fields {
    display: flex;
    flex-wrap: wrap;
    gap: 12px;
    align-items: flex-end;
}
.cbm101-a-group {
    min-width: 0;
}
.cbm101-a-table-wrap {
    overflow-x: auto;
    min-width: 0;
}
.cbm101-a-id {
    font-variant-numeric: tabular-nums;
    font-size: 0.8rem;
    opacity: 0.85;
}
.cbm101-a-editor {
    min-width: 7rem;
}
.cbm101-a-badge {
    display: inline-block;
    font-size: 0.75rem;
    padding: 2px 6px;
    border-radius: 4px;
    background: var(--uk-app-border, #e5e7eb);
}
.cbm101-a-badge[data-status='live'] {
    background: #dcfce7;
}
.cbm101-a-badge[data-status='frozen'] {
    background: #e0e7ff;
}
</style>
