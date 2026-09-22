<script lang="ts">
/**
 * TEMPLATE 01: SET Pattern (Settings / CRUD)
 *
 * Sử dụng: Màn quản lý danh sách + chi tiết
 *
 * Components:
 * - ScreenLayout: Shell màn hình
 * - AppMasterDetailLayout: Layout master-detail
 * - NtsGrid: Bảng danh sách
 * - AppFormLayout: Form chi tiết
 * - NtsFormLabel: Label
 * - NtsComboBox: Dropdown
 * - NtsTextEditor: Text input
 * - NtsButton: Button
 * - NtsButtonLink: Link button
 */
import { ref, computed, watch } from 'vue';
import { defineScreenRegistration } from 'uk.ui.composition';
import { ScreenModel } from 'screen-runtime';

defineScreenRegistration({
  path: '/view/template/001/',
  layout: { screenTitle: 'SET Pattern Template' }
});

interface Item {
  id: string;
  code: string;
  name: string;
  status: string;
}

export class SETTemplateVM extends ScreenModel {
  // Data
  items = ref<Item[]>([
    { id: '1', code: '001', name: 'Mục 1', status: 'ACTIVE' },
    { id: '2', code: '002', name: 'Mục 2', status: 'ACTIVE' },
    { id: '3', code: '003', name: 'Mục 3', status: 'INACTIVE' },
  ]);

  selectedItem = ref<Item | null>(null);

  // Form state
  form = ref({
    code: '',
    name: '',
    status: '',
  });

  // Options
  statusOptions = [
    { value: 'ACTIVE', label: 'Hoạt động' },
    { value: 'INACTIVE', label: 'Không hoạt động' },
  ];

  // Grid columns
  columns = [
    { header: 'Mã', key: 'code', width: 100 },
    { header: 'Tên', key: 'name', width: 200 },
    { header: 'Trạng thái', key: 'statusName', width: 120 },
  ];

  // Computed
  displayItems = computed(() => this.items.value.map(item => ({
    ...item,
    statusName: this.statusOptions.find(s => s.value === item.status)?.label || item.status,
  })));

  // Event handlers
  onRowClick(item: Item) {
    this.selectedItem.value = { ...item };
    this.form.value = { ...item };
  }

  async onCreate() {
    // TODO: Mở dialog tạo mới
  }

  async onDelete() {
    if (!this.selectedItem.value) return;
    // TODO: Xác nhận và xóa
  }

  async onSave() {
    // TODO: Lưu form
  }

  onGoBack() {
    this.selectedItem.value = null;
    this.form.value = { code: '', name: '', status: '' };
  }

  mounted() {
    // Load data
  }
}
</script>

<template>
  <ScreenLayout>
    <!-- FUNCTION AREA: Buttons -->
    <template #toolbar>
      <div class="button-group">
        <NtsButton
          text="+ Tạo mới"
          variant="primary"
          @click="vm.onCreate"
        />
        <NtsButton
          text="Đăng ký"
          @click="openRegistration"
        />
        <NtsButton
          text="Xóa"
          variant="danger"
          :disabled="!vm.selectedItem.value"
          @click="vm.onDelete"
        />
      </div>
    </template>

    <!-- CONTENT: Master-Detail Layout -->
    <AppMasterDetailLayout :master-width="400">
      <!-- MASTER: Grid Table -->
      <template #master>
        <NtsGrid
          :columns="vm.columns"
          :data-source="vm.displayItems"
          :primary-key="'id'"
          v-model:selected="vm.selectedItem"
          @row-click="vm.onRowClick"
        />
      </template>

      <!-- DETAIL: Form -->
      <AppFormLayout v-if="vm.selectedItem.value">
        <!-- Combined field (Mã NH + Code) -->
        <div class="uk-app-field">
          <NtsFormLabel text="Mã" required/>
          <div class="uk-app-value-cell">
            <NtsComboBox
              v-model="vm.form.code"
              :options="[{value: 'ABC', label: 'ABC'}, {value: 'DEF', label: 'DEF'}]"
              width="120"
              null-text="Chọn..."
            />
            <NtsTextEditor
              v-model="vm.form.code"
              width="80"
            />
          </div>
        </div>

        <!-- Field bình thường -->
        <div class="uk-app-field">
          <NtsFormLabel text="Tên" required/>
          <NtsTextEditor
            v-model="vm.form.name"
            width="300"
          />
        </div>

        <!-- Field với link button -->
        <div class="uk-app-field">
          <div class="uk-app-label-row">
            <NtsFormLabel text="Loại"/>
            <NtsButtonLink
              text="Thêm mới"
              @click="openLoaiDialog"
            />
          </div>
          <NtsComboBox
            v-model="vm.form.status"
            :options="vm.statusOptions"
            width="200"
          />
        </div>

        <!-- Multiline -->
        <div class="uk-app-field">
          <NtsFormLabel text="Mô tả"/>
          <NtsMultilineEditor
            v-model="vm.form.name"
            :rows="3"
          />
        </div>

        <!-- ACTIONS -->
        <template #actions>
          <NtsButton text="Quay lại" @click="vm.onGoBack"/>
          <NtsButton text="Lưu" variant="primary" @click="vm.onSave"/>
        </template>
      </AppFormLayout>
    </AppMasterDetailLayout>
  </ScreenLayout>
</template>

<script setup lang="ts">
// VM binding
const vm = new SETTemplateVM();
</script>
