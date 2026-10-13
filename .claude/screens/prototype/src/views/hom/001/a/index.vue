<template>
    <screen-template :title="t('HOM001_1')" screen-id="HOM001A">
        <div class="home p-6">
            <!-- Header -->
            <div class="mb-6">
                <h1 class="text-3xl font-bold text-primary mb-2">
                    {{ t('HOM001_1') }} - {{ t('HOM001_2') }}
                </h1>
                <p class="text-muted">{{ t('HOM001_3') }}</p>
            </div>

            <!-- Metrics Cards -->
            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
                <!-- Total Assets -->
                <div class="bg-card rounded-lg shadow-md p-4 border border-neutral-200">
                    <div class="flex items-center justify-between">
                        <div>
                            <p class="text-sm font-medium text-muted">{{ t('HOM001_19') }}</p>
                            <p class="text-2xl font-bold text-primary">1,250,000,000 VND</p>
                            <p class="text-xs text-success mt-1">↑ 5.2% so với tháng trước</p>
                        </div>
                        <div class="w-10 h-10 bg-success/10 rounded flex items-center justify-center text-success">
                            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"
                                 xmlns="http://www.w3.org/2000/svg">
                                <path d="M9 12l2 2 4-4M7 8h14M7 16h14" stroke-linecap="round" stroke-linejoin="round"
                                      stroke-width="2"/>
                            </svg>
                        </div>
                    </div>
                </div>

                <!-- Monthly Return -->
                <div class="bg-card rounded-lg shadow-md p-4 border border-neutral-200">
                    <div class="flex items-center justify-between">
                        <div>
                            <p class="text-sm font-medium text-muted">Lợi nhuận tháng</p>
                            <p class="text-2xl font-bold text-success">+12.5%</p>
                            <p class="text-xs text-success mt-1">↑ 3.1% so với mục tiêu</p>>
                        </div>
                        <div class="w-10 h-10 bg-success/10 rounded flex items-center justify-center text-success">
                            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"
                                 xmlns="http://www.w3.org/2000/svg">
                                <path d="M3 3l18 18" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"/>
                            </svg>
                        </div>
                    </div>
                </div>

                <!-- Risk Level -->
                <div class="bg-card rounded-lg shadow-md p-4 border border-neutral-200">
                    <div class="flex items-center justify-between">
                        <div>
                            <p class="text-sm font-medium text-muted">Mức độ rủi ro</p>
                            <p class="text-2xl font-bold text-warning">Trung bình</p>
                            <p class="text-xs text-warning mt-1">↔ ổn định</p>
                        </div>
                        <div class="w-10 h-10 bg-warning/10 rounded flex items-center justify-center text-warning">
                            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"
                                 xmlns="http://www.w3.org/2000/svg">
                                <path d="M12 9v2m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" stroke-linecap="round"
                                      stroke-linejoin="round"
                                      stroke-width="2"/>
                            </svg>
                        </div>
                    </div>
                </div>

                <!-- Cash Flow -->
                <div class="bg-card rounded-lg shadow-md p-4 border border-neutral-200">
                    <div class="flex items-center justify-between">
                        <div>
                            <p class="text-sm font-medium text-muted">Dòng tiền netto</p>
                            <p class="text-2xl font-bold text-primary">85,000,000 VND</p>
                            <p class="text-xs text-success mt-1">↑ 8.7% Q/Q</p>
                        </div>
                        <div class="w-10 h-10 bg-primary/10 rounded flex items-center justify-center text-primary">
                            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"
                                 xmlns="http://www.w3.org/2000/svg">
                                <path
                                    d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h6a2 2 0 002-2z"
                                    stroke-linecap="round" stroke-linejoin="round"
                                    stroke-width="2"/>
                            </svg>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Alerts Section -->
            <div class="mb-6">
                <h2 class="text-xl font-bold text-primary mb-4">{{ t('HOM001_61') }}</h2>
                <div class="space-y-3">
                    <div class="bg-warning/50 border-l-4 border-warning p-4 rounded-md">
                        <div class="flex items-start gap-3">
                            <div class="flex-shrink-0">
                                <svg class="w-5 h-5 text-warning" fill="none" stroke="currentColor"
                                     viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M12 9v2m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" stroke-linecap="round"
                                          stroke-linejoin="round"
                                          stroke-width="2"/>
                                </svg>
                            </div>
                            <div class="flex-1">
                                <p class="font-medium text-warning">{{ t('HOM001_62') }}</p>
                                <p class="text-sm text-warning">{{ t('HOM001_63') }}</p>
                                <div class="mt-2 flex items-center gap-2">
                                    <button
                                        class="px-3 py-1 text-xs bg-warning/20 text-warning rounded hover:bg-warning/30">
                                        {{ t('HOM001_69') }}
                                    </button>
                                    <button
                                        class="px-3 py-1 text-xs bg-primary/20 text-primary rounded hover:bg-primary/30">
                                        Đặt
                                        mục tiêu mới
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div class="bg-success/50 border-l-4 border-success p-4 rounded-md">
                        <div class="flex items-start gap-3">
                            <div class="flex-shrink-0">
                                <svg class="w-5 h-5 text-success" fill="none" stroke="currentColor"
                                     viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M9 12l2 2 4-4M7 8h14M7 16h14" stroke-linecap="round"
                                          stroke-linejoin="round"
                                          stroke-width="2"/>
                                </svg>
                            </div>
                            <div class="flex-1">
                                <p class="font-medium text-success">Công nợ phải thu đã được thu hồi</p>
                                <p class="text-sm text-success">Đã thu hồi 85% công nợ quá hạn từ khách hàng ABC</p>
                                <div class="mt-2 flex items-center gap-2">
                                    <button
                                        class="px-3 py-1 text-xs bg-success/20 text-success rounded hover:bg-success/30">
                                        {{ t('HOM001_70') }}
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Quick Actions -->
            <div class="mb-6">
                <h2 class="text-xl font-bold text-primary mb-4">Hành động nhanh</h2>
                <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    <div
                        class="bg-card rounded-lg shadow-md p-4 border border-neutral-200 hover:shadow-lg transition-shadow cursor-pointer">
                        <div class="flex items-center gap-3 mb-3">
                            <div class="w-8 h-8 bg-primary/10 rounded flex items-center justify-center text-primary">
                                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"
                                     xmlns="http://www.w3.org/2000/svg">
                                    <path
                                        d="M12 8c0 .684.31 1.256.789 1.544M6.642 12.083a9 9 0 1111.718-2.083m-8.389.458a3 3 0 102.658 4.016M4.5 12a9 9 0 1118-0m-1.359-6.564a3 3 0 104.778-2.496"
                                        stroke-linecap="round" stroke-linejoin="round"
                                        stroke-width="2"/>
                                </svg>
                            </div>
                            <div>
                                <p class="font-medium text-primary">Phân tích danh mục</p>
                                <p class="text-sm text-muted">Đánh giá hiệu suất và rủi ro danh mục đầu tư</p>
                            </div>
                        </div>
                        <div class="mt-4">
                            <button
                                class="w-full px-4 py-2 bg-primary text-white rounded-md hover:bg-primary-dark transition-colors font-medium">
                                Bắt đầu phân tích
                            </button>
                        </div>
                    </div>

                    <div
                        class="bg-card rounded-lg shadow-md p-4 border border-neutral-200 hover:shadow-lg transition-shadow cursor-pointer">
                        <div class="flex items-center gap-3 mb-3">
                            <div class="w-8 h-8 bg-success/10 rounded flex items-center justify-center text-success">
                                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"
                                     xmlns="http://www.w3.org/2000/svg">
                                    <path d="M3 3l18 18" stroke-linecap="round" stroke-linejoin="round"
                                          stroke-width="2"/>
                                </svg>
                            </div>
                            <div>
                                <p class="font-medium text-success">Dự báo dòng tiền</p>
                                <p class="text-sm text-muted">Dự báo dòng tiền 13 tuần với các kịch bản khác nhau</p>
                            </div>
                        </div>
                        <div class="mt-4">
                            <button
                                class="w-full px-4 py-2 bg-success text-white rounded-md hover:bg-success-dark transition-colors font-medium">
                                Tạo dự báo
                            </button>
                        </div>
                    </div>

                    <div
                        class="bg-card rounded-lg shadow-md p-4 border border-neutral-200 hover:shadow-lg transition-shadow cursor-pointer">
                        <div class="flex items-center gap-3 mb-3">
                            <div class="w-8 h-8 bg-warning/10 rounded flex items-center justify-center text-warning">
                                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"
                                     xmlns="http://www.w3.org/2000/svg">
                                    <path d="M12 9v2m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" stroke-linecap="round"
                                          stroke-linejoin="round"
                                          stroke-width="2"/>
                                </svg>
                            </div>
                            <div>
                                <p class="font-medium text-warning">Quản lý rủi ro</p>
                                <p class="text-sm text-muted">Giám sát và kiểm soát rủi ro tài chính</p>
                            </div>
                        </div>
                        <div class="mt-4">
                            <button
                                class="w-full px-4 py-2 bg-warning text-white rounded-md hover:bg-warning-dark transition-colors font-medium">
                                Quản lý rủi ro
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Recent Activity -->
            <div class="bg-card rounded-lg shadow-md p-6">
                <div class="flex items-center justify-between mb-4">
                    <h2 class="text-xl font-bold text-primary">Hoạt động gần đây</h2>
                    <button class="px-3 py-1 text-xs bg-primary/20 text-primary rounded hover:bg-primary/30">Xem tất cả
                    </button>
                </div>
                <div class="space-y-3">
                    <div class="flex items-start gap-3 p-3 bg-neutral-50 rounded-md">
                        <div class="flex-shrink-0">
                            <div
                                class="w-8 h-8 bg-primary/20 rounded flex items-center justify-center text-primary text-xs">
                                10:30
                            </div>
                        </div>
                        <div class="flex-1">
                            <p class="font-medium">Đã cập nhật danh mục đầu tư "CSSB-001"</p>
                            <p class="text-sm text-muted">Thêm 500 triệu VND vào quỹ trái phiếu chính phủ</p>
                        </div>
                    </div>

                    <div class="flex items-start gap-3 p-3 bg-neutral-50 rounded-md">
                        <div class="flex-shrink-0">
                            <div
                                class="w-8 h-8 bg-success/20 rounded flex items-center justify-center text-success text-xs">
                                09:15
                            </div>
                        </div>
                        <div class="flex-1">
                            <p class="font-medium">Đã tạo dự báo dòng tiền mới</p>
                            <p class="text-sm text-muted">Dự báo 13 tuần với kịch bản trung bình</p>
                        </div>
                    </div>

                    <div class="flex items-start gap-3 p-3 bg-neutral-50 rounded-md">
                        <div class="flex-shrink-0">
                            <div
                                class="w-8 h-8 bg-warning/20 rounded flex items-center justify-center text-warning text-xs">
                                08:45
                            </div>
                        </div>
                        <div class="flex-1">
                            <p class="font-medium">Đã nhận cảnh báo rủi ro tỷ giá</p>
                            <p class="text-sm text-muted">Tỷ giá USD/VND biến động超过 0.5%</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </screen-template>
</template>

<script lang="ts" setup>
import ScreenTemplate from '@/views/screens/ScreenTemplate.vue'
import {loadData, t} from './hom001.vm'
import {onMounted} from 'vue'

onMounted(() => {
    loadData()
})
</script>
<style scoped src="./hom001.style.css"></style>
