<script lang="ts">
/**
 * TEMPLATE 02: TAB Pattern (Multi-aspect)
 *
 * Sử dụng: Một đối tượng có nhiều khía cạnh
 * Ví dụ: Thông tin, Giao dịch, Lịch sử, Cài đặt
 *
 * Components:
 * - ScreenLayout: Shell màn hình
 * - AppTabbedDetailLayout: Layout có tabs
 * - NtsTabPanel: Tab container
 * - NtsGrid: Bảng trong tab
 * - NtsFormLabel: Label
 * - NtsTextEditor: Input
 */

import { ref } from 'vue';
import { defineScreenRegistration } from 'uk.ui.composition';
import { ScreenModel } from 'screen-runtime';

defineScreenRegistration({
  path: '/view/template/002/',
  layout: { screenTitle: 'TAB Pattern Template' }
});

export interface TabItem {
  id: string;
  title: string;
}

export class TABTemplateVM extends ScreenModel {
  // Active tab
  activeTab = ref('info');

  // Tab definitions
  tabs: TabItem[] = [
    { id: 'info', title: 'Thông tin' },
    { id: 'transactions', title: 'Giao dịch' },
    { id: 'history', title: 'Lịch sử' },
    { id: 'settings', title: 'Cài đặt' },
  ];

  // Detail data
  detail = ref({
    code: 'VCB-001',
    name: 'Tài khoản Vietcombank',
    status: 'ACTIVE',
    balance: 100000000000,
    openDate: '2024-01-01',
  });

  // Transaction data
  transactions = ref([
    { id: '1', date: '2024-09-01', amount: 50000000, description: 'Thanh toán hóa đơn' },
    { id: '2', date: '2024-09-02', amount: 100000000, description: 'Thu tiền KH' },
    { id: '3', date: '2024-09-03', amount: 75000000, description: 'Thanh toán NCC' },
  ]);

  // History data
  history = ref([
    { id: '1', date: '2024-09-01', action: 'Sửa thông tin', user: 'Nguyễn Văn A' },
    { id: '2', date: '2024-08-15', action: 'Tạo mới', user: 'Trần Thị B' },
  ]);

  // Transaction columns
  transactionColumns = [
    { header: 'Ngày', key: 'date', width: 100 },
    { header: 'Số tiền', key: 'amount', width: 150, format: 'currency' },
    { header: 'Mô tả', key: 'description', width: 250 },
  ];

  // History columns
  historyColumns = [
    { header: 'Ngày', key: 'date', width: 100 },
    { header: 'Hành động', key: 'action', width: 150 },
    { header: 'Người thực hiện', key: 'user', width: 150 },
  ];

  // Event handlers
  async onEdit() {
    // TODO: Mở dialog sửa
  }

  async onDelete() {
    // TODO: Xác nhận và xóa
  }

  async onSave() {
    // TODO: Lưu form
  }
}
</script>

<template>
  <ScreenLayout>
    <!-- FUNCTION AREA -->
    <template #toolbar>
      <div class="button-group">
        <NtsButton
          text="+ Tạo mới"
          variant="primary"
          @click="onCreate"
        />
        <NtsButton
          text="Đăng ký"
          @click="openRegistration"
        />
        <NtsButton
          text="Xóa"
          variant="danger"
          @click="vm.onDelete"
        />
      </div>
    </template>

    <!-- CONTENT: Tabbed Detail Layout -->
    <AppTabbedDetailLayout
      :title="`Chi tiết: ${vm.detail.code}`"
      :subtitle="vm.detail.name"
    >
      <!-- Header với status -->
      <template #header>
        <div class="detail-header">
          <div class="detail-title">
            <h2>{{ vm.detail.code }}</h2>
            <span class="status-badge status-badge--active">Hoạt động</span>
          </div>
        </div>
      </template>

      <!-- Tabs -->
      <NtsTabPanel v-model="vm.activeTab" :data-source="vm.tabs"/>

      <!-- Tab 1: Thông tin -->
      <div v-if="vm.activeTab === 'info'">
        <AppFormLayout>
          <div class="uk-app-field">
            <NtsFormLabel text="Mã" required/>
            <NtsTextEditor v-model="vm.detail.code" width="200"/>
          </div>

          <div class="uk-app-field">
            <NtsFormLabel text="Tên" required/>
            <NtsTextEditor v-model="vm.detail.name" width="300"/>
          </div>

          <div class="uk-app-field">
            <NtsFormLabel text="Số dư"/>
            <NtsNumberEditor
              v-model="vm.detail.balance"
              width="200"
              symbol="đ"
            />
          </div>

          <div class="uk-app-field">
            <NtsFormLabel text="Ngày mở"/>
            <NtsDatePicker v-model="vm.detail.openDate"/>
          </div>

          <div class="uk-app-field">
            <NtsFormLabel text="Trạng thái"/>
            <NtsComboBox
              v-model="vm.detail.status"
              :options="[{value: 'ACTIVE', label: 'Hoạt động'}, {value: 'INACTIVE', label: 'Không hoạt động'}]"
              width="200"
            />
          </div>

          <template #actions>
            <NtsButton text="Sửa" variant="primary" @click="vm.onEdit"/>
          </template>
        </AppFormLayout>
      </div>

      <!-- Tab 2: Giao dịch -->
      <div v-if="vm.activeTab === 'transactions'">
        <div class="tab-content">
          <NtsGrid
            :columns="vm.transactionColumns"
            :data-source="vm.transactions"
            :primary-key="'id'"
          />
        </div>
      </div>

      <!-- Tab 3: Lịch sử -->
      <div v-if="vm.activeTab === 'history'">
        <div class="tab-content">
          <NtsGrid
            :columns="vm.historyColumns"
            :data-source="vm.history"
            :primary-key="'id'"
          />
        </div>
      </div>

      <!-- Tab 4: Cài đặt -->
      <div v-if="vm.activeTab === 'settings'">
        <AppFormLayout>
          <div class="uk-app-field">
            <NtsCheckbox v-model="enableNotification" text="Bật thông báo"/>
          </div>
          <div class="uk-app-field">
            <NtsCheckbox v-model="enableAutoTransfer" text="Bật chuyển khoản tự động"/>
          </div>
        </AppFormLayout>
      </div>
    </AppTabbedDetailLayout>
  </ScreenLayout>
</template>

<script setup lang="ts">
const vm = new TABTemplateVM();
const enableNotification = ref(true);
const enableAutoTransfer = ref(false);
</script>
