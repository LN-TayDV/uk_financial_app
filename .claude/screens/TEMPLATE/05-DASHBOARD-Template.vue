<script lang="ts">
/**
 * TEMPLATE 05: DASHBOARD Pattern
 *
 * Sử dụng: Tổng quan với KPIs, charts, summary
 *
 * Components:
 * - ScreenLayout: Shell màn hình
 * - AppDashboardLayout: Layout dashboard grid
 * - AppMetricCard: KPI tile
 * - NtsChart: Biểu đồ
 * - NtsGrid: Bảng summary
 */

import { ref, computed } from 'vue';
import { defineScreenRegistration } from 'uk.ui.composition';
import { ScreenModel } from 'screen-runtime';

defineScreenRegistration({
  path: '/view/template/005/',
  layout: { screenTitle: 'DASHBOARD Pattern Template' }
});

export class DASHBOARDTemplateVM extends ScreenModel {
  // KPI data
  kpis = ref([
    { label: 'Tổng tài sản', value: 1200000000000, change: 12, format: 'currency' },
    { label: 'Doanh thu tháng', value: 850000000000, change: 8, format: 'currency' },
    { label: 'Chi phí', value: 420000000000, change: -3, format: 'currency' },
    { label: 'Lợi nhuận', value: 430000000000, change: 15, format: 'currency' },
  ]);

  // Chart data
  revenueChartData = ref({
    labels: ['T1', 'T2', 'T3', 'T4', 'T5', 'T6'],
    datasets: [
      { label: 'Doanh thu', data: [100, 120, 110, 140, 130, 150] },
      { label: 'Chi phí', data: [60, 70, 65, 80, 75, 85] },
    ],
  });

  expenseChartData = ref({
    labels: ['Nhân sự', 'Vận hành', 'Marketing', 'Khác'],
    datasets: [{ data: [40, 30, 20, 10] }],
  });

  // Recent transactions
  recentTransactions = ref([
    { id: '1', date: '01/09/2024', description: 'Thanh toán hóa đơn', amount: -50000000, status: 'Hoàn tất' },
    { id: '2', date: '01/09/2024', description: 'Thu tiền KH', amount: 100000000, status: 'Hoàn tất' },
    { id: '3', date: '02/09/2024', description: 'Thanh toán NCC', amount: -75000000, status: 'Đang xử lý' },
    { id: '4', date: '02/09/2024', description: 'Chi phí vận hành', amount: -15000000, status: 'Hoàn tất' },
  ]);

  // Columns
  transactionColumns = [
    { header: 'Ngày', key: 'date', width: 100 },
    { header: 'Mô tả', key: 'description', width: 250 },
    { header: 'Số tiền', key: 'amount', width: 150, format: 'currency' },
    { header: 'Trạng thái', key: 'status', width: 120 },
  ];

  // Formatters
  formatCurrency(value: number): string {
    return new Intl.NumberFormat('vi-VN', {
      style: 'currency',
      currency: 'VND',
      maximumFractionDigits: 0,
    }).format(value);
  }

  formatChange(change: number): string {
    return `${change > 0 ? '+' : ''}${change}%`;
  }

  formatKpiValue(value: number): string {
    if (value >= 1000000000000) return `${(value / 1000000000000).toFixed(1)}T`;
    if (value >= 1000000000) return `${(value / 1000000000).toFixed(1)}B`;
    if (value >= 1000000) return `${(value / 1000000).toFixed(1)}M`;
    return value.toString();
  }

  // Event handlers
  async onRefresh() {
    // TODO: Refresh data
  }

  async onExport() {
    // TODO: Export dashboard
  }

  async onViewDetail() {
    // TODO: Navigate to detail
  }
}
</script>

<template>
  <ScreenLayout>
    <!-- FUNCTION AREA -->
    <template #toolbar>
      <div class="button-group">
        <NtsButton
          text="Làm mới"
          @click="vm.onRefresh"
        />
        <NtsButton
          text="Export"
          @click="vm.onExport"
        />
      </div>
    </template>

    <!-- CONTENT: Dashboard -->
    <div class="dashboard-content">
      <!-- KPI CARDS -->
      <div class="kpi-row">
        <div
          v-for="kpi in vm.kpis"
          :key="kpi.label"
          class="kpi-card"
        >
          <div class="kpi-card__label">{{ kpi.label }}</div>
          <div class="kpi-card__value">
            {{ vm.formatKpiValue(kpi.value) }}
          </div>
          <div
            class="kpi-card__change"
            :class="{ 'is-up': kpi.change > 0, 'is-down': kpi.change < 0 }"
          >
            <span>{{ vm.formatChange(kpi.change) }}</span>
            <span>so với tháng trước</span>
          </div>
        </div>
      </div>

      <!-- CHARTS ROW -->
      <div class="charts-row">
        <div class="chart-card">
          <h3 class="chart-card__title">Doanh thu theo tháng</h3>
          <NtsChart type="bar" :data="vm.revenueChartData"/>
        </div>

        <div class="chart-card">
          <h3 class="chart-card__title">Tỷ lệ chi phí</h3>
          <NtsChart type="pie" :data="vm.expenseChartData"/>
        </div>
      </div>

      <!-- RECENT TRANSACTIONS -->
      <div class="table-card">
        <div class="table-card__header">
          <h3>Giao dịch gần đây</h3>
          <NtsButtonLink text="Xem tất cả" @click="vm.onViewDetail"/>
        </div>
        <NtsGrid
          :columns="vm.transactionColumns"
          :data-source="vm.recentTransactions"
          :primary-key="'id'"
        />
      </div>
    </div>
  </ScreenLayout>
</template>

<script setup lang="ts">
const vm = new DASHBOARDTemplateVM();
</script>

<style scoped>
.dashboard-content {
  padding: 16px;
  display: flex;
  flex-direction: column;
  gap: 16px;
}

/* KPI Row */
.kpi-row {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 16px;
}

.kpi-card {
  background: var(--uk-app-surface);
  border-radius: 8px;
  padding: 20px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
}

.kpi-card__label {
  font-size: 13px;
  color: var(--uk-app-text-light);
  margin-bottom: 8px;
}

.kpi-card__value {
  font-size: 28px;
  font-weight: 700;
  color: var(--uk-app-text);
  margin-bottom: 8px;
}

.kpi-card__change {
  font-size: 12px;
  display: flex;
  gap: 4px;
}

.kpi-card__change.is-up {
  color: #16a34a;
}

.kpi-card__change.is-down {
  color: var(--uk-app-danger);
}

/* Charts Row */
.charts-row {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 16px;
}

.chart-card {
  background: var(--uk-app-surface);
  border-radius: 8px;
  padding: 20px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
}

.chart-card__title {
  font-size: 14px;
  font-weight: 600;
  margin-bottom: 16px;
}

/* Table Card */
.table-card {
  background: var(--uk-app-surface);
  border-radius: 8px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
}

.table-card__header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 16px 20px;
  border-bottom: 1px solid var(--uk-app-border);
}

.table-card__header h3 {
  font-size: 14px;
  font-weight: 600;
}
</style>
