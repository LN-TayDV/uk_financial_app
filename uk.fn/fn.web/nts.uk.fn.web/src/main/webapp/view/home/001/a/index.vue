<script lang="ts" setup>
/**
 * HOME001_A — Pattern F HUB (AT twin: kmf/001/a)
 * P1 canonical ref · app-dashboard · .fn-actions--hub (no CRUD halves)
 */
import {reactive, watch} from 'vue';
import {createTGridOptions} from '@common/screen';
import {formulaProvenanceNote} from '../../../_shared/provenance-note';

const vm = getModel('HOME001_A');

const ROW_H = 30;
const HEADER_H = 40;

function deskH(n: number): number {
    return ROW_H * Math.max(n, 1) + HEADER_H;
}

const planGrid = reactive(
    createTGridOptions({
        primaryKey: 'label',
        gridId: 'home001-plan-actual',
        width: 500,
        height: deskH(4),
        stretch: 'content',
        fillParent: true,
        minRows: 10,
        maxRows: 12,
        columns: [
            {key: 'label', headerText: 'Chỉ tiêu', width: 160},
            {key: 'plan', headerText: 'Kế hoạch Q2 (tỷ)', width: 120},
            {key: 'actual', headerText: 'Thực tế (tỷ)', width: 120},
            {key: 'delta', headerText: 'Δ (%)', width: 100},
        ],
        dataSource: [] as Record<string, unknown>[],
    }),
);

watch(
    () => vm.planVsActual,
    (rows) => {
        const list = [...(rows ?? [])];
        const n = Math.max(list.length, 1);
        planGrid.dataSource = list as Record<string, unknown>[];
        planGrid.minRows = Math.max(n, 10);
        planGrid.maxRows = Math.max(n, 10);
        planGrid.height = deskH(Math.max(n, 10));
    },
    {immediate: true, deep: true},
);
</script>

<template>
    <app-page-layout align="start" class="home001-a-page">
        <p class="home001-a-provenance-note">
            {{ formulaProvenanceNote('ROE (#30)') }}
            <span v-if="vm.beRoeNote"> — {{ vm.beRoeNote }}</span>
        </p>
        <template #actions>
            <div class="fn-actions fn-actions--hub">
                <div class="fn-actions__main"/>
                <div class="fn-actions__support">
                    <nts-link-button :action="() => vm.goTo('GOV001_A')">Chốt số kỳ phân tích</nts-link-button>
                </div>
            </div>
        </template>

        <p class="home001-a-criteria-meta uk-app-criteria-strip">
            Kỳ {{ vm.kyHienTai }} · Trạng thái chốt số: {{ vm.certStatus }}
        </p>

        <app-dashboard-layout :columns="4" :gap="16">
            <app-dashboard-tile :span="4" class="home001-a-hero-tile">
                <h1 class="home001-a-toolbar__question">
                    Doanh nghiệp đang ở đâu — việc nào cần chú ý trước?
                </h1>
            </app-dashboard-tile>

            <app-dashboard-tile :span="4" title="Việc cần làm trước">
                <div class="home001-a-priority-grid">
                    <article v-for="p in vm.priorities" :key="p.id" class="home001-a-priority-card">
                        <span class="home001-a-priority-card__tag">{{ p.tag }}</span>
                        <h3 class="home001-a-priority-card__title">{{ p.title }}</h3>
                        <p class="home001-a-priority-card__detail">{{ p.detail }}</p>
                        <nts-button
                            :disabled="!p.targetScreenId"
                            :text="p.targetLabel"
                            :title="p.targetScreenId ? undefined : 'Module chưa bootstrap — no-op'"
                            @click="() => vm.goTo(p.targetScreenId)"
                        />
                    </article>
                </div>
            </app-dashboard-tile>

            <app-dashboard-tile :span="4" title="1 · Nhịp vận hành (Operating Pulse)">
                <app-metric-strip-layout :columns="4">
                    <template #metrics>
                        <app-metric-card
                            v-for="c in vm.pulseCards"
                            :key="c.id"
                            :delta="c.delta"
                            :label="c.label"
                            :tone="c.tone"
                            :value="c.value"
                            class="home001-a-pulse-card"
                            role="button"
                            tabindex="0"
                            @click="() => vm.goTo(c.targetScreenId)"
                            @keyup.enter="() => vm.goTo(c.targetScreenId)"
                        />
                    </template>
                </app-metric-strip-layout>
                <ui-notification
                    message="Bấm vào thẻ để mở đúng màn nguồn (Dupont, Z-Score, Dự báo dòng tiền, Trung tâm dữ liệu)."
                    storage-key="home001-pulse-nav"
                />
            </app-dashboard-tile>

            <app-dashboard-tile :span="4" title="2 · Ưu tiên rủi ro (Radar rủi ro)">
                <div class="home001-a-radar-grid">
                    <article v-for="r in vm.riskRadar" :key="r.id" :class="`home001-a-radar-card is-${r.tone}`">
                        <div class="home001-a-radar-card__code">{{ r.code }}</div>
                        <h3 class="home001-a-radar-card__title">{{ r.title }}</h3>
                        <p class="home001-a-radar-card__detail">{{ r.detail }}</p>
                        <p class="home001-a-radar-card__source">{{ r.sourceNote }}</p>
                        <nts-button
                            v-if="r.targetScreenId"
                            :text="r.targetLabel"
                            @click="() => vm.goTo(r.targetScreenId)"
                        />
                        <nts-button v-else :text="r.targetLabel" disabled title="Module chưa bootstrap — no-op"/>
                    </article>
                </div>
            </app-dashboard-tile>

            <app-dashboard-tile :span="4" title="3 · Chính sách chỉ huy → doanh nghiệp">
                <div class="home001-a-g0-card">
                    <span class="home001-a-g0-card__channel">{{ vm.g0Channel }}</span>
                    <p class="home001-a-g0-card__message">{{ vm.g0Message }}</p>
                    <ui-notification
                        message="Teaser tĩnh — chưa bootstrap module macro/SIIF. Chưa điều hướng tới hub chính sách cho tới khi BA xác nhận scope."
                        storage-key="home001-policy-teaser"
                    />
                    <nts-button
                        disabled
                        text="Khám phá SIIF (prototype)"
                        title="Hub rủi ro đầu tư quốc gia đang ở chế độ thăm dò — chưa bật từ Trang chủ"
                    />
                </div>
            </app-dashboard-tile>

            <app-dashboard-tile :span="2" title="4 · Input Hub · đủ tín hiệu chưa?">
                <div class="home001-a-hub-grid">
                    <button
                        v-for="pack in vm.inputHubPacks"
                        :key="pack.label"
                        :class="`home001-a-hub-pack is-${pack.status}`"
                        type="button"
                        @click="() => vm.goTo(pack.targetScreenId)"
                    >
                        <b>{{ pack.label }}</b>
                        <span>{{ pack.detail }}</span>
                    </button>
                </div>
            </app-dashboard-tile>

            <app-dashboard-tile :span="2" title="5 · Kế hoạch so với thực tế · neo chiến lược">
                <div class="uk-app-grid-host home001-a-plan-host">
                    <nts-t-grid :options="planGrid"/>
                </div>
                <ui-notification
                    message="Minh hoạ mỏng — chưa có màn kế hoạch/ngân sách bootstrap để đọc số kế hoạch thật."
                    storage-key="home001-plan-teaser"
                />
            </app-dashboard-tile>
        </app-dashboard-layout>
    </app-page-layout>
</template>

<style src="./home001.a.style.css"></style>
