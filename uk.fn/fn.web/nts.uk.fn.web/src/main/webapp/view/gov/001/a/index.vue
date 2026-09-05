<script lang="ts" setup>
/**
 * GOV001_A — Pattern D+H (workbench chốt một kỳ + wizard tab)
 * Matrix readiness = Pattern K fragment only inside H wizard step 2 — not whole-screen K.
 */
import {computed} from 'vue';

const vm = getModel('GOV001_A');

/**
 * T-029 v2 Phần C: width theo dữ liệu thật — bctc/arAp/nh/wacc chỉ 'Đủ'/'Trống'/'Stale'/'Thiếu'
 * (≤5 ký tự), actionLabel dài nhất khi packStatus='Thiếu' (formatter nối thêm "— xem Nguồn dữ
 * liệu", tổng ~27 ký tự). :width tổng gồm cả checkbox 40px (multiple selection) =
 * 40+90+80+80+70+80+90+260=790. Xem T029_TGRID_FLEET_AUDIT.md.
 */
const matrixColumns = [
    {key: 'periodId', header: 'Kỳ', width: 90},
    {key: 'bctc', header: 'BCTC', width: 80},
    {key: 'arAp', header: 'AR/AP', width: 80},
    {key: 'nh', header: 'NH', width: 70},
    {key: 'wacc', header: 'WACC', width: 80},
    {
        key: 'packStatus',
        header: 'Pack',
        width: 90,
        formatter: (v: unknown) => {
            const tone = v === 'Đủ' ? 'ok' : v === 'Warn' ? 'warn' : 'bad';
            return `<span class="gov001-a-badge gov001-a-badge--${tone}">${String(v)}</span>`;
        },
    },
    {
        key: 'actionLabel',
        header: 'Thao tác',
        width: 260,
        formatter: (v: unknown, row) =>
            row.packStatus === 'Thiếu' ? `${String(v)} — xem Nguồn dữ liệu` : String(v),
    },
];
const MATRIX_GRID_WIDTH = 790;

/** Chỉ kỳ Thiếu là không thể chọn — khớp v-if="row.packStatus !== 'Thiếu'" cũ */
const matrixDisabledIds = computed(() =>
    vm.wizardMatrix.filter((r) => r.packStatus === 'Thiếu').map((r) => r.periodId),
);
const matrixIncludedIds = computed(() => vm.wizardMatrix.filter((r) => r.included).map((r) => r.periodId));

/** Grid trả về mảng ID mới đã chọn — diff với included hiện tại, toggleSkipPeriod từng kỳ đổi trạng thái */
function onMatrixSelectionChange(next: unknown): void {
    const nextIds = new Set((Array.isArray(next) ? next : [next]).map(String));
    const currentIds = new Set(matrixIncludedIds.value);
    for (const id of new Set([...nextIds, ...currentIds])) {
        if (nextIds.has(id) !== currentIds.has(id)) vm.toggleSkipPeriod(id);
    }
}
</script>

<template>
    <app-page-layout align="start" class="gov001-a-page">
        <template #actions>
            <div v-if="vm.activeTab === 'single'" class="fn-actions fn-actions--halves">
                <div class="fn-actions__main">
                    <nts-button text="Xuất biên bản PDF" @click="() => vm.exportSinglePdf()"/>
                    <nts-button
                        :disabled="vm.selectedStatus !== 'Đã chốt'"
                        text="Mở lại — lý do*"
                        @click="() => vm.openReopenSingle()"
                    />
                    <nts-button
                        :disabled="vm.hasBlockingChecklist || vm.actionLoading"
                        :title="vm.hasBlockingChecklist ? 'Chưa đủ dữ liệu để chốt' : ''"
                        text="Chốt số kỳ"
                        variant="primary"
                        @click="() => vm.certifySingle()"
                    />
                </div>
                <div class="fn-actions__support">
                    <nts-link-button :action="() => vm.goToSource('DATA001_A')">
                        Mở Trung tâm dữ liệu
                    </nts-link-button>
                </div>
            </div>
            <div v-else class="fn-actions fn-actions--halves">
                <div class="fn-actions__main">
                    <nts-button
                        :disabled="!vm.hasEligibleWizardPeriod || vm.wizardStep < 2 || vm.actionLoading"
                        text="Chốt hàng loạt"
                        variant="primary"
                        @click="() => vm.runBulkCertify()"
                    />
                    <nts-button text="Xuất biên bản dải PDF" @click="() => vm.exportBulkPdf()"/>
                    <nts-button
                        :disabled="!vm.lastBulkResult || vm.lastBulkResult.succeeded.length === 0"
                        text="Mở lại dải — lý do*"
                        @click="() => vm.openReopenBulk()"
                    />
                </div>
                <div class="fn-actions__support"/>
            </div>
        </template>

        <nts-tab-panel v-model="vm.activeTab" :data-source="[...vm.tabs]" direction="vertical">
            <template v-if="vm.activeTab === 'single'">
                <section aria-label="Kỳ chốt" class="gov001-a-criteria uk-app-criteria-strip">
                    <div class="gov001-a-criteria__field">
                        <nts-form-label text="Kỳ chốt"/>
                        <nts-combo-box
                            v-model="vm.selectedPeriodId"
                            :options="vm.periodOptions"
                            options-text="text"
                            options-value="value"
                        />
                    </div>
                    <nts-help-button position="right center">
                        Chọn kỳ để xem checklist, KPI đóng băng và nhật ký chốt. Criteria nằm trong nội dung — không
                        trên thanh lệnh.
                    </nts-help-button>
                </section>

                <p v-if="vm.realStatusLoading" class="gov001-a-provenance-note">
                    Đang tải trạng thái chứng nhận thật từ InsightService…
                </p>

                <app-approval-layout
                    :status-label="vm.selectedStatus"
                    :status-tone="vm.selectedStatusTone"
                    :subtitle="`Nguồn: ${vm.selectedSourcesLabel}`"
                    :title="`Kỳ ${vm.selectedPeriodId}`"
                >
                    <template #meta>
                        <div class="app-fin-meta-row">
                            <div class="app-fin-meta-item">
                                <span class="app-fin-meta-item__label">Mã chứng nhận</span>
                                <span class="app-fin-meta-item__value">{{ vm.selectedCert?.certId ?? '—' }}</span>
                            </div>
                            <div class="app-fin-meta-item">
                                <span class="app-fin-meta-item__label">Người chốt</span>
                                <span class="app-fin-meta-item__value">{{ vm.selectedCert?.certifiedBy ?? '—' }}</span>
                            </div>
                            <div class="app-fin-meta-item">
                                <span class="app-fin-meta-item__label">Thời điểm chốt</span>
                                <span class="app-fin-meta-item__value">{{ vm.selectedCert?.certifiedAt ?? '—' }}</span>
                            </div>
                        </div>
                    </template>

                    <section class="gov001-a-checklist">
                        <h3 class="gov001-a-section__title">Checklist bắt buộc</h3>
                        <ul class="gov001-a-checklist__list">
                            <li v-for="c in vm.selectedChecklist" :key="c.label">
                                <nts-checkbox :model-value="c.checked" :text="c.label" readonly/>
                            </li>
                        </ul>
                        <ui-notification
                            v-if="vm.hasBlockingChecklist"
                            :storage-key="`gov001-blocking-${vm.selectedPeriodId}`"
                            message="Chưa đủ dữ liệu để chốt. Xem ma trận sẵn sàng tại Trung tâm dữ liệu."
                        />
                        <ui-notification
                            v-else-if="vm.selectedStatus === 'Đã chốt'"
                            :message="`Kỳ này đã chốt${vm.selectedCert?.certId ? ' — ' + vm.selectedCert.certId : ' (InsightService không lưu mã chứng nhận riêng)'}`"
                            :storage-key="`gov001-certified-${vm.selectedPeriodId}`"
                        />
                    </section>

                    <section class="gov001-a-section">
                        <h3 class="gov001-a-section__title">KPI đóng băng (preview)</h3>
                        <ul class="gov001-a-kpi-list">
                            <li v-for="kpi in vm.kpiFreezeList" :key="kpi">{{ kpi }}</li>
                        </ul>
                    </section>

                    <template #history-header>Nhật ký chốt số (audit)</template>
                    <template #history>
                        <ul v-if="vm.auditLogForSelected.length > 0" class="app-approval-layout__timeline">
                            <li v-for="(entry, idx) in vm.auditLogForSelected" :key="idx">
                                <strong>{{ entry.action }}</strong>{{ entry.user }} · {{ entry.at }}
                                <span v-if="entry.note"> — {{ entry.note }}</span>
                            </li>
                        </ul>
                        <p v-else class="gov001-a-empty">Chưa có nhật ký cho kỳ này.</p>
                    </template>
                </app-approval-layout>

                <section v-if="vm.showReopenPanel && vm.reopenScope === 'single'" class="gov001-a-reopen-panel">
                    <nts-form-label required text="Lý do mở lại"/>
                    <nts-multiline-editor v-model="vm.reopenReason" :constraint="{max: 200}"/>
                    <div class="gov001-a-reopen-panel__actions">
                        <nts-button text="Hủy" @click="() => vm.cancelReopen()"/>
                        <nts-button
                            :disabled="!vm.reopenReason.trim() || vm.actionLoading"
                            text="Xác nhận mở lại"
                            variant="primary"
                            @click="() => vm.confirmReopen()"
                        />
                    </div>
                </section>
            </template>

            <template v-else>
                <section class="gov001-a-wizard">
                    <p class="gov001-a-summary">{{ vm.wizardSummary }}</p>

                    <nts-wizard v-model="vm.wizardStep" :steps="vm.wizardSteps">
                        <div
                            v-show="vm.wizardStep === 0"
                            class="gov001-wizard-step-1 gov001-a-wizard-panel"
                        >
                            <h4>Bước 1: Chọn dải</h4>
                            <div class="gov001-a-field-row uk-app-criteria-strip">
                                <div class="gov001-a-field">
                                    <nts-form-label text="Độ hạt"/>
                                    <nts-combo-box
                                        v-model="vm.grain"
                                        :options="[{value: 'Q', text: 'Quý'}, {value: 'M', text: 'Tháng'}]"
                                        options-text="text"
                                        options-value="value"
                                    />
                                </div>
                                <div class="gov001-a-field">
                                    <nts-form-label text="Từ kỳ"/>
                                    <nts-combo-box
                                        v-model="vm.bulkFrom"
                                        :options="vm.periodMatrix.map((r) => ({value: r.periodId, text: r.periodId}))"
                                        options-text="text"
                                        options-value="value"
                                    />
                                </div>
                                <div class="gov001-a-field">
                                    <nts-form-label text="Đến kỳ"/>
                                    <nts-combo-box
                                        v-model="vm.bulkTo"
                                        :options="vm.periodMatrix.map((r) => ({value: r.periodId, text: r.periodId}))"
                                        options-text="text"
                                        options-value="value"
                                    />
                                </div>
                            </div>
                            <div class="gov001-a-field-row uk-app-criteria-strip">
                                <div aria-label="Preset dải kỳ" class="gov001-a-field">
                                    <nts-form-label text="Preset dải kỳ"/>
                                    <nts-combo-box
                                        :model-value="vm.presetSelection"
                                        :options="[
                                            {value: '8Q', text: '8 quý'},
                                            {value: '12Q', text: '12 quý'},
                                            {value: '4Q', text: '4 quý gần nhất'},
                                            {value: 'spine', text: 'Theo lộ trình nạp đa kỳ'},
                                        ]"
                                        options-text="text"
                                        options-value="value"
                                        @update:model-value="(v) => vm.applyPreset(v as '8Q' | '12Q' | '4Q' | 'spine')"
                                    />
                                </div>
                            </div>
                        </div>

                        <div
                            v-show="vm.wizardStep === 1"
                            class="gov001-wizard-step-2 gov001-a-wizard-panel"
                        >
                            <h4>
                                Bước 2: Ma trận sẵn sàng
                                <nts-help-button position="right center">
                                    Ma trận kỳ × nguồn chỉ trong bước wizard này (fragment K). Không phải layout cả màn.
                                </nts-help-button>
                            </h4>
                            <ui-notification
                                v-if="!vm.hasEligibleWizardPeriod"
                                message="Không có kỳ nào sẵn sàng — mở Nạp lịch sử đa kỳ."
                                storage-key="gov001-wizard-no-ready"
                            />
                            <!-- ADR Pattern K fragment — uk-design.md -->
                            <nts-grid-list
                                v-else
                                :columns="matrixColumns"
                                :data-source="vm.wizardMatrix"
                                :model-value="matrixIncludedIds"
                                :rows="10"
                                :selection-disables="matrixDisabledIds"
                                :width="MATRIX_GRID_WIDTH"
                                class="gov001-a-matrix-table"
                                multiple
                                primary-key="periodId"
                                @update:model-value="onMatrixSelectionChange"
                            />
                            <p v-if="vm.hasEligibleWizardPeriod" class="gov001-a-matrix-hint">
                                Bỏ chọn dòng để loại kỳ khỏi đợt chốt hàng loạt — kỳ "Thiếu" không thể chọn.
                            </p>
                        </div>

                        <div
                            v-show="vm.wizardStep === 2"
                            class="gov001-wizard-step-3 gov001-a-wizard-panel"
                        >
                            <h4>Bước 3: Xác nhận & chạy</h4>
                            <ul class="gov001-a-kpi-list">
                                <li v-for="kpi in vm.bulkKpiFreezeList" :key="kpi">{{ kpi }}</li>
                            </ul>
                            <nts-checkbox v-model="vm.acceptStale" text="Chấp nhận stale trên kỳ Warn"/>
                            <div v-if="vm.lastBulkResult" class="gov001-a-bulk-result">
                                <p>Job: {{ vm.lastBulkResult.jobId }}</p>
                                <p>Đã chốt ({{ vm.lastBulkResult.succeeded.length }}):
                                    {{ vm.lastBulkResult.succeeded.join(', ') || '—' }}</p>
                                <p v-if="vm.lastBulkResult.failed.length > 0" class="gov001-a-bulk-result__error">
                                    Lỗi ({{ vm.lastBulkResult.failed.length }}):
                                    <span v-for="f in vm.lastBulkResult.failed" :key="f.periodId">{{
                                            f.periodId
                                        }} — {{ f.reason }}; </span>
                                </p>
                            </div>
                        </div>
                    </nts-wizard>

                    <div class="gov001-a-wizard-footer">
                        <nts-button :disabled="vm.wizardStep <= 0" text="Quay lại" @click="() => vm.wizardPrev()"/>
                        <nts-button :disabled="vm.wizardStep >= 2" text="Tiếp" @click="() => vm.wizardNext()"/>
                    </div>

                    <section v-if="vm.showReopenPanel && vm.reopenScope === 'bulk'" class="gov001-a-reopen-panel">
                        <nts-form-label required text="Lý do mở lại dải"/>
                        <nts-multiline-editor v-model="vm.reopenReason" :constraint="{max: 200}"/>
                        <div class="gov001-a-reopen-panel__actions">
                            <nts-button text="Hủy" @click="() => vm.cancelReopen()"/>
                            <nts-button
                                :disabled="!vm.reopenReason.trim()"
                                text="Xác nhận mở lại dải"
                                variant="primary"
                                @click="() => vm.confirmReopen()"
                            />
                        </div>
                    </section>
                </section>
            </template>
        </nts-tab-panel>
    </app-page-layout>
</template>

<style src="./gov001.a.style.css"></style>
