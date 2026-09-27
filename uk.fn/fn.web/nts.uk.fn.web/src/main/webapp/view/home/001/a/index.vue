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

/** T-029: autoFitWindow:true + minRows/maxRows hằng số 10/15 (trước đây watcher gán CẢ HAI
 * minRows=maxRows=Math.max(n,10) — không mâu thuẫn nhưng bỏ dải 10-12 gốc, và không có ceiling nếu
 * n vượt 12. Xem T029_TGRID_FLEET_AUDIT.md). */
const planGrid = reactive(
    createTGridOptions({
        primaryKey: 'label',
        gridId: 'home001-plan-actual',
        width: 500,
        stretch: 'content',
        fillParent: true,
        autoFitWindow: true,
        minRows: 10,
        maxRows: 15,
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
        /* T-029: KHÔNG còn gán minRows/maxRows/height theo n — hằng số 10/15 (autoFitWindow) đã đủ. */
        planGrid.dataSource = [...(rows ?? [])] as Record<string, unknown>[];
    },
    {immediate: true, deep: true},
);
</script>

<template>
    <app-page-layout align="start" class="home001-a-page">
        <nts-help-button class="home001-a-provenance-help" position="right center">
            {{ formulaProvenanceNote('ROE (#30)') }}
            <span v-if="vm.beRoeNote"> — {{ vm.beRoeNote }}</span>
        </nts-help-button>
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

        <div v-if="vm.ctaBanner" class="home001-a-cta" role="alert" aria-labelledby="cta-title" aria-describedby="cta-reason">
            <span class="home001-a-cta__icon" aria-hidden="true">⚠</span>
            <div class="home001-a-cta__content">
                <p id="cta-title" class="home001-a-cta__label">Hành động cần thiết</p>
                <p id="cta-reason" class="home001-a-cta__reason">
                    {{ vm.ctaBanner.breachDate }} — thiếu <strong>{{ vm.ctaBanner.shortfallAmount }} tỷ</strong>
                    vì dòng tiền đã bị khóa ({{ vm.ctaBanner.scenario === 'LOCKED_V2' ? 'Đã khóa v2' : 'Đã khóa v1' }})
                </p>
            </div>
            <nts-button
                class="home001-a-cta__btn"
                text="Xử lý thiếu hụt → CF002"
                @click="() => vm.goTo('CF002_A')"
            />
        </div>

        <app-dashboard-layout :columns="12" :gap="16" class="home001-a-dashboard">
            <widget :style="{gridColumn: 'span 12'}" class="home001-a-hero-tile">
                <h1 class="home001-a-toolbar__question">
                    Doanh nghiệp đang ở đâu — việc nào cần chú ý trước?
                </h1>
            </widget>

            <widget :style="{gridColumn: 'span 12'}" title="Việc cần làm trước">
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
            </widget>

            <widget :style="{gridColumn: 'span 12'}" title="1 · Nhịp vận hành (Operating Pulse)">
                <div class="home001-a-widget-row">
                    <widget
                        v-for="c in vm.pulseCards"
                        :key="c.id"
                        :class="`home001-a-pulse-widget is-${c.tone}`"
                        :style="{gridColumn: 'span 3'}"
                        :title="c.label"
                    >
                        <widget-content fixed>
                            <button
                                class="home001-a-pulse-widget__body"
                                type="button"
                                @click="() => vm.goTo(c.targetScreenId)"
                            >
                                <strong class="home001-a-pulse-widget__value">{{ c.value }}</strong>
                                <span v-if="c.delta" class="home001-a-pulse-widget__delta">{{ c.delta }}</span>
                            </button>
                        </widget-content>
                    </widget>
                </div>
                <ui-notification
                    message="Bấm vào thẻ để mở đúng màn nguồn (Dupont, Z-Score, Dự báo dòng tiền, Trung tâm dữ liệu)."
                    storage-key="home001-pulse-nav"
                />
            </widget>

            <h2 :style="{gridColumn: 'span 12'}" class="home001-a-feed-heading">
                2 · Trung tâm cảnh báo — 4 Group × 3 cột, mỗi cảnh báo là 1 Widget riêng (nguồn thật
                từ notificationServiceState, không gộp chung 1 widget)
            </h2>
            <!--
                Grid → Group → Widget (KHÔNG phải Grid → 1 mega-widget chứa notifications[]):
                app-dashboard-tile = Group (span 3, đã có sẵn trong hệ thống, không tạo primitive mới)
                <widget> = 1 widget/cảnh báo (đúng component dùng cho UkNotificationWidget ở cột 2/12)
            -->
            <app-dashboard-tile
                v-for="group in vm.notificationFeeds"
                :key="group.id"
                :span="3"
                :title="`${group.label} (${group.widgets.length})`"
                class="home001-a-feed-group"
            >
                <div class="home001-a-feed-group__widgets">
                    <p v-if="group.widgets.length === 0" class="home001-a-feed-empty">Không có cảnh báo.</p>
                    <widget
                        v-for="n in group.widgets"
                        :key="n.id"
                        :class="`home001-a-feed-widget is-${n.severity.toLowerCase()}`"
                        :title="n.title"
                    >
                        <widget-content fixed>
                            <p class="home001-a-feed-item__message">{{ n.message }}</p>
                            <button
                                v-if="n.actionable && n.action"
                                class="home001-a-feed-item__link"
                                type="button"
                                @click="() => vm.goTo(n.action?.screenId)"
                            >Xem</button>
                        </widget-content>
                    </widget>
                </div>
            </app-dashboard-tile>

            <widget :style="{gridColumn: 'span 12'}" title="3 · Chính sách chỉ huy → doanh nghiệp">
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
            </widget>

            <widget :style="{gridColumn: 'span 6'}" title="4 · Input Hub · đủ tín hiệu chưa?">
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
            </widget>

            <widget :style="{gridColumn: 'span 6'}" title="5 · Kế hoạch so với thực tế · neo chiến lược">
                <div class="uk-app-grid-host home001-a-plan-host">
                    <nts-t-grid :options="planGrid"/>
                </div>
                <ui-notification
                    message="Minh hoạ mỏng — chưa có màn kế hoạch/ngân sách bootstrap để đọc số kế hoạch thật."
                    storage-key="home001-plan-teaser"
                />
            </widget>
        </app-dashboard-layout>
    </app-page-layout>
</template>

<style src="./home001.a.style.css"></style>
