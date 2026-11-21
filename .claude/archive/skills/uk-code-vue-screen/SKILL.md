---
name: uk-code-vue-screen
description: >-
  Vue/TS scaffolding từ SPEC.md + body files đã approved (uk-design) + domain code
  (uk-code-vue-domain). Tạo view/{CTX}/{NNN}/{variant}/index.vue + Pinia store +
  controller + service binding. KHÔNG sửa domain layer, KHÔNG sửa SPEC.md, KHÔNG
  sửa i18n bundle. Phải chạy SAU khi uk-design SPEC đã PASS uk-review. Dùng cho
  /fn-code-html, khi bắt đầu implement màn từ mock đã approved. (Renamed from
  uk-code-vue-screen in Batch 4 of the Phase I skill-restructuring plan.)

version: 1.1
domain: SHARED
status: ACTIVE
inputs: [approved SPEC.md + body files, domain code from uk-code-vue-domain, PASS audit report]
outputs: ["Vue 3.4 + TypeScript scaffolding at view/{CTX}/{NNN}/{variant}/index.vue, Pinia store, controller, service binding"]
depends_on: [uk-design, uk-code-vue-domain, uk-review]
---

# uk-code-vue-screen — Vue/TS Scaffolding

## 1. PURPOSE

`uk-code-vue-screen` scaffolding **UI layer** (Vue component, store, controller, service
binding) từ artifact đã chốt bởi `uk-design` (HTML mock) + `uk-code-vue-domain`
(domain code).

Mục tiêu: **HTML mock chạy được trong Vue, với state management + service call + A11y.**

```
HTML mock (uk-design, approved)
  + domain code (uk-code-vue-domain, complete)
  + i18n bundle (uk-code-i18n, complete)
  ────────────────────────────────────────
  ↓
Vue/TS UI layer
  - view/{screen}.vue (root)
  - view/{screen}/components/* (sub-components)
  - store/{screen}.store.ts (state management)
  - controller/{screen}.controller.ts (event handling)
  - service binding (via DI/inject)
  - i18n binding (via useI18n)
```

### Nguyên tắc cốt lõi

> **HTML mock = blueprint cho Vue. Mỗi element trong mock = 1 element trong Vue.**

Component split rule:
- 1 file = 1 visual region (header, form, button bar, table, modal)
- KHÔNG file có >300 lines (chia nhỏ nếu lớn)
- Mỗi file có `<script setup lang="ts">` + `<template>` + `<style scoped>`

---

## 2. SCOPE

| Thuộc skill này | Phối hợp |
|---|---|
| Vue component (.vue) | `uk-design` (HTML mock structure) |
| Vuex/Pinia store | `uk-code-vue-domain` (service) + `uk-code-vue-screen` (UI state) |
| Controller / event handler | `uk-design` (interaction) + `uk-code-vue-screen` |
| Service binding (inject) | `uk-code-vue-domain` (service interface) |
| i18n binding (useI18n) | `uk-code-i18n` (key bundle) |
| CSS module / scoped | `uk-design` (token usage) |
| Router / navigation | `uk-design` (screen link) |
| **HTML mock** | `uk-design` (KHÔNG sửa ở đây) |
| **Domain code** | `uk-code-vue-domain` (KHÔNG sửa ở đây) |
| **i18n bundle** | `uk-code-i18n` (KHÔNG sửa ở đây) |

`uk-code-vue-screen` KHÔNG:
- Sửa domain layer (phải quay lại uk-code-vue-domain)
- Sửa HTML mock (phải quay lại uk-design)
- Thêm/sửa i18n (phải quay lại uk-code-i18n)
- Thêm business rule mới (phải quay lại uk-business)

---

## 3. PRECEDENCE

```
USER MESSAGE
  ↓
.claude/LAW.md
  ↓
uk-design/SKILL.md         ← HTML mock structure (authoritative)
uk-business/SKILL.md       ← domain meaning
uk-code-vue-domain/SKILL.md    ← domain code
uk-code-i18n/SKILL.md      ← i18n keys
  ↓
uk-code-vue-screen/SKILL.md      ← this file
  ↓
uk-review/SKILL.md         ← audit
  ↓
archive
```

### Authority matrix

| Ai quyết | Scope |
|---|---|
| `uk-design` | HTML mock structure, component catalog, interaction pattern |
| `uk-business` | Domain meaning, DTO contract |
| `uk-code-vue-domain` | Service interface, repository pattern |
| `uk-code-vue-screen` | Vue component code, store, controller, binding |
| `uk-code-i18n` | i18n bundle, key ordering |
| `uk-review` | Audit tất cả |

`uk-code-vue-screen` KHÔNG tự ý:
- Đổi HTML mock structure
- Đổi service signature
- Đổi i18n key
- Thêm feature không có trong mock

---

## 4. DESIGN PRINCIPLE

### 4.1 Component = visual region

HTML mock có các region: header, function bar, criteria, KPI, table, modal. Mỗi region = 1 Vue component (hoặc sub-component nếu lớn).

```vue
<!-- view/ACC/005/DescriptionCodeMaster.vue (root) -->
<template>
  <div class="acc-005">
    <PageHeader :title="title" />
    <FunctionBar :actions="actions" @action="onAction" />
    <MasterDetail>
      <CodeTable :items="items" @select="onSelect" />
      <RegisterForm :item="selected" @save="onSave" />
    </MasterDetail>
  </div>
</template>
```

### 4.2 Container vs component

| Layer | File |
|---|---|
| Container (data, store, controller) | `view/.../index.vue` hoặc `View{...}Container.vue` |
| Presentational (props, emit) | `view/.../components/{Name}.vue` |

Container gọi service, manage state. Presentational chỉ nhận props + emit.

### 4.3 Use composables

Logic reuse → composable (`useXxx`), không mixin.

```typescript
// composables/useDescriptionCodeList.ts
export function useDescriptionCodeList() {
  const items = ref<DescriptionCode[]>([]);
  const loading = ref(false);
  const error = ref<Error | null>(null);

  const search = async (query: DescriptionCodeListQuery) => {
    loading.value = true;
    error.value = null;
    try {
      const result = await descriptionCodeService.list(query);
      items.value = result.items;
    } catch (e) {
      error.value = e as Error;
    } finally {
      loading.value = false;
    }
  };

  return { items, loading, error, search };
}
```

### 4.4 Type-safe DTO binding

Mọi prop phải có type. Mọi emit phải có type.

```typescript
// table component
defineProps<{
  items: DescriptionCodeView[];
  selectedId: string | null;
  emptyMessage?: string;
}>();

const emit = defineEmits<{
  (e: 'select', code: string): void;
}>();
```

---

## 5. PIPELINE — 6 STEP

> **KHÔNG ĐƯỢC NHẢY BƯỚC.**

### Step 1: READ INPUT

Đọc 4 artifact:

- [ ] `{ctx-nnn}.html` — HTML mock (đã approved)
- [ ] `SPEC.md` — đầy đủ
- [ ] `domain/service/Service.ts` — service interface
- [ ] `domain/dto/*.ts` — DTO types
- [ ] `i18n/vi.json` + `en.json` — i18n keys

**Nếu thiếu → STOP, quay lại skill owner.**

### Step 2: COMPONENT TREE

Vẽ component tree từ HTML mock:

```
{index} (container)
├── PageHeader
├── FunctionBar
│   ├── ActionButton (Tạo mới)
│   ├── ActionButton (Đăng ký)
│   └── ActionButton (Xóa)
├── SearchBar
├── MasterDetail
│   ├── CodeTable
│   │   ├── EmptyState
│   │   └── CodeRow (v-for)
│   └── RegisterForm
│       ├── FormTitle
│       ├── FormActions [Lưu | Hủy]
│       ├── FormField (Mã)
│       ├── FormField (Tên mô tả)
│       ├── FormField (Danh mục)
│       ├── FormField (Trạng thái)
│       ├── FormTextarea (Mô tả)
│       ├── FormTextarea (Ghi chú)
│       └── MetaInfo
└── ConfirmModal (Delete/Confirm)
```

**Checklist:**
- [ ] Mỗi region trong mock = 1 component
- [ ] Container tách riêng presentational
- [ ] Component lớn (>300 lines) chia nhỏ
- [ ] Không có component "god" (làm tất cả)

### Step 3: STORE / COMPOSABLE

Quyết định state management:

| Quy mô | Approach |
|---|---|
| 1 màn, ít state | Composables (`useXxx`) |
| 1 màn, nhiều state share | Pinia store |
| Multi-màn share state | Pinia store |

```typescript
// stores/descriptionCode.store.ts
import { defineStore } from 'pinia';
import { ref, computed } from 'vue';
import { descriptionCodeService } from '@/domain/service/DescriptionCodeService';
import type { DescriptionCode, RegisterDescriptionCodeRequest } from '@/domain/dto/DescriptionCodeDTO';

export const useDescriptionCodeStore = defineStore('description-code', () => {
  // State
  const items = ref<DescriptionCode[]>([]);
  const selected = ref<DescriptionCode | null>(null);
  const loading = ref(false);
  const error = ref<Error | null>(null);
  const mode = ref<'idle' | 'view' | 'create'>('idle');

  // Computed
  const totalCount = computed(() => items.value.length);

  // Actions
  async function load(query: { search?: string } = {}) {
    loading.value = true;
    error.value = null;
    try {
      const result = await descriptionCodeService.list(query);
      items.value = result.items;
    } catch (e) {
      error.value = e as Error;
    } finally {
      loading.value = false;
    }
  }

  async function register(req: RegisterDescriptionCodeRequest) {
    loading.value = true;
    error.value = null;
    try {
      const result = await descriptionCodeService.register(req);
      items.value.push(result.data);
      selected.value = result.data;
      mode.value = 'view';
      return result;
    } catch (e) {
      error.value = e as Error;
      throw e;
    } finally {
      loading.value = false;
    }
  }

  async function update(code: string, req: Partial<RegisterDescriptionCodeRequest>) {
    // similar
  }

  async function remove(code: string) {
    // similar
  }

  return { items, selected, loading, error, mode, totalCount, load, register, update, remove };
});
```

**Checklist:**
- [ ] State shape match DTO/View Model
- [ ] Actions chỉ gọi service (no business logic in store)
- [ ] Loading + error state có
- [ ] Computed cho derived state
- [ ] Type-safe

### Step 4: VUE COMPONENTS

#### 4a. Root Container

```vue
<!-- view/ACC/005/DescriptionCodeMaster.vue -->
<script setup lang="ts">
import { onMounted } from 'vue';
import { useI18n } from 'vue-i18n';
import { useDescriptionCodeStore } from '@/stores/descriptionCode.store';
import { useDialogService } from '@/composables/useDialogService';
import PageHeader from './components/PageHeader.vue';
import FunctionBar from './components/FunctionBar.vue';
import MasterDetail from './components/MasterDetail.vue';
import CodeTable from './components/CodeTable.vue';
import RegisterForm from './components/RegisterForm.vue';
import ConfirmModal from './components/ConfirmModal.vue';
import type { DescriptionCode } from '@/domain/dto/DescriptionCodeDTO';

const { t } = useI18n();
const store = useDescriptionCodeStore();
const dialog = useDialogService();

// Actions config
const actions = computed(() => [
  { key: 'create', label: t('ACC005_12'), variant: 'default' },
  { key: 'save', label: t('ACC005_60'), variant: 'primary' },
  { key: 'delete', label: t('ACC005_31'), variant: 'danger', disabled: !store.selected || store.selected.usageCount > 0 },
]);

// Lifecycle
onMounted(() => store.load());

// Event handlers
async function onAction(key: string) {
  switch (key) {
    case 'create':
      store.mode = 'create';
      store.selected = null;
      break;
    case 'save':
      await store.save();
      break;
    case 'delete':
      await confirmDelete();
      break;
  }
}

function onSelect(code: DescriptionCode) {
  store.selected = code;
  store.mode = 'view';
}

async function confirmDelete() {
  if (!store.selected) return;
  const ok = await dialog.confirm({
    title: t('ACC005_50'),
    message: t('ACC005_49', { code: store.selected.code }),
    confirmLabel: t('ACC005_31'),
    danger: true,
  });
  if (ok) await store.remove(store.selected.code);
}
</script>

<template>
  <div class="acc-005">
    <PageHeader :title="t('ACC005_5')" />
    <FunctionBar :actions="actions" @action="onAction" />
    <MasterDetail>
      <CodeTable
        :items="store.items"
        :selected-id="store.selected?.code ?? null"
        :loading="store.loading"
        :error="store.error"
        @select="onSelect"
      />
      <RegisterForm
        :item="store.selected"
        :mode="store.mode"
        @save="(req) => store.save(req)"
      />
    </MasterDetail>
  </div>
</template>

<style scoped>
.acc-005 {
  max-width: var(--uk-app-container, 1400px);
  margin: 0 auto;
  padding: var(--uk-app-padding, 24px);
}
</style>
```

#### 4b. Presentational Component

```vue
<!-- view/ACC/005/components/CodeTable.vue -->
<script setup lang="ts">
import { useI18n } from 'vue-i18n';
import EmptyState from '@/components/shared/EmptyState.vue';
import SkeletonRow from '@/components/shared/SkeletonRow.vue';
import type { DescriptionCode } from '@/domain/dto/DescriptionCodeDTO';

const { t } = useI18n();

const props = defineProps<{
  items: DescriptionCode[];
  selectedId: string | null;
  loading: boolean;
  error: Error | null;
}>();

const emit = defineEmits<{
  (e: 'select', item: DescriptionCode): void;
}>();

function onRowClick(item: DescriptionCode) {
  emit('select', item);
}

function statusLabel(code: DescriptionCode): 'Đang dùng' | 'Ngưng dùng' {
  return code.isActive ? t('ACC005_ENUM_ACTIVE') : t('ACC005_ENUM_INACTIVE');
}
</script>

<template>
  <div class="code-table">
    <table role="grid" :aria-label="t('ACC005_TABLE_ARIA')">
      <thead>
        <tr>
          <th scope="col">{{ t('ACC005_13') }}</th>
          <th scope="col">{{ t('ACC005_14') }}</th>
          <th scope="col">{{ t('ACC005_17') }}</th>
        </tr>
      </thead>
      <tbody v-if="loading">
        <SkeletonRow v-for="i in 5" :key="i" :cols="3" />
      </tbody>
      <tbody v-else-if="error">
        <tr>
          <td colspan="3" class="error-cell">
            {{ error.message }}
            <button @click="$emit('retry')">{{ t('COMMON_RETRY') }}</button>
          </td>
        </tr>
      </tbody>
      <tbody v-else-if="items.length === 0">
        <EmptyState :message="t('ACC005_39')" :hint="t('ACC005_40')" />
      </tbody>
      <tbody v-else>
        <tr
          v-for="item in items"
          :key="item.code"
          :class="{ active: item.code === selectedId, inactive: !item.isActive }"
          :aria-selected="item.code === selectedId"
          @click="onRowClick(item)"
        >
          <td>{{ item.code }}</td>
          <td>{{ item.label }}</td>
          <td>
            <span :class="['badge', item.isActive ? 'badge--active' : 'badge--inactive']">
              {{ statusLabel(item) }}
            </span>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<style scoped>
.code-table table { width: 100%; border-collapse: collapse; }
.code-table th,
.code-table td { padding: 10px 16px; text-align: left; border-bottom: 1px solid var(--uk-app-border); }
.code-table thead th { background: var(--uk-app-surface-sunken); font-size: 11px; font-weight: 600; text-transform: uppercase; color: var(--uk-app-text-muted); letter-spacing: 0.03em; height: 40px; }
.code-table tbody td { height: 30px; }
.code-table tbody tr { cursor: pointer; transition: background 0.1s; }
.code-table tbody tr:hover { background: var(--uk-app-surface-sunken); }
.code-table tbody tr.active { background: var(--uk-app-primary-tint); }
.code-table tbody tr.inactive { opacity: 0.65; }
</style>
```

**Checklist:**
- [ ] `<script setup lang="ts">` dùng cho mọi file
- [ ] Props có type rõ (interface hoặc generic)
- [ ] Emits có type rõ
- [ ] `useI18n()` cho mọi text
- [ ] Token `var(--uk-app-*)` cho mọi style
- [ ] State machine (loading/error/empty/loaded) đầy đủ
- [ ] A11Y: role, aria-*, keyboard

### Step 5: SERVICE BINDING

Inject service vào Vue app:

```typescript
// main.ts
import { createApp } from 'vue';
import { createPinia } from 'pinia';
import { createI18n } from 'vue-i18n';
import { DescriptionCodeService } from '@/domain/service/DescriptionCodeService';
import { InMemoryDescriptionCodeRepository } from '@/domain/repository/impl/InMemoryDescriptionCodeRepository';
import { FakeEventBus } from '@/domain/event/impl/FakeEventBus';
import { SystemClock } from '@/domain/time/impl/SystemClock';
import vi from '@/i18n/vi.json';
import en from '@/i18n/en.json';
import App from './App.vue';

const repo = new InMemoryDescriptionCodeRepository(); // or HTTP impl
const bus = new FakeEventBus();
const clock = new SystemClock();
export const descriptionCodeService = new DescriptionCodeService(repo, bus, clock);

const i18n = createI18n({
  locale: 'vi',
  fallbackLocale: 'en',
  messages: { vi, en },
});

const app = createApp(App);
app.use(createPinia());
app.use(i18n);
app.mount('#app');
```

**Hoặc dùng DI container:**

```typescript
// di/Container.ts
import { container } from 'tsyringe';
import { DescriptionCodeRepository } from '@/domain/repository/DescriptionCodeRepository';
import { HttpDescriptionCodeRepository } from '@/domain/repository/impl/HttpDescriptionCodeRepository';
import { DescriptionCodeService } from '@/domain/service/DescriptionCodeService';

container.register('DescriptionCodeRepository', { useClass: HttpDescriptionCodeRepository });
container.register('DescriptionCodeService', { useClass: DescriptionCodeService });

export { container };
```

### Step 6: COMPONENT TEST

Mỗi component có test:

```typescript
// view/ACC/005/components/__test__/CodeTable.test.ts
import { mount } from '@vue/test-utils';
import { createI18n } from 'vue-i18n';
import CodeTable from '../CodeTable.vue';
import type { DescriptionCode } from '@/domain/dto/DescriptionCodeDTO';

const i18n = createI18n({
  locale: 'en',
  messages: {
    en: {
      ACC005_13: 'Code',
      ACC005_14: 'Name',
      ACC005_17: 'Status',
      ACC005_39: 'No items',
      ACC005_ENUM_ACTIVE: 'Active',
      ACC005_ENUM_INACTIVE: 'Inactive',
    },
  },
});

describe('CodeTable', () => {
  it('renders rows from items', () => {
    const items: DescriptionCode[] = [
      { code: '0001', label: 'Test', category: 'OPERATING', isActive: true, usageCount: 0, createdAt: '', updatedAt: '' },
    ];

    const wrapper = mount(CodeTable, {
      props: { items, selectedId: null, loading: false, error: null },
      global: { plugins: [i18n] },
    });

    expect(wrapper.text()).toContain('0001');
    expect(wrapper.text()).toContain('Test');
    expect(wrapper.text()).toContain('Active');
  });

  it('shows empty state when no items', () => {
    const wrapper = mount(CodeTable, {
      props: { items: [], selectedId: null, loading: false, error: null },
      global: { plugins: [i18n] },
    });

    expect(wrapper.text()).toContain('No items');
  });

  it('emits select when clicked', async () => {
    const items: DescriptionCode[] = [
      { code: '0001', label: 'Test', category: 'OPERATING', isActive: true, usageCount: 0, createdAt: '', updatedAt: '' },
    ];

    const wrapper = mount(CodeTable, {
      props: { items, selectedId: null, loading: false, error: null },
      global: { plugins: [i18n] },
    });

    await wrapper.find('tbody tr').trigger('click');
    expect(wrapper.emitted('select')?.[0]).toEqual([items[0]]);
  });
});
```

**Coverage:** component test ≥70% (ít hơn domain vì UI thường visual).

**GATE Pipeline:**

```
DONE khi:
  - Step 1 read đủ 4 artifact
  - Step 2 component tree rõ ràng
  - Step 3 store/composable xong
  - Step 4 components xong, đạt checklist
  - Step 5 service binding xong
  - Step 6 component test pass + coverage ≥70%
  AND
  - TypeScript check pass (vue-tsc --noEmit)
  - ESLint pass
  - KHÔNG có import thẳng vào domain (phải qua store)
  - KHÔNG có hardcode text (mọi text = useI18n)
  - KHÔNG có hex color trong CSS
```

---

## 6. DELIVERABLE — FOLDER STRUCTURE

```
view/ACC/005/
├── DescriptionCodeMaster.vue         (root container)
├── components/
│   ├── PageHeader.vue
│   ├── FunctionBar.vue
│   ├── ActionButton.vue
│   ├── SearchBar.vue
│   ├── MasterDetail.vue
│   ├── CodeTable.vue
│   ├── CodeRow.vue
│   ├── RegisterForm.vue
│   ├── FormField.vue
│   ├── FormTextarea.vue
│   ├── MetaInfo.vue
│   ├── ConfirmModal.vue
│   ├── EmptyState.vue
│   ├── SkeletonRow.vue
│   └── __test__/
│       ├── CodeTable.test.ts
│       ├── RegisterForm.test.ts
│       └── FunctionBar.test.ts
├── composables/
│   └── useDescriptionCodeMaster.ts
├── store/
│   └── descriptionCode.store.ts
└── index.ts (route registration)
```

**File ownership:**

| File | Owner |
|---|---|
| `*.vue` (UI) | uk-code-vue-screen |
| `*.store.ts` | uk-code-vue-screen |
| `composables/*.ts` | uk-code-vue-screen |
| `__test__/*.vue` test | uk-code-vue-screen |
| `domain/**` | uk-code-vue-domain (không sửa) |
| `i18n/*.json` | uk-code-i18n (không sửa) |

---

## 7. CANONICAL RULES (§CH)

### §CH1 — Authority

| ID | Rule | Lvl |
|---|---|---|
| AUTH-CH-01 | HTML mock = blueprint cho Vue, KHÔNG tự ý đổi structure | M |
| AUTH-CH-02 | Mỗi element trong mock = 1 element trong Vue (không "polish" không có trong mock) | M |
| AUTH-CH-03 | Service inject qua DI, không import trực tiếp | M |

### §CH2 — Component Design

| ID | Rule | Lvl |
|---|---|---|
| CMP-001 | Mỗi file < 300 lines | M |
| CMP-002 | Container (data, store) tách riêng presentational (props, emit) | M |
| CMP-003 | `<script setup lang="ts">` cho mọi file | M |
| CMP-004 | Props có type (interface hoặc generic) | M |
| CMP-005 | Emits có type | M |
| CMP-006 | Không có side effect trong script setup ngoài lifecycle hooks | M |
| CMP-007 | Template không quá 100 lines (chia sub-component nếu lớn) | R |

### §CH3 — State Management

| ID | Rule | Lvl |
|---|---|---|
| STATE-001 | Store/composable chỉ wrap service, không có business logic | M |
| STATE-002 | State shape match DTO/View Model | M |
| STATE-003 | Computed cho derived state | M |
| STATE-004 | Loading + error state cho mọi async action | M |
| STATE-005 | Không gọi service trực tiếp từ component (qua store) | M |

### §CH4 — i18n

| ID | Rule | Lvl |
|---|---|---|
| I18N-USE-001 | Mọi user-visible text = `t('KEY')` | M |
| I18N-USE-002 | Không hardcode text trong template | M |
| I18N-USE-003 | Plural form dùng `t('KEY', { count: n })` | M |
| I18N-USE-004 | Interpolation dùng `t('KEY', { var: value })` | M |
| I18N-USE-005 | Không thêm key mới ở đây (quay lại uk-code-i18n) | M |

### §CH5 — CSS

| ID | Rule | Lvl |
|---|---|---|
| CSS-001 | Dùng `var(--uk-app-*)` cho color, spacing, radius, height | M |
| CSS-002 | Không hardcode hex color | M |
| CSS-003 | Component CSS dùng `<style scoped>` | M |
| CSS-004 | Pixel math theo §A2.1 (container 1400, padding 24, gap 15, etc) | M |
| CSS-005 | Token có trong `:root` của global CSS, không redefine trong component | M |

### §CH6 — A11y

| ID | Rule | Lvl |
|---|---|---|
| A11Y-USE-001 | ARIA role cho region (grid, dialog, alert, status) | M |
| A11Y-USE-002 | aria-label cho icon-only / unclear element | M |
| A11Y-USE-003 | Keyboard handler (Enter, Space, Arrow) | M |
| A11Y-USE-004 | Focus management cho modal (trap, restore) | M |
| A11Y-USE-005 | Status symbol + color (không chỉ màu) | M |
| A11Y-USE-006 | sr-only cho context quan trọng (caption, instruction) | M |

### §CH7 — R-comp (Component catalog)

| ID | Rule | Lvl |
|---|---|---|
| R-CMP-01 | Bảng nghiệp vụ = `nts-grid` / `nts-t-grid` (không `<table>` + `v-for` cho data grid) | M |
| R-CMP-02 | Master list selection = `selectionMode: 'row'` + `selectedRowId` + `@row-click` | M |
| R-CMP-03 | Không dùng `nts-grid-list` cho business grid | M |
| R-CMP-04 | Lưu/Xuất/proceed ∈ function area, không dùng `nts-button-link` lớn | M |

### §CH8 — R-ix (Interaction)

| ID | Rule | Lvl |
|---|---|---|
| R-IX-01 | Composite = 1 Tab stop; arrow key đi bên trong; không `tabindex > 0` | M |
| R-IX-02 | Dùng `:focus-visible`, không chỉ `:focus` | M |
| R-IX-03 | Button: Enter + Space; Link: Enter; click = handler chính | M |
| R-IX-04 | States: rest · hover · focus-visible · active · disabled · loading · inactive. `loading ≠ disabled` | M |
| R-IX-05 | Master list selection replace; tách selection khỏi action | M |
| R-IX-06 | Focus trap cho dialog | M |
| R-IX-07 | Mọi click-action phải keyboard được | M |

### §CH9 — Pipeline Discipline

| ID | Rule | Lvl |
|---|---|---|
| PIPE-CH-01 | KHÔNG nhảy step | M |
| PIPE-CH-02 | KHÔNG sửa HTML mock (quay lại uk-design) | M |
| PIPE-CH-03 | KHÔNG sửa domain (quay lại uk-code-vue-domain) | M |
| PIPE-CH-04 | KHÔNG sửa i18n (quay lại uk-code-i18n) | M |
| PIPE-CH-05 | KHÔNG thêm feature không có trong mock | M |

### §CH10 — Conflict Register

| ID | Conflict | Resolution |
|---|---|---|
| C-CH-01 | Mock structure vs Vue structure | **Mock thắng**. Vue follow mock. |
| C-CH-02 | Service signature vs store action | **Service thắng**. Store wrap service. |
| C-CH-03 | i18n key ở mock vs ở bundle | **Bundle thắng**. Vue dùng bundle. |
| C-CH-04 | Token ở global vs component CSS | **Global thắng**. Component không redefine. |

---

## 8. HANDOFF CONTRACT

### uk-code-vue-screen → uk-review

**Audit cung cấp:**
- Source code (.vue, .ts)
- Component tree diagram
- Store schema
- Test coverage report

**uk-review sẽ chạy:**
- §CH-1 Authority (mock match)
- §CH-2 Component Design
- §CH-4 i18n (không hardcode)
- §CH-5 CSS (token usage)
- §CH-6 A11y
- §CH-7 R-comp (component catalog)
- §CH-8 R-ix (interaction)
- Type check + lint + coverage

---

## 9. STOP CONDITION

```
Step 1 read đủ 4 artifact
  AND Step 2 component tree rõ
  AND Step 3 store/composable xong
  AND Step 4 components xong
  AND Step 5 service binding xong
  AND Step 6 component test pass
  AND vue-tsc --noEmit pass
  AND ESLint pass
  AND §CH-1..8 đạt baseline
```

→ **STOP & chuyển uk-review**

---

## 10. WORKFLOW COMMANDS

### `/fn-code-html {SCREEN_ID}`

```
PIPELINE:
1. Read input
2. Component tree
3. Store/composable
4. Vue components
5. Service binding
6. Component test
STOP và chờ user review
```

### `/fn-code-html-fix`

Chỉ sửa user yêu cầu. Không refactor.

### `/fn-code-html-audit`

Chạy §CH checklist. Mặc định read-only.

---

## 11. LESSONS LEARNED

### Bug APA-002 (2026-09-02) — Lessons for uk-code-vue-screen

| # | Bug | Cách uk-code-vue-screen phải bắt |
|---|---|---|
| **L-04** | Duplicate caption | **A11Y-005**: dùng `aria-labelledby` thay duplicate caption |
| **L-05** | Chart không hiển thị (CDN) | **CHART-005**: lazy-load ECharts + SVG fallback |
| **L-09** | i18n value sai | **I18N-USE-001**: text = t('KEY'), resolve ở runtime |
| **L-11** | Type any | **TS-002**: không any |
| **L-12** | Side effect trong script setup | **CMP-006**: side effect chỉ trong lifecycle |

### Principle to avoid repeat

1. **Mock = blueprint** — không "polish" ngoài mock.
2. **Container vs presentational** — tách rõ data và view.
3. **Store wrap service** — không gọi service từ component.
4. **i18n everywhere** — không hardcode text.
5. **Token everywhere** — không hardcode color/space.
6. **A11y mandatory** — keyboard + screen reader.

---

**Mock fidelity → Component quality → A11y → Handoff to uk-review.**