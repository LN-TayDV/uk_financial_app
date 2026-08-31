<script setup lang="ts">
const vm = getModel('SIIF001_A');

const COUNTRY_OPTIONS = [
    {value: 'ID', text: 'Indonesia'},
    {value: 'RS', text: 'Serbia'},
    {value: 'MX', text: 'Mexico'},
];
const PROJECT_OPTIONS = [
    {value: 'MFG', text: 'Sản xuất / Nhà máy'},
    {value: 'EXT', text: 'Khai khoáng / Tài nguyên'},
    {value: 'RE', text: 'Bất động sản / Hạ tầng'},
    {value: 'SVC', text: 'Dịch vụ / Văn phòng / Công nghệ'},
    {value: 'FIN', text: 'Góp vốn tài chính / M&A thiểu số'},
];
const HORIZON_OPTIONS = [
    {value: 'S', text: 'Ngắn hạn (<3 năm)'},
    {value: 'M', text: 'Trung hạn (3-7 năm)'},
    {value: 'L', text: 'Dài hạn (>7 năm)'},
];
</script>

<template>
    <app-page-layout align="start" class="siif001-a-page">
        <template #actions>
            <div class="fn-actions fn-actions--hub">
                <div class="fn-actions__main"/>
                <div class="fn-actions__support"/>
            </div>
        </template>

        <app-dashboard-layout :columns="4" :gap="16">
            <template #header>
                <div class="siif001-a-toolbar">
                    <div class="siif001-a-toolbar__title">
                        <h1 class="siif001-a-toolbar__question">Hub Rủi ro Đầu tư Quốc gia</h1>
                        <p class="siif001-a-toolbar__meta">
                            Nền tảng hoạch định chiến lược outbound FDI — 5 lớp rủi ro, không cộng dồn đều nhau
                            <span class="siif001-a-badge is-warn">Prototype thăm dò — chưa MVP</span>
                        </p>
                    </div>
                </div>
            </template>

            <app-dashboard-tile title="Chọn hồ sơ phân tích" :span="4">
                <div class="siif001-a-profile-bar uk-app-criteria-strip">
                    <div class="siif001-a-profile-field">
                        <nts-form-label text="Quốc gia"/>
                        <nts-combo-box v-model="vm.hoSoQuocGia" :options="COUNTRY_OPTIONS" options-text="text" options-value="value"/>
                    </div>
                    <div class="siif001-a-profile-field">
                        <nts-form-label text="Loại hình dự án"/>
                        <nts-combo-box v-model="vm.hoSoLoaiDuAn" :options="PROJECT_OPTIONS" options-text="text" options-value="value"/>
                    </div>
                    <div class="siif001-a-profile-field">
                        <nts-form-label text="Khung thời gian đầu tư"/>
                        <nts-combo-box v-model="vm.hoSoKhungThoiGian" :options="HORIZON_OPTIONS" options-text="text" options-value="value"/>
                    </div>
                </div>
            </app-dashboard-tile>

            <app-dashboard-tile :title="vm.bottleneckTitle" :span="4">
                <nts-chart :option="vm.bottleneckChartOption" height="280px"/>
                <p class="uk-app-form-row">
                    <nts-form-label text="Chú giải nút thắt"/>
                    <nts-help-button position="right center">{{ vm.bottleneckLegend }}</nts-help-button>
                </p>
            </app-dashboard-tile>

            <app-dashboard-tile title="5 lớp rủi ro — mỗi lớp độc lập, không cộng thành 1 điểm" :span="4">
                <div class="siif001-a-layer-grid">
                    <article v-for="layer in vm.layers" :key="layer.id" class="siif001-a-layer-card">
                        <div class="siif001-a-layer-card__head">
                            <span class="siif001-a-layer-card__title">{{ layer.title }}</span>
                            <span :class="`siif001-a-layer-card__combine is-${layer.combineType}`">{{ layer.combineLabel }}</span>
                        </div>
                        <div class="siif001-a-layer-card__value">{{ layer.value }}</div>
                        <p class="siif001-a-layer-card__note">{{ layer.note }}</p>
                        <span v-if="layer.noPercent" class="siif001-a-badge is-muted">Không gán % — nguyên tắc Knightian</span>
                    </article>
                </div>
            </app-dashboard-tile>

            <app-dashboard-tile title="Chuỗi nhân quả đang active cho hồ sơ này" :span="4">
                <div class="siif001-a-chain-list">
                    <div v-for="chain in vm.activeChains" :key="chain.id" class="siif001-a-chain-item">
                        <span class="siif001-a-chain-item__tag" :title="chain.tip">{{ chain.icon }}</span>
                        <span class="siif001-a-chain-item__txt"><b>{{ chain.label }}</b><br>{{ chain.text }}</span>
                    </div>
                </div>
                <p class="siif001-a-bit-note">{{ vm.bitNote }}</p>
            </app-dashboard-tile>

            <app-dashboard-tile title="5 lối vào quyết định" :span="4">
                <ui-notification
                    message="Không phải 1 CTA — mỗi quyết định trả lời 1 câu hỏi khác nhau. Các màn dưới chưa được dựng, đây là điểm nối quy hoạch."
                    storage-key="siif001-decision-entries"
                />
                <div class="siif001-a-decision-grid">
                    <button
                        v-for="card in vm.decisionCards"
                        :key="card.code"
                        type="button"
                        class="siif001-a-decision-card"
                        @click="() => vm.goTo(card.targetScreenId, card.targetLabel)"
                    >
                        <span class="siif001-a-decision-card__q">{{ card.title }}</span>
                        <span class="siif001-a-decision-card__d">{{ card.detail }}</span>
                    </button>
                    <button
                        type="button"
                        class="siif001-a-decision-card"
                        @click="() => vm.goTo(vm.settingCard.targetScreenId, vm.settingCard.targetLabel)"
                    >
                        <span class="siif001-a-decision-card__q">{{ vm.settingCard.title }}</span>
                        <span class="siif001-a-decision-card__d">{{ vm.settingCard.detail }}</span>
                    </button>
                </div>
            </app-dashboard-tile>
        </app-dashboard-layout>
    </app-page-layout>
</template>

<style src="./siif001.a.style.css"></style>
