<script lang="ts">
/**
 * TEMPLATE 06: PAIR Pattern (Table‖Chart)
 *
 * Sử dụng: Bảng + Biểu đồ song song
 *
 * Components:
 * - ScreenLayout: Shell màn hình
 * - AppPairLayout: Layout 50/50
 * - NtsGrid: Bảng dữ liệu
 * - NtsChart: Biểu đồ
 * - NtsButton: Chart type buttons
 */

import { ref } from 'vue';
import { defineScreenRegistration } from 'uk.ui.composition';
import { ScreenModel } from 'screen-runtime';

defineScreenRegistration({
  path: '/view/template/006/',
  layout: { screenTitle: 'PAIR Pattern Template' }
});

export class PAIRTemplateVM extends ScreenModel {
  // Chart type
  chartTypes = ['Cột', 'Đường', 'Tròn', 'Miền'];
  currentChartType = ref('Cột');

  // Selected row
  selectedRow = ref<any>(null);

  // Table data
  tableData = ref([
    { month: 'Tháng 1', revenue: 100000000, expense: 60000000, profit: 40000000 },
    { month: 'Tháng 2', revenue: 120000000, expense: 70000000, profit: 50000000 },
    { month: 'Tháng 3', revenue: 110000000, expense: 65000000, profit: 45000000 },
    { month: 'Tháng 4', revenue: 140000000, expense: 80000000, profit: 60000000 },
    { month: 'Tháng 5', revenue: 130000000, expense: 75000000, profit: 55000000 },
    { month: 'Tháng 6', revenue: 150000000, expense: 85000000, profit: 65000000 },
  ]);

  // Grid columns
  columns = [
    { header: 'Tháng', key: 'month', width: 100 },
    { header: 'Doanh thu', key: 'revenue', width: 150, format: 'currency' },
    { header: 'Chi phí', key: 'expense', width: 150, format: 'currency' },
    { header: 'Lợi nhuận', key: 'profit', width: 150, format: 'currency' },
  ];

  // Chart data
  chartData = ref({
    labels: ['Tháng 1', 'Tháng 2', 'Tháng 3', 'Tháng 4', 'Tháng 5', 'Tháng 6'],
    datasets: [
      { label: 'Doanh thu', data: [100, 120, 110, 140, 130, 150] },
      { label: 'Chi phí', data: [60, 70, 65, 80, 75, 85] },
      { label: 'Lợi nhuận', data: [40, 50, 45, 60, 55, 65] },
    ],
  });

  // Chart time range
  timeRanges = ['Tất cả', '12 tháng', '6 tháng', '3 tháng'];
  currentTimeRange = ref('Tất cả');

  // Event handlers
  onRowClick(item: any) {
    this.selectedRow.value = item;
  }

  onChartTypeChange(type: string) {
    this.currentChartType.value = type;
  }

  onTimeRangeChange(range: string) {
    this.currentTimeRange.value = range;
    // TODO: Filter data based on range
  }

  async onExport() {
    // TODO: Export data
  }

  async onRefresh() {
    // TODO: Refresh data
  }
}
</script>

<template>
  <ScreenLayout>
    <!-- FUNCTION AREA -->
    <template #toolbar>
      <div class="button-group">
        <NtsButton
          text="Export"
          @click="vm.onExport"
        />
        <NtsButton
          text="Làm mới"
          @click="vm.onRefresh"
        />
      </div>
    </template>

    <!-- CONTENT: Pair Layout -->
    <AppPairLayout :stack-below="960">
      <!-- PRIMARY: Table -->
      <template #primary>
        <div class="table-panel">
          <NtsGrid
            :columns="vm.columns"
            :data-source="vm.tableData"
            v-model:selected="vm.selectedRow"
            @row-click="vm.onRowClick"
          />
        </div>
      </template>

      <!-- SECONDARY: Chart -->
      <template #secondary>
        <div class="chart-panel">
          <h3 class="chart-panel__title">Biểu đồ phân tích</h3>

          <!-- Chart Type Tabs -->
          <div class="chart-type-tabs">
            <button
              v-for="type in vm.chartTypes"
              :key="type"
              class="chart-type-tab"
              :class="{ 'is-active': vm.currentChartType === type }"
              @click="vm.onChartTypeChange(type)"
            >
              {{ type }}
            </button>
          </div>

          <!-- Time Range -->
          <div class="chart-time-range">
            <button
              v-for="range in vm.timeRanges"
              :key="range"
              class="time-range-btn"
              :class="{ 'is-active': vm.currentTimeRange === range }"
              @click="vm.onTimeRangeChange(range)"
            >
              {{ range }}
            </button>
          </div>

          <!-- Chart -->
          <div class="chart-area">
            <NtsChart
              :type="vm.currentChartType.toLowerCase()"
              :data="vm.chartData"
            />
          </div>
        </div>
      </template>
    </AppPairLayout>
  </ScreenLayout>
</template>

<script setup lang="ts">
const vm = new PAIRTemplateVM();
</script>

<style scoped>
/* Table Panel */
.table-panel {
  height: 100%;
  display: flex;
  flex-direction: column;
}

/* Chart Panel */
.chart-panel {
  height: 100%;
  display: flex;
  flex-direction: column;
  padding: 16px;
  background: var(--uk-app-surface);
}

.chart-panel__title {
  font-size: 14px;
  font-weight: 600;
  margin-bottom: 16px;
}

/* Chart Type Tabs */
.chart-type-tabs {
  display: flex;
  gap: 4px;
  margin-bottom: 12px;
}

.chart-type-tab {
  padding: 6px 12px;
  font-size: 12px;
  border: 1px solid var(--uk-app-border);
  background: white;
  border-radius: 4px;
  cursor: pointer;
  transition: all 0.15s;
}

.chart-type-tab:hover {
  background: #f5f5f5;
}

.chart-type-tab.is-active {
  background: var(--uk-app-primary);
  color: white;
  border-color: var(--uk-app-primary);
}

/* Time Range */
.chart-time-range {
  display: flex;
  gap: 8px;
  margin-bottom: 16px;
}

.time-range-btn {
  padding: 4px 12px;
  font-size: 12px;
  border: none;
  background: none;
  color: var(--uk-app-text-light);
  cursor: pointer;
}

.time-range-btn:hover {
  color: var(--uk-app-text);
}

.time-range-btn.is-active {
  color: var(--uk-app-primary);
  font-weight: 500;
}

/* Chart Area */
.chart-area {
  flex: 1;
  min-height: 300px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #fafafa;
  border-radius: 8px;
}
</style>
