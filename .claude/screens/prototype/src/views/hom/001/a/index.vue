<template>
    <screen-template>
        <div class="home">
            <!-- Header -->
            <header class="home-header">
                <h1 class="home-title">{{ t('HOM001_1') }}</h1>
                <p class="home-subtitle">{{ t('HOM001_2') }}</p>
            </header>

            <!-- Metrics Cards -->
            <section class="kpi-strip" aria-live="polite" role="region">
                <div class="kpi-card kpi-card--primary">
                    <div class="kpi-content">
                        <p class="kpi-label">{{ t('HOM001_19') }}</p>
                        <p class="kpi-value">1,250,000,000 VND</p>
                        <p class="kpi-trend kpi-trend--positive">↑ 5.2% so với tháng trước</p>
                    </div>
                    <div class="kpi-icon kpi-icon--success">
                        <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                            <path d="M9 12l2 2 4-4M7 8h14M7 16h14" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"/>
                        </svg>
                    </div>
                </div>

                <div class="kpi-card kpi-card--success">
                    <div class="kpi-content">
                        <p class="kpi-label">Lợi nhuận tháng</p>
                        <p class="kpi-value kpi-value--success">+12.5%</p>
                        <p class="kpi-trend kpi-trend--positive">↑ 3.1% so với mục tiêu</p>
                    </div>
                    <div class="kpi-icon kpi-icon--success">
                        <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                            <path d="M3 3l18 18" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"/>
                        </svg>
                    </div>
                </div>

                <div class="kpi-card kpi-card--warning">
                    <div class="kpi-content">
                        <p class="kpi-label">Mức độ rủi ro</p>
                        <p class="kpi-value kpi-value--warning">Trung bình</p>
                        <p class="kpi-trend kpi-trend--warning">↔ ổn định</p>
                    </div>
                    <div class="kpi-icon kpi-icon--warning">
                        <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                            <path d="M12 9v2m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"/>
                        </svg>
                    </div>
                </div>

                <div class="kpi-card kpi-card--info">
                    <div class="kpi-content">
                        <p class="kpi-label">Dòng tiền netto</p>
                        <p class="kpi-value">85,000,000 VND</p>
                        <p class="kpi-trend kpi-trend--positive">↑ 8.7% Q/Q</p>
                    </div>
                    <div class="kpi-icon kpi-icon--primary">
                        <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                            <path d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h6a2 2 0 002-2z" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"/>
                        </svg>
                    </div>
                </div>
            </section>

            <!-- Alerts Section -->
            <section class="alerts-section">
                <h2 class="section-title">{{ t('HOM001_61') }}</h2>
                <div class="alerts-list">
                    <div class="alert alert--warning">
                        <div class="alert-icon">
                            <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                                <path d="M12 9v2m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"/>
                            </svg>
                        </div>
                        <div class="alert-content">
                            <p class="alert-title">{{ t('HOM001_62') }}</p>
                            <p class="alert-message">{{ t('HOM001_63') }}</p>
                            <div class="alert-actions">
                                <button class="btn btn--outline btn--sm">{{ t('HOM001_69') }}</button>
                                <button class="btn btn--primary btn--sm">Đặt mục tiêu mới</button>
                            </div>
                        </div>
                    </div>

                    <div class="alert alert--success">
                        <div class="alert-icon">
                            <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                                <path d="M9 12l2 2 4-4M7 8h14M7 16h14" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"/>
                            </svg>
                        </div>
                        <div class="alert-content">
                            <p class="alert-title">Công nợ phải thu đã được thu hồi</p>
                            <p class="alert-message">Đã thu hồi 85% công nợ quá hạn từ khách hàng ABC</p>
                            <div class="alert-actions">
                                <button class="btn btn--primary btn--sm">{{ t('HOM001_70') }}</button>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <!-- Quick Actions -->
            <section class="quick-actions">
                <h2 class="section-title">Hành động nhanh</h2>
                <div class="actions-grid">
                    <article class="action-card action-card--primary">
                        <div class="action-header">
                            <div class="action-icon action-icon--primary">
                                <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                                    <path d="M12 8c0 .684.31 1.256.789 1.544M6.642 12.083a9 9 0 1111.718-2.083m-8.389.458a3 3 0 102.658 4.016M4.5 12a9 9 0 1118-0m-1.359-6.564a3 3 0 104.778-2.496" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"/>
                                </svg>
                            </div>
                            <div>
                                <p class="action-title">Phân tích danh mục</p>
                                <p class="action-desc">Đánh giá hiệu suất và rủi ro danh mục đầu tư</p>
                            </div>
                        </div>
                        <div class="action-footer">
                            <button class="btn btn--primary btn--block" @click="navigateTo('/view/anl/001/a')">Bắt đầu phân tích</button>
                        </div>
                    </article>

                    <article class="action-card action-card--success">
                        <div class="action-header">
                            <div class="action-icon action-icon--success">
                                <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                                    <path d="M3 3l18 18" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"/>
                                </svg>
                            </div>
                            <div>
                                <p class="action-title">Dự báo dòng tiền</p>
                                <p class="action-desc">Dự báo dòng tiền 13 tuần với các kịch bản khác nhau</p>
                            </div>
                        </div>
                        <div class="action-footer">
                            <button class="btn btn--success btn--block" @click="navigateTo('/view/cas/002/a')">Tạo dự báo</button>
                        </div>
                    </article>

                    <article class="action-card action-card--warning">
                        <div class="action-header">
                            <div class="action-icon action-icon--warning">
                                <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                                    <path d="M12 9v2m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"/>
                                </svg>
                            </div>
                            <div>
                                <p class="action-title">Quản lý rủi ro</p>
                                <p class="action-desc">Giám sát và kiểm soát rủi ro tài chính</p>
                            </div>
                        </div>
                        <div class="action-footer">
                            <button class="btn btn--warning btn--block" @click="navigateTo('/view/anl/002/a')">Quản lý rủi ro</button>
                        </div>
                    </article>
                </div>
            </section>

            <!-- Recent Activity -->
            <section class="recent-activity">
                <div class="section-header">
                    <h2 class="section-title">Hoạt động gần đây</h2>
                    <button class="btn btn--outline btn--sm">Xem tất cả</button>
                </div>
                <div class="activity-list">
                    <article class="activity-item">
                        <div class="activity-time activity-time--primary">10:30</div>
                        <div class="activity-content">
                            <p class="activity-title">Đã cập nhật danh mục đầu tư "CSSB-001"</p>
                            <p class="activity-desc">Thêm 500 triệu VND vào quỹ trái phiếu chính phủ</p>
                        </div>
                    </article>
                    <article class="activity-item">
                        <div class="activity-time activity-time--success">09:15</div>
                        <div class="activity-content">
                            <p class="activity-title">Đã tạo dự báo dòng tiền mới</p>
                            <p class="activity-desc">Dự báo 13 tuần với kịch bản trung bình</p>
                        </div>
                    </article>
                    <article class="activity-item">
                        <div class="activity-time activity-time--warning">08:45</div>
                        <div class="activity-content">
                            <p class="activity-title">Đã nhận cảnh báo rủi ro tỷ giá</p>
                            <p class="activity-desc">Tỷ giá USD/VND biến động超过 0.5%</p>
                        </div>
                    </article>
                </div>
            </section>
        </div>
    </screen-template>
</template>

<script lang="ts" setup>
import ScreenTemplate from '@/views/screens/ScreenTemplate.vue'
import {loadData, t} from './hom001.vm'
import {onMounted} from 'vue'
import {useRouter} from 'vue-router'

const router = useRouter()

function navigateTo(path: string) {
    router.push(path)
}

onMounted(() => {
    loadData()
})
</script>
<style scoped src="./hom001.style.css"></style>