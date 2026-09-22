# 📚 UK VUE PATTERNS GUIDE

## Tổng quan

Thư viện UK Vue Components nằm ở `uk.vue/src/main/webapp/`:

```
uk.vue/src/main/webapp/
├── screen-runtime/src/     # Layout shells
│   └── layout/
│       ├── ScreenLayout.vue          # Shell màn hình
│       ├── AppMasterDetailLayout.vue # Master-Detail
│       ├── AppFormLayout.vue        # Form layout
│       ├── AppInquiryLayout.vue     # Inquiry/Search
│       ├── AppDashboardLayout.vue    # Dashboard
│       ├── AppPairLayout.vue        # Table‖Chart
│       ├── AppTabbedDetailLayout.vue # Tabbed detail
│       └── AppWorkspaceLayout.vue   # Workspace (sidebar + main)
│
└── vue-ui/src/vue/
    ├── controls/
    │   ├── buttons/
    │   │   ├── NtsButton.vue        # Nút chính
    │   │   ├── NtsButtonLink.vue    # Link button
    │   │   └── NtsButtonFunctional.vue
    │   └── forms/
    │       ├── NtsFormLabel.vue     # Label
    │       ├── NtsComboBox.vue       # Dropdown
    │       ├── NtsTextEditor.vue     # Text input
    │       ├── NtsNumberEditor.vue   # Number input
    │       ├── NtsCheckbox.vue       # Checkbox
    │       ├── NtsDatePicker.vue     # Date picker
    │       └── NtsMultilineEditor.vue # Textarea
    └── grid/
        └── NtsGrid.vue              # Grid/Table
```

---

## Pattern 1: SET (Settings / CRUD)

### Mục đích
Màn quản lý danh sách + chi tiết (giống màn SAMPLE-001)

### UK Components
```
ScreenLayout
  └── AppMasterDetailLayout (master-width="400")
       ├── slot: master → NtsGrid
       └── slot: default → AppFormLayout
            ├── slot: default → Form fields
            │    ├── NtsFormLabel
            │    ├── NtsComboBox (combined field)
            │    └── NtsButtonLink (link action)
            └── slot: actions → NtsButton[]
```

### Ví dụ Vue Code
```vue
<ScreenLayout>
  <template #toolbar>
    <NtsButton text="+ Tạo mới" variant="primary" @click="create"/>
    <NtsButton text="Đăng ký" @click="openRegistration"/>
    <NtsButton text="Xóa" variant="danger" @click="confirmDelete"/>
  </template>

  <AppMasterDetailLayout :master-width="400">
    <!-- MASTER: Table -->
    <template #master>
      <NtsGrid
        :columns="columns"
        :data-source="items"
        :primary-key="'id'"
        v-model:selected="selectedItem"
        @row-click="onRowClick"
      />
    </template>

    <!-- DETAIL: Form -->
    <AppFormLayout>
      <!-- Combined field (Mã NH + Code) -->
      <div class="uk-app-field">
        <NtsFormLabel text="Mã tài khoản" required/>
        <div class="uk-app-value-cell">
          <NtsComboBox v-model="form.bankCode" :options="bankOptions" width="150"/>
          <NtsTextEditor v-model="form.code" width="100"/>
        </div>
      </div>

      <!-- Field với link button -->
      <div class="uk-app-field">
        <div class="uk-app-label-row">
          <NtsFormLabel text="Loại tài khoản"/>
          <NtsButtonLink text="Thêm mới" @click="openLoaiTKDialog"/>
        </div>
        <NtsComboBox v-model="form.loaiTK" :options="loaiOptions"/>
      </div>

      <!-- Actions -->
      <template #actions>
        <NtsButton text="Quay lại" @click="goBack"/>
        <NtsButton text="Lưu" variant="primary" @click="save"/>
      </template>
    </AppFormLayout>
  </AppMasterDetailLayout>
</ScreenLayout>
```

---

## Pattern 2: MODAL (Popup)

### Mục đích
Popup confirm, quick edit, dialog

### UK Components
```
ScreenDialog (service)
  └── ScreenDialogFooter
       ├── NtsButton (Cancel)
       └── NtsButton (Confirm)
```

### Ví dụ Vue Code
```typescript
// Mở modal
import { screenDialogService } from 'screen.dialog';

async function confirmDelete(item: Item) {
  const result = await screenDialogService.open({
    title: 'Xác nhận xóa',
    message: `Bạn có chắc muốn xóa "${item.name}"?`,
    footer: {
      cancel: { text: 'Hủy' },
      confirm: { text: 'Xóa', variant: 'danger' }
    }
  });
  
  if (result === 'confirm') {
    await deleteItem(item.id);
  }
}
```

---

## Pattern 3: TAB (Multi-aspect)

### Mục đích
Một đối tượng có nhiều khía cạnh (Thông tin, Giao dịch, Lịch sử)

### UK Components
```
AppTabbedDetailLayout
  ├── header (title, subtitle)
  ├── NtsTabPanel (tabs)
  │    └── Tab content components
  └── actions
```

### Ví dụ Vue Code
```vue
<AppTabbedDetailLayout title="Tài khoản: VCB-001">
  <template #header>
    <div class="detail-header">
      <h2>{{ account.accountCode }}</h2>
      <span class="status-badge">{{ account.status }}</span>
    </div>
  </template>

  <NtsTabPanel v-model="activeTab" :data-source="tabs"/>

  <!-- Tab 1: Thông tin -->
  <div v-if="activeTab === 'info'">
    <NtsFormLabel text="Mã"/>
    <NtsTextEditor v-model="account.code"/>
    ...
  </div>

  <!-- Tab 2: Giao dịch -->
  <div v-if="activeTab === 'transactions'">
    <NtsGrid :columns="txColumns" :data-source="transactions"/>
  </div>

  <template #actions>
    <NtsButton text="Sửa" @click="edit"/>
    <NtsButton text="Xóa" variant="danger" @click="delete"/>
  </template>
</AppTabbedDetailLayout>
```

---

## Pattern 4: WIZARD (Multi-step)

### Mục đích
Quy trình nhiều bước (Setup, Configure, Confirm)

### UK Components
```
ScreenLayout
  └── Custom wizard implementation
       ├── Step indicator (custom CSS)
       ├── Step content (AppFormLayout)
       └── Footer navigation (NtsButton[])
```

### Ví dụ Vue Code
```vue
<ScreenLayout>
  <!-- Step Indicator -->
  <div class="wizard-steps">
    <div 
      v-for="(step, index) in steps" 
      :key="step.id"
      :class="{ active: currentStep === index, completed: currentStep > index }"
    >
      <span class="step-number">{{ index + 1 }}</span>
      <span class="step-label">{{ step.label }}</span>
    </div>
  </div>

  <!-- Step Content -->
  <AppFormLayout v-if="currentStep === 0">
    <!-- Step 1 fields -->
  </AppFormLayout>
  
  <AppFormLayout v-else-if="currentStep === 1">
    <!-- Step 2 fields -->
  </AppFormLayout>

  <!-- Footer -->
  <template #footer>
    <NtsButton text="Hủy" @click="cancel"/>
    <NtsButton v-if="currentStep > 0" text="← Quay lại" @click="prevStep"/>
    <NtsButton 
      :text="currentStep === lastStep ? 'Hoàn tất' : 'Tiếp tục →'" 
      variant="primary" 
      @click="nextStep"
    />
  </template>
</ScreenLayout>
```

---

## Pattern 5: INQUIRY (Search/Filter)

### Mục đích
Tra cứu với filter + results table

### UK Components
```
AppInquiryLayout
  ├── criteria (collapsible)
  │    ├── NtsFormLabel + NtsComboBox (filters)
  │    └── NtsButton (Search)
  └── results
       ├── NtsGrid
       └── Pagination (custom)
```

### Ví dụ Vue Code
```vue
<AppInquiryLayout criteria-title="Điều kiện tìm kiếm">
  <!-- Criteria Panel -->
  <template #criteria>
    <div class="uk-criteria">
      <NtsFormLabel text="Từ ngày"/>
      <NtsDatePicker v-model="filter.fromDate"/>
      
      <NtsFormLabel text="Đến ngày"/>
      <NtsDatePicker v-model="filter.toDate"/>
      
      <NtsFormLabel text="Loại"/>
      <NtsComboBox v-model="filter.type" :options="typeOptions"/>
    </div>
  </template>

  <template #criteria-actions>
    <NtsButton text="Tìm kiếm" variant="primary" @click="search"/>
    <NtsButton text="Export" @click="exportData"/>
  </template>

  <!-- Results -->
  <template #results>
    <NtsGrid
      :columns="columns"
      :data-source="results"
      :show-index="true"
      :virtual-scroll="true"
    />
    
    <!-- Pagination -->
    <div class="pagination">
      <span>Tổng: {{ totalRecords }} bản ghi</span>
      <NtsButton text="«" @click="firstPage"/>
      <NtsButton text="‹" @click="prevPage"/>
      <span>Trang {{ currentPage }}/{{ totalPages }}</span>
      <NtsButton text="›" @click="nextPage"/>
      <NtsButton text="»" @click="lastPage"/>
    </div>
  </template>
</AppInquiryLayout>
```

---

## Pattern 6: DASHBOARD (KPIs)

### Mục đích
Tổng quan với KPIs, charts, summary

### UK Components
```
AppDashboardLayout (columns, gap)
  ├── header
  ├── AppMetricCard[] (KPI tiles)
  ├── NtsChart[] (charts)
  └── NtsGrid (summary table)
```

### Ví dụ Vue Code
```vue
<AppDashboardLayout :columns="4" :gap="16">
  <template #header>
    <h1>Báo cáo tổng quan</h1>
  </template>

  <!-- KPI Tiles -->
  <AppMetricCard
    label="Tổng tài sản"
    :value="formatCurrency(totalAsset)"
    :change="assetChange"
    trend="up"
  />
  <AppMetricCard
    label="Doanh thu tháng"
    :value="formatCurrency(monthlyRevenue)"
    :change="revenueChange"
    trend="up"
  />
  <AppMetricCard
    label="Chi phí"
    :value="formatCurrency(expense)"
    :change="expenseChange"
    trend="down"
  />
  <AppMetricCard
    label="Lợi nhuận"
    :value="formatCurrency(profit)"
    :change="profitChange"
    trend="up"
  />

  <!-- Charts -->
  <div class="chart-card" style="grid-column: span 2;">
    <h3>Doanh thu theo tháng</h3>
    <NtsChart type="bar" :data="revenueChartData"/>
  </div>
  
  <div class="chart-card" style="grid-column: span 2;">
    <h3>Tỷ lệ chi phí</h3>
    <NtsChart type="pie" :data="expenseChartData"/>
  </div>

  <!-- Summary Table -->
  <div style="grid-column: span 4;">
    <h3>Giao dịch gần đây</h3>
    <NtsGrid :columns="txColumns" :data-source="recentTransactions"/>
  </div>
</AppDashboardLayout>
```

---

## Pattern 7: PAIR (Table‖Chart)

### Mục đích
Bảng + Biểu đồ song song

### UK Components
```
AppPairLayout
  ├── slot: primary → NtsGrid
  └── slot: secondary → NtsChart + controls
```

### Ví dụ Vue Code
```vue
<AppPairLayout :stack-below="960">
  <!-- Table Panel -->
  <template #primary>
    <NtsGrid
      :columns="columns"
      :data-source="data"
      v-model:selected="selectedRow"
      @row-click="onRowClick"
    />
  </template>

  <!-- Chart Panel -->
  <template #secondary>
    <div class="chart-controls">
      <NtsButton 
        v-for="type in chartTypes" 
        :key="type"
        :text="type"
        :variant="currentChartType === type ? 'primary' : 'default'"
        @click="currentChartType = type"
      />
    </div>
    
    <NtsChart 
      :type="currentChartType" 
      :data="chartData"
    />
  </template>
</AppPairLayout>
```

---

## Component Mapping Quick Reference

### Buttons
| Component | Props | Usage |
|-----------|-------|-------|
| `NtsButton` | `variant` (primary/danger/default), `text`, `size` | Nút hành động |
| `NtsButtonLink` | `text` | Link trong form |

### Form Controls
| Component | Props | Usage |
|-----------|-------|-------|
| `NtsFormLabel` | `text`, `required`, `constraint` | Label cho field |
| `NtsComboBox` | `modelValue`, `options`, `width`, `null-text` | Dropdown |
| `NtsTextEditor` | `modelValue`, `width`, `enable` | Text input |
| `NtsNumberEditor` | `modelValue`, `width`, `symbol` | Number input |
| `NtsDatePicker` | `modelValue`, `format` | Date input |
| `NtsCheckbox` | `modelValue`, `text` | Checkbox |
| `NtsMultilineEditor` | `modelValue`, `rows` | Textarea |

### Layouts
| Component | Slots | Usage |
|-----------|-------|-------|
| `ScreenLayout` | `#toolbar`, `#default`, `#footer` | Shell màn hình |
| `AppMasterDetailLayout` | `#master`, `#master-header`, `#default`, `#detail-header` | Master-Detail |
| `AppFormLayout` | `#aside`, `#default`, `#actions` | Form page |
| `AppInquiryLayout` | `#criteria`, `#criteria-actions`, `#results-header`, `#results` | Inquiry/Search |
| `AppDashboardLayout` | `#header`, `#default`, `#footer` | Dashboard |
| `AppPairLayout` | `#primary`, `#secondary` | Table‖Chart |
| `AppTabbedDetailLayout` | `#header`, `#tabs`, `#actions`, `#default` | Tabbed detail |
| `AppWorkspaceLayout` | `#sidebar`, `#default`, `#footer` | Workspace (sidebar) |

### Grid
| Component | Props | Usage |
|-----------|-------|-------|
| `NtsGrid` | `columns`, `dataSource`, `primaryKey`, `selected`, `showIndex`, `virtualScroll` | Data grid |

---

## CSS Classes (UK App Token)

```scss
// Shell
.uk-app-screen-body { }        // Content area
.uk-app-shell-grid { }         // Grid layout

// Form
.uk-app-field { }             // Field container
.uk-app-value-cell { }        // Value/input wrapper
.uk-app-label-row { }         // Label + action row

// B2 Criteria (label trái, control phải)
.uk-criteria { display: flex; gap: 16px; }
.uk-criteria-box { 
  display: flex; 
  flex-direction: column; 
  gap: 4px;
  
  nts-*-editor { display: contents; }
}

// Gap
--uk-app-gap: 15px;           // Gap between siblings
--uk-app-gap-sm: 12px;        // Smaller gap

// Buttons
.proceed { }                  // Primary (green)
.danger { }                  // Danger (red)
.transparent { }              // Transparent
```

---

## i18n / Localization

```typescript
// Label text - dùng viLocale hoặc i18n từ BE
import { viLocale } from '@/locale/vi';

<NtsFormLabel :text="viLocale.common.ok"/>
<NtsFormLabel :text="'Mã tài khoản'" required/>

// Button text
<NtsButton :text="viLocale.button.save"/>
<NtsButton text="+ Tạo mới"/>
```

---

## Common Patterns

### Combined Field (Mã NH + Code)
```vue
<div class="uk-app-field">
  <NtsFormLabel text="Mã tài khoản" required/>
  <div class="uk-app-value-cell">
    <NtsComboBox v-model="bankCode" :options="bankOptions" width="150"/>
    <NtsTextEditor v-model="accountCode" width="100"/>
  </div>
</div>
```

### Field với Link Button
```vue
<div class="uk-app-field">
  <div class="uk-app-label-row">
    <NtsFormLabel text="Loại tài khoản"/>
    <NtsButtonLink text="Thêm mới" @click="openDialog"/>
  </div>
  <NtsComboBox v-model="loaiTK" :options="loaiOptions"/>
</div>
```

### Auto-fill khi chọn ComboBox
```typescript
// Trong VM
const bankOptions = [
  { value: 'VCB', label: 'Vietcombank' },
  { value: 'VTB', label: 'VietinBank' },
];

watch(() => this.form.bankCode, (newCode) => {
  const bank = this.bankOptions.find(b => b.value === newCode);
  if (bank) {
    this.form.bankName = bank.label;
  }
});
```
