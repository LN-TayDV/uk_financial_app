<script setup lang="ts">
/**
 * GOV001_A — Pattern D+H (workbench chốt một kỳ + wizard tab)
 * Matrix readiness = Pattern K fragment only inside H wizard step 2 — not whole-screen K.
 */
const vm = getModel('GOV001_A');
</script>

<template>
    <app-page-layout align="start" class="gov001-a-page">
        <template #actions>
            <div v-if="vm.activeTab === 'single'" class="fn-actions fn-actions--halves">
                <div class="fn-actions__main">
                    <nts-button text="Xuất biên bản PDF" @click="() => vm.exportSinglePdf()"/>
                    <nts-button
                        text="Mở lại — lý do*"
                        :disabled="vm.selectedStatus !== 'Đã chốt'"
                        @click="() => vm.openReopenSingle()"
                    />
                    <nts-button
                        text="Chốt số kỳ"
                        variant="primary"
                        :disabled="vm.hasBlockingChecklist"
                        :title="vm.hasBlockingChecklist ? 'Chưa đủ dữ liệu để chốt' : ''"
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
                        text="Chốt hàng loạt"
                        variant="primary"
                        :disabled="!vm.hasEligibleWizardPeriod || vm.wizardStep < 2"
                        @click="() => vm.runBulkCertify()"
                    />
                    <nts-button text="Xuất biên bản dải PDF" @click="() => vm.exportBulkPdf()"/>
                    <nts-button
                        text="Mở lại dải — lý do*"
                        :disabled="!vm.lastBulkResult || vm.lastBulkResult.succeeded.length === 0"
                        @click="() => vm.openReopenBulk()"
                    />
                </div>
                <div class="fn-actions__support"/>
            </div>
        </template>

        <nts-tab-panel v-model="vm.activeTab" :data-source="[...vm.tabs]" direction="horizontal">
            <template v-if="vm.activeTab === 'single'">
                <app-approval-layout
                    :status-label="vm.selectedStatus"
                    :status-tone="vm.selectedStatusTone"
                    :subtitle="`Nguồn: ${vm.selectedSourcesLabel}`"
                    :title="`Kỳ ${vm.selectedPeriodId}`"
                >
                    <template #meta>
                        <div class="app-fin-meta-row">
                            <div class="app-fin-meta-item">
                                <span class="app-fin-meta-item__label">
                                    Kỳ chốt
                                    <nts-help-button position="right center">
                                        Chọn kỳ để xem checklist, KPI đóng băng và nhật ký chốt. Criteria nằm trong nội dung — không trên thanh lệnh.
                                    </nts-help-button>
                                </span>
                                <nts-combo-box
                                    v-model="vm.selectedPeriodId"
                                    :options="vm.periodOptions"
                                    options-text="text"
                                    options-value="value"
                                />
                            </div>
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
                            message="Chưa đủ dữ liệu để chốt. Xem ma trận sẵn sàng tại Trung tâm dữ liệu."
                            :storage-key="`gov001-blocking-${vm.selectedPeriodId}`"
                        />
                        <ui-notification
                            v-else-if="vm.selectedStatus === 'Đã chốt'"
                            :message="`Kỳ này đã chốt — ${vm.selectedCert?.certId}`"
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
                            text="Xác nhận mở lại"
                            variant="primary"
                            :disabled="!vm.reopenReason.trim()"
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
                            <div class="gov001-a-preset-row" aria-label="Preset dải kỳ">
                                <nts-button text="8Q" @click="() => vm.applyPreset('8Q')"/>
                                <nts-button text="12Q" @click="() => vm.applyPreset('12Q')"/>
                                <nts-button text="4Q gần nhất" @click="() => vm.applyPreset('4Q')"/>
                                <nts-button text="Theo lộ trình nạp đa kỳ" @click="() => vm.applyPreset('spine')"/>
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
                            <table v-else class="app-fin-table gov001-a-matrix-table">
                                <thead>
                                <tr>
                                    <th>Kỳ</th>
                                    <th>BCTC</th>
                                    <th>AR/AP</th>
                                    <th>NH</th>
                                    <th>WACC</th>
                                    <th>Pack</th>
                                    <th>Thao tác</th>
                                </tr>
                                </thead>
                                <tbody>
                                <tr v-for="row in vm.wizardMatrix" :key="row.periodId">
                                    <td>{{ row.periodId }}</td>
                                    <td>{{ row.bctc }}</td>
                                    <td>{{ row.arAp }}</td>
                                    <td>{{ row.nh }}</td>
                                    <td>{{ row.wacc }}</td>
                                    <td>
                                        <span
                                            :class="`gov001-a-badge gov001-a-badge--${row.packStatus === 'Đủ' ? 'ok' : row.packStatus === 'Warn' ? 'warn' : 'bad'}`"
                                        >
                                            {{ row.packStatus }}
                                        </span>
                                    </td>
                                    <td>
                                        <nts-checkbox
                                            v-if="row.packStatus !== 'Thiếu'"
                                            :model-value="row.included"
                                            :text="row.actionLabel"
                                            @update:model-value="() => vm.toggleSkipPeriod(row.periodId)"
                                        />
                                        <span v-else class="gov001-a-action-skip">
                                            {{ row.actionLabel }}
                                            <nts-link-button :action="() => vm.goToSource('DATA001_A')">
                                                Xem nguồn
                                            </nts-link-button>
                                        </span>
                                    </td>
                                </tr>
                                </tbody>
                            </table>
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
                                <p>Đã chốt ({{ vm.lastBulkResult.succeeded.length }}): {{ vm.lastBulkResult.succeeded.join(', ') || '—' }}</p>
                                <p v-if="vm.lastBulkResult.failed.length > 0" class="gov001-a-bulk-result__error">
                                    Lỗi ({{ vm.lastBulkResult.failed.length }}):
                                    <span v-for="f in vm.lastBulkResult.failed" :key="f.periodId">{{ f.periodId }} — {{ f.reason }}; </span>
                                </p>
                            </div>
                        </div>
                    </nts-wizard>

                    <div class="gov001-a-wizard-actions">
                        <nts-button text="Quay lại" :disabled="vm.wizardStep <= 0" @click="() => vm.wizardPrev()"/>
                        <nts-button text="Tiếp" :disabled="vm.wizardStep >= 2" @click="() => vm.wizardNext()"/>
                    </div>

                    <section v-if="vm.showReopenPanel && vm.reopenScope === 'bulk'" class="gov001-a-reopen-panel">
                        <nts-form-label required text="Lý do mở lại dải"/>
                        <nts-multiline-editor v-model="vm.reopenReason" :constraint="{max: 200}"/>
                        <div class="gov001-a-reopen-panel__actions">
                            <nts-button text="Hủy" @click="() => vm.cancelReopen()"/>
                            <nts-button
                                text="Xác nhận mở lại dải"
                                variant="primary"
                                :disabled="!vm.reopenReason.trim()"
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
