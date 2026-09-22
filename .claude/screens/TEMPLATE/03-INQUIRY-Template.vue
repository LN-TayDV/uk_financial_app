<script lang="ts">
/**
 * TEMPLATE 03: INQUIRY Pattern (Search/Filter)
 *
 * Sử dụng: Màn tra cứu với filter + results table
 *
 * Components:
 * - ScreenLayout: Shell màn hình
 * - AppInquiryLayout: Layout có criteria + results
 * - NtsGrid: Bảng kết quả
 * - NtsComboBox: Filter dropdown
 * - NtsDatePicker: Filter date
 * - NtsButton: Buttons
 */

import { ref, computed } from 'vue';
import { defineScreenRegistration } from 'uk.ui.composition';
import { ScreenModel } from 'screen-runtime';

defineScreenRegistration({
  path: '/view/template/003/',
  layout: { screenTitle: 'INQUIRY Pattern Template' }
});

export class INQUIRYTemplateVM extends ScreenModel {
  // Filter state
  filter = ref({
    fromDate: '',
    toDate: '',
    type: '',
    keyword: '',
  });

  // Results
  results = ref([
    { id: '1', code: '001', name: 'Mục 1', type: 'A', date: '2024-09-01', status: 'Hoàn tất' },
    { id: '2', code: '002', name: 'Mục 2', type: 'B', date: '2024-09-02', status: 'Đang xử lý' },
    { id: '3', code: '003', name: 'Mục 3', type: 'A', date: '2024-09-03', status: 'Hoàn tất' },
    { id: '4', code: '004', name: 'Mục 4', type: 'C', date: '2024-09-04', status: 'Hủy' },
    { id: '5', code: '005', name: 'Mục 5', type: 'B', date: '2024-09-05', status: 'Hoàn tất' },
  ]);

  // Options
  typeOptions = [
    { value: '', label: 'Tất cả' },
    { value: 'A', label: 'Loại A' },
    { value: 'B', label: 'Loại B' },
    { value: 'C', label: 'Loại C' },
  ];

  statusOptions = [
    { value: 'Hoàn tất', label: 'Hoàn tất' },
    { value: 'Đang xử lý', label: 'Đang xử lý' },
    { value: 'Hủy', label: 'Hủy' },
  ];

  // Grid columns
  columns = [
    { header: 'STT', key: 'index', width: 50, showIndex: true },
    { header: 'Mã', key: 'code', width: 80 },
    { header: 'Tên', key: 'name', width: 200 },
    { header: 'Loại', key: 'type', width: 100 },
    { header: 'Ngày', key: 'date', width: 100 },
    { header: 'Trạng thái', key: 'status', width: 120 },
  ];

  // Pagination
  currentPage = ref(1);
  pageSize = ref(20);
  totalRecords = computed(() => this.results.value.length);
  totalPages = computed(() => Math.ceil(this.totalRecords.value / this.pageSize.value));

  // Event handlers
  async onSearch() {
    // TODO: Gọi API search
  }

  async onExport() {
    // TODO: Export data
  }

  async onRefresh() {
    // TODO: Refresh data
  }

  async onRowClick(item: any) {
    // TODO: Navigate to detail
  }

  // Pagination
  onFirstPage() { this.currentPage.value = 1; }
  onPrevPage() { if (this.currentPage.value > 1) this.currentPage.value--; }
  onNextPage() { if (this.currentPage.value < this.totalPages.value) this.currentPage.value++; }
  onLastPage() { this.currentPage.value = this.totalPages.value; }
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

    <!-- CONTENT: Inquiry Layout -->
    <AppInquiryLayout criteria-title="Điều kiện tìm kiếm">
      <!-- CRITERIA PANEL -->
      <template #criteria>
        <div class="uk-criteria">
          <!-- Row 1 -->
          <div class="uk-criteria-row">
            <div class="uk-criteria-box">
              <NtsFormLabel text="Từ ngày"/>
              <NtsDatePicker v-model="vm.filter.fromDate"/>
            </div>
            <div class="uk-criteria-box">
              <NtsFormLabel text="Đến ngày"/>
              <NtsDatePicker v-model="vm.filter.toDate"/>
            </div>
          </div>

          <!-- Row 2 -->
          <div class="uk-criteria-row">
            <div class="uk-criteria-box">
              <NtsFormLabel text="Loại"/>
              <NtsComboBox
                v-model="vm.filter.type"
                :options="vm.typeOptions"
                width="200"
              />
            </div>
            <div class="uk-criteria-box">
              <NtsFormLabel text="Từ khóa"/>
              <NtsTextEditor
                v-model="vm.filter.keyword"
                width="250"
                placeholder="Nhập từ khóa..."
              />
            </div>
          </div>
        </div>
      </template>

      <!-- CRITERIA ACTIONS -->
      <template #criteria-actions>
        <NtsButton
          text="Tìm kiếm"
          variant="primary"
          @click="vm.onSearch"
        />
        <NtsButton
          text="Nhập lại"
          @click="vm.filter = { fromDate: '', toDate: '', type: '', keyword: '' }"
        />
      </template>

      <!-- RESULTS -->
      <template #results>
        <NtsGrid
          :columns="vm.columns"
          :data-source="vm.results"
          :primary-key="'id'"
          @row-click="vm.onRowClick"
        />

        <!-- PAGINATION -->
        <div class="pagination">
          <div class="pagination__info">
            Tổng: {{ vm.totalRecords }} bản ghi | Trang {{ vm.currentPage }}/{{ vm.totalPages }}
          </div>
          <div class="pagination__controls">
            <NtsButton text="«" :disabled="vm.currentPage === 1" @click="vm.onFirstPage"/>
            <NtsButton text="‹" :disabled="vm.currentPage === 1" @click="vm.onPrevPage"/>
            <span class="page-current">{{ vm.currentPage }}</span>
            <NtsButton text="›" :disabled="vm.currentPage === vm.totalPages" @click="vm.onNextPage"/>
            <NtsButton text="»" :disabled="vm.currentPage === vm.totalPages" @click="vm.onLastPage"/>
          </div>
        </div>
      </template>
    </AppInquiryLayout>
  </ScreenLayout>
</template>

<script setup lang="ts">
const vm = new INQUIRYTemplateVM();
</script>

<style scoped>
/* INQUIRY Pagination */
.pagination {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 12px 0;
  border-top: 1px solid var(--uk-app-border);
}

.pagination__info {
  font-size: 13px;
  color: var(--uk-app-text-light);
}

.pagination__controls {
  display: flex;
  align-items: center;
  gap: 4px;
}

.page-current {
  padding: 4px 12px;
  font-size: 13px;
}
</style>
