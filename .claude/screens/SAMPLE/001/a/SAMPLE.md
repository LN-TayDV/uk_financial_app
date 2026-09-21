# SAMPLE-001 — Danh sách Tài khoản Ngân hàng

## 1. Mục đích

Màn hình quản lý danh sách tài khoản ngân hàng — xem, thêm, sửa, xóa tài khoản.

## 2. UK Design Pattern

### Layout: app-master-detail-layout
- **Header**: Screen title + filter toolbar
- **Master**: Danh sách tài khoản (grid)
- **Detail**: Chi tiết tài khoản đã chọn

### Component Mapping

| JSF | Vue | Usage |
|-----|-----|-------|
| `ntsGridList` | `NtsGridList` | Danh sách master |
| `ntsButton` | `nts-button` | Actions |
| `ntsFormLabel` | `nts-form-label` | Labels |
| `ntsTextEditor` | `nts-text-editor` | Text inputs |
| `ntsComboBox` | `nts-combo-box` | Dropdowns |

### Zone Convention (LAW.md)

```
┌─ functions-area ─────────────────────────────────────────────────────────────┐
│ [__filters]                    [__actions]                                    │
│   Bank filter │ Status        [+ Thêm] [Sửa] [Xóa]                        │
├──────────────────────────────────────────────────────────────────────────────┤
│ Master-Detail Layout                                                          │
│ ┌─ Master (40%) ──────────┐ ┌─ Detail (60%) ──────────────────────────┐  │
│ │ Grid: Account list      │ │ Chi tiết tài khoản                     │  │
│ │ • VCB-001 VietinBank    │ │                                        │  │
│ │ • VCB-002 Vietcombank   │ │ [Form fields]                          │  │
│ │ • ACB-001 ACB          │ │                                        │  │
│ └──────────────────────────┘ └────────────────────────────────────────┘  │
└──────────────────────────────────────────────────────────────────────────────┘
```

## 3. Screen Structure

### index.vue

```vue
<template>
  <ScreenLayout>
    <!-- Top Toolbar -->
    <ui-function-bar position="top">
      <template #toolbar>
        <div class="sample-001-a-toolbar">
          <div class="__filters">
            <nts-combo-box
              v-model="filterBank"
              :items="bankOptions"
              :width="'200px'"
            />
            <nts-combo-box
              v-model="filterStatus"
              :items="statusOptions"
              :width="'150px'"
            />
          </div>
          <div class="__actions">
            <nts-button variant="primary" @click="openAddDialog">
              <span class="label">+ Thêm</span>
            </nts-button>
            <nts-button @click="editAccount">
              <span class="label">Sửa</span>
            </nts-button>
            <nts-button variant="danger" @click="confirmDelete">
              <span class="label">Xóa</span>
            </nts-button>
          </div>
        </div>
      </template>
    </ui-function-bar>

    <!-- Content -->
    <app-master-detail-layout>
      <!-- Master: Grid -->
      <template #master>
        <div class="master-panel">
          <nts-grid-list
            :data-source="accounts"
            :columns="columns"
            :primary-key="'accountId'"
            :selectable="true"
            v-model:selected="selectedAccount"
            @row-click="onRowClick"
          />
        </div>
      </template>

      <!-- Detail: Form -->
      <template #detail>
        <app-form-layout v-if="selectedAccount">
          <div class="detail-form">
            <div class="uk-criteria-row">
              <div class="uk-criteria-box">
                <nts-form-label
                  text="Mã tài khoản"
                  required
                />
                <nts-text-editor
                  v-model="selectedAccount.accountCode"
                  :disabled="!isEditing"
                  :width="'200px'"
                />
              </div>
              <div class="uk-criteria-box">
                <nts-form-label text="Tên ngân hàng" required />
                <nts-combo-box
                  v-model="selectedAccount.bankId"
                  :items="bankOptions"
                  :disabled="!isEditing"
                  :width="'250px'"
                />
              </div>
            </div>
            <div class="uk-criteria-row">
              <div class="uk-criteria-box">
                <nts-form-label text="Số tài khoản" required />
                <nts-text-editor
                  v-model="selectedAccount.accountNumber"
                  :disabled="!isEditing"
                  :width="'250px'"
                />
              </div>
              <div class="uk-criteria-box">
                <nts-form-label text="Loại tài khoản" />
                <nts-combo-box
                  v-model="selectedAccount.accountType"
                  :items="accountTypeOptions"
                  :disabled="!isEditing"
                  :width="'180px'"
                />
              </div>
            </div>
            <div class="uk-criteria-row">
              <div class="uk-criteria-box">
                <nts-form-label text="Số dư hiện tại" />
                <nts-number-editor
                  v-model="selectedAccount.balance"
                  :disabled="true"
                  :width="'200px'"
                  :symbol="'₫'"
                />
              </div>
              <div class="uk-criteria-box">
                <nts-form-label text="Trạng thái" />
                <nts-combo-box
                  v-model="selectedAccount.status"
                  :items="statusOptions"
                  :disabled="!isEditing"
                  :width="'150px'"
                />
              </div>
            </div>
          </div>

          <!-- Actions slot -->
          <template #actions>
            <nts-button-link class="goback" @click="goBack">
              Quay lại
            </nts-button-link>
            <nts-button variant="primary" @click="saveAccount">
              Lưu
            </nts-button>
          </template>
        </app-form-layout>
      </template>
    </app-master-detail-layout>
  </ScreenLayout>
</template>
```

### Style (sample001.a.style.css)

```scss
// Zone separation: filters vs actions
.sample-001-a-toolbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  width: 100%;
  padding: 8px 16px;
  border-bottom: 1px solid var(--uk-app-border-subtle, #e8e8e8);
}

.__filters {
  display: flex;
  gap: var(--uk-app-gap, 16px);
  align-items: center;
}

.__actions {
  display: flex;
  gap: 8px;
  margin-left: auto;

  // Visual divider between filter and action zones
  &::before {
    content: '';
    position: absolute;
    left: 0;
    top: 50%;
    transform: translateY(-50%);
    height: 24px;
    width: 1px;
    background: var(--uk-app-border-subtle, #e8e8e8);
  }
}

// Master panel
.master-panel {
  height: 100%;
  overflow: auto;
}

// Detail form - B2 criteria layout
.detail-form {
  padding: var(--uk-app-gap, 16px);
}

// B2 criteria row
.uk-criteria-row {
  display: flex;
  gap: var(--uk-app-gap, 16px);
  margin-bottom: var(--uk-app-gap, 16px);
}

// B2 criteria box - label above control
.uk-criteria-box {
  display: flex;
  flex-direction: column;
  gap: 4px;

  // Width per LAW.md: fit-content or specific
  nts-text-editor,
  nts-combo-box,
  nts-number-editor {
    width: fit-content;
  }
}

// Gap rule: 4px ONLY inside field, 16px between siblings
.uk-app-field {
  gap: 4px;
}
```

## 4. Business Logic (vm.ts)

```typescript
// sample001.a.vm.ts
import { ScreenModel, defineScreenRegistration } from 'uk.ui.composition';
import { ref, computed } from 'vue';
import { NtsGridListColumn } from 'nts.grid.list';
import { useScreenModal } from 'screen.modal';

defineScreenRegistration({
  path: '/view/sample/001/a/',
  layout: { screenTitle: 'Danh sách Tài khoản Ngân hàng' }
});

interface BankAccount {
  accountId: string;
  accountCode: string;
  bankId: string;
  bankName: string;
  accountNumber: string;
  accountType: string;
  balance: number;
  status: string;
}

export class Sample001VM extends ScreenModel {
  // Filter state
  filterBank = ref<string>('');
  filterStatus = ref<string>('');
  isEditing = ref(false);

  // Data
  accounts = ref<BankAccount[]>([]);
  selectedAccount = ref<BankAccount | null>(null);

  // Options
  bankOptions = [
    { code: 'VCB', name: 'Vietcombank' },
    { code: 'VTB', name: 'VietinBank' },
    { code: 'ACB', name: 'ACB' },
    { code: 'BIDV', name: 'BIDV' }
  ];

  statusOptions = [
    { code: 'ACTIVE', name: 'Hoạt động' },
    { code: 'INACTIVE', name: 'Không hoạt động' },
    { code: 'BLOCKED', name: 'Bị khóa' }
  ];

  accountTypeOptions = [
    { code: 'CHECKING', name: 'Tài khoản thanh toán' },
    { code: 'SAVINGS', name: 'Tài khoản tiết kiệm' },
    { code: 'TERM', name: 'Tiền gửi có kỳ hạn' }
  ];

  // Grid columns
  columns: NtsGridListColumn[] = [
    { header: 'Mã TK', key: 'accountCode', width: 120 },
    { header: 'Ngân hàng', key: 'bankName', width: 150 },
    { header: 'Số TK', key: 'accountNumber', width: 200 },
    { header: 'Số dư', key: 'balance', width: 150, format: 'currency' },
    { header: 'Trạng thái', key: 'statusName', width: 120 }
  ];

  // Computed
  filteredAccounts = computed(() => {
    return this.accounts.value.filter(acc => {
      const matchBank = !this.filterBank.value || acc.bankId === this.filterBank.value;
      const matchStatus = !this.filterStatus.value || acc.status === this.filterStatus.value;
      return matchBank && matchStatus;
    });
  });

  // Actions
  onRowClick(account: BankAccount) {
    this.selectedAccount.value = { ...account };
    this.isEditing.value = false;
  }

  async openAddDialog() {
    const result = await ntsModal('/view/sample/001/b/', {}, { width: 600 });
    if (result.saved) {
      await this.loadAccounts();
    }
  }

  editAccount() {
    this.isEditing.value = true;
  }

  async saveAccount() {
    if (!this.selectedAccount.value) return;

    await screenLoading.show();
    try {
      await this.$ajax.post('/api/accounts', this.selectedAccount.value);
      await this.loadAccounts();
      this.isEditing.value = false;
      screenDialogService.info({ messageId: 'MSG-001' });
    } finally {
      screenLoading.hide();
    }
  }

  async confirmDelete() {
    if (!this.selectedAccount.value) return;

    const confirmed = await screenDialogService.confirm({
      messageId: 'MSG-005',
      messageParams: { accountCode: this.selectedAccount.value.accountCode }
    });

    if (confirmed) {
      await screenLoading.show();
      try {
        await this.$ajax.delete(`/api/accounts/${this.selectedAccount.value.accountId}`);
        await this.loadAccounts();
        this.selectedAccount.value = null;
        screenDialogService.info({ messageId: 'MSG-002' });
      } finally {
        screenLoading.hide();
      }
    }
  }

  goBack() {
    this.selectedAccount.value = null;
    this.isEditing.value = false;
  }

  async loadAccounts() {
    const data = await this.$ajax.get<BankAccount[]>('/api/accounts');
    this.accounts.value = data;
  }

  mounted() {
    this.loadAccounts();
  }
}
```

## 5. UK Convention Checklist

| Rule | Status |
|------|--------|
| Shell: `ScreenLayout` | ✅ |
| Toolbar: `ui-function-bar` | ✅ |
| Filters/Actions separation | ✅ |
| Content: `app-master-detail-layout` | ✅ |
| Forms: `nts-form-label` + `nts-*-editor` | ✅ |
| Buttons: `variant="primary"` for save | ✅ |
| Gap: `var(--uk-app-gap)` = 16px | ✅ |
| Detail panel: `app-form-layout` | ✅ |
| Actions: `#actions` slot | ✅ |
| Modal: `ntsModal()` | ✅ |
| Loading: `screenLoading.show()/hide()` | ✅ |
| Messages: `screenDialogService` | ✅ |
