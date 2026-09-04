<script lang="ts" setup>
/**
 * DATA001_A — Pattern A/K matrix hub · criteria strip · #actions 50|50
 */
const vm = getModel('DATA001_A');
</script>

<template>
    <app-page-layout class="data001-a-page">
        <template #actions>
            <div class="fn-actions fn-actions--halves">
                <div class="fn-actions__main">
                    <nts-button text="Làm mới ma trận" @click="() => vm.refreshMatrix()"/>
                    <nts-button text="Tải bộ mẫu" @click="() => vm.downloadSamples()"/>
                    <nts-button text="Publish nháp tổng" @click="() => vm.publishDraft()"/>
                    <nts-button
                        :disabled="vm.hasBlockingCell"
                        :title="vm.hasBlockingCell ? 'Còn pack Thiếu/Lỗi — không thể chốt số kỳ' : ''"
                        text="Chốt số kỳ"
                        variant="primary"
                        @click="() => vm.confirmAndCloseCert()"
                    />
                </div>
                <div class="fn-actions__support">
                    <nts-link-button :action="() => vm.goToSource('DATA002_A')">Nạp BCTC</nts-link-button>
                    <nts-link-button :action="() => vm.goToSource('DATA003_A')">Nạp Tiền/NH</nts-link-button>
                    <nts-link-button :action="() => vm.goToSource('DATA004_A')">Nạp Công nợ</nts-link-button>
                    <nts-link-button :action="() => vm.goToSource('DATA005_A')">Nạp Giả định</nts-link-button>
                    <nts-link-button :action="() => vm.goToSource('DATA006_A')">Nạp lịch sử</nts-link-button>
                </div>
            </div>
        </template>

        <section aria-label="Kỳ phân tích" class="data001-a-criteria uk-app-criteria-strip">
            <div class="data001-a-criteria__field">
                <nts-form-label text="Kỳ phân tích"/>
                <nts-combo-box
                    v-model="vm.kyPhanTich"
                    :options="vm.kyOptions"
                    options-text="text"
                    options-value="value"
                />
            </div>
            <p class="data001-a-criteria__meta">
                Chế độ: {{ vm.cheDoKeToan }} · Trạng thái: {{ vm.certificationBadge }}
            </p>
        </section>

        <p class="data001-a-summary">
            Sẵn sàng: {{ vm.readyCells }}/{{ vm.totalCells }} pack Đủ ({{ vm.tyLeSanSang }}%) · Lịch sử BCTC:
            {{ vm.historyReadyCount }}/{{ vm.history.length }} quý
        </p>

        <ui-notification
            v-if="vm.hasGapPeriod"
            message="Có kỳ trống trong dải lịch sử — xem tab 'Lịch sử đa kỳ' hoặc nạp bù ở Nạp lịch sử đa kỳ."
            storage-key="data001-gap-banner"
        />

        <nts-tab-panel v-model="vm.activeTab" :data-source="[...vm.tabs]" direction="vertical">
            <div v-if="vm.activeTab === 'current'" class="data001-a-tab">
                <section class="data001-a-section">
                    <h3 class="data001-a-section__title">Ma trận Pack × Nguồn</h3>
                    <div class="data001-a-matrix">
                        <div v-for="pack in vm.matrix" :key="pack.packId" class="data001-a-matrix__row">
                            <span class="data001-a-matrix__pack">{{ pack.label }}</span>
                            <span
                                v-for="cell in pack.cells"
                                :key="cell.nguon"
                                :class="`data001-a-cell--${cell.trangThai === 'Đủ' ? 'ok' : cell.trangThai === 'Stale' ? 'stale' : 'bad'}`"
                                class="data001-a-cell"
                            >
                                <nts-link-button
                                    v-if="cell.targetScreenId"
                                    :action="() => vm.goToSource(cell.targetScreenId)"
                                >
                                    {{
                                        cell.nguon
                                    }} {{ cell.trangThai === 'Đủ' ? '✓' : cell.trangThai === 'Stale' ? '⚠' : '✗' }}
                                </nts-link-button>
                                <span v-else :title="`${cell.nguon}: ${cell.trangThai}`">
                                    {{
                                        cell.nguon
                                    }} {{ cell.trangThai === 'Đủ' ? '✓' : cell.trangThai === 'Stale' ? '⚠' : '✗' }}
                                </span>
                            </span>
                        </div>
                    </div>
                </section>

                <section class="data001-a-section">
                    <h3 class="data001-a-section__title">Việc cần làm</h3>
                    <ul class="data001-a-todo-list">
                        <li v-for="todo in vm.todos" :key="todo.text">
                            <nts-link-button :action="() => vm.goToSource(todo.targetScreenId)">
                                {{ todo.text }}
                            </nts-link-button>
                        </li>
                    </ul>
                </section>
            </div>

            <div v-else class="data001-a-tab">
                <section class="data001-a-section">
                    <h3 class="data001-a-section__title">Lịch sử đa kỳ (10 quý)</h3>
                    <!-- T-029 v2 Phần C: width theo dữ liệu thật (periodId "2024-Q1", tyLePack "Thiếu kỳ"
                         dài nhất) + :width tổng cột (100+100+100+120=420) để bật đúng needsHorizontalScroll
                         (shellWidthPx null trước đây → luôn không cuộn, CSS cắt cụt). -->
                    <nts-grid-list
                        :columns="[
                            {key: 'periodId', header: 'Kỳ', width: 100},
                            {key: 'bctcStatus', header: 'BCTC', width: 100},
                            {key: 'arApStatus', header: 'AR/AP', width: 100},
                            {key: 'tyLePack', header: '% pack Đủ', width: 120, formatter: (v) => (v === null ? 'Thiếu kỳ' : String(v))},
                        ]"
                        :data-source="vm.history"
                        :width="420"
                        :rows="10"
                        primary-key="periodId"
                    />
                </section>
            </div>
        </nts-tab-panel>
    </app-page-layout>
</template>

<style src="./data001.a.style.css"></style>
