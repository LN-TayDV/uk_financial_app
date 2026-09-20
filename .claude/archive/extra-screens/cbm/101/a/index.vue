<script lang="ts" setup>
/** SET-CBM-01 — full assumptions; filter = combo; actions #actions */
import {computed} from 'vue';
import CbmFleetNav from '../../cbm-fleet-nav.vue';
import CbmKpiStrip from '../../cbm-kpi-strip.vue';
import {fmtMoney, fmtPct} from '../../cbm-format';
import {createTGridOptions} from '@common/screen';

const vm = getModel('CBM101_A');

const kpiItems = computed(() => [
    {label: 'Cash YR1', cell: fmtMoney(vm.preview.cash)},
    {label: 'NI M12', cell: fmtMoney(vm.preview.niM12)},
    {label: 'Payroll M12', cell: fmtMoney(vm.preview.payrollM12)},
    {label: 'CAP RATE', cell: fmtPct(vm.preview.capRate)},
    {label: 'NPV', cell: fmtMoney(vm.preview.npv)},
    {
        label: 'CAP RATE (#520)',
        cell: fmtPct(vm.preview.capRateCanonical),
        hint: 'Canonical FormulaCatalog',
    },
    {
        label: 'CP phát hành thêm (#521)',
        cell: fmtMoney(vm.preview.sharesIssuedCanonical, 0),
        hint: 'Canonical FormulaCatalog',
    },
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
    if (s === 'live') return 'Đang áp dụng';
    if (s === 'frozen') return 'Đã khoá';
    return s;
}

type InputRow = {
    id: string;
    status: string;
    registryId?: string | null;
    name: string;
    sheet: string;
    a1: string;
    unit?: string;
    note?: string;
};

/**
 * Inputs table: `nts-t-grid` (the one CBM table with genuine inline cell editing — every other CBM
 * table is read-only `nts-grid`). Was raw `<table>` with `nts-number-editor` per <td> (ADR-FE-07 edit
 * UX). TGrid has no declarative per-row enable/disable for a control, so frozen rows stay visually
 * editable; `onChange` below is a no-op for non-live rows, preserving the original guard's intent
 * (frozen values can't actually change via the UI) without imperative enable/disable wiring.
 *
 * Sizing: `TGridOptions` has no `rows` prop (unlike `nts-grid`'s passthrough NtsGridList) — height
 * must be explicit. Cap at 15 visible rows (established row/header height: cfo/003/a, cfo/007/a).
 */
const ROW_H = 30;
const HEADER_H = 40;
const HBAR = 18;
const MAX_ROWS = 15;

function deskH(n: number): number {
    return ROW_H * Math.max(Math.min(n, MAX_ROWS), 1) + HEADER_H + HBAR;
}

function buildGroupGrid(group: { id: string; inputs: InputRow[] }) {
    const rows = group.inputs.map((inp) => ({
        id: inp.id,
        status: inp.status,
        registryId: inp.registryId || inp.id,
        name: inp.name,
        cell: `${inp.sheet}!${inp.a1}`,
        unit: inp.unit,
        note: inp.note,
        value: vm.values[inp.id],
    }));
    const valueText = (v: unknown, row: Record<string, unknown>) => {
        const n = Number(v);
        if (!Number.isFinite(n)) return '';
        const text = n.toLocaleString('vi-VN', {
            maximumFractionDigits: decimals(row.unit as string | undefined),
        });
        const note = String(row.note ?? '');
        return note.includes('RECLASS E') ? `${text} · đã tính` : text;
    };
    return createTGridOptions({
        primaryKey: 'id',
        gridId: `cbm101-${group.id}`,
        height: deskH(rows.length),
        selectionMode: 'cell',
        ntsControls: [{name: 'valueEditor', controlType: 'TextBox'}],
        columns: [
            {
                key: 'status',
                headerText: 'Trạng thái',
                width: 80,
                formatter: (v: unknown) => statusLabel(String(v)),
            },
            {key: 'registryId', headerText: 'ID', width: 110},
            {key: 'name', headerText: 'Chỉ tiêu', width: 220},
            {key: 'cell', headerText: 'Ô', width: 110},
            {
                key: 'value',
                headerText: 'Giá trị',
                width: 100,
                dataType: 'number' as const,
                ntsControl: 'valueEditor',
                formatter: valueText,
                onChange: async (_key: string, rowId: unknown, value: unknown) => {
                    const inp = group.inputs.find((x) => x.id === String(rowId));
                    if (!inp || inp.status !== 'live') return;
                    const n = Number(value);
                    if (!Number.isFinite(n)) return;
                    vm.values[inp.id] = n;
                    vm.onEdit(inp.id);
                },
            },
        ],
        dataSource: rows,
    });
}

const groupGrids = computed(() => vm.groups.map((g) => ({group: g, options: buildGroupGrid(g)})));
</script>

<template>
    <app-page-layout align="start" class="cbm-desk-page cbm101-a-page">
        <section aria-label="SET CBM" class="cbm101-a-criteria uk-app-criteria-strip">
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
            v-for="g in groupGrids"
            :key="g.group.id"
            :aria-label="g.group.title"
            class="cbm101-a-group"
        >
            <p class="cbm-desk-block__title">
                {{ g.group.title }}
                · {{ g.group.inputs.length }}
                <span v-if="g.group.liveCount" class="cbm-desk-note"> ({{ g.group.liveCount }} live)</span>
            </p>
            <nts-t-grid :options="g.options"/>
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
</style>
